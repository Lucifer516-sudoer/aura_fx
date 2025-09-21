/**
 * HunterProfileEditor - Modify Hunter Profile Settings
 * Allows editing of hunter profile including initial balance adjustments
 */
import React, { useState, useEffect } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './HunterProfileEditor.css';

const HunterProfileEditor = ({ isOpen, onClose, onSave, hunterProfile, currentBalance }) => {
  const [formData, setFormData] = useState({
    hunterName: '',
    initialBalance: '',
    currency: 'USD',
    riskPercentage: '2'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen && hunterProfile) {
      setFormData({
        hunterName: hunterProfile.hunterName || '',
        initialBalance: hunterProfile.initialBalance || '',
        currency: hunterProfile.currency || 'USD',
        riskPercentage: hunterProfile.riskPercentage || '2'
      });
    }
  }, [isOpen, hunterProfile]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.hunterName.trim()) {
      newErrors.hunterName = 'Hunter name is required';
    }
    
    if (!formData.initialBalance || isNaN(parseFloat(formData.initialBalance)) || parseFloat(formData.initialBalance) <= 0) {
      newErrors.initialBalance = 'Valid initial balance is required';
    }
    
    if (!formData.riskPercentage || isNaN(parseFloat(formData.riskPercentage)) || parseFloat(formData.riskPercentage) <= 0) {
      newErrors.riskPercentage = 'Valid risk percentage is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const updatedProfile = {
      ...hunterProfile,
      hunterName: formData.hunterName.trim(),
      initialBalance: parseFloat(formData.initialBalance),
      currency: formData.currency,
      riskPercentage: parseFloat(formData.riskPercentage),
      lastModified: new Date().toISOString()
    };
    
    onSave(updatedProfile);
    onClose();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: hunterProfile?.currency || 'USD'
    }).format(amount);
  };

  const initialBalanceChange = parseFloat(formData.initialBalance) - (hunterProfile?.initialBalance || 0);

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="HUNTER PROFILE MODIFICATION"
      size="medium"
      className="hunter-profile-editor"
    >
      <div className="editor-content">
        <div className="editor-header">
          <h3 className="editor-subtitle">[PROFILE ADJUSTMENT PROTOCOL]</h3>
          <p className="editor-description">
            Modify your hunter profile settings. Changes to initial balance will be reflected in your analytics.
          </p>
          
          <div className="current-status">
            <div className="status-item">
              <span className="status-label">Current Mana:</span>
              <span className="status-value glow-text-gold">{formatCurrency(currentBalance)}</span>
            </div>
            <div className="status-item">
              <span className="status-label">Hunter Level:</span>
              <span className="status-value glow-text-gold">{Math.floor((Math.max(currentBalance - (hunterProfile?.initialBalance || 0), 0)) / 1000) + 1}</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="editor-form">
          <SystemInput
            label="HUNTER DESIGNATION"
            name="hunterName"
            value={formData.hunterName}
            onChange={handleInputChange}
            placeholder="[ENTER YOUR HUNTER NAME]"
            error={errors.hunterName}
            required
          />

          <SystemInput
            label="INITIAL MANA RESERVES"
            name="initialBalance"
            type="number"
            step="0.01"
            min="0"
            value={formData.initialBalance}
            onChange={handleInputChange}
            placeholder="[STARTING BALANCE: e.g., 10000.00]"
            error={errors.initialBalance}
            required
          />

          {initialBalanceChange !== 0 && (
            <div className="balance-adjustment-warning">
              <div className="warning-header">⚠️ BALANCE ADJUSTMENT DETECTED</div>
              <div className="warning-content">
                <p>Initial balance change: <span className={initialBalanceChange > 0 ? 'glow-text-positive' : 'glow-text-negative'}>
                  {initialBalanceChange > 0 ? '+' : ''}{formatCurrency(initialBalanceChange)}
                </span></p>
                <p className="warning-note">
                  This will affect your growth calculations and analytics. Use "Mana Management" for regular deposits/withdrawals instead.
                </p>
              </div>
            </div>
          )}

          <div className="system-input-wrapper">
            <label className="system-input-label">CURRENCY TYPE</label>
            <select
              name="currency"
              value={formData.currency}
              onChange={handleInputChange}
              className="system-select"
            >
              <option value="USD">USD - United States Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CHF">CHF - Swiss Franc</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="AUD">AUD - Australian Dollar</option>
            </select>
          </div>

          <SystemInput
            label="RISK TOLERANCE PER RAID"
            name="riskPercentage"
            type="number"
            step="0.1"
            min="0.1"
            max="10"
            value={formData.riskPercentage}
            onChange={handleInputChange}
            placeholder="[RISK %: e.g., 2.0]"
            error={errors.riskPercentage}
            required
          />

          <div className="profile-actions">
            <hr className="system-separator" />
            <div className="action-buttons">
              <SystemButton
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                CANCEL CHANGES
              </SystemButton>
              <SystemButton
                type="submit"
                variant="primary"
              >
                UPDATE PROFILE
              </SystemButton>
            </div>
          </div>
        </form>
      </div>
    </SystemModal>
  );
};

export default HunterProfileEditor;