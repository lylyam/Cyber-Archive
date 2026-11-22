import React, { useState } from 'react';
import Menu from './ui/Menu';
import CyberpunkBackground from './ui/CyberpunkBackground';
import CyberButton2 from './ui/CyberButton2';
import NumberGameModal from './ui/NumberGameModal';
import hackicon from './icons/hackicon.png';
import './styles/decryption.css';
import { useIsMobile } from '../hooks/useIsMobile';
import decryptionContent from '../content/decryption.json';

// All decryption copy lives in src/content/decryption.json.
// The binary shown on each card is derived from its word (8-bit ASCII),
// so editing the word in the JSON keeps the puzzle consistent.
const { ui, levels } = decryptionContent;
const toBinary = (text) =>
  [...text].map((char) => char.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');

function Decryption({ onNavigate }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setDecryptedText] = useState('');
  const [currentLevel, setCurrentLevel] = useState(null);

  const handleDecrypt = (level) => {
    setCurrentLevel(level);
    setIsModalOpen(true);
  };

  const handleGameSuccess = () => {
    const level = levels.find((l) => l.id === currentLevel);
    setDecryptedText(level ? level.word : '');
  };

  const isMobile = useIsMobile();

  return (
    <div className="decryption-container">
      <Menu onNavigate={onNavigate} bottomLeftContent={
        isMobile ? (
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        ) : null
      } />
      {!isMobile && (
        <div className="bottom-left-container">
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        </div>
      )}
      <CyberpunkBackground />
      <div className="decryption-content">
        <div className="decryption-cards">
          {levels.map((level) => (
            <div className="cyberr-card" key={level.id}>
              <div className="card-header">
                <div className="card-icon">
                  <img src={hackicon} alt="Decryption Icon" style={{ width: '30px', height: '30px' }} />
                </div>
                <h3 className="card-title">{level.title}</h3>
              </div>
              <div className="binary-code">{toBinary(level.word)}</div>
              <CyberButton2 variant="secondary" onClick={() => handleDecrypt(level.id)}>
                {ui.decryptButton}
              </CyberButton2>
            </div>
          ))}
        </div>
      </div>
      <NumberGameModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleGameSuccess}
        level={currentLevel}
      />
    </div>
  );
}

export default Decryption;
