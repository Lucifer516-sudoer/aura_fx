/**
 * PsychologyJournal - Hunter's Mindset Tracker
 * Track mood, emotions, and mental state before/after raids
 */
import React, { useState, useEffect } from 'react';
import { SystemModal, SystemButton, SystemInput } from './index.js';
import './PsychologyJournal.css';

const PsychologyJournal = ({ isOpen, onClose, onSave, editEntry = null }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    preRaidMood: 5,
    postRaidMood: 5,
    emotions: [],
    marketSentiment: 'neutral',
    confidenceLevel: 5,
    riskTolerance: 5,
    lessons: '',
    improvements: '',
    goals: '',
    notes: ''
  });

  const emotionOptions = [
    { id: 'confident', label: 'Confident', color: '#00ff88' },
    { id: 'focused', label: 'Focused', color: '#4facfe' },
    { id: 'calm', label: 'Calm', color: '#54a0ff' },
    { id: 'excited', label: 'Excited', color: '#feca57' },
    { id: 'anxious', label: 'Anxious', color: '#ff9ff3' },
    { id: 'fearful', label: 'Fearful', color: '#ff6b6b' },
    { id: 'greedy', label: 'Greedy', color: '#ff7675' },
    { id: 'frustrated', label: 'Frustrated', color: '#fd79a8' },
    { id: 'euphoric', label: 'Euphoric', color: '#fdcb6e' },
    { id: 'disciplined', label: 'Disciplined', color: '#6c5ce7' },
    { id: 'impatient', label: 'Impatient', color: '#fd79a8' },
    { id: 'analytical', label: 'Analytical', color: '#00b894' }
  ];

  const moodLabels = {
    1: 'Very Negative',
    2: 'Negative',
    3: 'Slightly Negative',
    4: 'Neutral-',
    5: 'Neutral',
    6: 'Neutral+',
    7: 'Slightly Positive',
    8: 'Positive',
    9: 'Very Positive',
    10: 'Exceptional'
  };

  useEffect(() => {
    if (isOpen) {
      if (editEntry) {
        setFormData({
          date: editEntry.date || new Date().toISOString().split('T')[0],
          preRaidMood: editEntry.preRaidMood || 5,
          postRaidMood: editEntry.postRaidMood || 5,
          emotions: editEntry.emotions || [],
          marketSentiment: editEntry.marketSentiment || 'neutral',
          confidenceLevel: editEntry.confidenceLevel || 5,
          riskTolerance: editEntry.riskTolerance || 5,
          lessons: editEntry.lessons || '',
          improvements: editEntry.improvements || '',
          goals: editEntry.goals || '',
          notes: editEntry.notes || ''
        });
      } else {
        setFormData({
          date: new Date().toISOString().split('T')[0],
          preRaidMood: 5,
          postRaidMood: 5,
          emotions: [],
          marketSentiment: 'neutral',
          confidenceLevel: 5,
          riskTolerance: 5,
          lessons: '',
          improvements: '',
          goals: '',
          notes: ''
        });
      }
    }
  }, [editEntry, isOpen]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: parseInt(value) }));
  };

  const toggleEmotion = (emotionId) => {
    setFormData(prev => ({
      ...prev,
      emotions: prev.emotions.includes(emotionId)
        ? prev.emotions.filter(id => id !== emotionId)
        : [...prev.emotions, emotionId]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const journalEntry = {
      id: editEntry?.id || Date.now(),
      ...formData,
      timestamp: new Date().toISOString()
    };
    
    onSave(journalEntry);
    onClose();
  };

  const getMoodColor = (mood) => {
    if (mood <= 3) return '#ff4757';
    if (mood <= 4) return '#ff6348';
    if (mood <= 6) return '#feca57';
    if (mood <= 7) return '#48dbfb';
    if (mood <= 8) return '#0abde3';
    return '#00d2d3';
  };

  return (
    <SystemModal
      isOpen={isOpen}
      onClose={onClose}
      title="HUNTER'S MINDSET ARCHIVE"
      size="large"
      className="psychology-journal"
    >
      <div className="journal-content">
        <div className="journal-header">
          <h3 className="journal-subtitle">[PSYCHOLOGICAL WARFARE TRACKING]</h3>
          <p className="journal-description">
            Document your mental state and emotional patterns to master the psychological aspect of trading.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="journal-form">
          <div className="form-grid">
            {/* Date */}
            <div className="form-section">
              <SystemInput
                label="RAID DATE"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Mood Tracking */}
            <div className="form-section mood-section">
              <h4 className="section-title">MOOD FLUCTUATION ANALYSIS</h4>
              
              <div className="mood-tracker">
                <div className="mood-item">
                  <label className="mood-label">Pre-Raid Mental State</label>
                  <div className="slider-container">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={formData.preRaidMood}
                      onChange={(e) => handleSliderChange('preRaidMood', e.target.value)}
                      className="mood-slider"
                      style={{'--slider-color': getMoodColor(formData.preRaidMood)}}
                    />
                    <div className="mood-display">
                      <span className="mood-value" style={{color: getMoodColor(formData.preRaidMood)}}>
                        {formData.preRaidMood}
                      </span>
                      <span className="mood-text">{moodLabels[formData.preRaidMood]}</span>
                    </div>
                  </div>
                </div>

                <div className="mood-item">
                  <label className="mood-label">Post-Raid Mental State</label>
                  <div className="slider-container">
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={formData.postRaidMood}
                      onChange={(e) => handleSliderChange('postRaidMood', e.target.value)}
                      className="mood-slider"
                      style={{'--slider-color': getMoodColor(formData.postRaidMood)}}
                    />
                    <div className="mood-display">
                      <span className="mood-value" style={{color: getMoodColor(formData.postRaidMood)}}>
                        {formData.postRaidMood}
                      </span>
                      <span className="mood-text">{moodLabels[formData.postRaidMood]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Emotions */}
            <div className="form-section emotions-section">
              <h4 className="section-title">EMOTIONAL STATE MARKERS</h4>
              <div className="emotions-grid">
                {emotionOptions.map(emotion => (
                  <button
                    key={emotion.id}
                    type="button"
                    className={`emotion-tag ${formData.emotions.includes(emotion.id) ? 'active' : ''}`}
                    onClick={() => toggleEmotion(emotion.id)}
                    style={{
                      '--emotion-color': emotion.color,
                      borderColor: formData.emotions.includes(emotion.id) ? emotion.color : 'rgba(79, 172, 254, 0.3)',
                      backgroundColor: formData.emotions.includes(emotion.id) ? `${emotion.color}20` : 'transparent'
                    }}
                  >
                    {emotion.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Additional Metrics */}
            <div className="form-section metrics-section">
              <h4 className="section-title">PSYCHOLOGICAL METRICS</h4>
              
              <div className="metrics-grid">
                <div className="metric-item">
                  <label className="metric-label">Market Sentiment Perception</label>
                  <select
                    name="marketSentiment"
                    value={formData.marketSentiment}
                    onChange={handleInputChange}
                    className="system-select"
                  >
                    <option value="very-bearish">Very Bearish</option>
                    <option value="bearish">Bearish</option>
                    <option value="neutral">Neutral</option>
                    <option value="bullish">Bullish</option>
                    <option value="very-bullish">Very Bullish</option>
                  </select>
                </div>

                <div className="metric-item">
                  <label className="metric-label">Confidence Level ({formData.confidenceLevel}/10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.confidenceLevel}
                    onChange={(e) => handleSliderChange('confidenceLevel', e.target.value)}
                    className="metric-slider"
                  />
                </div>

                <div className="metric-item">
                  <label className="metric-label">Risk Tolerance ({formData.riskTolerance}/10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.riskTolerance}
                    onChange={(e) => handleSliderChange('riskTolerance', e.target.value)}
                    className="metric-slider"
                  />
                </div>
              </div>
            </div>

            {/* Journal Text Areas */}
            <div className="form-section text-section">
              <h4 className="section-title">MENTAL WARFARE NOTES</h4>
              
              <div className="textarea-grid">
                <div className="textarea-item">
                  <label className="textarea-label">Lessons Learned</label>
                  <textarea
                    name="lessons"
                    value={formData.lessons}
                    onChange={handleInputChange}
                    placeholder="What did you learn from today's trading session?"
                    className="system-textarea"
                    rows="3"
                  />
                </div>

                <div className="textarea-item">
                  <label className="textarea-label">Areas for Improvement</label>
                  <textarea
                    name="improvements"
                    value={formData.improvements}
                    onChange={handleInputChange}
                    placeholder="What could you improve for next time?"
                    className="system-textarea"
                    rows="3"
                  />
                </div>

                <div className="textarea-item">
                  <label className="textarea-label">Tomorrow's Goals</label>
                  <textarea
                    name="goals"
                    value={formData.goals}
                    onChange={handleInputChange}
                    placeholder="What are your objectives for the next trading session?"
                    className="system-textarea"
                    rows="3"
                  />
                </div>

                <div className="textarea-item">
                  <label className="textarea-label">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Any other thoughts, observations, or insights?"
                    className="system-textarea"
                    rows="4"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="journal-actions">
            <hr className="system-separator" />
            <div className="action-buttons">
              <SystemButton
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                CANCEL ENTRY
              </SystemButton>
              <SystemButton
                type="submit"
                variant="primary"
              >
                SAVE TO ARCHIVE
              </SystemButton>
            </div>
          </div>
        </form>
      </div>
    </SystemModal>
  );
};

export default PsychologyJournal;