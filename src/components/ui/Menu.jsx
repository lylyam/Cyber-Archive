import React, { useRef, useState } from 'react';
import './Menu.css';
import menuIcon from '../icons/Menu icon.png';
import { assetService } from '../../utils/assetService';
const hoverSound = assetService.getAudioUrl('hover.mp3');
const clickSound = assetService.getAudioUrl('click.mp3');

function Menu({ onNavigate, bottomLeftContent }) {
  const hoverAudioRef = useRef(new Audio(hoverSound));
  const clickAudioRef = useRef(new Audio(clickSound));

  hoverAudioRef.current.volume = 0.8;
  clickAudioRef.current.volume = 0.8;

  const playHoverSound = () => {
    hoverAudioRef.current.currentTime = 0;
    hoverAudioRef.current.play();
  };

  const playClickSound = () => {
    clickAudioRef.current.currentTime = 0;
    clickAudioRef.current.play();
  };

  const handleClick = (route) => {
    playClickSound();
    onNavigate(route);
  };

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleMenuIconClick = () => {
    setMobileMenuOpen(true);
    setIsClosing(false);
  };

  const closeSidebar = () => {
    setIsClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }, 300); // Duración de la animación en ms
  };

  const handleMobileNav = (route) => {
    playClickSound();
    closeSidebar();
    onNavigate(route);
  };

  return (
    <nav className="cyber-menu">
      <div className="cyber-menu-content">
        <div className="cyber-left">
          <span className="cyber-blue"><span className="cyber-number">100</span> LEVEL</span>
          <span className="cyber-green"><span className="cyber-number">27</span> STREET CRED</span>
        </div>
        <ul className="menu-list">
          <li className="menu-item">
            <button onMouseEnter={playHoverSound} onClick={() => handleClick('profile')} className="menu-link">PROFILE</button>
          </li>
          <li className="menu-item">
            <button onMouseEnter={playHoverSound} onClick={() => handleClick('gallery')} className="menu-link">GALLERY</button>
          </li>
          <li className="menu-item">
            <button onMouseEnter={playHoverSound} onClick={() => handleClick('decryption')} className="menu-link">DECRYPTION</button>
          </li>
          <li className="menu-item">
            <button onMouseEnter={playHoverSound} onClick={() => handleClick('mission')} className="menu-link">MISSION</button>
          </li>
        </ul>
        <button className="menu-icon-btn" onClick={handleMenuIconClick}>
          <img src={menuIcon} alt="Menu" className="menu-icon" />
        </button>
        <div className="cyber-right desktop-cyber-right">
          <span className="cyber-red"> 214/260</span>
          <span className="cyber-yellow">€$ 87</span>
        </div>
        {(mobileMenuOpen || isClosing) && (
          <div className={`mobile-menu-sidebar${isClosing ? ' closing' : ''}`}>
            <button className="close-sidebar-btn" onClick={closeSidebar}>&times;</button>
            <div className="cyber-right mobile-cyber-right">
              <span className="cyber-red"> 214/260</span>
              <span className="cyber-yellow">€$ 87</span>
            </div>
            <ul className="mobile-menu-list">
              <li className="menu-item">
                <button onClick={() => handleMobileNav('profile')} className="menu-link">PROFILE</button>
              </li>
              <li className="menu-item">
                <button onClick={() => handleMobileNav('gallery')} className="menu-link">GALLERY</button>
              </li>
              <li className="menu-item">
                <button onClick={() => handleMobileNav('decryption')} className="menu-link">DECRYPTION</button>
              </li>
              <li className="menu-item">
                <button onClick={() => handleMobileNav('mission')} className="menu-link">MISSION</button>
              </li>
            </ul>
            {bottomLeftContent && (
              <div className="mobile-bottom-left-content">
                {bottomLeftContent}
              </div>
            )}
          </div>
        )}
      </div>
      <hr className="cyber-line" />
    </nav>
  );
}

export default Menu; 