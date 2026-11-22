import React, { useEffect, useRef } from 'react';
import CyberButton2 from './ui/CyberButton2';
import './styles/GameplayScreen.css';

import { assetService } from '../utils/assetService';

// Background gameplay is a muted YouTube embed (browsers only allow muted autoplay);
// the soundtrack plays separately from the media bucket.
const VIDEO_ID = 'aceFr4K9D-Y';
const videoSource = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&start=2&modestbranding=1&rel=0&playsinline=1`;
const audioSource = assetService.getAudioUrl('soundtrack.mp3');

const GameplayScreen = ({ onExit }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {
        document.addEventListener('click', () => {
          audioRef.current.play();
        }, { once: true });
      });
    }
  }, []);

  const handleLoad = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  };

  return (
    <div className="gameplay-container">
      <div className="menu-button-container">
        <div onClick={onExit} style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <CyberButton2>MENU</CyberButton2>
        </div>
      </div>
      <div className="gameplay-video-wrapper">
        <iframe
          className="gameplay-video"
          src={videoSource}
          title="Gameplay background"
          allow="autoplay; encrypted-media"
          frameBorder="0"
          tabIndex={-1}
          aria-hidden="true"
        />
      </div>
      <audio
        ref={audioRef}
        autoPlay
        loop
        onLoadedData={handleLoad}
        preload="auto"
        src={audioSource}
      />
    </div>
  );
};

export default GameplayScreen;
