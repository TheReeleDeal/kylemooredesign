import React from 'react';
import PropTypes from 'prop-types';

const Button = ({ 
  children,
  variant = 'primary',
  size = 'md',
  shape = 'default',
  fullWidth = false,
  disabled = false,
  icon = null,
  iconPosition = 'left',
  className = '',
  ...props
}) => {
  // Base styles for all buttons
  const baseClasses = 'inline-flex items-center justify-center font-body font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2';
  
  // Variant-specific styles
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-primary-dark active:bg-primary-dark disabled:bg-gray-light disabled:text-gray-medium',
    secondary: 'bg-transparent text-primary border border-primary hover:bg-primary hover:text-white active:bg-primary-dark active:border-primary-dark disabled:border-gray-light disabled:text-gray-medium',
    ghost: 'bg-transparent text-black hover:bg-gray-light active:bg-gray-light disabled:text-gray-medium'
  };
  
  // Size-specific styles
  const sizeClasses = {
    sm: 'py-xs px-md text-label-01',
    md: 'py-sm px-lg text-label-01',
    lg: 'py-md px-xl text-body-02'
  };
  
  // Shape-specific styles
  const shapeClasses = {
    default: 'rounded-md', // --radius-md (8px) from design system
    pill: 'rounded-full'   // --radius-full from design system
  };
  
  // Width style
  const widthClass = fullWidth ? 'w-full' : '';
  
  // Icon spacing
  const iconSpacingClass = icon ? (iconPosition === 'left' ? 'space-x-xs' : 'flex-row-reverse space-x-reverse space-x-xs') : '';
  
  return (
    <button 
      className={`
        ${baseClasses} 
        ${variantClasses[variant]} 
        ${sizeClasses[size]} 
        ${shapeClasses[shape]}
        ${widthClass}
        ${iconSpacingClass}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{children}</span>
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'ghost']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  shape: PropTypes.oneOf(['default', 'pill']),
  fullWidth: PropTypes.bool,
  disabled: PropTypes.bool,
  icon: PropTypes.node,
  iconPosition: PropTypes.oneOf(['left', 'right']),
  className: PropTypes.string
};

export default Button;
