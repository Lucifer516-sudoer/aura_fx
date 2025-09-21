/**
 * ReportExporter - Hunter's Raid Reports Generator
 * Export trading data as CSV files and generate summary reports
 */
import React, { useState } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './ReportExporter.css';

const ReportExporter = ({ isOpen, onClose, trades = [], hunterProfile, currentBalance, psychologyEntries = [], transactions = [] }) => {
  const [reportConfig, setReportConfig] = useState({
    type: 'comprehensive',
    dateFrom: '',
    dateTo: '',
    includeOpen: true,
    includeClosed: true,
    includePsychology: true,
    includeTransactions: true,
    format: 'csv'
  });

  const handleConfigChange = (e) => {
    const { name, value, type, checked } = e.target;
    setReportConfig(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Filter trades based on date range and status
  const getFilteredTrades = () => {
    let filtered = trades;

    // Filter by status
    if (!reportConfig.includeOpen) {
      filtered = filtered.filter(trade => !trade.isOpen);
    }
    if (!reportConfig.includeClosed) {
      filtered = filtered.filter(trade => trade.isOpen);
    }

    // Filter by date range
    if (reportConfig.dateFrom) {
      filtered = filtered.filter(trade => 
        new Date(trade.entryDate || trade.date) >= new Date(reportConfig.dateFrom)
      );
    }
    if (reportConfig.dateTo) {
      filtered = filtered.filter(trade => 
        new Date(trade.entryDate || trade.date) <= new Date(reportConfig.dateTo)
      );
    }

    return filtered;
  };

  // Calculate summary statistics
  const calculateSummary = (tradesData) => {
    const closedTrades = tradesData.filter(trade => !trade.isOpen);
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

    return {
      totalTrades: closedTrades.length,
      openTrades: tradesData.filter(trade => trade.isOpen).length,
      winningTrades: winningTrades.length,
      losingTrades: losingTrades.length,
      winRate,
      totalPnL,
      averageWin,
      averageLoss,
      profitFactor: averageLoss > 0 ? (winningTrades.reduce((sum, trade) => sum + trade.pnl, 0) / Math.abs(losingTrades.reduce((sum, trade) => sum + trade.pnl, 0))) : 0
    };
  };

  // Generate CSV content for trades
  const generateTradesCSV = (tradesData) => {
    const headers = [
      'Trade ID',
      'Currency Pair',
      'Order Type',
      'Entry Date',
      'Entry Time',
      'Entry Price',
      'Exit Date',
      'Exit Time',
      'Exit Price',
      'Lot Size',
      'Stop Loss',
      'Take Profit',
      'P&L',
      'Status',
      'Strategy Tags',
      'Notes'
    ];

    const rows = tradesData.map(trade => [
      trade.id || '',
      trade.pair || '',
      trade.orderType === 'buy' ? 'Hunter Strike' : 'Shadow Strike',
      trade.entryDate || '',
      trade.entryTime || '',
      trade.entryPrice || '',
      trade.exitDate || '',
      trade.exitTime || '',
      trade.exitPrice || '',
      trade.lotSize || '',
      trade.stopLoss || '',
      trade.takeProfit || '',
      trade.pnl || 0,
      trade.isOpen ? 'Open' : 'Closed',
      trade.strategyTags || '',
      trade.notes || ''
    ]);

    return [headers, ...rows].map(row => 
      row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
  };

  // Generate CSV content for psychology entries
  const generatePsychologyCSV = (psychologyData) => {
    const headers = [
      'Date',
      'Pre-Raid Mood',
      'Post-Raid Mood',
      'Emotions',
      'Market Sentiment',
      'Confidence Level',
      'Risk Tolerance',
      'Lessons Learned',
      'Improvements',
      'Goals',
      'Notes'
    ];

    const rows = psychologyData.map(entry => [
      entry.date || '',
      entry.preRaidMood || '',
      entry.postRaidMood || '',
      (entry.emotions || []).join('; '),
      entry.marketSentiment || '',
      entry.confidenceLevel || '',
      entry.riskTolerance || '',
      entry.lessons || '',
      entry.improvements || '',
      entry.goals || '',
      entry.notes || ''
    ]);

    return [headers, ...rows].map(row => 
      row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
  };

  // Generate CSV content for transactions
  const generateTransactionsCSV = (transactionData) => {
    const headers = [
      'Date',
      'Type',
      'Amount',
      'Description',
      'Timestamp'
    ];

    const rows = transactionData.map(transaction => [
      transaction.date || '',
      transaction.type === 'deposit' ? 'Mana Infusion' : 'Mana Extraction',
      transaction.amount || 0,
      transaction.description || '',
      transaction.timestamp || ''
    ]);

    return [headers, ...rows].map(row => 
      row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n');
  };

  // Generate comprehensive report
  const generateComprehensiveReport = () => {
    const filteredTrades = getFilteredTrades();
    const summary = calculateSummary(filteredTrades);
    
    let report = `MONARCH'S GRIMOIRE - HUNTER'S RAID REPORT\n`;
    report += `Generated: ${new Date().toLocaleString()}\n`;
    report += `Report Period: ${reportConfig.dateFrom || 'All time'} to ${reportConfig.dateTo || 'Present'}\n\n`;
    
    // Hunter Profile
    report += `HUNTER PROFILE\n`;
    report += `Hunter Name: ${hunterProfile?.hunterName || 'Unknown Hunter'}\n`;
    report += `Hunter Level: ${Math.floor((summary.totalPnL > 0 ? summary.totalPnL : 0) / 1000) + 1}\n`;
    report += `Initial Mana: ${formatCurrency(hunterProfile?.initialBalance || 10000)}\n`;
    report += `Current Mana: ${formatCurrency(currentBalance)}\n`;
    report += `Total Growth: ${((currentBalance - (hunterProfile?.initialBalance || 10000)) / (hunterProfile?.initialBalance || 10000) * 100).toFixed(2)}%\n\n`;
    
    // Trading Summary
    report += `RAID SUMMARY\n`;
    report += `Total Raids Completed: ${summary.totalTrades}\n`;
    report += `Active Dungeons: ${summary.openTrades}\n`;
    report += `Victories: ${summary.winningTrades}\n`;
    report += `Defeats: ${summary.losingTrades}\n`;
    report += `Victory Rate: ${summary.winRate.toFixed(1)}%\n`;
    report += `Net Loot: ${formatCurrency(summary.totalPnL)}\n`;
    report += `Average Victory Loot: ${formatCurrency(summary.averageWin)}\n`;
    report += `Average Defeat Cost: ${formatCurrency(summary.averageLoss)}\n`;
    report += `Profit Factor: ${summary.profitFactor.toFixed(2)}\n\n`;
    
    return report;
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: hunterProfile?.currency || 'USD'
    }).format(amount);
  };

  // Download file
  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle export
  const handleExport = () => {
    const timestamp = new Date().toISOString().slice(0, 10);
    const filteredTrades = getFilteredTrades();
    
    try {
      switch (reportConfig.type) {
        case 'trades':
          const tradesCSV = generateTradesCSV(filteredTrades);
          downloadFile(tradesCSV, `hunter-raids-${timestamp}.csv`);
          break;
          
        case 'psychology':
          if (reportConfig.includePsychology && psychologyEntries.length > 0) {
            const psychologyCSV = generatePsychologyCSV(psychologyEntries);
            downloadFile(psychologyCSV, `hunter-psychology-${timestamp}.csv`);
          }
          break;
          
        case 'transactions':
          if (reportConfig.includeTransactions && transactions.length > 0) {
            const transactionsCSV = generateTransactionsCSV(transactions);
            downloadFile(transactionsCSV, `hunter-transactions-${timestamp}.csv`);
          }
          break;
          
        case 'comprehensive':
          // Generate summary report
          const summaryReport = generateComprehensiveReport();
          downloadFile(summaryReport, `hunter-summary-${timestamp}.txt`);
          
          // Generate trades CSV
          if (filteredTrades.length > 0) {
            const tradesCSV = generateTradesCSV(filteredTrades);
            downloadFile(tradesCSV, `hunter-raids-${timestamp}.csv`);
          }
          
          // Generate psychology CSV if included
          if (reportConfig.includePsychology && psychologyEntries.length > 0) {
            const psychologyCSV = generatePsychologyCSV(psychologyEntries);
            downloadFile(psychologyCSV, `hunter-psychology-${timestamp}.csv`);
          }
          
          // Generate transactions CSV if included
          if (reportConfig.includeTransactions && transactions.length > 0) {
            const transactionsCSV = generateTransactionsCSV(transactions);
            downloadFile(transactionsCSV, `hunter-transactions-${timestamp}.csv`);
          }
          break;
      }
      
      window.showNotification?.('RAID REPORTS EXPORTED SUCCESSFULLY', 'success');
      onClose();
    } catch (error) {
      console.error('Export error:', error);
      window.showNotification?.('EXPORT FAILED - SYSTEM ERROR', 'error');
    }
  };

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="HUNTER'S RAID REPORTS"
      size="medium"
      className="report-exporter"
    >
      <div className="exporter-content">
        <div className="exporter-header">
          <h3 className="exporter-subtitle">[DATA EXTRACTION PROTOCOL]</h3>
          <p className="exporter-description">
            Generate comprehensive raid reports and export trading data for analysis.
          </p>
        </div>

        <div className="export-form">
          <div className="form-section">
            <h4 className="section-title">REPORT TYPE</h4>
            <div className="report-type-grid">
              <label className="report-type-option">
                <input
                  type="radio"
                  name="type"
                  value="comprehensive"
                  checked={reportConfig.type === 'comprehensive'}
                  onChange={handleConfigChange}
                />
                <div className="option-content">
                  <div className="option-title">Comprehensive Report</div>
                  <div className="option-desc">Full battle report with all data</div>
                </div>
              </label>
              
              <label className="report-type-option">
                <input
                  type="radio"
                  name="type"
                  value="trades"
                  checked={reportConfig.type === 'trades'}
                  onChange={handleConfigChange}
                />
                <div className="option-content">
                  <div className="option-title">Raid Data Only</div>
                  <div className="option-desc">Trading records CSV</div>
                </div>
              </label>
              
              <label className="report-type-option">
                <input
                  type="radio"
                  name="type"
                  value="psychology"
                  checked={reportConfig.type === 'psychology'}
                  onChange={handleConfigChange}
                />
                <div className="option-content">
                  <div className="option-title">Psychology Journal</div>
                  <div className="option-desc">Mental warfare analysis</div>
                </div>
              </label>
              
              <label className="report-type-option">
                <input
                  type="radio"
                  name="type"
                  value="transactions"
                  checked={reportConfig.type === 'transactions'}
                  onChange={handleConfigChange}
                />
                <div className="option-content">
                  <div className="option-title">Mana Transactions</div>
                  <div className="option-desc">Deposits and withdrawals</div>
                </div>
              </label>
            </div>
          </div>

          <div className="form-section">
            <h4 className="section-title">DATE RANGE</h4>
            <div className="date-range-grid">
              <SystemInput
                label="FROM DATE"
                name="dateFrom"
                type="date"
                value={reportConfig.dateFrom}
                onChange={handleConfigChange}
              />
              <SystemInput
                label="TO DATE"
                name="dateTo"
                type="date"
                value={reportConfig.dateTo}
                onChange={handleConfigChange}
              />
            </div>
          </div>

          <div className="form-section">
            <h4 className="section-title">DATA FILTERS</h4>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  name="includeOpen"
                  checked={reportConfig.includeOpen}
                  onChange={handleConfigChange}
                />
                Include Active Dungeons
              </label>
              
              <label className="filter-checkbox">
                <input
                  type="checkbox"
                  name="includeClosed"
                  checked={reportConfig.includeClosed}
                  onChange={handleConfigChange}
                />
                Include Completed Raids
              </label>
              
              {reportConfig.type === 'comprehensive' && (
                <>
                  <label className="filter-checkbox">
                    <input
                      type="checkbox"
                      name="includePsychology"
                      checked={reportConfig.includePsychology}
                      onChange={handleConfigChange}
                    />
                    Include Psychology Data
                  </label>
                  
                  <label className="filter-checkbox">
                    <input
                      type="checkbox"
                      name="includeTransactions"
                      checked={reportConfig.includeTransactions}
                      onChange={handleConfigChange}
                    />
                    Include Mana Transactions
                  </label>
                </>
              )}
            </div>
          </div>

          <div className="export-preview">
            <h4 className="section-title">EXPORT PREVIEW</h4>
            <div className="preview-stats">
              <div className="preview-stat">
                <span className="stat-label">Raids to Export:</span>
                <span className="stat-value">{getFilteredTrades().length}</span>
              </div>
              <div className="preview-stat">
                <span className="stat-label">Format:</span>
                <span className="stat-value">CSV / TXT</span>
              </div>
              <div className="preview-stat">
                <span className="stat-label">Estimated Size:</span>
                <span className="stat-value">{Math.ceil(getFilteredTrades().length * 0.5)}KB</span>
              </div>
            </div>
          </div>
        </div>

        <div className="exporter-actions">
          <hr className="system-separator" />
          <div className="action-buttons">
            <SystemButton
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              CANCEL EXPORT
            </SystemButton>
            <SystemButton
              type="button"
              variant="primary"
              onClick={handleExport}
              disabled={getFilteredTrades().length === 0 && reportConfig.type === 'trades'}
            >
              GENERATE REPORTS
            </SystemButton>
          </div>
        </div>
      </div>
    </SystemModal>
  );
};

export default ReportExporter;