import React, { useState, useEffect } from 'react';
import './styles/mainScreen.css';
import CyberpunkBackground from './ui/CyberpunkBackground';
import Menu from './ui/Menu';
import CyberButton from './ui/CyberButton';
import CyberButton2 from './ui/CyberButton2';
import cyberpunkIcon1 from './igm/cyberpunkIcon1.webp';
import cyberpunkIcon2 from './igm/cyberpunkIcon2.webp';
import cyberpunkIcon3 from './igm/cyberpunkIcon3.webp';
import profileIcon from './icons/icon cyber.png';
import messagesIcon from './icons/tVt_ICON.png';
import settingsIcon from './icons/hackicon.png';
import inventoryIcon from './icons/mapicon.png';
import exitIcon from './icons/exit.png';
import { useIsMobile } from '../hooks/useIsMobile';

function MainScreen({ onExit, onNavigate }) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = [cyberpunkIcon1, cyberpunkIcon2, cyberpunkIcon3];
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        setFade(true);
      }, 1000);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const bottomLeftContent = (
    <div className="clock-and-exit">
      <div className="clock-container">
        {formatTime(currentTime)}
      </div>
      <CyberButton2 variant="secondary" onClick={onExit}>
        <img src={exitIcon} alt="Exit" className="button-icon exit-icon" />
        EXIT MENU
      </CyberButton2>
    </div>
  );

  const isMobile = useIsMobile();

  const imageClassName = `cyber-icon ${fade ? 'fade-in' : 'fade-out'}`;

  return (
    <div className="main-container main-screen">
      <Menu onNavigate={onNavigate} bottomLeftContent={bottomLeftContent} />
      <CyberpunkBackground />
      <div className="main-content">
        <div className="icons-container">
          {isMobile ? (
            <div className="slider-container">
              <img src={images[currentImageIndex]} alt={`Cyberpunk Icon ${currentImageIndex + 1}`} className={imageClassName} />
            </div>
          ) : (
            <>
              <img src={cyberpunkIcon1} alt="Cyberpunk Icon 1" className="cyber-icon" />
              <img src={cyberpunkIcon2} alt="Cyberpunk Icon 2" className="cyber-icon" />
              <img src={cyberpunkIcon3} alt="Cyberpunk Icon 3" className="cyber-icon" />
            </>
          )}
        </div>
        <div className="buttons-container">
          <CyberButton variant="secondary" onClick={() => onNavigate('profile')}>
            <img src={profileIcon} alt="Profile" className="button-icon" />
            PROFILE
          </CyberButton>
          <CyberButton variant="secondary" onClick={() => onNavigate('gallery')}>
            <img src={messagesIcon} alt="Messages" className="button-icon" />
            GALLERY
          </CyberButton>
          <CyberButton variant="secondary" onClick={() => onNavigate('decryption')}>
            <img src={settingsIcon} alt="Settings" className="button-icon" />
            DECRYPTION
          </CyberButton>
          <CyberButton variant="secondary" onClick={() => onNavigate('mission')}>
            <img src={inventoryIcon} alt="Inventory" className="button-icon inventory-icon" />
            MISSION
          </CyberButton>
        </div>
      </div>
      <div className="bottom-left-container">
        {bottomLeftContent}
      </div>
    </div>
  );
}

export default MainScreen; 