/**
 * HunterAnalytics - Advanced RPG-styled trading analytics
 * The Hunter's Status Window with detailed performance metrics
 */
import React from 'react';
import { SystemPanel } from './index.js';
import AnimatedNumber from './AnimatedNumber.jsx';
import './HunterAnalytics.css';

const HunterAnalytics = ({ trades = [], hunterProfile, currentBalance }) => {
  // Calculate comprehensive trading metrics
  const calculateMetrics = () => {
    if (trades.length === 0) {
      return {
        totalTrades: 0,
        winningTrades: 0,
        losingTrades: 0,
        winRate: 0,
        totalPnL: 0,
        averageWin: 0,
        averageLoss: 0,
        averageRR: 0,
        longestWinStreak: 0,
        longestLossStreak: 0,
        currentStreak: 0,
        largestWin: 0,
        largestLoss: 0,
        maxDrawdown: 0,
        profitFactor: 0,
        averageHoldTime: 0,
        riskPerTrade: 0,
        monthlyStats: {},
        pairStats: {},
        experiencePoints: 0,
        hunterLevel: 1
      };
    }

    const closedTrades = trades.filter(trade => !trade.isOpen);
    const openTrades = trades.filter(trade => trade.isOpen);
    
    const winningTrades = closedTrades.filter(trade => (trade.pnl || 0) > 0);
    const losingTrades = closedTrades.filter(trade => (trade.pnl || 0) < 0);
    
    const totalPnL = closedTrades.reduce((sum, trade) => sum + (trade.pnl || 0), 0);
    const winRate = closedTrades.length > 0 ? (winningTrades.length / closedTrades.length) * 100 : 0;
    
    const averageWin = winningTrades.length > 0 
      ? winningTrades.reduce((sum, trade) => sum + trade.pnl, 0) / winningTrades.length 
      : 0;
    
    const averageLoss = losingTrades.length > 0 
      ? Math.abs(losingTrades.reduce((sum, trade) => sum + trade.pnl, 0) / losingTrades.length)
      : 0;
    
    const averageRR = averageLoss > 0 ? averageWin / averageLoss : 0;
    
    // Calculate streaks
    let longestWinStreak = 0;
    let longestLossStreak = 0;
    let currentWinStreak = 0;
    let currentLossStreak = 0;
    let currentStreak = 0;
    
    for (const trade of closedTrades) {
      if ((trade.pnl || 0) > 0) {
        currentWinStreak++;
        currentLossStreak = 0;
        currentStreak = currentWinStreak;
      } else {
        currentLossStreak++;
        currentWinStreak = 0;
        currentStreak = -currentLossStreak;
      }
      
      longestWinStreak = Math.max(longestWinStreak, currentWinStreak);
      longestLossStreak = Math.max(longestLossStreak, currentLossStreak);
    }
    
    const largestWin = winningTrades.length > 0 
      ? Math.max(...winningTrades.map(trade => trade.pnl)) 
      : 0;
    
    const largestLoss = losingTrades.length > 0 
      ? Math.min(...losingTrades.map(trade => trade.pnl)) 
      : 0;
    
    // Calculate profit factor
    const grossProfit = winningTrades.reduce((sum, trade) => sum + trade.pnl, 0);
    const grossLoss = Math.abs(losingTrades.reduce((sum, trade) => sum + trade.pnl, 0));
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : 0;
    
    // Calculate max drawdown
    let runningBalance = hunterProfile?.initialBalance || 10000;
    let peak = runningBalance;
    let maxDrawdown = 0;
    
    for (const trade of closedTrades) {
      runningBalance += trade.pnl || 0;
      if (runningBalance > peak) {
        peak = runningBalance;
      }
      const drawdown = ((peak - runningBalance) / peak) * 100;
      maxDrawdown = Math.max(maxDrawdown, drawdown);
    }
    
    // Calculate monthly statistics
    const monthlyStats = {};
    closedTrades.forEach(trade => {
      const date = new Date(trade.entryDate || trade.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyStats[monthKey]) {
        monthlyStats[monthKey] = { trades: 0, pnl: 0, wins: 0, losses: 0 };
      }
      
      monthlyStats[monthKey].trades++;
      monthlyStats[monthKey].pnl += trade.pnl || 0;
      
      if ((trade.pnl || 0) > 0) {
        monthlyStats[monthKey].wins++;
      } else {
        monthlyStats[monthKey].losses++;
      }
    });
    
    // Calculate pair statistics
    const pairStats = {};
    closedTrades.forEach(trade => {
      const pair = trade.pair;
      if (!pairStats[pair]) {
        pairStats[pair] = { trades: 0, pnl: 0, wins: 0, losses: 0 };
      }
      
      pairStats[pair].trades++;
      pairStats[pair].pnl += trade.pnl || 0;
      
      if ((trade.pnl || 0) > 0) {
        pairStats[pair].wins++;
      } else {
        pairStats[pair].losses++;
      }
    });
    
    // Calculate experience points and hunter level
    const experiencePoints = Math.max(0, totalPnL);
    const hunterLevel = Math.floor(experiencePoints / 1000) + 1;
    
    return {
      totalTrades: closedTrades.length,
      openTrades: openTrades.length,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      winRate,
      totalPnL,
      averageWin,
      averageLoss,
      averageRR,
      longestWinStreak,
      longestLossStreak,
      currentStreak,
      largestWin,
      largestLoss,
      maxDrawdown,
      profitFactor,
      monthlyStats,
      pairStats,
      experiencePoints,
      hunterLevel
    };
  };

  const metrics = calculateMetrics();
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: hunterProfile?.currency || 'USD'
    }).format(amount);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(1)}%`;
  };

  const getStreakClass = (streak) => {
    if (streak > 0) return 'streak-positive';
    if (streak < 0) return 'streak-negative';
    return '';
  };

  return (
    <div className="hunter-analytics">
      {/* Hunter Status Overview */}
      <SystemPanel title="HUNTER STATUS WINDOW" className="status-overview">
        <div className="status-grid">
          <div className="status-group">
            <h4 className="group-title">[HUNTER PROFILE]</h4>
            <div className="stat-item">
              <span className="stat-label">Hunter Name:</span>
              <span className="stat-value">{hunterProfile?.hunterName || 'Unknown Hunter'}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Level:</span>
              <span className="stat-value glow-text-gold">{metrics.hunterLevel}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Experience Points:</span>
              <span className="stat-value glow-text-positive">
                <AnimatedNumber value={metrics.experiencePoints} formatFn={formatCurrency} />
              </span>
            </div>
          </div>

          <div className="status-group">
            <h4 className="group-title">[POWER STATISTICS]</h4>
            <div className="stat-item">
              <span className="stat-label">Current Mana:</span>
              <span className="stat-value glow-text-gold">
                <AnimatedNumber value={currentBalance} formatFn={formatCurrency} />
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Total Power Gained:</span>
              <span className={`stat-value ${metrics.totalPnL >= 0 ? 'glow-text-positive' : 'glow-text-negative'}`}>
                <AnimatedNumber value={metrics.totalPnL} formatFn={(val) => `${val >= 0 ? '+' : ''}${formatCurrency(val)}`} />
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Power Growth:</span>
              <span className={`stat-value ${metrics.totalPnL >= 0 ? 'glow-text-positive' : 'glow-text-negative'}`}>
                {formatPercentage(((currentBalance - (hunterProfile?.initialBalance || 10000)) / (hunterProfile?.initialBalance || 10000)) * 100)}
              </span>
            </div>
          </div>

          <div className="status-group">
            <h4 className="group-title">[BATTLE STATISTICS]</h4>
            <div className="stat-item">
              <span className="stat-label">Raids Completed:</span>
              <span className="stat-value">{metrics.totalTrades}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Active Dungeons:</span>
              <span className="stat-value glow-text-gold">{metrics.openTrades}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Victory Rate:</span>
              <span className="stat-value glow-text-positive">{formatPercentage(metrics.winRate)}</span>
            </div>
          </div>
        </div>
      </SystemPanel>

      {/* Performance Metrics */}
      <SystemPanel title="PERFORMANCE METRICS" className="performance-metrics">
        <div className="metrics-grid">
          <div className="metric-group">
            <h4 className="group-title">[COMBAT EFFICIENCY]</h4>
            <div className="metric-row">
              <span className="metric-label">Average Victory Loot:</span>
              <span className="metric-value glow-text-positive">{formatCurrency(metrics.averageWin)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Average Defeat Cost:</span>
              <span className="metric-value glow-text-negative">{formatCurrency(metrics.averageLoss)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Risk/Reward Ratio:</span>
              <span className="metric-value">{metrics.averageRR.toFixed(2)}:1</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Profit Factor:</span>
              <span className={`metric-value ${metrics.profitFactor >= 1 ? 'glow-text-positive' : 'glow-text-negative'}`}>
                {metrics.profitFactor.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="metric-group">
            <h4 className="group-title">[STREAK ANALYSIS]</h4>
            <div className="metric-row">
              <span className="metric-label">Current Streak:</span>
              <span className={`metric-value ${getStreakClass(metrics.currentStreak)}`}>
                {metrics.currentStreak > 0 ? `+${metrics.currentStreak} Wins` : 
                 metrics.currentStreak < 0 ? `${Math.abs(metrics.currentStreak)} Losses` : 
                 'No Active Streak'}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Longest Win Streak:</span>
              <span className="metric-value glow-text-positive">{metrics.longestWinStreak}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Longest Loss Streak:</span>
              <span className="metric-value glow-text-negative">{metrics.longestLossStreak}</span>
            </div>
          </div>

          <div className="metric-group">
            <h4 className="group-title">[EXTREME VALUES]</h4>
            <div className="metric-row">
              <span className="metric-label">Largest Victory:</span>
              <span className="metric-value glow-text-positive">{formatCurrency(metrics.largestWin)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Largest Defeat:</span>
              <span className="metric-value glow-text-negative">{formatCurrency(metrics.largestLoss)}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Max Injury (Drawdown):</span>
              <span className="metric-value glow-text-negative">{formatPercentage(metrics.maxDrawdown)}</span>
            </div>
          </div>
        </div>
      </SystemPanel>

      {/* Monster Kill Stats (Currency Pair Performance) */}
      <SystemPanel title="MONSTER KILL STATISTICS" className="monster-stats">
        <div className="monster-grid">
          {Object.entries(metrics.pairStats).map(([pair, stats]) => (
            <div key={pair} className="monster-card">
              <div className="monster-name">{pair}</div>
              <div className="monster-stats">
                <div className="monster-stat">
                  <span className="stat-label">Battles:</span>
                  <span className="stat-value">{stats.trades}</span>
                </div>
                <div className="monster-stat">
                  <span className="stat-label">Victories:</span>
                  <span className="stat-value glow-text-positive">{stats.wins}</span>
                </div>
                <div className="monster-stat">
                  <span className="stat-label">Defeats:</span>
                  <span className="stat-value glow-text-negative">{stats.losses}</span>
                </div>
                <div className="monster-stat">
                  <span className="stat-label">Net Loot:</span>
                  <span className={`stat-value ${stats.pnl >= 0 ? 'glow-text-positive' : 'glow-text-negative'}`}>
                    {formatCurrency(stats.pnl)}
                  </span>
                </div>
                <div className="monster-stat">
                  <span className="stat-label">Success Rate:</span>
                  <span className="stat-value">{formatPercentage((stats.wins / stats.trades) * 100)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {Object.keys(metrics.pairStats).length === 0 && (
          <div className="empty-state">
            <p>No monster encounters recorded yet. Begin your first raid to see statistics.</p>
          </div>
        )}
      </SystemPanel>
    </div>
  );
};

export default HunterAnalytics;