import React, { useState, useEffect } from 'react';
import './NumberGameModal.css';
import CyberButton2 from './CyberButton2';
import CyberButtonMini from './CyberButtonMini';
import decryptionContent from '../../content/decryption.json';

const { ui, levels } = decryptionContent;

const SuccessModal = ({ onClose, level }) => {
  const getSuccessMessage = (levelId) =>
    levels.find((l) => l.id === levelId)?.log || ui.fallbackMessage;

  return (
    <div className="modal-overlay">
      <div className="modal-content success-modal">
        <h2>{ui.successTitle}</h2>
        <p>{ui.successSubtitle}</p>
        <br />
        <p><b>{ui.messageLabel}</b></p>
        <p style={{ whiteSpace: 'pre-line' }}>{getSuccessMessage(level)}</p>
        <CyberButton2 variant="secondary" onClick={onClose}>{ui.continueButton}</CyberButton2>
      </div>
    </div>
  );
};

const ErrorModal = ({ onClose }) => (
  <div className="modal-overlay">
    <div className="modal-content error-modal">
      <h2>{ui.errorTitle}</h2>
      <p>{ui.errorSubtitle}</p>
      <CyberButton2 variant="secondary" onClick={onClose}>{ui.retryButton}</CyberButton2>
    </div>
  </div>
);

const useNumberGame = (isOpen, onSuccess, onClose) => {
  const [gameState, setGameState] = useState({
    sequence: '',
    userInput: '',
    message: '',
    lives: 3,
    showSequence: false,
    showSuccessModal: false,
    showErrorModal: false
  });

  const generateRandomSequence = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length: 5 }, () => 
      characters.charAt(Math.floor(Math.random() * characters.length))
    ).join('');
  };

  const resetGame = () => {
    const newSequence = generateRandomSequence();
    setGameState({
      sequence: newSequence,
      userInput: '',
      message: '',
      lives: 3,
      showSequence: true,
      showSuccessModal: false,
      showErrorModal: false
    });
  };

  useEffect(() => {
    if (isOpen) {
      resetGame();
      const timer = setTimeout(() => {
        setGameState(prev => ({ ...prev, showSequence: false }));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = () => {
    const { sequence, userInput, lives } = gameState;
    
    if (userInput === sequence) {
      setGameState(prev => ({
        ...prev,
        showSuccessModal: true
      }));
    } else {
      const newLives = lives - 1;
      if (newLives === 0) {
        setGameState(prev => ({
          ...prev,
          showErrorModal: true
        }));
      } else {
        setGameState(prev => ({
          ...prev,
          lives: newLives,
          message: `Incorrecto. Te quedan ${newLives} vidas`,
          userInput: ''
        }));
      }
    }
  };

  const handleSuccessClose = () => {
    setGameState(prev => ({ ...prev, showSuccessModal: false }));
    onSuccess();
    onClose();
  };

  const handleErrorClose = () => {
    setGameState(prev => ({ ...prev, showErrorModal: false }));
    onClose();
  };

  const handleInputChange = (e) => {
    setGameState(prev => ({
      ...prev,
      userInput: e.target.value.toUpperCase()
    }));
  };

  return {
    gameState,
    handleSubmit,
    handleSuccessClose,
    handleErrorClose,
    handleInputChange
  };
};

const NumberGameModal = ({ isOpen, onClose, onSuccess, level }) => {
  const {
    gameState,
    handleSubmit,
    handleSuccessClose,
    handleErrorClose,
    handleInputChange
  } = useNumberGame(isOpen, onSuccess, onClose);

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay">
        <div className="modal-content">
          <h2>Descifra el Código</h2>
          {gameState.showSequence ? (
            <div className="sequence-display">
              <h3>{gameState.sequence}</h3>
            </div>
          ) : (
            <>
              <p>Ingresa el código que viste</p>
              <div className="game-input">
                <input
                  type="text"
                  value={gameState.userInput}
                  onChange={handleInputChange}
                  placeholder="Ingresa el código"
                  maxLength={5}
                />
                <CyberButtonMini onClick={handleSubmit} />
              </div>
              {gameState.message && <p className="message">{gameState.message}</p>}
              <div className="close-button-container">
                <CyberButton2 variant="secondary" onClick={onClose}>Cerrar</CyberButton2>
              </div>
            </>
          )}
        </div>
      </div>
      {gameState.showSuccessModal && <SuccessModal onClose={handleSuccessClose} level={level} />}
      {gameState.showErrorModal && <ErrorModal onClose={handleErrorClose} />}
    </>
  );
};

export default NumberGameModal; 