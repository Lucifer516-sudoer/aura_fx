/**
 * TradeEntryModal - The Quest Log interface for logging new raids
 * Features the ritual checklist flow and screenshot upload
 */
import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import ChecklistManager from './ChecklistManager.jsx';
import './TradeEntryModal.css';

const TradeEntryModal = ({
  isOpen,
  onClose,
  onSubmit,
  editTrade = null
}) => {
  const [formData, setFormData] = useState({
    pair: '',
    entryPrice: '',
    exitPrice: '',
    stopLoss: '',
    takeProfit: '',
    lotSize: '',
    orderType: 'buy', // buy = Hunter Strike, sell = Shadow Strike
    entryDate: '',
    entryTime: '',
    exitDate: '',
    exitTime: '',
    notes: '',
    strategyTags: '',
    screenshot: null,
    isOpen: false // Track if trade is still open
  });
  
  const [checklist, setChecklist] = useState({
    'market-analysis': { checked: false, label: 'Market Analysis Completed' },
    'risk-assessment': { checked: false, label: 'Risk Assessment Calculated' },
    'entry-confirmation': { checked: false, label: 'Entry Signal Confirmed' },
    'stop-loss-set': { checked: false, label: 'Stop Loss Level Set' },
    'take-profit-set': { checked: false, label: 'Take Profit Target Set' },
    'position-size': { checked: false, label: 'Position Size Verified' },
    'trading-plan': { checked: false, label: 'Trading Plan Documented' },
    'emotional-state': { checked: false, label: 'Emotional State Assessed' }
  });
  
  const [screenshotPreview, setScreenshotPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [isChecklistManagerOpen, setIsChecklistManagerOpen] = useState(false);

  // Initialize form with edit data
  useEffect(() => {
    // Load custom checklist from localStorage
    const loadChecklist = () => {
      const savedChecklist = localStorage.getItem('trading-checklist');
      if (savedChecklist) {
        try {
          const customItems = JSON.parse(savedChecklist);
          const checklistObj = {};
          customItems.forEach(item => {
            checklistObj[item.id] = {
              checked: false,
              label: item.label
            };
          });
          setChecklist(checklistObj);
        } catch (error) {
          // Use default checklist if parsing fails
          const defaultChecklist = {
            'market-analysis': { checked: false, label: 'Market Analysis Completed' },
            'risk-assessment': { checked: false, label: 'Risk Assessment Calculated' },
            'entry-confirmation': { checked: false, label: 'Entry Signal Confirmed' },
            'stop-loss-set': { checked: false, label: 'Stop Loss Level Set' },
            'take-profit-set': { checked: false, label: 'Take Profit Target Set' },
            'position-size': { checked: false, label: 'Position Size Verified' },
            'trading-plan': { checked: false, label: 'Trading Plan Documented' },
            'emotional-state': { checked: false, label: 'Emotional State Assessed' }
          };
          setChecklist(defaultChecklist);
        }
      }
    };

    if (isOpen) {
      loadChecklist();
      
      if (editTrade) {
        setFormData({
          pair: editTrade.pair || '',
          entryPrice: editTrade.entryPrice || '',
          exitPrice: editTrade.exitPrice || '',
          stopLoss: editTrade.stopLoss || '',
          takeProfit: editTrade.takeProfit || '',
          lotSize: editTrade.lotSize || '',
          orderType: editTrade.orderType || 'buy',
          entryDate: editTrade.entryDate || '',
          entryTime: editTrade.entryTime || '',
          exitDate: editTrade.exitDate || '',
          exitTime: editTrade.exitTime || '',
          notes: editTrade.notes || '',
          strategyTags: editTrade.strategyTags || '',
          screenshot: editTrade.screenshot || null,
          isOpen: editTrade.isOpen || false
        });
        setScreenshotPreview(editTrade.screenshot);
        
        // For editing, mark all checklist items as checked
        setTimeout(() => {
          setChecklist(prev => {
            const updated = { ...prev };
            Object.keys(updated).forEach(key => {
              updated[key].checked = true;
            });
            return updated;
          });
        }, 100);
      } else {
        // Reset for new trade
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const currentTime = now.toTimeString().slice(0, 5);
        
        setFormData({
          pair: '',
          entryPrice: '',
          exitPrice: '',
          stopLoss: '',
          takeProfit: '',
          lotSize: '',
          orderType: 'buy',
          entryDate: today,
          entryTime: currentTime,
          exitDate: '',
          exitTime: '',
          notes: '',
          strategyTags: '',
          screenshot: null,
          isOpen: false
        });
        setScreenshotPreview(null);
        
        setTimeout(() => {
          setChecklist(prev => {
            const reset = { ...prev };
            Object.keys(reset).forEach(key => {
              reset[key].checked = false;
            });
            return reset;
          });
        }, 100);
      }
      setErrors({});
    }
  }, [editTrade, isOpen]);

  // Dropzone configuration
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result;
          setFormData(prev => ({ ...prev, screenshot: result }));
          setScreenshotPreview(result);
        };
        reader.readAsDataURL(file);
      }
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleChecklistChange = (key) => {
    setChecklist(prev => ({
      ...prev,
      [key]: { ...prev[key], checked: !prev[key].checked }
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.pair.trim()) {
      newErrors.pair = 'Currency pair is required';
    }
    
    if (!formData.entryPrice || isNaN(parseFloat(formData.entryPrice)) || parseFloat(formData.entryPrice) <= 0) {
      newErrors.entryPrice = 'Valid entry price is required';
    }
    
    if (!formData.lotSize || isNaN(parseFloat(formData.lotSize)) || parseFloat(formData.lotSize) <= 0) {
      newErrors.lotSize = 'Valid lot size is required';
    }
    
    if (!formData.entryDate) {
      newErrors.entryDate = 'Entry date is required';
    }
    
    if (!formData.entryTime) {
      newErrors.entryTime = 'Entry time is required';
    }
    
    // Validate exit data if trade is closed
    if (!formData.isOpen) {
      if (!formData.exitPrice || isNaN(parseFloat(formData.exitPrice)) || parseFloat(formData.exitPrice) <= 0) {
        newErrors.exitPrice = 'Valid exit price is required for closed trades';
      }
      
      if (!formData.exitDate) {
        newErrors.exitDate = 'Exit date is required for closed trades';
      }
      
      if (!formData.exitTime) {
        newErrors.exitTime = 'Exit time is required for closed trades';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isChecklistComplete = () => {
    return Object.values(checklist).every(item => item.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    // Calculate P&L for closed trades
    const calculatedPnL = calculatePnL();
    
    const tradeData = {
      ...formData,
      entryPrice: parseFloat(formData.entryPrice),
      exitPrice: formData.exitPrice ? parseFloat(formData.exitPrice) : null,
      stopLoss: formData.stopLoss ? parseFloat(formData.stopLoss) : null,
      takeProfit: formData.takeProfit ? parseFloat(formData.takeProfit) : null,
      lotSize: parseFloat(formData.lotSize),
      pnl: calculatedPnL,
      checklist: checklist,
      id: editTrade ? editTrade.id : Date.now()
    };
    
    onSubmit(tradeData);
    onClose();
  };

  const calculatePnL = () => {
    if (!formData.entryPrice || !formData.exitPrice || !formData.lotSize || formData.isOpen) {
      return 0;
    }
    
    const entryPrice = parseFloat(formData.entryPrice);
    const exitPrice = parseFloat(formData.exitPrice);
    const lotSize = parseFloat(formData.lotSize);
    
    // Basic P&L calculation (simplified for major pairs)
    // In real implementation, you'd need to account for pip values per pair
    const pipDifference = formData.orderType === 'buy' 
      ? (exitPrice - entryPrice) 
      : (entryPrice - exitPrice);
    
    // Assuming 1 pip = 10 USD for 1 lot (simplified)
    const pipValue = 10;
    const pnl = pipDifference * 10000 * lotSize * pipValue;
    
    return pnl;
  };

  const removeScreenshot = () => {
    setFormData(prev => ({ ...prev, screenshot: null }));
    setScreenshotPreview(null);
  };

  const handleChecklistSave = (newChecklist) => {
    setChecklist(newChecklist);
    window.showNotification?.('CHECKLIST PROTOCOL UPDATED', 'success');
  };

  if (!isOpen) return null;

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title={editTrade ? 'MODIFY RAID LOG' : 'NEW QUEST LOG'}
      size="large"
      className="trade-entry-modal"
    >
      <form onSubmit={handleSubmit} className="trade-entry-form">
        <div className="form-layout">
          {/* Left Column - Trade Details */}
          <div className="trade-details-section">
            <h3 className="section-title">[RAID INFORMATION]</h3>
            
            <SystemInput
              label="TARGET MONSTER"
              name="pair"
              value={formData.pair}
              onChange={handleInputChange}
              placeholder="[TARGET: e.g., EUR/USD]"
              error={errors.pair}
              required
            />
            
            <div className="form-row">
              <SystemInput
                label="ENTRY PRICE"
                name="entryPrice"
                type="number"
                step="0.00001"
                value={formData.entryPrice}
                onChange={handleInputChange}
                placeholder="[ENTRY POINT]"
                error={errors.entryPrice}
                required
              />
              
              <div className="system-input-wrapper">
                <label className="system-input-label">STRIKE TYPE</label>
                <select
                  name="orderType"
                  value={formData.orderType}
                  onChange={handleInputChange}
                  className="system-select"
                >
                  <option value="buy">HUNTER STRIKE (Buy)</option>
                  <option value="sell">SHADOW STRIKE (Sell)</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <SystemInput
                label="STOP LOSS (Escape Route)"
                name="stopLoss"
                type="number"
                step="0.00001"
                value={formData.stopLoss}
                onChange={handleInputChange}
                placeholder="[SAFETY EXIT]"
                error={errors.stopLoss}
              />
              
              <SystemInput
                label="TAKE PROFIT (Loot Goal)"
                name="takeProfit"
                type="number"
                step="0.00001"
                value={formData.takeProfit}
                onChange={handleInputChange}
                placeholder="[TARGET LOOT]"
                error={errors.takeProfit}
              />
            </div>
            
            <SystemInput
              label="LOT SIZE (Attack Power)"
              name="lotSize"
              type="number"
              step="0.01"
              min="0.01"
              value={formData.lotSize}
              onChange={handleInputChange}
              placeholder="[POWER LEVEL: e.g., 0.10]"
              error={errors.lotSize}
              required
            />
            
            <div className="form-row">
              <SystemInput
                label="ENTRY DATE"
                name="entryDate"
                type="date"
                value={formData.entryDate}
                onChange={handleInputChange}
                error={errors.entryDate}
                required
              />
              
              <SystemInput
                label="ENTRY TIME"
                name="entryTime"
                type="time"
                value={formData.entryTime}
                onChange={handleInputChange}
                error={errors.entryTime}
                required
              />
            </div>
            
            {/* Trade Status Toggle */}
            <div className="trade-status-section">
              <label className="system-input-label">RAID STATUS</label>
              <div className="status-toggle">
                <label className="toggle-option">
                  <input
                    type="radio"
                    name="tradeStatus"
                    value="open"
                    checked={formData.isOpen}
                    onChange={() => setFormData(prev => ({ ...prev, isOpen: true, exitPrice: '', exitDate: '', exitTime: '' }))}
                  />
                  <span className="radio-custom"></span>
                  ACTIVE DUNGEON
                </label>
                <label className="toggle-option">
                  <input
                    type="radio"
                    name="tradeStatus"
                    value="closed"
                    checked={!formData.isOpen}
                    onChange={() => setFormData(prev => ({ ...prev, isOpen: false }))}
                  />
                  <span className="radio-custom"></span>
                  CLEARED DUNGEON
                </label>
              </div>
            </div>
            
            {/* Exit Details (only show if trade is closed) */}
            {!formData.isOpen && (
              <>
                <div className="exit-section">
                  <h4 className="subsection-title">[RAID COMPLETION DATA]</h4>
                  
                  <SystemInput
                    label="EXIT PRICE"
                    name="exitPrice"
                    type="number"
                    step="0.00001"
                    value={formData.exitPrice}
                    onChange={handleInputChange}
                    placeholder="[EXIT POINT]"
                    error={errors.exitPrice}
                    required={!formData.isOpen}
                  />
                  
                  <div className="form-row">
                    <SystemInput
                      label="EXIT DATE"
                      name="exitDate"
                      type="date"
                      value={formData.exitDate}
                      onChange={handleInputChange}
                      error={errors.exitDate}
                      required={!formData.isOpen}
                    />
                    
                    <SystemInput
                      label="EXIT TIME"
                      name="exitTime"
                      type="time"
                      value={formData.exitTime}
                      onChange={handleInputChange}
                      error={errors.exitTime}
                      required={!formData.isOpen}
                    />
                  </div>
                  
                  {/* Show calculated P&L */}
                  <div className="pnl-display">
                    <label className="system-input-label">CALCULATED P/L</label>
                    <div className={`pnl-value ${calculatePnL() >= 0 ? 'positive' : 'negative'}`}>
                      {calculatePnL() >= 0 ? '+' : ''}${calculatePnL().toFixed(2)}
                    </div>
                  </div>
                </div>
              </>
            )}
            
            <div className="system-input-wrapper">
              <label className="system-input-label">HUNTER'S SKILLS USED</label>
              <input
                className="system-input"
                name="strategyTags"
                value={formData.strategyTags}
                onChange={handleInputChange}
                placeholder="[STRATEGY TAGS: e.g., Breakout, Trend Following]"
              />
            </div>
            
            <div className="system-input-wrapper">
              <label className="system-input-label">RAID NOTES</label>
              <textarea
                className="system-textarea"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="[DETAILED CONQUEST REPORT]"
                rows={4}
              />
            </div>
            
            {/* Screenshot Upload */}
            <div className="screenshot-section">
              <label className="system-input-label">PROOF OF CONQUEST</label>
              
              {!screenshotPreview ? (
                <div 
                  {...getRootProps()} 
                  className={`screenshot-dropzone ${isDragActive ? 'active' : ''}`}
                >
                  <input {...getInputProps()} />
                  <div className="dropzone-content">
                    <span className="dropzone-icon">📷</span>
                    <span className="dropzone-text">
                      {isDragActive 
                        ? '[RECEIVING CONQUEST PROOF]' 
                        : '[UPLOAD PROOF OF CONQUEST]'
                      }
                    </span>
                    <span className="dropzone-hint">
                      Drag & drop or click to select screenshot
                    </span>
                  </div>
                </div>
              ) : (
                <div className="screenshot-preview">
                  <img src={screenshotPreview} alt="Trade screenshot" />
                  <button 
                    type="button" 
                    className="remove-screenshot"
                    onClick={removeScreenshot}
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Right Column - Architect's Checklist */}
          <div className="checklist-section">
            <div className="checklist-header">
              <h3 className="section-title">[ARCHITECT'S CHECKLIST]</h3>
              <SystemButton
                type="button"
                variant="secondary"
                size="small"
                onClick={() => setIsChecklistManagerOpen(true)}
              >
                CUSTOMIZE
              </SystemButton>
            </div>
            <p className="checklist-subtitle">
              Complete all requirements before logging the raid
            </p>
            
            <div className="checklist-items">
              {Object.entries(checklist).map(([key, item]) => (
                <div key={key} className="checklist-item">
                  <label className="checklist-label">
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => handleChecklistChange(key)}
                      className="checklist-checkbox"
                    />
                    <span className="checkmark"></span>
                    <span className="checklist-text">{item.label}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Submit Section */}
        <div className="submit-section">
          <hr className="system-separator" />
          <div className="form-actions">
            <SystemButton
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              CANCEL MISSION
            </SystemButton>
            
            <SystemButton
              type="submit"
              variant="primary"
              disabled={!isChecklistComplete()}
              className={isChecklistComplete() ? 'quest-ready' : ''}
            >
              {editTrade ? 'UPDATE LOG' : 'SAVE LOG'}
            </SystemButton>
          </div>
        </div>
      </form>
      
      <ChecklistManager
        isOpen={isChecklistManagerOpen}
        onClose={() => setIsChecklistManagerOpen(false)}
        onSave={handleChecklistSave}
      />
    </SystemModal>
  );
};

export default TradeEntryModal;