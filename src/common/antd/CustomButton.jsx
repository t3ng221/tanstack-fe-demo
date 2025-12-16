import { Button } from 'antd';
import PropTypes from 'prop-types';

/**
 * Custom Button wrapper with consistent styling
 */
export const CustomButton = ({ 
  children, 
  variant = 'primary', 
  gradient = false,
  ...props 
}) => {
  const getButtonStyle = () => {
    if (gradient && variant === 'primary') {
      return {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        border: 'none',
        ...props.style
      };
    }
    return props.style;
  };

  return (
    <Button 
      type={variant}
      style={getButtonStyle()}
      {...props}
    >
      {children}
    </Button>
  );
};

CustomButton.propTypes = {
  children: PropTypes.node,
  variant: PropTypes.oneOf(['primary', 'default', 'dashed', 'text', 'link']),
  gradient: PropTypes.bool,
  style: PropTypes.object
};

export default CustomButton;
