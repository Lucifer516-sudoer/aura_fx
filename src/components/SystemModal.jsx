/**
 * SystemModal - Modal dialogs with the System's materialization effect
 * The modal appears with the signature line-expansion animation
 */
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './SystemModal.css';

const SystemModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children,
  size = 'medium',
  closeOnBackdrop = true,
  className = ''
}) => {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && closeOnBackdrop) {
      onClose();
    }
  };

  const modalClasses = [
    'system-modal',
    `system-modal--${size}`,
    className
  ].filter(Boolean).join(' ');

  return createPortal(
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className={modalClasses}>
        <div className="system-modal-header">
          {title && (
            <h2 className="system-modal-title">[{title}]</h2>
          )}
          <button 
            className="system-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>
        <hr className="system-separator" />
        <div className="system-modal-content">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SystemModal;