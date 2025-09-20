import React from 'react';

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  padding = 'lg',
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg transition-all duration-250';
  
  const variants = {
    default: 'shadow-card',
    outlined: 'border border-gray-200',
  };
  
  const paddings = {
    none: '',
    sm: 'p-sm',
    md: 'p-md',
    lg: 'p-lg',
    xl: 'p-xl',
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${paddings[padding]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;