import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FETCH_PATIENTS, NEXT_PAGE, PREV_PAGE } from "../redux/actions";
import { setError } from "../redux/reducer";
import PatientDetail from "./PatientDetail";
import {
  StatsRow, StatCard, StatLabel, StatValue, StatNote,
  Card, CardHead, CardTitle, CardMeta,
  Table, Th, Tr, Td, TdGray, Badge, ViewBtn,
  PagRow, PagInfo, PagBtns, PagBtn,
  SkCell, SkBar, ErrBox, RetryBtn,
} from "../styles/PatientList.styles";

export default function PatientList({ onRegister }) {
  const dispatch = useDispatch();

  const {
    visiblePatients,
    prefetched,
    hasMore,
    loading,
    error,
  } = useSelector((s) => s.hms);

  const [viewingId,    setViewingId]    = useState(null);
  const [currentPage,  setCurrentPage]  = useState(1);
  const [isPrefetching, setIsPrefetching] = useState(false);

  // ── on mount — fetch page 1 only ──────────────────────────────────────────
  useEffect(() => {
    console.log("[PatientList] Mounted. Dispatching FETCH_PATIENTS (page 1 only).");
    console.log("[PatientList] Only 5 patients fetched — next batch prefetched in background.");
    dispatch({ type: FETCH_PATIENTS });
    setCurrentPage(1);
  }, [dispatch]);

  // ── track when background prefetch is in progress ─────────────────────────
  useEffect(() => {
    // prefetched becomes [] right after loadNextPage (we just consumed it)
    // and fills back up when saga finishes background fetch
    if (prefetched.length === 0 && hasMore) {
      setIsPrefetching(true);
    } else {
      setIsPrefetching(false);
    }
  }, [prefetched, hasMore]);

  // ── next page ─────────────────────────────────────────────────────────────
  const handleNext = () => {
    if (!hasMore || prefetched.length === 0 || loading) return;

    console.log("[PatientList] Next clicked. Showing prefetched data — NO API WAIT.");
    dispatch({
  type: NEXT_PAGE,
  payload: { page: currentPage + 1 }
});
    setCurrentPage((p) => p + 1);
  };

  // ── prev page ─────────────────────────────────────────────────────────────
 const handlePrev = () => {
  if (currentPage === 1 || loading) return;

  const prevPage = currentPage - 1;

  console.log("[PatientList] Prev clicked. Loading page:", prevPage);

  dispatch({
    type: PREV_PAGE,
    payload: { page: prevPage }
  });

  setCurrentPage(prevPage);
};

  // ── patient detail view ───────────────────────────────────────────────────
  const handleView = (patient) => {
    console.log("[PatientList] View clicked:", patient.name, "id:", patient.id);
    setViewingId(patient.id);
  };

  const handleCloseDetail = () => setViewingId(null);

  // ── retry on error ────────────────────────────────────────────────────────
  const handleRetry = () => {
    dispatch(setError(null));
    dispatch({ type: FETCH_PATIENTS });
    setCurrentPage(1);
  };

  // ── stats from visiblePatients ────────────────────────────────────────────
  const critical   = visiblePatients.filter((p) => p.healthStatus === "Critical" || p.healthStatus === "Serious").length;
  const stable     = visiblePatients.filter((p) => p.healthStatus === "Stable").length;
  const recovering = visiblePatients.filter((p) => p.healthStatus === "Recovering").length;
  const admitted   = visiblePatients.filter((p) => p.status === "Admitted").length;

  // ── next button disabled logic ────────────────────────────────────────────
  // disabled if: no more data OR prefetch not ready yet OR loading
  const nextDisabled = !hasMore || prefetched.length === 0 || loading;
  const prevDisabled = currentPage === 1 || loading;

  return (
    <>
      {/* ── Stat Cards ──────────────────────────────────────────────────── */}
      <StatsRow>
        <StatCard $d="0ms">
          <StatLabel>This Page</StatLabel>
          <StatValue>{visiblePatients.length || "—"}</StatValue>
          <StatNote>page {currentPage} patients</StatNote>
        </StatCard>

        <StatCard $d="60ms">
          <StatLabel>Critical / Serious</StatLabel>
          <StatValue $c="#dc2626">{critical || "—"}</StatValue>
          <StatNote>need immediate attention</StatNote>
        </StatCard>

        <StatCard $d="120ms">
          <StatLabel>Stable</StatLabel>
          <StatValue $c="#16a34a">{stable || "—"}</StatValue>
          <StatNote>under monitoring</StatNote>
        </StatCard>

        <StatCard $d="180ms">
          <StatLabel>Currently Admitted</StatLabel>
          <StatValue $c="#1e40af">{admitted || "—"}</StatValue>
          <StatNote>in-hospital patients</StatNote>
        </StatCard>
      </StatsRow>

      {/* ── Error ───────────────────────────────────────────────────────── */}
      {error && (
        <ErrBox>
          {error}
          <RetryBtn onClick={handleRetry}>Retry</RetryBtn>
        </ErrBox>
      )}

      {/* ── Patient Table ────────────────────────────────────────────────── */}
      <Card>
        <CardHead>
          <div>
            <CardTitle>Patient List</CardTitle>
            <CardMeta>
              {loading
                ? "Loading from API..."
                : visiblePatients.length > 0
                ? (() => {
                    if (currentPage === 1) return `Page 1 — loaded from API`;
                    return `Page ${currentPage} — loaded from prefetched cache (no API call)`;
                  })()
                : "No data"}
              {isPrefetching && !loading && (
                <span style={{ marginLeft: 8, color: "#f59e0b", fontSize: 11 }}>
                  ⟳ Prefetching next page...
                </span>
              )}
              {!isPrefetching && prefetched.length > 0 && (
                <span style={{ marginLeft: 8, color: "#22c55e", fontSize: 11 }}>
                  ✓ Next page ready
                </span>
              )}
            </CardMeta>
          </div>
        </CardHead>

        <Table>
          <thead>
            <tr>
              <Th>ID</Th>
              <Th>Name</Th>
              <Th>Age</Th>
              <Th>Disease</Th>
              <Th>Doctor</Th>
              <Th>Health Status</Th>
              <Th>Action</Th>
            </tr>
          </thead>

          <tbody>
            {/* ── Skeleton rows while loading ── */}
            {loading &&
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <SkCell><SkBar $w="30px"  /></SkCell>
                  <SkCell><SkBar $w="140px" /></SkCell>
                  <SkCell><SkBar $w="30px"  /></SkCell>
                  <SkCell><SkBar $w="120px" /></SkCell>
                  <SkCell><SkBar $w="120px" /></SkCell>
                  <SkCell><SkBar $w="90px"  /></SkCell>
                  <SkCell><SkBar $w="50px"  /></SkCell>
                </tr>
              ))}

            {/* ── Actual rows ── */}
            {!loading &&
              visiblePatients.map((patient) => (
                <Tr key={patient.id} $selected={viewingId === patient.id}>
                  <TdGray style={{ fontFamily: "monospace", fontSize: 11 }}>
                    #{String(patient.id).padStart(3, "0")}
                  </TdGray>
                  <Td style={{ fontWeight: 600 }}>{patient.name}</Td>
                  <Td>{patient.age}</Td>
                  <Td>{patient.disease}</Td>
                  <TdGray>{patient.doctor}</TdGray>
                  <Td>
                    <Badge $s={patient.healthStatus}>{patient.healthStatus}</Badge>
                  </Td>
                  <Td>
                    <ViewBtn onClick={() => handleView(patient)}>View</ViewBtn>
                  </Td>
                </Tr>
              ))}

            {/* ── Empty state ── */}
            {!loading && visiblePatients.length === 0 && !error && (
              <tr>
                <td
                  colSpan={7}
                  style={{
                    padding: 48,
                    textAlign: "center",
                    color: "#94a3b8",
                    fontSize: 13,
                  }}
                >
                  No patients found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>

        {/* ── Pagination ────────────────────────────────────────────────── */}
        {visiblePatients.length > 0 && (
          <PagRow>
            <PagInfo>
              Page {currentPage}
              {currentPage > 1
                ? " — from prefetched cache (no API)"
                : " — from API"}
            </PagInfo>

            <PagBtns>
              {/* Prev button */}
              <PagBtn
                onClick={handlePrev}
                disabled={prevDisabled}
                title={currentPage === 1 ? "Already on first page" : "Go to previous page (re-fetches from API)"}
              >
                &larr;
              </PagBtn>

              {/* Current page indicator */}
              <PagBtn $active disabled>
                {currentPage}
              </PagBtn>

              {/* Next button — disabled until prefetch is ready */}
              <PagBtn
                onClick={handleNext}
                disabled={nextDisabled}
                title={
                  prefetched.length === 0 && hasMore
                    ? "Prefetching next page... please wait"
                    : !hasMore
                    ? "No more pages"
                    : "Next page (instant — from prefetched cache)"
                }
              >
                {isPrefetching && hasMore ? "..." : "→"}
              </PagBtn>
            </PagBtns>
          </PagRow>
        )}
      </Card>

      {/* ── Inline detail panel ──────────────────────────────────────────── */}
      {viewingId && (
        <PatientDetail patientId={viewingId} onClose={handleCloseDetail} />
      )}
    </>
  );
}