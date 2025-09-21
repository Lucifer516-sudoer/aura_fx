/**
 * SystemInput - Input fields for the System interface
 * Thematic input styling that fits the Solo Leveling aesthetic
 */
import React from 'react';
import './SystemInput.css';

const SystemInput = ({ 
  label,
  placeholder,
  error,
  required = false,
  className = '',
  type = 'text',
  ...props 
}) => {
  const inputClasses = [
    'system-input',
    error ? 'system-input--error' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="system-input-wrapper">
      {label && (
        <label className="system-input-label">
          {label}
          {required && <span className="required-indicator">*</span>}
        </label>
      )}
      <input 
        className={inputClasses}
        type={type}
        placeholder={placeholder}
        {...props}
      />
      {error && (
        <span className="system-input-error">{error}</span>
      )}
    </div>
  );
};

export default SystemInput;