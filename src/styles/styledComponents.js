import { Layout } from 'antd';
import styled, { keyframes } from 'styled-components';

// Keyframes
export const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// UIComponents styled components
export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  background: linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%);
  border-radius: 16px;
  border: 2px solid #bfdbfe;
`;

export const Spinner = styled.div`
  animation: ${spin} 1s linear infinite;
  border-radius: 50%;
  height: 64px;
  width: 64px;
  border: 4px solid #bfdbfe;
  border-top-color: #2563eb;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
`;

export const LoadingText = styled.p`
  margin-top: 16px;
  color: #2563eb;
  font-weight: 600;
`;

export const ErrorContainer = styled.div`
  background: linear-gradient(90deg, #fef2f2 0%, #fee2e2 100%);
  border: 2px solid #fca5a5;
  color: #991b1b;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
`;

export const ErrorTitle = styled.p`
  font-weight: bold;
  font-size: 1.125rem;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    font-size: 1.5rem;
  }
`;

export const ErrorText = styled.p`
  font-size: 0.875rem;
  font-weight: 500;
  padding-left: 32px;
  margin: 0;
`;

export const StatusBadgeStyled = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: bold;
  border: 2px solid;

  ${props => {
    const colors = {
      loading: `
        background: linear-gradient(90deg, #fef3c7 0%, #fde68a 100%);
        color: #78350f;
        border-color: #fbbf24;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      `,
      success: `
        background: linear-gradient(90deg, #d1fae5 0%, #a7f3d0 100%);
        color: #065f46;
        border-color: #34d399;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      `,
      error: `
        background: linear-gradient(90deg, #fee2e2 0%, #fecaca 100%);
        color: #7f1d1d;
        border-color: #f87171;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      `,
      idle: `
        background: linear-gradient(90deg, #f3f4f6 0%, #e5e7eb 100%);
        color: #1f2937;
        border-color: #9ca3af;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      `,
    };
    return colors[props.$status] || colors.idle;
  }}
`;

export const CardStyled = styled.div`
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  }
`;

export const ButtonStyled = styled.button`
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: bold;
  transition: all 0.2s;
  transform: scale(1);
  cursor: pointer;
  border: 2px solid;

  ${props => {
    const variants = {
      primary: `
        background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
        color: white;
        border-color: #2563eb;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

        &:hover:not(:disabled) {
          background: linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
      `,
      secondary: `
        background: linear-gradient(90deg, #e5e7eb 0%, #d1d5db 100%);
        color: #1f2937;
        border-color: #9ca3af;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);

        &:hover:not(:disabled) {
          background: linear-gradient(90deg, #d1d5db 0%, #9ca3af 100%);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }
      `,
      danger: `
        background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%);
        color: white;
        border-color: #dc2626;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

        &:hover:not(:disabled) {
          background: linear-gradient(90deg, #dc2626 0%, #b91c1c 100%);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
      `,
      success: `
        background: linear-gradient(90deg, #10b981 0%, #059669 100%);
        color: white;
        border-color: #059669;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

        &:hover:not(:disabled) {
          background: linear-gradient(90deg, #059669 0%, #047857 100%);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
      `,
    };
    return variants[props.$variant] || variants.primary;
  }}

  &:hover:not(:disabled) {
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const InfoBoxStyled = styled.div`
  border: 2px solid;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;

  ${props => {
    const types = {
      info: `
        background: linear-gradient(90deg, #eff6ff 0%, #dbeafe 100%);
        border-color: #93c5fd;
        color: #1e3a8a;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      `,
      warning: `
        background: linear-gradient(90deg, #fefce8 0%, #fef9c3 100%);
        border-color: #fde047;
        color: #713f12;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      `,
      success: `
        background: linear-gradient(90deg, #f0fdf4 0%, #dcfce7 100%);
        border-color: #86efac;
        color: #14532d;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      `,
      tip: `
        background: linear-gradient(90deg, #faf5ff 0%, #f3e8ff 100%);
        border-color: #d8b4fe;
        color: #581c87;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      `,
    };
    return types[props.$type] || types.info;
  }}
`;

export const InfoBoxContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;

  span {
    font-size: 1.875rem;
  }

  div {
    flex: 1;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.6;
  }
`;

// BestPracticesDemo styled components
export const GridContainer = styled.div`
  display: grid;
  gap: 32px;
  margin-bottom: 32px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ComparisonCard = styled.div`
  background: ${props => props.gradient};
  border: 3px solid ${props => props.borderColor};
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
`;

export const IconLarge = styled.span`
  font-size: 3rem;
`;

export const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => props.color};
  margin: 0;
`;

export const CardSubtitle = styled.p`
  font-size: 1rem;
  color: ${props => props.color};
  font-weight: 600;
  margin: 0;
`;

export const ContentSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const WhiteBox = styled.div`
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 2px solid ${props => props.borderColor};
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
`;

export const BoxTitle = styled.div`
  font-weight: bold;
  color: #111827;
  margin-bottom: 12px;
  font-size: 1.125rem;
`;

export const StyledList = styled.ul`
  font-size: 1rem;
  color: #1f2937;
  font-weight: 500;
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    margin-bottom: 8px;
  }
`;

