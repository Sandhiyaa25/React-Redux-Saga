import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SUBMIT_PATIENT_FORM } from "../redux/actions";
import {
  Wrap, PageTitle, PageSub,
  MiniStats, MiniCard, MiniLabel, MiniValue, MiniNote,
  FormCard, FormCardHead, FormCardTitle, OnlinePill,
  FormGrid, FormGrid3, Field, Label, Input, Select, Textarea, FieldErr,
  FormFooter, FootNote, BtnRow, SubmitBtn, ClearBtn, Spinner,
  Toast, SubmittedCard, SubmittedHead, SubmittedTitle, SubmittedSub,
  SubmittedTable, STh, STr, STd,
  QueueCard, QueueTitle, QueueItem,
} from "../styles/PatientForm.styles";

const DISEASES = [
  "Hypertension","Diabetes","Heart Disease","Asthma","Kidney Failure",
  "Migraine","Pneumonia","Arthritis","Liver Disease","Thyroid","Stroke",
  "Anemia","Fever","Bronchitis","Back Pain","Allergy","Kidney Stones",
  "Heart Attack","Dengue Fever","Fracture",
];
const HOSPITALS  = ["Apollo Hospital","Fortis Hospital","AIIMS","Manipal Hospital","Cloudnine Hospital"];
const STATUS_OPT = ["Admitted","Outpatient","Critical","Discharged"];
const HEALTH_OPT = ["Stable","Recovering","Under Observation","Serious","Critical"];
const GENDER_OPT = ["Male","Female","Other"];

const EMPTY = {
  name:"", age:"", gender:"", disease:"", doctor:"",
  hospitalName:"", phone:"", contactAddress:"",
  admittedDate:"", status:"", healthStatus:"", clinicalNotes:"",
};

