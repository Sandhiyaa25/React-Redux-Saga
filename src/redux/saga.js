import { call, put, takeLatest, fork, select, race, delay } from "redux-saga/effects";
import { FETCH_INITIAL_USERS, FETCH_MORE_USERS, SEARCH_USERS } from "./actions";
import {
  setLoading, setInitialUsers, setPrefetched,
  setMoreUsers, setSlowNetwork, setSearchResults, clearSearch, setError,
} from "./reducer";

const PAGE_SIZE = 5;
const API_URL   = "https://jsonplaceholder.typicode.com/users";
const TIMEOUT   = 3000;

const fetchUsersAPI = (start, limit) =>
  fetch(`${API_URL}?_start=${start}&_limit=${limit}`).then(r => r.json());

function* prefetchNextBatch(start) {
  try {
    console.log("[Saga] Background prefetch from index:", start);
    const users = yield call(fetchUsersAPI, start, PAGE_SIZE);
    console.log("[Saga] Prefetch done:", users.length, "users ready");
    yield put(setPrefetched(users));
  } catch (err) {
    console.log("[Saga] Prefetch failed silently");
  }
}

function* fetchInitialUsersSaga() {
  try {
    console.log("[Saga] Fetching first", PAGE_SIZE, "users...");
    yield put(setLoading(true));
    yield put(setSlowNetwork(false));

    const { response, timeout } = yield race({
      response: call(fetchUsersAPI, 0, PAGE_SIZE),
      timeout:  delay(TIMEOUT),
    });

    if (timeout) {
      console.log("[Saga] Network slow! Still waiting for API...");
      yield put(setSlowNetwork(true));
      const users = yield call(fetchUsersAPI, 0, PAGE_SIZE); //Fetch users anyway
      yield put(setSlowNetwork(false));
      yield put(setInitialUsers({ users, nextStart: PAGE_SIZE }));
    } else {
      console.log("[Saga] API responded fast:", response.length, "users");
      yield put(setInitialUsers({ users: response, nextStart: PAGE_SIZE }));
    }

    yield fork(prefetchNextBatch, PAGE_SIZE);

  } catch (err) {
    console.log("[Saga] Fetch error:", err.message);
    yield put(setError(err.message));
  }
}

function* fetchMoreUsersSaga() {
  try {
    yield put(setMoreUsers());
    const nextStart = yield select((state) => state.users.nextStart);
    console.log("[Saga] Load More done. Prefetching from:", nextStart);
    yield fork(prefetchNextBatch, nextStart);
  } catch (err) {
    console.log("[Saga] Load more error:", err.message);
    yield put(setError(err.message));
  }
}

// takeLatest cancels previous saga if user types again within 500ms
function* searchUsersSaga(action) {
  const query = action.payload;

  if (!query.trim()) {
    console.log("[Saga] Search cleared");
    yield put(clearSearch()); // show all user
    return;
  }

  // wait 500ms — if user types again takeLatest cancels this
  console.log("[Saga] Debounce waiting 500ms for query:", query);
  yield delay(500);

  // 500ms passed without new keystroke — now search
  console.log("[Saga] Debounce passed. Searching for:", query);

  
  const allUsers = yield select((state) => state.users.visibleUsers);

  const results = allUsers.filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase())    ||
    user.email.toLowerCase().includes(query.toLowerCase())   ||
    user.company.name.toLowerCase().includes(query.toLowerCase())
  );

  console.log("[Saga] Found:", results.length, "users for query:", query);
  yield put(setSearchResults({ query, results }));
}

export default function* rootSaga() {
  console.log("[Saga] Root saga started. Watching for actions...");
  yield takeLatest(FETCH_INITIAL_USERS, fetchInitialUsersSaga);
  yield takeLatest(FETCH_MORE_USERS,    fetchMoreUsersSaga);
  yield takeLatest(SEARCH_USERS,        searchUsersSaga);   // new
}