export const CodeBox = styled.div`
  background: ${props => props.bgColor};
  color: ${props => props.textColor};
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  border: 2px solid ${props => props.borderColor};
`;

export const CodeTitle = styled.div`
  font-weight: bold;
  margin-bottom: 12px;
  font-size: 1.125rem;
`;

// DemoSection styled components
export const SectionContainer = styled.div`
  background: linear-gradient(135deg, #f9fafb 0%, #ffffff 100%);
  border-radius: 16px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  padding: 32px;
  margin-bottom: 24px;
  border: 1px solid #e5e7eb;
`;

export const Header = styled.div`
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid #e5e7eb;
`;

export const Title = styled.h2`
  font-size: 1.875rem;
  font-weight: bold;
  color: #111827;
  margin-bottom: 8px;
`;

export const Description = styled.p`
  font-size: 1.125rem;
  color: #4b5563;
`;

export const Content = styled.div`
  margin-bottom: 24px;
`;

export const CodeContainer = styled.div`
  margin-top: 24px;
`;

export const ShowCodeButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #1f2937;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.875rem;
  transition: background-color 0.2s;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: none;
  cursor: pointer;

  &:hover {
    background-color: #111827;
  }
`;

export const CodeBlock = styled.pre`
  margin-top: 12px;
  background-color: #111827;
  color: #4ade80;
  padding: 20px;
  border-radius: 12px;
  overflow-x: auto;
  font-size: 0.875rem;
  border: 2px solid #374151;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
`;

// Navigation styled components
export const NavContainer = styled.nav`
  background: linear-gradient(90deg, #2563eb 0%, #9333ea 50%, #ec4899 100%);
  color: white;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: sticky;
  top: 0;
  z-index: 50;
`;

export const ContentWrapper = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 32px 24px;
`;

export const NavHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

export const NavTitle = styled.h1`
  font-size: 2.25rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
`;

export const TitleIcon = styled.span`
  font-size: 3rem;
`;

export const TitleTextFull = styled.span`
  display: none;
  
  @media (min-width: 768px) {
    display: inline;
  }
`;

export const TitleTextShort = styled.span`
  display: inline;
  
  @media (min-width: 768px) {
    display: none;
  }
`;

export const Badge = styled.div`
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  padding: 8px 16px;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid rgba(255, 255, 255, 0.3);
`;

export const TabButtonsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

export const StyledTabButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  font-weight: 600;
  transition: all 0.2s;
  transform: scale(${props => props.$isActive ? '1.05' : '1'});
  background: ${props => props.$isActive ? 'white' : 'rgba(255, 255, 255, 0.1)'};
  color: ${props => props.$isActive ? '#2563eb' : 'white'};
  box-shadow: ${props => props.$isActive ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' : 'none'};
  border: 2px solid ${props => props.$isActive ? '#93c5fd' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 12px;
  backdrop-filter: blur(8px);
  cursor: pointer;

  &:hover {
    background: ${props => props.$isActive ? 'white' : 'rgba(255, 255, 255, 0.2)'};
    transform: scale(1.05);
  }

  span:first-child {
    font-size: 1.5rem;
  }

  span:last-child {
    display: none;

    @media (min-width: 640px) {
      display: inline;
    }
  }
`;

// BestPracticesDemo additional styled components
export const CodePre = styled.pre`
  font-size: 0.875rem;
  overflow-x: auto;
  margin: 0;
`;

export const CombinedPowerCard = styled.div`
  background: linear-gradient(90deg, #d1fae5 0%, #99f6e4 50%, #a5f3fc 100%);
  border: 3px solid #34d399;
  border-radius: 16px;
  padding: 32px;
  margin-bottom: 32px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

export const DecisionTreeCard = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border: 3px solid #9ca3af;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
`;

export const DecisionTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  color: #111827;
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const DecisionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const DecisionItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px;
  background: ${props => props.gradient};
  border-left: 4px solid ${props => props.borderColor};
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
`;

export const DecisionIcon = styled.span`
  font-size: 1.875rem;
  flex-shrink: 0;
`;

export const DecisionContent = styled.div`
  flex: 1;
`;

export const DecisionQuestion = styled.div`
  font-weight: bold;
  color: #111827;
  margin-bottom: 8px;
  font-size: 1.125rem;
`;

export const DecisionAnswer = styled.div`
  font-size: 1rem;
  color: #1f2937;
  font-weight: 500;
`;

export const Highlight = styled.span`
  font-weight: bold;
  color: ${props => props.color};
  background: ${props => props.bg};
  padding: 2px 8px;
  border-radius: 4px;
`;

export const TakeawaysGrid = styled.div`
  margin-top: 32px;
  display: grid;
  gap: 24px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const TakeawayCard = styled.div`
  background: ${props => props.gradient};
  color: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  text-align: center;
  transform: scale(1);
  transition: transform 0.3s;
  border: 3px solid ${props => props.borderColor};

  &:hover {
    transform: scale(1.05);
  }
`;

export const TakeawayIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 12px;
`;

export const TakeawayTitle = styled.div`
  font-weight: bold;
  margin-bottom: 8px;
  font-size: 1.25rem;
`;

export const TakeawayDescription = styled.div`
  font-size: 1rem;
  opacity: 0.95;
`;

// App styled components
export const StyledLayout = styled(Layout)`
  min-height: 100vh;
`;
