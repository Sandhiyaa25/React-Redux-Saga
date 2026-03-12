import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "users",

  initialState: {
    visibleUsers:  [],
    prefetched:    [],
    loading:       false,
    error:         null,
    hasMore:       true,
    nextStart:     0,
    slowNetwork:   false,
    filteredUsers: [],   // [John, Johnny]
    searchQuery:   "",   // current search text
  },

  reducers: {

    setLoading(state, action) {
      state.loading = action.payload; //dispatch(setLoading(true))
    },

    setInitialUsers(state, action) {
      state.visibleUsers  = action.payload.users; //users currently shown on screen.
      state.nextStart     = action.payload.nextStart;
      state.prefetched    = [];
      state.hasMore       = true;
      state.loading       = false; // stop loading spinner
      state.filteredUsers = [];
      state.searchQuery   = ""; // Reset
    },

    setPrefetched(state, action) {
      state.prefetched = action.payload;
      state.hasMore    = action.payload.length > 0;
      console.log("[Reducer] Prefetch stored:", action.payload.length, "users | hasMore:", state.hasMore);
    },

    setMoreUsers(state) {
      state.visibleUsers = [...state.visibleUsers, ...state.prefetched];
      state.nextStart    = state.nextStart + state.prefetched.length;
      state.prefetched   = [];
      console.log("[Reducer] Visible:", state.visibleUsers.length, "| Next start:", state.nextStart);
    },

    setSlowNetwork(state, action) {
      state.slowNetwork = action.payload;
      console.log("[Reducer] Slow network:", action.payload);
    },

    // new — stores filtered results and current query
    setSearchResults(state, action) {
      state.searchQuery   = action.payload.query;
      state.filteredUsers = action.payload.results; //Stores users matching search.
      console.log("[Reducer] Search results:", action.payload.results.length, "| Query:", action.payload.query);
    },

    // new — clears search, shows all users again
    clearSearch(state) {
      state.searchQuery   = "";
      state.filteredUsers = [];
      console.log("[Reducer] Search cleared — showing all users");
    },

    setError(state, action) {
      state.error   = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setLoading,
  setInitialUsers,
  setPrefetched,
  setMoreUsers,
  setSlowNetwork,
  setSearchResults,
  clearSearch,
  setError,
} = userSlice.actions;

export default userSlice.reducer;