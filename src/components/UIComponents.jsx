import {
  ButtonStyled,
  CardStyled,
  InfoBoxContent,
  InfoBoxStyled,
  StatusBadgeStyled
} from '../styles/styledComponents';




export const StatusBadge = ({ status, label }) => (
  <StatusBadgeStyled $status={status}>
    {label || status}
  </StatusBadgeStyled>
);

export const Card = ({ children, className = '' }) => (
  <CardStyled className={className}>
    {children}
  </CardStyled>
);

export const Button = ({ 
  children, 
  onClick, 
  type,
  variant = 'primary', 
  disabled = false,
  className = ''
}) => (
  <ButtonStyled
    type={type}
    onClick={onClick}
    disabled={disabled}
    $variant={variant}
    className={className}
  >
    {children}
  </ButtonStyled>
);

export const InfoBox = ({ type = 'info', children }) => {
  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    success: '✅',
    tip: '💡',
  };

  return (
    <InfoBoxStyled $type={type}>
      <InfoBoxContent>
        <span>{icons[type]}</span>
        <div>{children}</div>
      </InfoBoxContent>
    </InfoBoxStyled>
  );
};
