import styled, { keyframes } from "styled-components";

const slideDown = keyframes`
  from { opacity:0; transform:translateY(-8px); }
  to   { opacity:1; transform:translateY(0); }
`;
// #fff;
export const Panel = styled.div`
  background:   #171616;
  border: 1px solid #233247;
  border-radius: 12px;
  padding: 24px;
  margin-top: 16px;
  animation: ${slideDown} 0.2s ease;
  box-shadow: 0 4px 16px rgba(0,0,0,0.06);
`;

export const PanelTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f1f5f9;
`;

export const PatientName = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
`;

export const PatientSub = styled.div`
  font-size: 12px;
  color: #94a3b8;
  font-family: 'DM Mono', monospace;
  margin-top: 3px;
`;

export const CloseBtn = styled.button`
  padding: 5px 12px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 12px;
  color: #64748b;
  cursor: pointer;
  &:hover { background: #f8fafc; border-color: #cbd5e1; }
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
`;

export const Item = styled.div``;

export const ILabel = styled.div`
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 4px;
`;

export const IValue = styled.div`
  font-size: 13px;
  color: #0f172a;
  font-weight: 500;
`;

export const Notes = styled.div`
  margin-top: 18px;
  padding: 14px 16px;
  background: #f8fafc;
  border-radius: 8px;
  font-size: 12px;
  color: #475569;
  line-height: 1.7;
  border-left: 3px solid #1e40af;
`;

export const NotesLabel = styled.div`
  font-size: 10px;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 6px;
`;

export const LoadRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 0;
  color: #64748b;
  font-size: 13px;
`;

export const Spin = styled.div`
  width: 16px; height: 16px;
  border: 2px solid #e2e8f0;
  border-top-color: #1e40af;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;