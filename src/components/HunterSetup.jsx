/**
 * HunterSetup - Initial Hunter Rank Initiation
 * Sets up the user's starting mana and hunter profile
 */
import React, { useState } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './HunterSetup.css';

const HunterSetup = ({ isOpen, onClose, onComplete }) => {
  const [formData, setFormData] = useState({
    hunterName: '',
    initialBalance: '',
    currency: 'USD',
    riskPercentage: '2'
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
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
    
    const hunterProfile = {
      hunterName: formData.hunterName.trim(),
      initialBalance: parseFloat(formData.initialBalance),
      currency: formData.currency,
      riskPercentage: parseFloat(formData.riskPercentage),
      createdAt: new Date().toISOString(),
      level: 1,
      experience: 0
    };
    
    onComplete(hunterProfile);
  };

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="HUNTER RANK INITIATION"
      size="medium"
      className="hunter-setup"
      closeOnBackdrop={false}
    >
      <div className="setup-content">
        <div className="setup-header">
          <h2 className="setup-subtitle">[SYSTEM ACTIVATION PROTOCOL]</h2>
          <p className="setup-description">
            Initialize your Hunter Interface and set your starting mana reserves.
            This will establish your baseline power level for tracking growth.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="setup-form">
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

          <div className="risk-explanation">
            <p className="risk-text">
              Risk percentage determines how much of your mana you're willing to lose per raid.
              Recommended: 1-3% for conservative hunters, 3-5% for aggressive hunters.
            </p>
          </div>

          <div className="setup-actions">
            <hr className="system-separator" />
            <SystemButton
              type="submit"
              variant="primary"
              size="large"
              className="initiate-button"
            >
              INITIATE HUNTER PROTOCOL
            </SystemButton>
          </div>
        </form>
      </div>
    </SystemModal>
  );
};

export default HunterSetup;