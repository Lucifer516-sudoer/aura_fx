/**
 * ChecklistManager - Allows traders to customize their trade setup checklist
 * The Architect's Grimoire can be modified to fit individual trading strategies
 */
import React, { useState, useEffect } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './ChecklistManager.css';

const ChecklistManager = ({ isOpen, onClose, onSave }) => {
  const [checklistItems, setChecklistItems] = useState([]);
  const [newItemLabel, setNewItemLabel] = useState('');

  // Default checklist items
  const defaultChecklist = [
    { id: 'market-analysis', label: 'Market Analysis Completed', order: 0 },
    { id: 'risk-assessment', label: 'Risk Assessment Calculated', order: 1 },
    { id: 'entry-confirmation', label: 'Entry Signal Confirmed', order: 2 },
    { id: 'stop-loss-set', label: 'Stop Loss Level Set', order: 3 },
    { id: 'take-profit-set', label: 'Take Profit Target Set', order: 4 },
    { id: 'position-size', label: 'Position Size Verified', order: 5 },
    { id: 'trading-plan', label: 'Trading Plan Documented', order: 6 },
    { id: 'emotional-state', label: 'Emotional State Assessed', order: 7 }
  ];

  useEffect(() => {
    if (isOpen) {
      // Load checklist from localStorage or use defaults
      const savedChecklist = localStorage.getItem('trading-checklist');
      if (savedChecklist) {
        try {
          setChecklistItems(JSON.parse(savedChecklist));
        } catch (error) {
          setChecklistItems(defaultChecklist);
        }
      } else {
        setChecklistItems(defaultChecklist);
      }
    }
  }, [isOpen]);

  const addChecklistItem = () => {
    if (!newItemLabel.trim()) return;

    const newItem = {
      id: `custom-${Date.now()}`,
      label: newItemLabel.trim(),
      order: checklistItems.length
    };

    setChecklistItems(prev => [...prev, newItem]);
    setNewItemLabel('');
  };

  const removeChecklistItem = (id) => {
    setChecklistItems(prev => prev.filter(item => item.id !== id));
  };

  const updateChecklistItem = (id, newLabel) => {
    setChecklistItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, label: newLabel } : item
      )
    );
  };

  const moveItemUp = (index) => {
    if (index === 0) return;
    const newItems = [...checklistItems];
    [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
    setChecklistItems(newItems);
  };

  const moveItemDown = (index) => {
    if (index === checklistItems.length - 1) return;
    const newItems = [...checklistItems];
    [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
    setChecklistItems(newItems);
  };

  const resetToDefaults = () => {
    setChecklistItems(defaultChecklist);
  };

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('trading-checklist', JSON.stringify(checklistItems));
    
    // Convert to the format expected by TradeEntryModal
    const checklistForModal = {};
    checklistItems.forEach(item => {
      checklistForModal[item.id] = {
        checked: false,
        label: item.label
      };
    });
    
    onSave(checklistForModal);
    onClose();
  };

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="ARCHITECT'S GRIMOIRE"
      size="large"
      className="checklist-manager"
    >
      <div className="checklist-manager-content">
        <div className="manager-header">
          <p className="manager-subtitle">
            [CUSTOMIZE YOUR TRADE SETUP VERIFICATION PROTOCOL]
          </p>
        </div>

        <div className="checklist-items-manager">
          <h3 className="section-title">[CURRENT CHECKLIST ITEMS]</h3>
          
          <div className="items-list">
            {checklistItems.map((item, index) => (
              <div key={item.id} className="checklist-item-editor">
                <div className="item-controls">
                  <button 
                    type="button"
                    className="move-button"
                    onClick={() => moveItemUp(index)}
                    disabled={index === 0}
                    title="Move Up"
                  >
                    ↑
                  </button>
                  <button 
                    type="button"
                    className="move-button"
                    onClick={() => moveItemDown(index)}
                    disabled={index === checklistItems.length - 1}
                    title="Move Down"
                  >
                    ↓
                  </button>
                </div>
                
                <SystemInput
                  value={item.label}
                  onChange={(e) => updateChecklistItem(item.id, e.target.value)}
                  placeholder="[CHECKLIST ITEM DESCRIPTION]"
                  className="item-input"
                />
                
                <button 
                  type="button"
                  className="remove-button"
                  onClick={() => removeChecklistItem(item.id)}
                  title="Remove Item"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="add-item-section">
          <h3 className="section-title">[ADD NEW VERIFICATION STEP]</h3>
          <div className="add-item-form">
            <SystemInput
              value={newItemLabel}
              onChange={(e) => setNewItemLabel(e.target.value)}
              placeholder="[NEW CHECKLIST ITEM: e.g., News Events Checked]"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addChecklistItem();
                }
              }}
            />
            <SystemButton
              type="button"
              onClick={addChecklistItem}
              disabled={!newItemLabel.trim()}
            >
              ADD STEP
            </SystemButton>
          </div>
        </div>

        <div className="manager-actions">
          <hr className="system-separator" />
          <div className="action-buttons">
            <SystemButton
              type="button"
              variant="secondary"
              onClick={resetToDefaults}
            >
              RESET TO DEFAULTS
            </SystemButton>
            
            <div className="primary-actions">
              <SystemButton
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                CANCEL
              </SystemButton>
              
              <SystemButton
                type="button"
                variant="primary"
                onClick={handleSave}
              >
                SAVE PROTOCOL
              </SystemButton>
            </div>
          </div>
        </div>
      </div>
    </SystemModal>
  );
};

export default ChecklistManager;