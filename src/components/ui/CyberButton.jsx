import React from 'react';
import './CyberButton.css';
import { playHoverSound, playClickSound } from '../../utils/audioUtils';

function CyberButton({ 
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

  const handleMouseEnter = () => {
    if (!disabled) {
      playHoverSound();
    }
  };

  return (
    <button
      type={type}
      className={`cyber-btn ${variant} ${className}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
    >
      <svg width="309" height="80" viewBox="0 0 309 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="button-shape">
        <style>
          {`
            .button-bg {
              fill: rgba(243, 81, 76, 0.2);
              transition: fill 0.2s ease;
            }
            .button-stroke {
              stroke: rgba(243, 81, 76, 0.2);
              stroke-width: 2;
              transition: all 0.2s ease;
            }
            .button:hover .button-bg {
              fill: rgba(243, 81, 76, 0.4);
            }
            .button:hover .button-stroke {
              stroke: #F3514C;
            }
          `}
        </style>
        <g className="button">
          <path className="button-bg" d="M1 70V79.5H9.5V1H1V47L4 50V67L1 70Z"/>
          <path className="button-stroke" d="M9.5 1H71.5L76 5.5H308V70L298.5 79.5H9.5M9.5 1V79.5M9.5 1H1V47L4 50V67L1 70V79.5H9.5"/>
        </g>
      </svg>
      <span className="button-content">{children}</span>
    </button>
  );
}

export default CyberButton; 