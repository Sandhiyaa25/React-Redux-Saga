import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SET_NETWORK_STATUS } from "../redux/actions";

import PatientList from "./PatientList";
import PatientForm from "./PatientForm";
import PatientDetail from "./PatientDetail";
import {
  GlobalStyle, Shell, TopBar, Brand,
  TopSpacer, NetPill, QueuedBadge,
  Main, Page, NavButton
} from "../styles/Dashboard.styles";

export default function Dashboard() {

  const dispatch = useDispatch();
  const { isOnline, offlineQueue } = useSelector(s => s.hms);

  const [view, setView] = useState("list");
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    const go  = () => dispatch({ type: SET_NETWORK_STATUS, payload: true });
    const off = () => dispatch({ type: SET_NETWORK_STATUS, payload: false });

    window.addEventListener("online", go);
    window.addEventListener("offline", off);

    dispatch({ type: SET_NETWORK_STATUS, payload: navigator.onLine });

    return () => {
      window.removeEventListener("online", go);
      window.removeEventListener("offline", off);
    };
  }, [dispatch]);

  return (
    <>
      <GlobalStyle />

      <Shell>

        {/* ── Top Bar ── */}
    <TopBar>
  <Brand>Healthcare Medical System</Brand>

  <NavButton
    $active={view === "list"}
    onClick={() => setView("list")}
  >
    Patient List
  </NavButton>

  <NavButton
    $active={view === "register"}
    onClick={() => setView("register")}
  >
    Register Patient
  </NavButton>

  <TopSpacer />

  {offlineQueue.length > 0 && (
    <QueuedBadge>{offlineQueue.length} queued</QueuedBadge>
  )}

  <NetPill $on={isOnline}>
    <span className="dot" />
    {isOnline ? "Online" : "Offline"}
  </NetPill>
</TopBar>

  {/* ── Main Content ── */}
        <Main>

          {view === "list" && (
            <Page>
              <PatientList
                onRegister={() => setView("register")}
                onViewPatient={(patient) => {
                  setSelectedPatient(patient);
                  setView("detail");
                }}
              />
            </Page>
          )}

          {view === "register" && (
            <Page>
              <PatientForm onBack={() => setView("list")} />
            </Page>
          )}

          {view === "detail" && selectedPatient && (
            <Page>
              <PatientDetail
                patient={selectedPatient}
                onBack={() => setView("list")}
              />
            </Page>
          )}

        </Main>

      </Shell>
    </>
  );
}