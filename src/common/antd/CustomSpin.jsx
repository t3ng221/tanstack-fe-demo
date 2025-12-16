import { Spin } from 'antd';
import PropTypes from 'prop-types';

/**
 * Custom Spin wrapper with consistent styling
 */
export const CustomSpin = ({ 
  tip = 'Loading...',
  size = 'default',
  fullscreen = false,
  children,
  ...props 
}) => {
  if (fullscreen) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '400px',
        ...props.style 
      }}>
        <Spin size={size} tip={tip} {...props} />
      </div>
    );
  }

  return (
    <Spin size={size} tip={tip} {...props}>
      {children}
    </Spin>
  );
};

CustomSpin.propTypes = {
  tip: PropTypes.string,
  size: PropTypes.oneOf(['small', 'default', 'large']),
  fullscreen: PropTypes.bool,
  children: PropTypes.node,
  style: PropTypes.object
};

export default CustomSpin;
