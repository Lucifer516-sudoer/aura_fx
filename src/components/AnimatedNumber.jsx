/**
 * AnimatedNumber - Creates a ticking animation effect for number changes
 * Provides the power-up feeling when stats change
 */
import React, { useState, useEffect } from 'react';

const AnimatedNumber = ({ 
  value, 
  duration = 1000,
  className = '',
  formatFn = (n) => n,
  ...props 
}) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (displayValue !== value) {
      setIsAnimating(true);
      
      const startTime = Date.now();
      const startValue = displayValue;
      const endValue = value;
      const change = endValue - startValue;

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        const currentValue = startValue + (change * easeOutQuart);
        setDisplayValue(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setDisplayValue(endValue);
          setIsAnimating(false);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [value, duration]);

  return (
    <span 
      className={`animated-number ${isAnimating ? 'animating' : ''} ${className}`}
      {...props}
    >
      {formatFn(displayValue)}
    </span>
  );
};

export default AnimatedNumber;