export default function PatientForm({ onBack }) {
  const dispatch = useDispatch();

  // ── FIX: allPatients no longer exists — use visiblePatients instead ──────
  const { isOnline, formStatus, offlineQueue, visiblePatients = [] } = useSelector(s => s.hms);

  const [form,      setForm]      = useState(EMPTY);
  const [errors,    setErrors]    = useState({});
  const [doctors,   setDoctors]   = useState([]);
  const [submitted, setSubmitted] = useState([]);

  // fetch doctors for dropdown
  useEffect(() => {
    fetch("http://localhost:3001/doctors")
      .then(r => r.json())
      .then(data => setDoctors(data))
      .catch(() => setDoctors([
        { id:1, name:"Dr. Emily Carter" },
        { id:2, name:"Dr. David Lee" },
        { id:3, name:"Dr. Sarah Wilson" },
        { id:4, name:"Dr. Michael Brown" },
        { id:5, name:"Dr. Priya Nair" },
      ]));
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim())         e.name        = "Required";
    if (!form.age || form.age < 1) e.age         = "Required";
    if (!form.gender)              e.gender      = "Required";
    if (!form.disease)             e.disease     = "Required";
    if (!form.doctor)              e.doctor      = "Required";
    if (!form.status)              e.status      = "Required";
    if (!form.healthStatus)        e.healthStatus = "Required";
    return e;
  };

  const ch = (field) => (e) => {
    setForm(p => ({ ...p, [field]: e.target.value }));
    if (errors[field]) setErrors(p => ({ ...p, [field]: null }));
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const payload = {
      ...form,
      age: Number(form.age),
      submittedAt: new Date().toLocaleTimeString(),
    };

    console.log("[PatientForm] Submitting:", payload.name);
    console.log("[PatientForm] isOnline:", isOnline, "→", isOnline ? "direct POST" : "queue in Redux");
    dispatch({ type: SUBMIT_PATIENT_FORM, payload });

    if (isOnline) {
      setSubmitted(prev => [...prev, payload]);
    }
    setForm(EMPTY);
    setErrors({});
  };

  const busy = formStatus === "submitting";

  // ── Stats: visiblePatients = current page only (5 records) ───────────────
  const criticalCount  = visiblePatients.filter(p => p.healthStatus === "Critical" || p.healthStatus === "Serious").length;
  const submittedCount = submitted.length;

  return (
    <Wrap>
      <PageTitle>Patient Registration</PageTitle>
      <PageSub>Form auto-queues in Redux when offline — submits automatically when network returns</PageSub>

      <button
        onClick={onBack}
        style={{
          marginBottom: 16,
          background: "#f1f5f9",
          border: "1px solid #e2e8f0",
          padding: "6px 14px",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        ← Back to Patient List
      </button>

      {/* ── Mini Stats ── */}
      <MiniStats>
        <MiniCard>
          <MiniLabel>Network</MiniLabel>
          <MiniValue $c={isOnline ? "#4ade80" : "#f87171"}>
            {isOnline ? "Online" : "Offline"}
          </MiniValue>
          <MiniNote>navigator.onLine</MiniNote>
        </MiniCard>

        <MiniCard>
          <MiniLabel>Queued Forms</MiniLabel>
          <MiniValue $c={offlineQueue.length > 0 ? "#fbbf24" : "#e2e8f0"}>
            {offlineQueue.length}
          </MiniValue>
          <MiniNote>pending submission</MiniNote>
        </MiniCard>

        <MiniCard>
          <MiniLabel>Submitted</MiniLabel>
          <MiniValue $c="#4ade80">{submittedCount}</MiniValue>
          <MiniNote>total this session</MiniNote>
        </MiniCard>

        <MiniCard>
          <MiniLabel>Form Status</MiniLabel>
          <MiniValue style={{ fontSize: 20 }}>
            {formStatus === "submitting" ? "Saving..."  :
             formStatus === "success"    ? "Success"    :
             formStatus === "queued"     ? "Queued"     :
             formStatus === "error"      ? "Error"      : "Idle"}
          </MiniValue>
          <MiniNote>current state</MiniNote>
        </MiniCard>
      </MiniStats>

      {/* ── Toast ── */}
      {formStatus === "submitting" && <Toast $t="info">Submitting to API...</Toast>}
      {formStatus === "success"    && <Toast $t="success">Patient registered successfully.</Toast>}
      {formStatus === "queued"     && <Toast $t="queued">Offline — saved to Redux queue. Will auto-submit when internet returns.</Toast>}
      {formStatus === "error"      && <Toast $t="error">Submission failed. Please retry.</Toast>}

      {/* ── Form Card ── */}
      <FormCard>
        <FormCardHead>
          <FormCardTitle>New Patient</FormCardTitle>
          <OnlinePill $on={isOnline}>
            <span className="dot" />
            {isOnline ? "Online — direct submit" : "Offline — will queue"}
          </OnlinePill>
        </FormCardHead>

        {/* Row 1 — Name, Age, Gender */}
        <FormGrid3>
          <Field>
            <Label>Patient Name *</Label>
            <Input
              placeholder="Full name"
              value={form.name}
              onChange={ch("name")}
              $err={!!errors.name}
            />
            {errors.name && <FieldErr>{errors.name}</FieldErr>}
          </Field>
          <Field>
            <Label>Age *</Label>
            <Input
              type="number" placeholder="Age" min="1" max="120"
              value={form.age} onChange={ch("age")} $err={!!errors.age}
            />
            {errors.age && <FieldErr>{errors.age}</FieldErr>}
          </Field>
          <Field>
            <Label>Gender *</Label>
            <Select value={form.gender} onChange={ch("gender")} $err={!!errors.gender}>
              <option value="">Select gender</option>
              {GENDER_OPT.map(g => <option key={g}>{g}</option>)}
            </Select>
            {errors.gender && <FieldErr>{errors.gender}</FieldErr>}
          </Field>
        </FormGrid3>

        {/* Row 2 — Disease, Doctor */}
        <FormGrid>
          <Field>
            <Label>Disease *</Label>
            <Select value={form.disease} onChange={ch("disease")} $err={!!errors.disease}>
              <option value="">Select disease</option>
              {DISEASES.map(d => <option key={d}>{d}</option>)}
            </Select>
            {errors.disease && <FieldErr>{errors.disease}</FieldErr>}
          </Field>
          <Field>
            <Label>Doctor Assigned *</Label>
            <Select value={form.doctor} onChange={ch("doctor")} $err={!!errors.doctor}>
              <option value="">Select doctor</option>
              {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </Select>
            {errors.doctor && <FieldErr>{errors.doctor}</FieldErr>}
          </Field>
        </FormGrid>

        {/* Row 3 — Hospital, Phone, Address */}
        <FormGrid3>
          <Field>
            <Label>Hospital Name</Label>
            <Select value={form.hospitalName} onChange={ch("hospitalName")}>
              <option value="">Select hospital</option>
              {HOSPITALS.map(h => <option key={h}>{h}</option>)}
            </Select>
          </Field>
          <Field>
            <Label>Phone Number</Label>
            <Input placeholder="10-digit phone" value={form.phone} onChange={ch("phone")} />
          </Field>
          <Field>
            <Label>Contact Address</Label>
            <Input placeholder="City / address" value={form.contactAddress} onChange={ch("contactAddress")} />
          </Field>
        </FormGrid3>

        {/* Row 4 — Date, Status, Health Status */}
        <FormGrid3>
          <Field>
            <Label>Date of Admission</Label>
            <Input type="date" value={form.admittedDate} onChange={ch("admittedDate")} />
          </Field>
          <Field>
            <Label>Status *</Label>
            <Select value={form.status} onChange={ch("status")} $err={!!errors.status}>
              <option value="">Select status</option>
              {STATUS_OPT.map(s => <option key={s}>{s}</option>)}
            </Select>
            {errors.status && <FieldErr>{errors.status}</FieldErr>}
          </Field>
          <Field>
            <Label>Health Status *</Label>
            <Select value={form.healthStatus} onChange={ch("healthStatus")} $err={!!errors.healthStatus}>
              <option value="">Select health status</option>
              {HEALTH_OPT.map(s => <option key={s}>{s}</option>)}
            </Select>
            {errors.healthStatus && <FieldErr>{errors.healthStatus}</FieldErr>}
          </Field>
        </FormGrid3>

        {/* Row 5 — Clinical Notes */}
        <Field style={{ marginBottom: 20 }}>
          <Label>Clinical Notes</Label>
          <Textarea
            placeholder="Enter clinical observations, symptoms, treatment notes..."
            value={form.clinicalNotes}
            onChange={ch("clinicalNotes")}
          />
        </Field>

        <FormFooter>
          <BtnRow>
            <SubmitBtn onClick={handleSubmit} disabled={busy}>
              {busy && <Spinner />}
              {busy ? "Submitting..." : isOnline ? "Submit Patient" : "Queue Offline"}
            </SubmitBtn>
            <ClearBtn onClick={() => { setForm(EMPTY); setErrors({}); }}>Clear</ClearBtn>
          </BtnRow>
          <FootNote />
        </FormFooter>
      </FormCard>

      {/* ── Submitted records table ── */}
      {submitted.length > 0 && (
        <SubmittedCard>
          <SubmittedHead>
            <SubmittedTitle>Successfully Submitted</SubmittedTitle>
            <SubmittedSub>{submitted.length} record{submitted.length > 1 ? "s" : ""} saved to API</SubmittedSub>
          </SubmittedHead>
          <SubmittedTable>
            <thead>
              <tr>
                <STh>Patient Name</STh>
                <STh>Age</STh>
                <STh>Disease</STh>
                <STh>Doctor</STh>
                <STh>Submitted At</STh>
              </tr>
            </thead>
            <tbody>
              {submitted.map((r, i) => (
                <STr key={i}>
                  <STd>{r.name}</STd>
                  <STd>{r.age}</STd>
                  <STd>{r.disease}</STd>
                  <STd style={{ color: "#64748b" }}>{r.doctor}</STd>
                  <STd>{r.submittedAt}</STd>
                </STr>
              ))}
            </tbody>
          </SubmittedTable>
        </SubmittedCard>
      )}

      {/* ── Offline queue ── */}
      {offlineQueue.length > 0 && (
        <QueueCard>
          <QueueTitle>
            Offline Queue <span className="count">{offlineQueue.length}</span>
          </QueueTitle>
          {offlineQueue.map((item, i) => (
            <QueueItem key={i}>
              <span>{item.name} — {item.disease} — {item.doctor}</span>
              <span className="time">{new Date(item.queuedAt).toLocaleTimeString()}</span>
            </QueueItem>
          ))}
        </QueueCard>
      )}
    </Wrap>
  );
}