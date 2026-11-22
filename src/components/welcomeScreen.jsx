import React, { useEffect, useState, useRef } from 'react';
import './styles/welcomeScreen.css';
import CyberpunkBackground from './ui/CyberpunkBackground';
import CyberButton from './ui/CyberButton';
import { 
  playClickSound, 
  playLoadingbarSound, 
  initializeAudio,
  isAudioEnabled,
} from '../utils/audioUtils';

// 12-digit archive code, shown in the info popup at the bottom of the screen
const ACCESS_CODE = '041720910386';

function WelcomeScreen({ onAccess }) {
  const [progress, setProgress] = useState(0);
  const [showVerification, setShowVerification] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [, setAudioInitialized] = useState(false);
  const [showInitialVerification, setShowInitialVerification] = useState(true);
  const [inputCode, setInputCode] = useState("");
  const [errorCode, setErrorCode] = useState("");
  const audioInitializedRef = useRef(false);
  const loadingSoundPlayedRef = useRef(false);
  const userInteractedRef = useRef(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const infoRef = useRef(null);

  // Close the pinned info popup on outside click or Escape
  useEffect(() => {
    if (!infoOpen) return;
    const onPointer = (e) => {
      if (infoRef.current && !infoRef.current.contains(e.target)) setInfoOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setInfoOpen(false); };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [infoOpen]);

  const copyAccessCode = async () => {
    try {
      await navigator.clipboard.writeText(ACCESS_CODE);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 1500);
    } catch {
      // Clipboard API unavailable: the code stays selectable (user-select: all)
    }
  };

  useEffect(() => {
    const setupAudio = async () => {
      if (audioInitializedRef.current) return;
      
      try {
        console.log('Inicializando audio...');
        const success = await initializeAudio();
        if (success) {
          audioInitializedRef.current = true;
          setAudioInitialized(true);
          console.log('Audio inicializado correctamente');
        } else {
          console.log('Audio no pudo inicializarse, esperando interacción del usuario...');
        }
      } catch (error) {
        console.error('Error initializing audio:', error);
      }
    };

    const handleUserInteraction = async () => {
      if (userInteractedRef.current) return;
      
      userInteractedRef.current = true;
      console.log('Interacción del usuario detectada');
      
      if (!audioInitializedRef.current) {
        await setupAudio();
      }
    };

    if (userInteractedRef.current) {
      setupAudio();
    }

    const events = ['click', 'keydown', 'touchstart'];
    events.forEach(event => {
      document.addEventListener(event, handleUserInteraction, { once: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleUserInteraction);
      });
    };
  }, []);

  useEffect(() => {
    // Solo avanzar la barra de progreso si la verificación inicial ya se ha completado
    if (!showInitialVerification && progress < 100) {
      const timer = setTimeout(() => setProgress(progress + 1), 30);
      return () => clearTimeout(timer);
    } else if (!showInitialVerification && progress >= 100) {
      setShowVerification(true);
      const verifyTimeout = setTimeout(() => {
        setShowVerification(false);
        setShowButton(true);
      }, 2000);
      return () => clearTimeout(verifyTimeout);
    }
  }, [progress, showInitialVerification]);

  const handleInitialVerification = async () => {
    if (inputCode !== ACCESS_CODE) {
      setErrorCode("Código incorrecto. Intenta de nuevo.");
      return;
    }
    setErrorCode("");
    try {
      userInteractedRef.current = true;
      if (!audioInitializedRef.current) {
        console.log('Inicializando audio en verificación...');
        const success = await initializeAudio();
        if (success) {
          audioInitializedRef.current = true;
          setAudioInitialized(true);
        }
      }
      if (isAudioEnabled()) {
        await playClickSound();
        console.log('Reproduciendo sonido de carga...');
        await playLoadingbarSound();
        loadingSoundPlayedRef.current = true;
      } else {
        console.log('Audio no disponible, continuando sin sonidos');
      }
      setShowInitialVerification(false);
    } catch (error) {
      console.error('Error al reproducir sonidos:', error);
      setShowInitialVerification(false);
    }
  };

  const handleAccess = async () => {
    try {
      if (isAudioEnabled()) {
        await playClickSound();
      }
    } catch (error) {
      console.error('Error al reproducir sonido de click:', error);
    }
    onAccess();
  };

  return (
    <div className="welcome-container">
      <CyberpunkBackground />
      <div className="cyber-card">
        <div className="cyber-sigil">
          <svg width="60" height="50" viewBox="0 0 60 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polyline points="5,20 30,45 55,20" stroke="#F3514C" strokeWidth="3" fill="none" />
            <polyline points="5,20 30,5 55,20" stroke="#F3514C" strokeWidth="3" fill="none" />
          </svg>
        </div>
        <div className="cyber-title">THE NIGHT CITY</div>
        <div className="cyber-subtitle">RECOVERED SHARD // KABUKI MARKET</div>
        <div className="cyber-locate">OWNER TAG: "STATIC" // STATUS: UNKNOWN</div>
        {showInitialVerification ? (
          <div className="cyber-input-wrapper">
            <input
              type="password"
              value={inputCode}
              onChange={e => setInputCode(e.target.value)}
              placeholder="CODIGO DE ACCESO"
              className="cyber-input"
              maxLength={12}
            />
            <CyberButton onClick={handleInitialVerification} disabled={inputCode.length !== 12}>
              VERIFYING IDENTITY
            </CyberButton>
            {errorCode && <div className="cyber-error">{errorCode}</div>}
          </div>
        ) : (
          <React.Fragment>
            <div className="progress-wrapper">
              <div className="progress-container">
                <div className="cyber-progress-bar">
                  <div className="cyber-progress" style={{ width: `${progress}%` }}></div>
                </div>
                <span className="cyber-percent">{progress}%</span>
              </div>
            </div>
            {showVerification && (
              <div className="cyber-verification blink">VERIFICATION COMPLETED</div>
            )}
            {showButton && (
              <CyberButton onClick={handleAccess}>ACCESS DATABASE</CyberButton>
            )}
          </React.Fragment>
        )}
      </div>
      <div className={`cyber-info${infoOpen ? ' is-open' : ''}`} ref={infoRef}>
        <button
          type="button"
          className="cyber-info-btn"
          aria-label="Información sobre el código de acceso"
          aria-expanded={infoOpen}
          aria-controls="cyber-info-popup"
          onClick={() => setInfoOpen((open) => !open)}
        >
          i
        </button>
        <div id="cyber-info-popup" className="cyber-info-popup">
          <p className="cyber-info-label">CÓDIGO DE ACCESO</p>
          <button
            type="button"
            className="cyber-info-code"
            onClick={copyAccessCode}
            title="Copiar código"
          >
            {ACCESS_CODE}
          </button>
          <p className="cyber-info-copy" aria-live="polite">
            {codeCopied ? 'COPIADO ✓' : 'PULSA PARA COPIAR'}
          </p>
          <p className="cyber-info-text">
            Esta página fue un proyecto personal. El código no sustituye a un
            login ni protege nada: era una clave que se conseguía superando una
            serie de pruebas en la vida real.
          </p>
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;
