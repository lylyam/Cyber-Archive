import React from 'react';
import './CyberButton2.css';
import { playHoverSound, playClickSound } from '../../utils/audioUtils';

function CyberButton2({ 
  children, 
  onClick, 
  className = '', 
  disabled = false,
  type = 'button',
  variant = 'primary'
}) {
  const handleClick = (e) => {
    if (!disabled) {
      playClickSound();
      if (onClick) onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={`cyber-btn-2 ${variant} ${className}`}
      onClick={handleClick}
      disabled={disabled}
      onMouseEnter={playHoverSound}
    >
      <svg width="185" height="46" viewBox="0 0 185 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="button-shape">
        <path className="button-bg" d="M1.00526 38.1923V45.5H8.17413V0.5H1.00526L1 25.1154L3.26385 27.4231L3.26911 35.8846L1.00526 38.1923Z"/>
        <path className="button-stroke" d="M8.17413 0.5H54.2058L57.6016 3.96154H184V38.1923L176.831 45.5H8.17413M8.17413 0.5V45.5M8.17413 0.5H1.00526L1 25.1154L3.26385 27.4231L3.26911 35.8846L1.00526 38.1923V45.5H8.17413"/>
      </svg>
      <span className="button-content">{children}</span>
    </button>
  );
}

export default CyberButton2; 