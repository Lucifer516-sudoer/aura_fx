/**
 * SystemButton - The interactive element of the System
 * Provides the tactical feedback required for Hunter interactions
 */
import React from 'react';
import './SystemButton.css';

const SystemButton = ({ 
  children, 
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  type = 'button',
  ...props 
}) => {
  const buttonClasses = [
    'system-button',
    `system-button--${variant}`,
    `system-button--${size}`,
    disabled || loading ? 'system-button--disabled' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button 
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
      {...props}
    >
      {loading ? (
        <span className="system-button-loading">
          <span className="loading-dots">•••</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
};

export default SystemButton;