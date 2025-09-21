/**
 * SystemStatusPanel - Shows the Hunter's current stats and metrics
 * The right-side panel that displays critical trading information
 */
import React from 'react';
import { SystemPanel } from './index.js';
import AnimatedNumber from './AnimatedNumber.jsx';
import './SystemStatusPanel.css';

const SystemStatusPanel = ({ 
  currentBalance = 10000,
  initialBalance = 10000,
  totalTrades = 0,
  winRate = 0,
  totalPnL = 0 
}) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`;
  };

  const getPowerLevelClass = () => {
    if (currentBalance > initialBalance) return 'glow-text-positive';
    if (currentBalance < initialBalance) return 'glow-text-negative';
    return 'glow-text-gold';
  };

  const getPnLClass = () => {
    if (totalPnL > 0) return 'glow-text-positive';
    if (totalPnL < 0) return 'glow-text-negative';
    return '';
  };

  return (
    <div className="system-status-container">
      <SystemPanel title="SYSTEM STATUS" className="status-panel">
        <div className="status-grid">
          <div className="status-item primary">
            <label className="status-label">CURRENT POWER</label>
            <div className={`status-value large monospace ${getPowerLevelClass()}`}>
              <AnimatedNumber 
                value={currentBalance}
                formatFn={formatCurrency}
                duration={1500}
              />
            </div>
          </div>
          
          <div className="status-item">
            <label className="status-label">TOTAL EXP GAINED</label>
            <div className={`status-value monospace ${getPnLClass()}`}>
              <AnimatedNumber 
                value={totalPnL}
                formatFn={(val) => `${val >= 0 ? '+' : ''}${formatCurrency(val)}`}
                duration={1200}
              />
            </div>
          </div>
          
          <div className="status-item">
            <label className="status-label">DUNGEON CLEAR RATE</label>
            <div className="status-value monospace">
              {formatPercentage(winRate)}
            </div>
          </div>
          
          <div className="status-item">
            <label className="status-label">RAIDS LOGGED</label>
            <div className="status-value monospace">
              {totalTrades}
            </div>
          </div>
        </div>
      </SystemPanel>
      
      <SystemPanel title="POWER METRICS" className="metrics-panel">
        <div className="metrics-grid">
          <div className="metric-row">
            <span className="metric-label">POWER GAIN:</span>
            <span className={`metric-value monospace ${getPnLClass()}`}>
              {((currentBalance - initialBalance) / initialBalance * 100).toFixed(2)}%
            </span>
          </div>
          
          <div className="metric-row">
            <span className="metric-label">AVG RAID VALUE:</span>
            <span className="metric-value monospace">
              {totalTrades > 0 ? formatCurrency(totalPnL / totalTrades) : '$0.00'}
            </span>
          </div>
          
          <div className="metric-row">
            <span className="metric-label">POWER FACTOR:</span>
            <span className="metric-value monospace">
              {(currentBalance / initialBalance).toFixed(2)}x
            </span>
          </div>
        </div>
      </SystemPanel>
    </div>
  );
};

export default SystemStatusPanel;