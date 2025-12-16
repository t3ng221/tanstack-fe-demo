import { Card } from 'antd';
import PropTypes from 'prop-types';

/**
 * Custom Card wrapper with consistent styling
 */
export const CustomCard = ({ 
  children, 
  hoverable = false,
  bordered = true,
  ...props 
}) => {
  return (
    <Card 
      hoverable={hoverable}
      bordered={bordered}
      {...props}
    >
      {children}
    </Card>
  );
};

CustomCard.propTypes = {
  children: PropTypes.node,
  hoverable: PropTypes.bool,
  bordered: PropTypes.bool
};

export default CustomCard;
