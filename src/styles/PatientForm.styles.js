import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity:0; transform:translateY(8px); }
  to   { opacity:1; transform:translateY(0); }
`;

export const Wrap = styled.div`
  padding: 28px;
  animation: ${fadeUp} 0.25s ease;
  max-width: 1060px;
  margin: 0 auto;
  background: #f8fafc;
`;

export const PageTitle = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.3px;
`;

export const PageSub = styled.div`
  font-size: 13px;
  color: #64748b;
  margin-top: 3px;
  margin-bottom: 22px;
`;

export const MiniStats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
  margin-bottom: 24px;
`;

export const MiniCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
`;

export const MiniLabel = styled.div`
  font-size: 10px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 10px;
`;

export const MiniValue = styled.div`
  font-size: 28px;
  font-weight: 800;
  color: ${({ $c }) => $c || "#0f172a"};
  line-height: 1;
  margin-bottom: 4px;
`;

export const MiniNote = styled.div`
  font-size: 11px;
  color: #64748b;
`;

export const FormCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 16px;
  box-shadow: 0 3px 8px rgba(0,0,0,0.04);
`;

export const FormCardHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid #e2e8f0;
`;

export const FormCardTitle = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
`;

export const OnlinePill = styled.div`
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${({ $on }) => $on ? "rgba(22,163,74,0.12)" : "rgba(220,38,38,0.12)"};
  color: ${({ $on }) => $on ? "#16a34a" : "#dc2626"};
  border: 1px solid ${({ $on }) => $on ? "rgba(22,163,74,0.2)" : "rgba(220,38,38,0.2)"};
  .dot { width:6px; height:6px; border-radius:50%; background:currentColor; }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
`;

export const FormGrid3 = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
  margin-bottom: 20px;
`;

export const Field = styled.div`
  display:flex;
  flex-direction:column;
  gap:6px;
`;

export const Label = styled.label`
  font-size: 10px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.6px;
`;

export const Input = styled.input`
  padding: 10px 14px;
  border: 1.5px solid ${({ $err }) => $err ? "#ef4444" : "#e2e8f0"};
  border-radius: 8px;
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  color: #0f172a;
  background: #ffffff;
  outline: none;
  transition: border-color 0.12s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

export const Textarea = styled.textarea`
  padding: 10px 14px;
  border: 1.5px solid ${({ $err }) => $err ? "#ef4444" : "#e2e8f0"};
  border-radius: 8px;
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  color: #0f172a;
  background: #ffffff;
  outline: none;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.12s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
  }

  &::placeholder {
    color: #94a3b8;
  }
`;

export const Select = styled.select`
  padding: 10px 14px;
  border: 1.5px solid ${({ $err }) => $err ? "#ef4444" : "#e2e8f0"};
  border-radius: 8px;
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  color: #0f172a;
  background: #ffffff;
  outline: none;
  cursor: pointer;
  transition: border-color 0.12s;

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
  }

  option {
    color: #0f172a;
    background: #ffffff;
  }
`;

export const FieldErr = styled.div`
  font-size:11px;
  color:#ef4444;
`;

export const FormFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 4px;
`;

export const FootNote = styled.div`
  font-size: 11px;
  color: #64748b;
  font-family: 'DM Mono', monospace;
`;

export const BtnRow = styled.div`
  display:flex;
  gap:10px;
`;

export const SubmitBtn = styled.button`
  padding: 10px 26px;
  background: ${({ disabled }) => disabled ? "#e2e8f0" : "#2563eb"};
  color: ${({ disabled }) => disabled ? "#64748b" : "#fff"};
  border: 1px solid ${({ disabled }) => disabled ? "#e2e8f0" : "#2563eb"};
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: ${({ disabled }) => disabled ? "not-allowed" : "pointer"};
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.15s;

  &:hover:not(:disabled) {
    background: #1d4ed8;
  }
`;

export const ClearBtn = styled.button`
  padding: 10px 20px;
  background: transparent;
  color: #64748b;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 13px;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;

  &:hover {
    background: #f1f5f9;
    color: #334155;
  }
`;

export const Spinner = styled.div`
  width:14px;
  height:14px;
  border: 2px solid rgba(0,0,0,0.15);
  border-top-color:#2563eb;
  border-radius:50%;
  animation: spin 0.7s linear infinite;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export const Toast = styled.div`
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ $t }) =>
    $t==="success" ? "#dcfce7" :
    $t==="queued"  ? "#fef3c7" :
    $t==="error"   ? "#fee2e2" :
    "#dbeafe"};
  color: ${({ $t }) =>
    $t==="success" ? "#16a34a" :
    $t==="queued"  ? "#d97706" :
    $t==="error"   ? "#dc2626" :
    "#2563eb"};
  border: 1px solid ${({ $t }) =>
    $t==="success" ? "#bbf7d0" :
    $t==="queued"  ? "#fde68a" :
    $t==="error"   ? "#fecaca" :
    "#bfdbfe"};
`;

export const SubmittedCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
`;

export const SubmittedHead = styled.div`
  padding: 14px 20px;
  border-bottom: 1px solid #e2e8f0;
`;

export const SubmittedTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: #16a34a;
`;

export const SubmittedSub = styled.div`
  font-size: 11px;
  color: #64748b;
  font-family: 'DM Mono', monospace;
  margin-top: 2px;
`;

export const SubmittedTable = styled.table`
  width:100%;
  border-collapse:collapse;
`;

export const STh = styled.th`
  padding: 9px 18px;
  text-align: left;
  font-size: 10px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  background: #f1f5f9;
  border-bottom: 1px solid #e2e8f0;
`;

export const STr = styled.tr`
  border-bottom: 1px solid #e2e8f0;
  &:last-child { border-bottom: none; }
`;

export const STd = styled.td`
  padding: 12px 18px;
  font-size: 13px;
  color: #334155;
`;

export const QueueCard = styled.div`
  background: #fff7ed;
  border: 1px solid #fed7aa;
  border-radius: 12px;
  padding: 18px 22px;
  margin-top: 16px;
`;

export const QueueTitle = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: #ea580c;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;

  .count {
    background: #ffedd5;
    color: #ea580c;
    padding: 1px 8px;
    border-radius: 10px;
    font-size: 11px;
  }
`;

export const QueueItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 0;
  border-bottom: 1px solid #fed7aa;
  font-size: 13px;
  color: #334155;

  &:last-child {
    border-bottom: none;
  }

  .time {
    font-size: 11px;
    color: #64748b;
    font-family: 'DM Mono', monospace;
  }
`;