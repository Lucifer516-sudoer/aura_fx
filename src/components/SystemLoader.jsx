/**
 * SystemLoader - The initial boot screen for the System
 * Creates the feeling of the System materializing
 */
import React from 'react';
import './SystemLoader.css';

const SystemLoader = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="system-loader">
      <div className="loader-content">
        <div className="system-logo">
          <h1 className="logo-title">MONARCH'S GRIMOIRE</h1>
          <p className="logo-subtitle">[INITIALIZING HUNTER INTERFACE]</p>
        </div>
        
        <div className="loading-animation">
          <div className="scan-line"></div>
          <div className="loading-bars">
            {[...Array(8)].map((_, i) => (
              <div 
                key={i} 
                className="loading-bar"
                style={{ animationDelay: `${i * 0.1}s` }}
              ></div>
            ))}
          </div>
        </div>
        
        <div className="system-status">
          <p>CONNECTING TO SYSTEM...</p>
          <p>LOADING HUNTER DATA...</p>
          <p>INTERFACE READY</p>
        </div>
      </div>
    </div>
  );
};

export default SystemLoader;