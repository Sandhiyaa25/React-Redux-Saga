import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from { opacity:0; transform:translateY(10px); }
  to   { opacity:1; transform:translateY(0); }
`;
const shimmer = keyframes`
  0%   { background-position:-600px 0; }
  100% { background-position: 600px 0; }
`;

// ── Stat Cards ────────────────────────────────────────────────────────────────
export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
`;

export const StatCard = styled.div`
  background: #171616 ;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px 22px;
  animation: ${fadeUp} 0.3s ease both;
  animation-delay: ${({ $d }) => $d || "0ms"};
`;

export const StatLabel = styled.div`
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 10px;
`;

export const StatValue = styled.div`
  font-size: 28px;
  font-weight: 800;
  color: ${({ $c }) => $c || "#0f172a"};
  line-height: 1;
  margin-bottom: 5px;
`;

export const StatNote = styled.div`
  font-size: 11px;
  color: #94a3b8;
`;

// ── Main Card ─────────────────────────────────────────────────────────────────
export const Card = styled.div`
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  animation: ${fadeUp} 0.3s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
`;

export const CardHead = styled.div`
  padding: 18px 24px;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardTitle = styled.div`
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
`;

export const CardMeta = styled.div`
  font-size: 11px;
  color: #94a3b8;
  margin-top: 3px;
  font-family: 'DM Mono', monospace;
`;

export const RegBtn = styled.button`
  padding: 9px 20px;
  background: #1e40af;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: -0.2px;
  transition: all 0.15s;
  &:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(30,64,175,0.3); }
`;

// ── Table ─────────────────────────────────────────────────────────────────────
export const Table = styled.table`width:100%; border-collapse:collapse;`;

export const Th = styled.th`
  padding: 10px 20px;
  text-align: left;
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  border-bottom: 1px solid #f1f5f9;
  background: #fafbfc;
`;

export const Tr = styled.tr`
  border-bottom: 1px solid #f8fafc;
  cursor: pointer;
  transition: background 0.1s;
  background: ${({ $selected }) => $selected ? "#eff6ff" : "transparent"};
  &:hover { background: ${({ $selected }) => $selected ? "#dbeafe" : "#f8fafc"}; }
  &:last-child { border-bottom: none; }
`;

export const Td = styled.td`
  padding: 13px 20px;
  font-size: 13px;
  color: #0f172a;
`;

export const TdGray = styled(Td)`color: #64748b; font-size: 12px;`;

export const Badge = styled.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  background: ${({ $s }) =>
    $s === "Critical" || $s === "Serious" ? "#fef2f2" :
    $s === "Stable"                        ? "#f0fdf4" :
    $s === "Recovering"                    ? "#f0fdfa" :
    $s === "Under Observation"             ? "#fffbeb" :
    $s === "Admitted"                      ? "#eff6ff" :
    $s === "Outpatient"                    ? "#faf5ff" : "#f8fafc"};
  color: ${({ $s }) =>
    $s === "Critical" || $s === "Serious" ? "#dc2626" :
    $s === "Stable"                        ? "#16a34a" :
    $s === "Recovering"                    ? "#0d9488" :
    $s === "Under Observation"             ? "#d97706" :
    $s === "Admitted"                      ? "#1e40af" :
    $s === "Outpatient"                    ? "#7c3aed" : "#64748b"};
`;

export const ViewBtn = styled.button`
  padding: 5px 13px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  color: #475569;
  cursor: pointer;
  transition: all 0.12s;
  &:hover { border-color: #1e40af; color: #1e40af; background: #eff6ff; }
`;

// ── Pagination ────────────────────────────────────────────────────────────────
export const PagRow = styled.div`
  padding: 14px 24px;
  border-top: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fafbfc;
`;

export const PagInfo = styled.div`
  font-size: 12px;
  color: #94a3b8;
  font-family: 'DM Mono', monospace;
`;

export const PagBtns = styled.div`display:flex; gap:6px; align-items:center;`;

export const PagBtn = styled.button`
  min-width: 34px;
  height: 34px;
  padding: 0 10px;
  border-radius: 7px;
  border: 1px solid ${({ $active }) => $active ? "#1e40af" : "#e2e8f0"};
  background: ${({ $active }) => $active ? "#1e40af" : "#fff"};
  color: ${({ $active, disabled }) => disabled ? "#cbd5e1" : $active ? "#fff" : "#475569"};
  font-size: 13px;
  font-weight: ${({ $active }) => $active ? "700" : "500"};
  cursor: ${({ disabled }) => disabled ? "not-allowed" : "pointer"};
  transition: all 0.12s;
  &:hover:not(:disabled) {
    border-color: #1e40af;
    color: ${({ $active }) => $active ? "#fff" : "#1e40af"};
    background: ${({ $active }) => $active ? "#1e40af" : "#eff6ff"};
  }
`;

// ── Skeleton ──────────────────────────────────────────────────────────────────
const skBase = `linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%)`;

export const SkCell = styled.td`padding:13px 20px;`;
export const SkBar  = styled.div`
  height: ${({ $h }) => $h || "13px"};
  width:  ${({ $w }) => $w || "100%"};
  border-radius: 4px;
  background: ${skBase};
  background-size: 600px 100%;
  animation: ${shimmer} 1.3s ease infinite;
`;

// ── Error ─────────────────────────────────────────────────────────────────────
export const ErrBox = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 14px 20px;
  color: #dc2626;
  font-size: 13px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const RetryBtn = styled.button`
  padding: 5px 14px;
  background: #fff;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  color: #dc2626;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  &:hover { background: #fef2f2; }
`;