/**
 * BalanceManager - Mana Management System
 * Track deposits (Mana gained) and withdrawals (Mana spent)
 */
import React, { useState } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './BalanceManager.css';

const BalanceManager = ({ isOpen, onClose, onTransaction, currentBalance, hunterProfile }) => {
  const [formData, setFormData] = useState({
    type: 'deposit', // deposit or withdrawal
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.amount || isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }
    
    if (formData.type === 'withdrawal' && parseFloat(formData.amount) > currentBalance) {
      newErrors.amount = 'Insufficient mana reserves for withdrawal';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const transaction = {
      id: Date.now(),
      type: formData.type,
      amount: parseFloat(formData.amount),
      description: formData.description.trim(),
      date: formData.date,
      timestamp: new Date().toISOString()
    };
    
    onTransaction(transaction);
    
    // Reset form
    setFormData({
      type: 'deposit',
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
    
    onClose();
  };

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="MANA MANAGEMENT PROTOCOL"
      size="medium"
      className="balance-manager"
    >
      <div className="balance-content">
        <div className="balance-header">
          <h3 className="balance-subtitle">[BALANCE ADJUSTMENT SYSTEM]</h3>
          <div className="current-balance">
            <span className="balance-label">Current Mana Reserves:</span>
            <span className="balance-value glow-text-gold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: hunterProfile?.currency || 'USD'
              }).format(currentBalance)}
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="balance-form">
          <div className="transaction-type">
            <label className="system-input-label">TRANSACTION TYPE</label>
            <div className="type-selector">
              <button
                type="button"
                className={`type-button ${formData.type === 'deposit' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'deposit' }))}
              >
                <span className="type-icon">↗️</span>
                MANA INFUSION
                <span className="type-desc">(Deposit)</span>
              </button>
              <button
                type="button"
                className={`type-button ${formData.type === 'withdrawal' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, type: 'withdrawal' }))}
              >
                <span className="type-icon">↙️</span>
                MANA EXTRACTION
                <span className="type-desc">(Withdrawal)</span>
              </button>
            </div>
          </div>

          <SystemInput
            label={formData.type === 'deposit' ? 'MANA INFUSION AMOUNT' : 'MANA EXTRACTION AMOUNT'}
            name="amount"
            type="number"
            step="0.01"
            min="0.01"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="[Enter amount]"
            error={errors.amount}
            required
          />

          <SystemInput
            label="TRANSACTION DESCRIPTION"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="[Reason for balance adjustment]"
            error={errors.description}
            required
          />

          <SystemInput
            label="TRANSACTION DATE"
            name="date"
            type="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />

          <div className="transaction-preview">
            <div className="preview-item">
              <span className="preview-label">Transaction Impact:</span>
              <span className={`preview-value ${formData.type === 'deposit' ? 'glow-text-positive' : 'glow-text-negative'}`}>
                {formData.amount && !isNaN(parseFloat(formData.amount)) 
                  ? `${formData.type === 'deposit' ? '+' : '-'}${new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: hunterProfile?.currency || 'USD'
                    }).format(parseFloat(formData.amount))}`
                  : '---'
                }
              </span>
            </div>
            <div className="preview-item">
              <span className="preview-label">New Balance:</span>
              <span className="preview-value glow-text-gold">
                {formData.amount && !isNaN(parseFloat(formData.amount))
                  ? new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: hunterProfile?.currency || 'USD'
                    }).format(
                      currentBalance + (formData.type === 'deposit' ? parseFloat(formData.amount) : -parseFloat(formData.amount))
                    )
                  : new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: hunterProfile?.currency || 'USD'
                    }).format(currentBalance)
                }
              </span>
            </div>
          </div>

          <div className="balance-actions">
            <hr className="system-separator" />
            <div className="action-buttons">
              <SystemButton
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                CANCEL TRANSACTION
              </SystemButton>
              <SystemButton
                type="submit"
                variant="primary"
                disabled={!formData.amount || !formData.description}
              >
                {formData.type === 'deposit' ? 'EXECUTE INFUSION' : 'EXECUTE EXTRACTION'}
              </SystemButton>
            </div>
          </div>
        </form>
      </div>
    </SystemModal>
  );
};

export default BalanceManager;