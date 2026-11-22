import React from "react";
import "./CyberButtonMini.css";
import arrowIcon from "../icons/arrow.png";
import { playHoverSound, playClickSound } from '../../utils/audioUtils';

const CyberButtonMini = ({ onClick }) => {
  const handleClick = (e) => {
    playClickSound();
    if (onClick) onClick(e);
  };

  return (
    <button className="cyber-btn-mini" onClick={handleClick} onMouseEnter={playHoverSound}>
      <img src={arrowIcon} alt="Arrow" className="arrow-icon" />
    </button>
  );
};

export default CyberButtonMini;
