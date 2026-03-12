import styled, { keyframes, createGlobalStyle } from "styled-components";

// ─── Global Styles ──────────────────────────────────────────
export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #f0f2f5;
    color: #1a1a2e;
    min-height: 100vh;
  }
`;

// ─── Animations ─────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
`;

const shimmer = keyframes`
  0%   { background-position: -400px 0; }
  100% { background-position: 400px 0; }
`;

// ─── Layout ─────────────────────────────────────────────────
export const PageWrapper = styled.div`
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 24px;
`;

export const Header = styled.header`
  margin-bottom: 40px;
`;

export const Title = styled.h1`
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.5px;
  color: #1a1a2e;
`;

export const Subtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-top: 6px;
  line-height: 1.5;
`;

// ─── Status Badge ───────────────────────────────────────────
export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  padding: 4px 10px;
  border-radius: 20px;
  margin-top: 12px;
  background: ${({ $ready }) => ($ready ? "#dcfce7" : "#fef9c3")};
  color:       ${({ $ready }) => ($ready ? "#16a34a" : "#854d0e")};
  border: 1px solid ${({ $ready }) => ($ready ? "#bbf7d0" : "#fde68a")};

  span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $ready }) => ($ready ? "#16a34a" : "#ca8a04")};
    animation: ${({ $ready }) => ($ready ? "none" : pulse)} 1.2s ease infinite;
  }
`;

// ─── User Card ───────────────────────────────────────────────
export const CardGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
`;

export const UserCard = styled.div`
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  animation: ${fadeUp} 0.35s ease both;
  animation-delay: ${({ $index }) => $index * 60}ms;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }
`;

export const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  flex-shrink: 0;
`;

export const CardInfo = styled.div`
  flex: 1;
`;

export const CardName = styled.div`
  font-size: 15px;
  font-weight: 600;
  color: #111827;
`;

export const CardEmail = styled.div`
  font-size: 13px;
  color: #6b7280;
  margin-top: 2px;
`;

export const CardCompany = styled.div`
  font-size: 12px;
  color: #9ca3af;
  font-family: 'DM Mono', monospace;
  margin-top: 4px;
`;

// ─── Buttons ────────────────────────────────────────────────
export const Button = styled.button`
  padding: 11px 24px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  transition: all 0.2s;
  background: ${({ $variant, disabled }) =>
    disabled          ? "#e5e7eb" :
    $variant === "outline" ? "transparent" :
    "#1a1a2e"};
  color: ${({ $variant, disabled }) =>
    disabled          ? "#9ca3af" :
    $variant === "outline" ? "#1a1a2e" :
    "#ffffff"};
  border: ${({ $variant }) =>
    $variant === "outline" ? "1px solid #d1d5db" : "none"};

  &:hover:not(:disabled) {
    background: ${({ $variant }) =>
      $variant === "outline" ? "#f9fafb" : "#2d2d4e"};
    transform: translateY(-1px);
  }
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
  flex-wrap: wrap;
`;

// ─── Spinner ─────────────────────────────────────────────────
export const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid #e5e7eb;
  border-top-color: #6b7280;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
  display: inline-block;
  margin-right: 8px;
  vertical-align: middle;
`;

// ─── Skeleton Loader ─────────────────────────────────────────
export const SkeletonCard = styled.div`
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const SkeletonCircle = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 400px 100%;
  animation: ${shimmer} 1.2s ease infinite;
  flex-shrink: 0;
`;

export const SkeletonLines = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const SkeletonLine = styled.div`
  height: ${({ $h }) => $h || "14px"};
  width: ${({ $w }) => $w || "100%"};
  border-radius: 6px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 400px 100%;
  animation: ${shimmer} 1.2s ease infinite;
`;

// ─── Error Box ───────────────────────────────────────────────
export const ErrorBox = styled.div`
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  padding: 16px 20px;
  color: #dc2626;
  font-size: 14px;
`;

// ─── Empty State ─────────────────────────────────────────────
export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #9ca3af;
  font-size: 14px;
`;

// ─── Page count label ────────────────────────────────────────
export const PageLabel = styled.div`
  font-size: 12px;
  font-family: 'DM Mono', monospace;
  color: #9ca3af;
  margin-bottom: 16px;
`;

// ─── Slow Network Banner ─────────────────────────────────────
export const SlowNetworkBanner = styled.div`
  background: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 8px;
  padding: 10px 16px;
  color: #92400e;
  font-size: 13px;
  margin-bottom: 20px;
`;

// ─── Search Box ───────────────────────────────────────────────
export const SearchBox = styled.input`
  width: 100%;
  padding: 10px 16px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  outline: none;
  margin-bottom: 20px;
  background: #fff;
  color: #111827;
  transition: border-color 0.2s;

  &:focus {
    border-color: #4f46e5;
  }

  &::placeholder {
    color: #9ca3af;
  }
`;