import React from 'react';
import './cyberpunkBackground.css';

function CyberpunkBackground() {
  const generateBinary = () => {
    return Array.from({ length: 50 }, () => 
      Math.random() > 0.5 ? '1' : '0'
    ).join('\n');
  };

  return (
    <div className="cyberpunk-bg">
      <div className="code-overlay"></div>
      
      <div className="binary-column left">
        <div className="binary-line">
          {generateBinary()}
        </div>
      </div>
      
      <div className="binary-column right">
        <div className="binary-line">
          {generateBinary()}
        </div>
      </div>
      
      <div className="vertical-text">
        <p>SHARD 1/1 // NOBODY LEAVES NIGHT CITY</p>
      </div>
    </div>
  );
}

export default CyberpunkBackground; 