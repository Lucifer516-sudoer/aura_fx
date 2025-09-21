/**
 * NotificationSystem - System alerts and feedback messages
 * Provides feedback for user actions in the style of System notifications
 */
import React, { useState, useEffect } from 'react';
import './NotificationSystem.css';

let notificationId = 0;

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'info', duration = 3000) => {
    const id = ++notificationId;
    const notification = { id, message, type, duration };
    
    setNotifications(prev => [...prev, notification]);
    
    if (duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, duration);
    }
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Expose the addNotification function globally
  useEffect(() => {
    window.showNotification = addNotification;
    return () => {
      delete window.showNotification;
    };
  }, []);

  return (
    <div className="notification-container">
      {notifications.map(notification => (
        <div 
          key={notification.id}
          className={`notification ${notification.type}`}
          onClick={() => removeNotification(notification.id)}
        >
          <span className="notification-message">
            [{notification.message}]
          </span>
        </div>
      ))}
    </div>
  );
};

export default NotificationSystem;