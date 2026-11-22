import React, { useState, useRef } from 'react';
import './misionButton.css';
import misionIcon from '../icons/mision.png';

import { assetService } from '../../utils/assetService';
const hoverSound = assetService.getAudioUrl('hover.mp3');
const clickSound = assetService.getAudioUrl('click.mp3');

const MisionButton = ({ 
  title = "MISIÓN", 
  onClick, 
  isSelected = false,
  className = "" 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverAudioRef = useRef(new Audio(hoverSound));
  const clickAudioRef = useRef(new Audio(clickSound));

  hoverAudioRef.current.volume = 0.8;
  clickAudioRef.current.volume = 0.8;

  const handleClick = () => {
    clickAudioRef.current.currentTime = 0;
    clickAudioRef.current.play();
    if (onClick) {
      onClick();
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    hoverAudioRef.current.currentTime = 0;
    hoverAudioRef.current.play();
  };

  return (
    <button
      className={`mision-button ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''} ${className}`}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img src={misionIcon} alt="Misión" className="mision-icon" />
      <span className="mision-title">{title}</span>
    </button>
  );
};

export default MisionButton;
