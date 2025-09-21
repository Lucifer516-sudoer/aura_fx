/**
 * AdvancedCharts - Enhanced visualizations for the Hunter's performance
 * Includes equity curves, heatmaps, and RPG-styled analytics
 */
import React, { useMemo } from 'react';
import { SystemPanel } from './index.js';
import './AdvancedCharts.css';

const AdvancedCharts = ({ trades = [], hunterProfile, currentBalance }) => {
  // Calculate monthly performance data
  const monthlyData = useMemo(() => {
    const months = {};
    const closedTrades = trades.filter(trade => !trade.isOpen);
    
    closedTrades.forEach(trade => {
      const date = new Date(trade.entryDate || trade.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!months[monthKey]) {
        months[monthKey] = {
          month: monthKey,
          pnl: 0,
          trades: 0,
          wins: 0,
          losses: 0,
          totalVolume: 0
        };
      }
      
      months[monthKey].pnl += trade.pnl || 0;
      months[monthKey].trades++;
      months[monthKey].totalVolume += (trade.lotSize || 0) * Math.abs(trade.entryPrice || 0);
      
      if ((trade.pnl || 0) > 0) {
        months[monthKey].wins++;
      } else {
        months[monthKey].losses++;
      }
    });
    
    return Object.values(months).sort((a, b) => a.month.localeCompare(b.month));
  }, [trades]);

  // Calculate daily performance for heatmap
  const dailyData = useMemo(() => {
    const days = {};
    const closedTrades = trades.filter(trade => !trade.isOpen);
    
    closedTrades.forEach(trade => {
      const date = new Date(trade.entryDate || trade.date);
      const dayKey = date.toISOString().split('T')[0];
      
      if (!days[dayKey]) {
        days[dayKey] = {
          date: dayKey,
          pnl: 0,
          trades: 0,
          dayOfWeek: date.getDay()
        };
      }
      
      days[dayKey].pnl += trade.pnl || 0;
      days[dayKey].trades++;
    });
    
    return Object.values(days);
  }, [trades]);

  // Calculate equity curve data
  const equityData = useMemo(() => {
    const data = [];
    let runningBalance = hunterProfile?.initialBalance || 10000;
    
    data.push({
      date: hunterProfile?.createdAt ? new Date(hunterProfile.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      balance: runningBalance,
      trades: 0
    });
    
    const closedTrades = trades
      .filter(trade => !trade.isOpen)
      .sort((a, b) => new Date(a.entryDate || a.date) - new Date(b.entryDate || b.date));
    
    closedTrades.forEach((trade, index) => {
      runningBalance += trade.pnl || 0;
      data.push({
        date: trade.entryDate || trade.date,
        balance: runningBalance,
        trades: index + 1,
        pnl: trade.pnl || 0
      });
    });
    
    return data;
  }, [trades, hunterProfile]);

  // Get performance color
  const getPerformanceColor = (value, max = null) => {
    if (value === 0) return 'rgba(79, 172, 254, 0.3)';
    if (value > 0) {
      const intensity = max ? Math.min(value / max, 1) : 0.7;
      return `rgba(0, 255, 136, ${intensity})`;
    } else {
      const intensity = max ? Math.min(Math.abs(value) / max, 1) : 0.7;
      return `rgba(255, 71, 87, ${intensity})`;
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: hunterProfile?.currency || 'USD'
    }).format(amount);
  };

  // Create monthly heatmap
  const renderMonthlyHeatmap = () => {
    if (monthlyData.length === 0) {
      return <div className="empty-chart">No data available for monthly heatmap</div>;
    }

    const maxPnL = Math.max(...monthlyData.map(m => Math.abs(m.pnl)));
    
    return (
      <div className="heatmap-container">
        <div className="heatmap-grid">
          {monthlyData.map((month, index) => (
            <div
              key={month.month}
              className="heatmap-cell"
              style={{
                backgroundColor: getPerformanceColor(month.pnl, maxPnL),
                borderColor: month.pnl > 0 ? '#00ff88' : month.pnl < 0 ? '#ff4757' : '#4facfe'
              }}
              title={`${month.month}: ${formatCurrency(month.pnl)} | ${month.trades} trades | ${month.wins}W/${month.losses}L`}
            >
              <div className="heatmap-month">{month.month}</div>
              <div className="heatmap-pnl">{formatCurrency(month.pnl)}</div>
              <div className="heatmap-stats">{month.wins}W/{month.losses}L</div>
            </div>
          ))}
        </div>
        <div className="heatmap-legend">
          <div className="legend-item">
            <div className="legend-color" style={{backgroundColor: 'rgba(255, 71, 87, 0.7)'}}></div>
            <span>High Loss</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{backgroundColor: 'rgba(79, 172, 254, 0.3)'}}></div>
            <span>Neutral</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{backgroundColor: 'rgba(0, 255, 136, 0.7)'}}></div>
            <span>High Profit</span>
          </div>
        </div>
      </div>
    );
  };

  // Create simple equity curve
  const renderEquityCurve = () => {
    if (equityData.length <= 1) {
      return <div className="empty-chart">Start trading to see your power level progression</div>;
    }

    const maxBalance = Math.max(...equityData.map(d => d.balance));
    const minBalance = Math.min(...equityData.map(d => d.balance));
    const range = maxBalance - minBalance;

    return (
      <div className="equity-curve">
        <svg viewBox="0 0 400 200" className="curve-svg">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map(y => (
            <line
              key={y}
              x1="0"
              y1={y * 2}
              x2="400"
              y2={y * 2}
              stroke="rgba(79, 172, 254, 0.1)"
              strokeWidth="1"
            />
          ))}
          
          {/* Equity line */}
          <polyline
            fill="none"
            stroke="url(#equityGradient)"
            strokeWidth="3"
            points={equityData.map((point, index) => {
              const x = (index / (equityData.length - 1)) * 400;
              const y = 200 - ((point.balance - minBalance) / (range || 1)) * 200;
              return `${x},${y}`;
            }).join(' ')}
          />
          
          {/* Data points */}
          {equityData.map((point, index) => {
            const x = (index / (equityData.length - 1)) * 400;
            const y = 200 - ((point.balance - minBalance) / (range || 1)) * 200;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill={point.pnl > 0 ? '#00ff88' : point.pnl < 0 ? '#ff4757' : '#4facfe'}
                stroke="#ffffff"
                strokeWidth="1"
              />
            );
          })}
          
          {/* Gradient definition */}
          <defs>
            <linearGradient id="equityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4facfe" />
              <stop offset="100%" stopColor="#00d2d3" />
            </linearGradient>
          </defs>
        </svg>
        
        <div className="curve-stats">
          <div className="stat-item">
            <span className="stat-label">Starting Power:</span>
            <span className="stat-value">{formatCurrency(equityData[0].balance)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Current Power:</span>
            <span className="stat-value glow-text-gold">{formatCurrency(currentBalance)}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Total Growth:</span>
            <span className={`stat-value ${currentBalance >= equityData[0].balance ? 'glow-text-positive' : 'glow-text-negative'}`}>
              {((currentBalance - equityData[0].balance) / equityData[0].balance * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    );
  };

  // Day of week performance
  const dayOfWeekData = useMemo(() => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayStats = days.map((day, index) => ({
      day,
      trades: 0,
      pnl: 0,
      wins: 0,
      losses: 0
    }));

    dailyData.forEach(data => {
      const dayIndex = data.dayOfWeek;
      dayStats[dayIndex].trades += data.trades;
      dayStats[dayIndex].pnl += data.pnl;
      if (data.pnl > 0) dayStats[dayIndex].wins++;
      else if (data.pnl < 0) dayStats[dayIndex].losses++;
    });

    return dayStats;
  }, [dailyData]);

  return (
    <div className="advanced-charts">
      {/* Hunter's Level Progression (Equity Curve) */}
      <SystemPanel title="HUNTER'S LEVEL PROGRESSION" className="equity-panel">
        {renderEquityCurve()}
      </SystemPanel>

      {/* Raid Success Rate Heatmap (Monthly Performance) */}
      <SystemPanel title="RAID SUCCESS RATE - MONTHLY HEATMAP" className="heatmap-panel">
        {renderMonthlyHeatmap()}
      </SystemPanel>

      {/* Battle Efficiency by Day */}
      <SystemPanel title="BATTLE EFFICIENCY BY DAY" className="day-analysis-panel">
        <div className="day-grid">
          {dayOfWeekData.map((day, index) => (
            <div key={day.day} className="day-card">
              <div className="day-name">{day.day}</div>
              <div className="day-stats">
                <div className="day-stat">
                  <span className="stat-label">Raids:</span>
                  <span className="stat-value">{day.trades}</span>
                </div>
                <div className="day-stat">
                  <span className="stat-label">Net Loot:</span>
                  <span className={`stat-value ${day.pnl >= 0 ? 'glow-text-positive' : 'glow-text-negative'}`}>
                    {formatCurrency(day.pnl)}
                  </span>
                </div>
                <div className="day-stat">
                  <span className="stat-label">Win Rate:</span>
                  <span className="stat-value">
                    {day.trades > 0 ? ((day.wins / day.trades) * 100).toFixed(0) : 0}%
                  </span>
                </div>
              </div>
              <div 
                className="day-performance-bar"
                style={{
                  backgroundColor: getPerformanceColor(day.pnl),
                  height: day.trades > 0 ? `${Math.min((day.trades / Math.max(...dayOfWeekData.map(d => d.trades))) * 100, 100)}%` : '2px'
                }}
              ></div>
            </div>
          ))}
        </div>
      </SystemPanel>

      {/* Risk/Reward Analysis */}
      <SystemPanel title="HUNTER'S BATTLE EFFICIENCY" className="efficiency-panel">
        <div className="efficiency-stats">
          {trades.filter(t => !t.isOpen).length > 0 ? (
            <div className="efficiency-grid">
              <div className="efficiency-metric">
                <div className="metric-title">Risk Management</div>
                <div className="metric-description">
                  Average risk per trade based on stop loss settings
                </div>
                <div className="metric-value">
                  {hunterProfile?.riskPercentage || 2}% per raid
                </div>
              </div>
              
              <div className="efficiency-metric">
                <div className="metric-title">Battle Consistency</div>
                <div className="metric-description">
                  Consistency of trading performance over time
                </div>
                <div className="metric-value">
                  {trades.filter(t => !t.isOpen && (t.pnl || 0) > 0).length > 0 ? 'Active Hunter' : 'Developing'}
                </div>
              </div>
              
              <div className="efficiency-metric">
                <div className="metric-title">Recovery Rate</div>
                <div className="metric-description">
                  Ability to bounce back from losing streaks
                </div>
                <div className="metric-value">
                  {currentBalance >= (hunterProfile?.initialBalance || 10000) ? 'Excellent' : 'Improving'}
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-chart">
              Begin your hunting journey to unlock battle efficiency metrics
            </div>
          )}
        </div>
      </SystemPanel>
    </div>
  );
};

export default AdvancedCharts;