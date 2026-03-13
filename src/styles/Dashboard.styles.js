import styled, { createGlobalStyle, keyframes } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #171616;
    color: #0f172a;
    min-height: 100vh;
  } 
    

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
`;

// ── Shell ─────────────────────────────────────────────────────────────────────   #f8fafc;
export const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;
// ── Top Bar ───────────────────────────────────────────────────────────────────#ffffff;
export const TopBar = styled.header`
  background: #0e0e0e;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  padding: 0 28px;
  gap: 16px;
  height: 56px;
`;

export const Brand = styled.div`
  font-size: 16px;
  font-weight: 800;
  color: #3b82f6;
  letter-spacing: -0.5px;
`;

export const TopDivider = styled.div`
  width: 1px;
  height: 18px;
  background: #1e293b;
`;

export const TopTitle = styled.div`
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
`;

export const TopSpacer = styled.div`flex: 1;`;

export const NetPill = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: 20px;
  background: ${({ $on }) => $on ? "rgba(22,163,74,0.15)" : "rgba(220,38,38,0.15)"};
  color:       ${({ $on }) => $on ? "#4ade80" : "#f87171"};
  border: 1px solid ${({ $on }) => $on ? "rgba(74,222,128,0.25)" : "rgba(248,113,113,0.25)"};

  .dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: currentColor;
  }
`;

export const QueuedBadge = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #fbbf24;
  background: rgba(251,191,36,0.1);
  border: 1px solid rgba(251,191,36,0.25);
  padding: 3px 10px;
  border-radius: 12px;
`;

// ── Sidebar ───────────────────────────────────────────────────────────────────
export const NavButton = styled.button`
  padding: 6px 14px;
  border-radius: 6px;
  border: 1px solid ${({ $active }) => $active ? "#2563eb" : "#e2e8f0"};
  background: ${({ $active }) => $active ? "#2563eb" : "#ffffff"};
  color: ${({ $active }) => $active ? "#ffffff" : "#475569"};
  font-size: 13px;
  font-weight: 600;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    background: ${({ $active }) => $active ? "#1d4ed8" : "#f1f5f9"};
  }
`;
// ── Main content ──────────────────────────────────────────────────────────────
export const Main = styled.main`
  background: #080808;
  flex: 1;
  overflow-y: auto;
`;

export const Page = styled.div`
  max-width: 1060px;
  margin: 0 auto;
  padding: 28px 28px;
`;