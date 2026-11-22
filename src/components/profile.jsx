import React, { useState } from 'react';
import Menu from './ui/Menu';
import CyberpunkBackground from './ui/CyberpunkBackground';
import CyberButton2 from './ui/CyberButton2';
import './styles/profile.css';
import perfilImg from './igm/perfil.png';
import { playHoverSound, playClickSound } from '../utils/audioUtils';
import { useIsMobile } from '../hooks/useIsMobile';

function Profile({ onNavigate }) {
  const [showModal, setShowModal] = useState(false);
  const isMobile = useIsMobile();
  return (
    <div className="profile-container">
      <Menu onNavigate={onNavigate} bottomLeftContent={
        isMobile && (
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        )
      } />
      {/* Add the button back to its original position for desktop */}
      {!isMobile && (
        <div className="bottom-left-container">
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        </div>
      )}
      <CyberpunkBackground />
      <div className="profile-content">
        <img
          src={perfilImg}
          alt="Perfil"
          className="profile-image-centered"
          onClick={() => { playClickSound(); setShowModal(true); }}
          onMouseEnter={playHoverSound}
          style={{ cursor: 'pointer' }}
        />
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content profile-modal">
            <h2>STATIC</h2>
            <p>Noemí Arreola, 26 años. Netrunner y merc de Vista del Rey, Heywood. Trabaja para fixers de Watson desde los 17. Familia: un hermano, Teo. Suscripción a Trauma Team: ninguna. Último paradero: un control en el límite de las Badlands. Estado: desconocido.</p>
            <div className="close-button-container">
              <CyberButton2 onClick={() => setShowModal(false)}>
                CERRAR
              </CyberButton2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
