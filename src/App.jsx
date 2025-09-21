/**
 * Monarch's Grimoire - Main Application
 * The System Interface for the Hunter's Trading Journal
 */
import React, { useState, useEffect } from 'react';
import Dashboard from './screens/Dashboard.jsx';
import Journal from './screens/Journal.jsx';
import TradeEntryModal from './components/TradeEntryModal.jsx';
import NotificationSystem from './components/NotificationSystem.jsx';
import SystemLoader from './components/SystemLoader.jsx';
import HunterSetup from './components/HunterSetup.jsx';
import HunterProfileEditor from './components/HunterProfileEditor.jsx';
import BalanceManager from './components/BalanceManager.jsx';
import PsychologyJournal from './components/PsychologyJournal.jsx';
import ReportExporter from './components/ReportExporter.jsx';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [trades, setTrades] = useState([]);
  const [hunterProfile, setHunterProfile] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [psychologyEntries, setPsychologyEntries] = useState([]);
  const [isTradeModalOpen, setIsTradeModalOpen] = useState(false);
  const [editingTrade, setEditingTrade] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showHunterSetup, setShowHunterSetup] = useState(false);
  const [showHunterProfileEditor, setShowHunterProfileEditor] = useState(false);
  const [showBalanceManager, setShowBalanceManager] = useState(false);
  const [showPsychologyJournal, setShowPsychologyJournal] = useState(false);
  const [showReportExporter, setShowReportExporter] = useState(false);
  const [editingPsychologyEntry, setEditingPsychologyEntry] = useState(null);

  // Initialize loading timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  // Load hunter profile and trades from localStorage on mount
  useEffect(() => {
    // Load hunter profile
    const savedProfile = localStorage.getItem('monarchs-grimoire-profile');
    if (savedProfile) {
      try {
        setHunterProfile(JSON.parse(savedProfile));
      } catch (error) {
        console.error('Error loading hunter profile:', error);
        setShowHunterSetup(true);
      }
    } else {
      setShowHunterSetup(true);
    }

    // Load trades
    const savedTrades = localStorage.getItem('monarchs-grimoire-trades');
    if (savedTrades) {
      try {
        setTrades(JSON.parse(savedTrades));
      } catch (error) {
        console.error('Error loading trades:', error);
      }
    }

    // Load transactions
    const savedTransactions = localStorage.getItem('monarchs-grimoire-transactions');
    if (savedTransactions) {
      try {
        setTransactions(JSON.parse(savedTransactions));
      } catch (error) {
        console.error('Error loading transactions:', error);
      }
    }

    // Load psychology entries
    const savedPsychology = localStorage.getItem('monarchs-grimoire-psychology');
    if (savedPsychology) {
      try {
        setPsychologyEntries(JSON.parse(savedPsychology));
      } catch (error) {
        console.error('Error loading psychology entries:', error);
      }
    }

    // Load sample data if no profile exists
    if (!savedTrades && !savedProfile) {
      // Add some sample data for testing if no profile exists
      if (!savedProfile) {
        const sampleTrades = [
          {
            id: 1,
            pair: 'EUR/USD',
            entryPrice: 1.0850,
            exitPrice: 1.0920,
            stopLoss: 1.0800,
            takeProfit: 1.0950,
            lotSize: 0.1,
            orderType: 'buy',
            entryDate: '2024-01-15',
            entryTime: '09:30',
            exitDate: '2024-01-15',
            exitTime: '14:20',
            pnl: 70,
            notes: 'Great breakout trade on the hourly chart. Followed the strategy perfectly.',
            strategyTags: 'Breakout, Trend Following',
            isOpen: false,
            screenshot: null
          },
          {
            id: 2,
            pair: 'GBP/JPY',
            entryPrice: 185.50,
            exitPrice: 184.80,
            stopLoss: 186.00,
            takeProfit: 184.00,
            lotSize: 0.05,
            orderType: 'sell',
            entryDate: '2024-01-16',
            entryTime: '13:45',
            exitDate: '2024-01-16',
            exitTime: '16:30',
            pnl: -35,
            notes: 'Stop loss hit due to unexpected news. Risk management worked as intended.',
            strategyTags: 'Counter-trend, News Trading',
            isOpen: false,
            screenshot: null
          },
          {
            id: 3,
            pair: 'USD/CAD',
            entryPrice: 1.3520,
            exitPrice: null,
            stopLoss: 1.3480,
            takeProfit: 1.3600,
            lotSize: 0.2,
            orderType: 'buy',
            entryDate: '2024-01-17',
            entryTime: '08:15',
            exitDate: '',
            exitTime: '',
            pnl: 0,
            notes: 'Currently monitoring this position. Looking for breakout above resistance.',
            strategyTags: 'Breakout, Support/Resistance',
            isOpen: true,
            screenshot: null
          }
        ];
        setTrades(sampleTrades);
      }
    }
  }, []);

  // Save hunter profile and trades to localStorage whenever they change
  useEffect(() => {
    if (hunterProfile) {
      localStorage.setItem('monarchs-grimoire-profile', JSON.stringify(hunterProfile));
    }
  }, [hunterProfile]);

  // Save data to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('monarchs-grimoire-trades', JSON.stringify(trades));
  }, [trades]);

  useEffect(() => {
    localStorage.setItem('monarchs-grimoire-transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('monarchs-grimoire-psychology', JSON.stringify(psychologyEntries));
  }, [psychologyEntries]);

  const calculateCurrentBalance = () => {
    if (!hunterProfile) return 10000;
    
    const closedTrades = trades.filter(trade => !trade.isOpen);
    const totalPnL = closedTrades.reduce((sum, trade) => sum + (trade.pnl || 0), 0);
    
    // Add deposits and subtract withdrawals
    const totalTransactions = transactions.reduce((sum, transaction) => {
      return sum + (transaction.type === 'deposit' ? transaction.amount : -transaction.amount);
    }, 0);
    
    return hunterProfile.initialBalance + totalPnL + totalTransactions;
  };

  const handleHunterSetupComplete = (profile) => {
    setHunterProfile(profile);
    setShowHunterSetup(false);
    window.showNotification?.('HUNTER PROTOCOL ACTIVATED', 'success');
  };

  const handleHunterProfileUpdate = (profile) => {
    setHunterProfile(profile);
    window.showNotification?.('HUNTER PROFILE UPDATED', 'success');
  };

  const addTrade = (trade) => {
    if (editingTrade) {
      // Update existing trade
      setTrades(prev => prev.map(t => t.id === trade.id ? trade : t));
      setEditingTrade(null);
      window.showNotification?.('RAID LOG UPDATED SUCCESSFULLY', 'success');
    } else {
      // Add new trade
      setTrades(prev => [...prev, { ...trade, id: Date.now() }]);
      window.showNotification?.('NEW RAID LOGGED TO ARCHIVE', 'success');
    }
  };

  const deleteTrade = (tradeId) => {
    setTrades(prev => prev.filter(trade => trade.id !== tradeId));
    window.showNotification?.('RAID RECORD DELETED', 'error');
  };

  const editTrade = (trade) => {
    setEditingTrade(trade);
    setIsTradeModalOpen(true);
  };

  const viewTrade = (trade) => {
    // For now, just open edit - later this could be a view-only modal
    console.log('Viewing trade:', trade);
  };

  const openAddTradeModal = () => {
    setEditingTrade(null);
    setIsTradeModalOpen(true);
  };

  const closeTradeModal = () => {
    setIsTradeModalOpen(false);
    setEditingTrade(null);
  };

  // Balance management handlers
  const handleTransaction = (transaction) => {
    setTransactions(prev => [...prev, transaction]);
    const actionText = transaction.type === 'deposit' ? 'MANA INFUSION COMPLETE' : 'MANA EXTRACTION COMPLETE';
    window.showNotification?.(actionText, 'success');
  };

  // Psychology journal handlers
  const handlePsychologyEntry = (entry) => {
    if (editingPsychologyEntry) {
      setPsychologyEntries(prev => 
        prev.map(e => e.id === entry.id ? entry : e)
      );
      setEditingPsychologyEntry(null);
      window.showNotification?.('MINDSET ENTRY UPDATED', 'success');
    } else {
      setPsychologyEntries(prev => [...prev, entry]);
      window.showNotification?.('MINDSET ARCHIVED SUCCESSFULLY', 'success');
    }
  };

  const editPsychologyEntry = (entry) => {
    setEditingPsychologyEntry(entry);
    setShowPsychologyJournal(true);
  };

  const deletePsychologyEntry = (entryId) => {
    setPsychologyEntries(prev => prev.filter(entry => entry.id !== entryId));
    window.showNotification?.('MINDSET ENTRY DELETED', 'error');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return (
          <Dashboard 
            trades={trades} 
            hunterProfile={hunterProfile}
            currentBalance={calculateCurrentBalance()}
            onShowBalanceManager={() => setShowBalanceManager(true)}
            onShowPsychologyJournal={() => setShowPsychologyJournal(true)}
            onShowReportExporter={() => setShowReportExporter(true)}
            onShowProfileEditor={() => setShowHunterProfileEditor(true)}
          />
        );
      case 'journal':
        return (
          <Journal 
            trades={trades}
            psychologyEntries={psychologyEntries}
            onAddTrade={openAddTradeModal}
            onDeleteTrade={deleteTrade}
            onEditTrade={editTrade}
            onViewTrade={viewTrade}
            onShowBalanceManager={() => setShowBalanceManager(true)}
            onShowPsychologyJournal={() => setShowPsychologyJournal(true)}
            onShowReportExporter={() => setShowReportExporter(true)}
            onEditPsychologyEntry={editPsychologyEntry}
            onDeletePsychologyEntry={deletePsychologyEntry}
          />
        );
      default:
        return (
          <Dashboard 
            trades={trades} 
            hunterProfile={hunterProfile}
            currentBalance={calculateCurrentBalance()}
            onShowBalanceManager={() => setShowBalanceManager(true)}
            onShowPsychologyJournal={() => setShowPsychologyJournal(true)}
            onShowReportExporter={() => setShowReportExporter(true)}
            onShowProfileEditor={() => setShowHunterProfileEditor(true)}
          />
        );
    }
  };

  return (
    <>
      <SystemLoader isLoading={isLoading} />
      
      <div className="app">
        <nav className="navigation">
          <div className="nav-container">
            <h1 className="nav-title">MONARCH'S GRIMOIRE</h1>
            <ul className="nav-links">
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${currentScreen === 'dashboard' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentScreen('dashboard');
                  }}
                >
                  OVERVIEW
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${currentScreen === 'journal' ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentScreen('journal');
                  }}
                >
                  ARCHIVE
                </a>
              </li>
            </ul>
          </div>
        </nav>
        
        <main className="main-content">
          {renderScreen()}
        </main>
        
        <TradeEntryModal
          isOpen={isTradeModalOpen}
          onClose={closeTradeModal}
          onSubmit={addTrade}
          editTrade={editingTrade}
        />
        
        <HunterSetup
          isOpen={showHunterSetup}
          onClose={() => setShowHunterSetup(false)}
          onComplete={handleHunterSetupComplete}
        />
        
        <HunterProfileEditor
          isOpen={showHunterProfileEditor}
          onClose={() => setShowHunterProfileEditor(false)}
          onSave={handleHunterProfileUpdate}
          hunterProfile={hunterProfile}
          currentBalance={calculateCurrentBalance()}
        />
        
        <BalanceManager
          isOpen={showBalanceManager}
          onClose={() => setShowBalanceManager(false)}
          onTransaction={handleTransaction}
          currentBalance={calculateCurrentBalance()}
          hunterProfile={hunterProfile}
        />
        
        <PsychologyJournal
          isOpen={showPsychologyJournal}
          onClose={() => {
            setShowPsychologyJournal(false);
            setEditingPsychologyEntry(null);
          }}
          onSave={handlePsychologyEntry}
          editEntry={editingPsychologyEntry}
        />
        
        <ReportExporter
          isOpen={showReportExporter}
          onClose={() => setShowReportExporter(false)}
          trades={trades}
          hunterProfile={hunterProfile}
          currentBalance={calculateCurrentBalance()}
          psychologyEntries={psychologyEntries}
          transactions={transactions}
        />
        
        <NotificationSystem />
      </div>
    </>
  );
}

export default App;
