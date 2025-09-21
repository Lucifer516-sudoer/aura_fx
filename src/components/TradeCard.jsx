/**
 * TradeCard - Individual trade display with screenshot and hover effects
 * Represents a single raid/dungeon entry in the Monarch's Archive
 */
import React, { useState } from 'react';
import { SystemButton } from './index.js';
import './TradeCard.css';

const TradeCard = ({ 
  trade, 
  onDelete, 
  onEdit, 
  onView 
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: '2-digit'
    });
  };

  const getPnLClass = () => {
    if (!trade.pnl) return '';
    return trade.pnl > 0 ? 'glow-text-positive' : 'glow-text-negative';
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="trade-card glow-border" onClick={() => onView && onView(trade)}>
      <div className="trade-card-header">
        <div className="trade-info">
          <span className="trade-pair">{trade.pair || 'Unknown Pair'}</span>
          <span className="trade-date">{formatDate(trade.date)}</span>
        </div>
        <div className="trade-controls">
          {onEdit && (
            <button 
              className="control-button edit-button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(trade);
              }}
              title="Edit Trade"
            >
              ✎
            </button>
          )}
          {onDelete && (
            <button 
              className="control-button delete-button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(trade.id);
              }}
              title="Delete Trade"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="trade-screenshot-container">
        {trade.screenshot ? (
          <>
            <div className="screenshot-overlay"></div>
            <img
              src={trade.screenshot}
              alt={`Trade ${trade.pair}`}
              className={`trade-screenshot ${imageLoaded ? 'loaded' : ''}`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
            {imageError && (
              <div className="screenshot-error">
                <span>⚠ Image Failed to Load</span>
              </div>
            )}
          </>
        ) : (
          <div className="screenshot-placeholder">
            <span className="placeholder-icon">📊</span>
            <span className="placeholder-text">[NO PROOF OF CONQUEST]</span>
          </div>
        )}
      </div>

      <div className="trade-details">
        <div className="pnl-container">
          <span className="pnl-label">P/L:</span>
          <span className={`pnl-value monospace ${getPnLClass()}`}>
            {trade.pnl >= 0 ? '+' : ''}{formatCurrency(trade.pnl || 0)}
          </span>
        </div>
        
        {trade.notes && (
          <div className="trade-notes">
            <span className="notes-preview">{trade.notes.substring(0, 60)}...</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradeCard;