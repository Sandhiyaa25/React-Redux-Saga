import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FETCH_PATIENT_DETAILS } from "../redux/actions";
import { clearSelectedPatient } from "../redux/reducer";
import {
  Panel, PanelTop, PatientName, PatientSub, CloseBtn,
  Grid, Item, ILabel, IValue, Notes, NotesLabel, LoadRow, Spin,
} from "../styles/PatientDetail.styles";
import { Badge } from "../styles/PatientList.styles";

export default function PatientDetail({ patientId, onClose }) {
  const dispatch = useDispatch();
  const { selectedPatient, detailLoading } = useSelector(s => s.hms);

  useEffect(() => {
    if (patientId) {
      console.log("[PatientDetail] View clicked. Patient id:", patientId);
      console.log("[PatientDetail] Dispatching FETCH_PATIENT_DETAILS.");
      console.log("[PatientDetail] takeLatest = if you click another patient fast, this request CANCELS.");
      dispatch({ type: FETCH_PATIENT_DETAILS, payload: patientId });
    }
  }, [patientId, dispatch]);

  const handleClose = () => {
    console.log("[PatientDetail] Closing panel.");
    dispatch(clearSelectedPatient());
    onClose();
  };

  if (detailLoading) {
    return (
      <Panel>
        <LoadRow>
          <Spin />
          Loading patient details — click another patient quickly to see request cancellation in console.
        </LoadRow>
      </Panel>
    );
  }

  if (!selectedPatient) return null;

  const p = selectedPatient;

  return (
    <Panel>
      <PanelTop>
        <div>
          <PatientName>{p.name}</PatientName>
          <PatientSub>
            Patient ID #{String(p.id).padStart(3, "0")} &nbsp;·&nbsp; {p.gender} &nbsp;·&nbsp;
            <Badge $s={p.healthStatus || p.status} style={{ fontSize: 11 }}>
              {p.healthStatus || p.status}
            </Badge>
          </PatientSub>
        </div>
        <CloseBtn onClick={handleClose}>Close</CloseBtn>
      </PanelTop>

      <Grid>
        <Item>
          <ILabel>Age</ILabel>
          <IValue>{p.age} years</IValue>
        </Item>
        <Item>
          <ILabel>Disease</ILabel>
          <IValue>{p.disease}</IValue>
        </Item>
        <Item>
          <ILabel>Doctor</ILabel>
          <IValue>{p.doctor}</IValue>
        </Item>
        <Item>
          <ILabel>Hospital</ILabel>
          <IValue>{p.hospitalName || "—"}</IValue>
        </Item>
        <Item>
          <ILabel>Phone</ILabel>
          <IValue>{p.phone || "—"}</IValue>
        </Item>
        <Item>
          <ILabel>Admitted</ILabel>
          <IValue>{p.admittedDate || "—"}</IValue>
        </Item>
        <Item>
          <ILabel>Status</ILabel>
          <IValue>{p.status || "—"}</IValue>
        </Item>
        <Item>
          <ILabel>Location</ILabel>
          <IValue>{p.contactAddress || "—"}</IValue>
        </Item>
      </Grid>

      {p.clinicalNotes && (
        <Notes>
          <NotesLabel>Clinical Notes</NotesLabel>
          {p.clinicalNotes}
        </Notes>
      )}
    </Panel>
  );
}