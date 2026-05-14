import React from 'react';

export const Button = ({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", 
  className = "", 
  disabled = false 
}) => {
  // index.css-д тодорхойлсон .btn, .btn-primary, .btn-secondary классуудыг ашиглана
  const buttonClass = `btn btn-${variant} ${className}`;

  return (
    <button
      type={type}
      onClick={onClick}
      className={buttonClass}
      disabled={disabled}
    >
      {children}
    </button>
  );
};