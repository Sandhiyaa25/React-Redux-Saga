import { call, put, takeLatest, fork, select, race, delay } from "redux-saga/effects";
import {
  FETCH_PATIENTS, NEXT_PAGE, PREV_PAGE,
  SUBMIT_PATIENT_FORM, SET_NETWORK_STATUS, FETCH_PATIENT_DETAILS,
} from "./actions";
import {
  setLoading, setError,
  setInitialPatients, setPrefetched, loadNextPage, setVisiblePatients,
  setNetworkStatus, addToQueue, clearQueue, setFormStatus,
  setDetailLoading, setSelectedPatient,
} from "./reducer";

const API      = "http://localhost:3001";
const PAGE_SIZE = 5;

const fetchPatientsAPI    = (start, limit) =>
  fetch(`${API}/patients?_start=${start}&_limit=${limit}`)
    .then(r => { if (!r.ok) throw new Error("Failed to fetch"); return r.json(); });

const fetchPatientByIdAPI = (id) =>
  fetch(`${API}/patients/${id}`)
    .then(r => { if (!r.ok) throw new Error("Patient not found"); return r.json(); });

const submitFormAPI = (d) =>
  fetch(`${API}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(d),
  }).then(r => { if (!r.ok) throw new Error("Submit failed"); return r.json(); });

// ── Background prefetch — silent, uses fork ──────────────────────────────────
function* prefetchNextBatch(start) {
  try {
    console.log("[Saga] Background prefetch start:", start);
    const patients = yield call(fetchPatientsAPI, start, PAGE_SIZE);
    console.log("[Saga] Prefetch done:", patients.length, "patients ready");
    yield put(setPrefetched(patients));
  } catch (err) {
    console.log("[Saga] Prefetch failed silently:", err.message);
    // silent fail — prefetch is best-effort
  }
}

// ── Feature 1: Initial load — fetch page 1 only, then prefetch page 2 ────────
function* fetchPatientsSaga() {
  try {
    console.log("[Saga] FETCH_PATIENTS — fetching first", PAGE_SIZE, "patients only.");
    yield put(setLoading(true));

    const patients = yield call(fetchPatientsAPI, 0, PAGE_SIZE);

    console.log("[Saga] Page 1 loaded:", patients.length, "patients.");
    yield put(setInitialPatients({ patients, nextStart: PAGE_SIZE }));

    // Immediately prefetch page 2 in background
    console.log("[Saga] Forking background prefetch for page 2...");
    yield fork(prefetchNextBatch, PAGE_SIZE);

  } catch (err) {
    console.log("[Saga] Fetch error:", err.message);
    yield put(setError(err.message));
  }
}

// ── Feature 1b: Next page — use prefetched, then prefetch the one after ──────
function* nextPageSaga() {
  try {
    const { prefetched, hasMore, nextStart } = yield select(s => s.hms);

    if (!hasMore || prefetched.length === 0) {
      console.log("[Saga] No more pages.");
      return;
    }

    console.log("[Saga] NEXT_PAGE — moving prefetched to visible. No API wait.");
    yield put(loadNextPage()); // prefetched → visiblePatients

    // nextStart is updated inside loadNextPage reducer
    const updatedNextStart = yield select(s => s.hms.nextStart);
    console.log("[Saga] Forking prefetch for next batch from:", updatedNextStart);
    yield fork(prefetchNextBatch, updatedNextStart);

  } catch (err) {
    console.log("[Saga] Next page error:", err.message);
    yield put(setError(err.message));
  }
}

// ── Feature 1c: Prev page — re-fetch previous batch ──────────────────────────
function* prevPageSaga() {
  try {
    const { nextStart, pageSize } = yield select(s => s.hms);

    const prevStart = nextStart - pageSize * 2;

    if (prevStart < 0) {
      console.log("[Saga] Already on first page.");
      return;
    }

    console.log("[Saga] PREV_PAGE — re-fetching from:", prevStart);
    yield put(setLoading(true));
    const patients = yield call(fetchPatientsAPI, prevStart, pageSize);
    yield put(setVisiblePatients(patients));

  
    console.log("[Saga] Prev page loaded:", patients.length, "patients.");

  } catch (err) {
    console.log("[Saga] Prev page error:", err.message);
    yield put(setError(err.message));
  }
}

// ── Feature 2: Offline queue — untouched ─────────────────────────────────────
function* submitFormSaga(action) {
  const isOnline = yield select(s => s.hms.isOnline);
  console.log("[Saga] Form submit. Network:", isOnline ? "ONLINE" : "OFFLINE");

  if (!isOnline) {
    yield put(addToQueue(action.payload));
    yield put(setFormStatus("queued"));
    return;
  }

  try {
    yield put(setFormStatus("submitting"));
    yield call(submitFormAPI, action.payload);
    yield put(setFormStatus("success"));
    yield delay(3000);
    yield put(setFormStatus(null));
  } catch (err) {
    yield put(setFormStatus("error"));
  }
}

function* networkStatusSaga(action) {
  yield put(setNetworkStatus(action.payload));
  if (!action.payload) return;

  const queue = yield select(s => s.hms.offlineQueue);
  if (queue.length === 0) return;

  console.log("[Saga] Network restored! Flushing", queue.length, "queued forms...");
  for (const item of queue) {
    try {
      yield call(submitFormAPI, item);
    } catch (err) {
      console.log("[Saga] Queued submit failed:", err.message);
    }
  }
  yield put(clearQueue());
  yield put(setFormStatus("success"));
  yield delay(3000);
  yield put(setFormStatus(null));
}

// ── Feature 3: Patient detail, takeLatest cancels fast clicks — untouched ────
function* fetchPatientDetailSaga(action) {
  try {
    console.log("[Saga] Detail fetch for id:", action.payload);
    yield put(setDetailLoading(true));

    const { data, timeout } = yield race({
      data:    call(fetchPatientByIdAPI, action.payload),
      timeout: delay(3000),
    });

    if (timeout) throw new Error("Request timed out");
    yield put(setSelectedPatient(data));
  } catch (err) {
    console.log("[Saga] Detail error:", err.message);
    yield put(setDetailLoading(false));
  }
}

export default function* rootSaga() {
  console.log("[Saga] Root saga running.");
  yield takeLatest(FETCH_PATIENTS,        fetchPatientsSaga);
  yield takeLatest(NEXT_PAGE,             nextPageSaga);
  yield takeLatest(PREV_PAGE,             prevPageSaga);
  yield takeLatest(SUBMIT_PATIENT_FORM,   submitFormSaga);
  yield takeLatest(SET_NETWORK_STATUS,    networkStatusSaga);
  yield takeLatest(FETCH_PATIENT_DETAILS, fetchPatientDetailSaga);
}