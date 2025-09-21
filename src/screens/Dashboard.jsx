/**
 * Dashboard - The Hunter's Overview screen
 * Main dashboard displaying the power level chart and system status
 */
import React from 'react';
import { SystemPanel } from '../components/index.js';
import PowerLevelChart from '../components/PowerLevelChart.jsx';
import SystemStatusPanel from '../components/SystemStatusPanel.jsx';
import HunterAnalytics from '../components/HunterAnalytics.jsx';
import AdvancedCharts from '../components/AdvancedCharts.jsx';
import { SystemButton } from '../components/index.js';
import './Dashboard.css';

const Dashboard = ({ 
  trades = [], 
  hunterProfile, 
  currentBalance,
  onShowBalanceManager,
  onShowPsychologyJournal,
  onShowReportExporter,
  onShowProfileEditor
}) => {
  // Calculate dashboard metrics
  const calculateMetrics = () => {
    if (trades.length === 0) {
      return {
        currentBalance: hunterProfile?.initialBalance || 10000,
        totalPnL: 0,
        winRate: 0,
        totalTrades: 0
      };
    }

    const closedTrades = trades.filter(trade => !trade.isOpen);
    const totalPnL = closedTrades.reduce((sum, trade) => sum + (trade.pnl || 0), 0);
    const winningTrades = closedTrades.filter(trade => (trade.pnl || 0) > 0).length;
    const winRate = closedTrades.length > 0 ? (winningTrades / closedTrades.length) * 100 : 0;

    return {
      currentBalance: currentBalance,
      totalPnL,
      winRate,
      totalTrades: closedTrades.length
    };
  };

  const metrics = calculateMetrics();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="glow-text-gold">HUNTER'S OVERVIEW</h1>
        <p className="dashboard-subtitle">
          [MONITORING POWER FLUCTUATIONS AND DUNGEON PERFORMANCE]
        </p>
        
        <div className="hunter-actions">
          <SystemButton
            variant="secondary"
            size="small"
            onClick={onShowProfileEditor}
            className="action-button profile-button"
          >
            EDIT PROFILE
          </SystemButton>
          
          <SystemButton
            variant="secondary"
            size="small"
            onClick={onShowBalanceManager}
            className="action-button"
          >
            MANA MANAGEMENT
          </SystemButton>
          
          <SystemButton
            variant="secondary"
            size="small"
            onClick={onShowPsychologyJournal}
            className="action-button"
          >
            MINDSET JOURNAL
          </SystemButton>
          
          <SystemButton
            variant="secondary"
            size="small"
            onClick={onShowReportExporter}
            className="action-button"
          >
            EXPORT REPORTS
          </SystemButton>
        </div>
      </div>
      
      <div className="dashboard-layout">
        <div className="chart-section">
          <SystemPanel 
            title="POWER LEVEL FLUCTUATION" 
            className="chart-panel"
          >
            <PowerLevelChart 
              trades={trades} 
              initialBalance={hunterProfile?.initialBalance || 10000} 
            />
          </SystemPanel>
        </div>
        
        <div className="stats-section">
          <SystemStatusPanel 
            currentBalance={metrics.currentBalance}
            initialBalance={hunterProfile?.initialBalance || 10000}
            totalTrades={metrics.totalTrades}
            winRate={metrics.winRate}
            totalPnL={metrics.totalPnL}
          />
        </div>
      </div>
      
      {/* Advanced Analytics Section */}
      <HunterAnalytics 
        trades={trades}
        hunterProfile={hunterProfile}
        currentBalance={currentBalance}
      />
      
      {/* Enhanced Charts and Visualizations */}
      <AdvancedCharts
        trades={trades}
        hunterProfile={hunterProfile}
        currentBalance={currentBalance}
      />
    </div>
  );
};

export default Dashboard;