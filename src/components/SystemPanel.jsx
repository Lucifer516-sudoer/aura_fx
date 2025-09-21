/**
 * SystemPanel - The foundational container component
 * Every piece of UI in the Monarch's Grimoire lives within a System Panel
 */
import React from 'react';
import './SystemPanel.css';

const SystemPanel = ({ 
  children, 
  title, 
  className = '', 
  glowBorder = true,
  ...props 
}) => {
  const panelClasses = [
    'system-panel',
    glowBorder ? 'glow-border' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={panelClasses} {...props}>
      {title && (
        <div className="system-panel-header">
          <h3 className="system-panel-title">[{title}]</h3>
          <hr className="system-separator" />
        </div>
      )}
      <div className="system-panel-content">
        {children}
      </div>
    </div>
  );
};

export default SystemPanel;