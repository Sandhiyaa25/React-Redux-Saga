import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "hms",
initialState: {
  visiblePatients: [],
  prefetched:      [],
  hasMore:         true,
  nextStart:       0,
  pageSize:        5,
  loading:         false,
  error:           null,
  isOnline:        true,
  offlineQueue:    [],
  formStatus:      null,
  doctors:         [],        // ← this must be here
  selectedPatient: null,
  detailLoading:   false,
},

  reducers: {
    setLoading:  (s, a) => { s.loading = a.payload; },
    setError:    (s, a) => { s.error = a.payload; s.loading = false; },

    // Called after first API call (page 1 data)
    setInitialPatients(state, action) {
      state.visiblePatients = action.payload.patients;
      state.nextStart       = action.payload.nextStart;
      state.prefetched      = [];
      state.hasMore         = true;
      state.loading         = false;
      state.error           = null;
      console.log("[Reducer] Initial patients loaded:", action.payload.patients.length);
    },

    // Called when background prefetch completes
    setPrefetched(state, action) {
      state.prefetched = action.payload;
      state.hasMore    = action.payload.length > 0;
      console.log("[Reducer] Prefetched:", action.payload.length, "| hasMore:", state.hasMore);
    },

    // Called when user clicks next page — move prefetched → visible
    loadNextPage(state) {
      state.visiblePatients = state.prefetched;
      state.nextStart       = state.nextStart + state.prefetched.length;
      state.prefetched      = [];
      console.log("[Reducer] Page advanced. Showing:", state.visiblePatients.length, "| Next fetch from:", state.nextStart);
    },

    // Called when user goes back — re-fetch previous page
    // (or you can keep a page history cache — keeping it simple for now)
    setVisiblePatients(state, action) {
      state.visiblePatients = action.payload;
      state.loading         = false;
      console.log("[Reducer] Visible patients updated:", action.payload.length);
    },

    // ── untouched below ──
    setNetworkStatus(state, action) {
      state.isOnline = action.payload;
      console.log("[Reducer] Network:", action.payload ? "ONLINE" : "OFFLINE");
    },

    addToQueue(state, action) {
      state.offlineQueue.push({ ...action.payload, queuedAt: Date.now() });
      console.log("[Reducer] Queued. Total:", state.offlineQueue.length);
    },

    clearQueue(state) {
      console.log("[Reducer] Queue flushed:", state.offlineQueue.length, "items.");
      state.offlineQueue = [];
    },

    setFormStatus(state, action) {
      state.formStatus = action.payload;
    },

    setDetailLoading: (s, a) => { s.detailLoading = a.payload; },

    setSelectedPatient(state, action) {
      state.selectedPatient = action.payload;
      state.detailLoading   = false;
      console.log("[Reducer] Detail loaded:", action.payload?.name);
    },

    clearSelectedPatient(state) {
      state.selectedPatient = null;
      state.detailLoading   = false;
    },
  },
});

export const {
  setLoading, setError,
  setInitialPatients, setPrefetched, loadNextPage, setVisiblePatients,
  setNetworkStatus, addToQueue, clearQueue, setFormStatus,
  setDetailLoading, setSelectedPatient, clearSelectedPatient,
} = slice.actions;

export default slice.reducer;