/**
 * Journal - The Monarch's Archive screen
 * Displays all trade records in a masonry grid layout
 */
import React, { useState } from 'react';
import { SystemPanel, SystemButton } from '../components/index.js';
import TradeCard from '../components/TradeCard.jsx';
import './Journal.css';

const Journal = ({ 
  trades = [], 
  onAddTrade, 
  onDeleteTrade, 
  onEditTrade,
  onViewTrade 
}) => {
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterBy, setFilterBy] = useState('all');

  // Sort and filter trades
  const getSortedAndFilteredTrades = () => {
    let filteredTrades = [...trades];

    // Apply filters
    switch (filterBy) {
      case 'wins':
        filteredTrades = trades.filter(trade => (trade.pnl || 0) > 0);
        break;
      case 'losses':
        filteredTrades = trades.filter(trade => (trade.pnl || 0) < 0);
        break;
      case 'recent':
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        filteredTrades = trades.filter(trade => new Date(trade.date) >= oneWeekAgo);
        break;
      default:
        filteredTrades = trades;
    }

    // Apply sorting
    filteredTrades.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case 'pnl':
          comparison = (a.pnl || 0) - (b.pnl || 0);
          break;
        case 'pair':
          comparison = (a.pair || '').localeCompare(b.pair || '');
          break;
        default:
          comparison = 0;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filteredTrades;
  };

  const filteredTrades = getSortedAndFilteredTrades();

  const toggleSortOrder = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('desc');
    }
  };

  return (
    <div className="journal">
      <div className="journal-header">
        <div className="journal-title-section">
          <h1 className="glow-text-gold">MONARCH'S ARCHIVE</h1>
          <p className="journal-subtitle">
            [HISTORICAL RAID RECORDS AND CONQUEST DOCUMENTATION]
          </p>
        </div>
        
        <SystemButton 
          onClick={onAddTrade}
          variant="primary"
          size="large"
        >
          + LOG NEW RAID
        </SystemButton>
      </div>

      <SystemPanel title="ARCHIVE CONTROLS" className="controls-panel">
        <div className="journal-controls">
          <div className="filter-section">
            <label className="control-label">FILTER BY:</label>
            <div className="filter-buttons">
              {[
                { value: 'all', label: 'ALL RAIDS' },
                { value: 'wins', label: 'VICTORIES' },
                { value: 'losses', label: 'DEFEATS' },
                { value: 'recent', label: 'RECENT' }
              ].map(filter => (
                <SystemButton
                  key={filter.value}
                  variant={filterBy === filter.value ? 'primary' : 'secondary'}
                  size="small"
                  onClick={() => setFilterBy(filter.value)}
                >
                  {filter.label}
                </SystemButton>
              ))}
            </div>
          </div>
          
          <div className="sort-section">
            <label className="control-label">SORT BY:</label>
            <div className="sort-buttons">
              {[
                { value: 'date', label: 'DATE' },
                { value: 'pnl', label: 'P/L' },
                { value: 'pair', label: 'PAIR' }
              ].map(sort => (
                <SystemButton
                  key={sort.value}
                  variant={sortBy === sort.value ? 'primary' : 'secondary'}
                  size="small"
                  onClick={() => toggleSortOrder(sort.value)}
                >
                  {sort.label} {sortBy === sort.value ? (sortOrder === 'asc' ? '↑' : '↓') : ''}
                </SystemButton>
              ))}
            </div>
          </div>
        </div>
      </SystemPanel>

      <div className="journal-content">
        {filteredTrades.length === 0 ? (
          <div className="empty-state">
            <h3>NO RAID RECORDS FOUND</h3>
            <p>
              {trades.length === 0 
                ? "Begin your journey by logging your first conquest." 
                : "No trades match the current filters."}
            </p>
            {trades.length === 0 && (
              <SystemButton 
                onClick={onAddTrade}
                variant="primary"
                size="large"
              >
                START YOUR FIRST RAID
              </SystemButton>
            )}
          </div>
        ) : (
          <div className="trade-grid">
            {filteredTrades.map(trade => (
              <TradeCard
                key={trade.id}
                trade={trade}
                onDelete={onDeleteTrade}
                onEdit={onEditTrade}
                onView={onViewTrade}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Journal;