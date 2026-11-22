import React, { useRef, useState, useEffect } from 'react';
import './ImageCard.css';
import marcoFotos from './MarcoFotos.png';
import marcoFotosHover from './MarcoFotosHover.png';
import { assetService } from '../../utils/assetService';
const hoverSound = assetService.getAudioUrl('hover.mp3');

const ImageCard = ({ 
  imageUrl, 
  alt = "Imagen", 
  fallbackText = "Imagen no disponible",
  onError 
}) => {
  const audioRef = useRef(new Audio(hoverSound));
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  audioRef.current.volume = 0.8;

  // Resetear estados cuando cambie la URL
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [imageUrl]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(err => {
      console.warn('Error reproduciendo audio:', err);
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
    if (onError) {
      onError();
    }
  };

  const renderImageContent = () => {
    if (!imageUrl) {
      return (
        <div className="image-placeholder">
          <div className="placeholder-icon">📷</div>
          <p className="placeholder-text">{fallbackText}</p>
        </div>
      );
    }

    if (imageError) {
      return (
        <div className="image-error">
          <div className="error-icon">⚠️</div>
          <p className="error-text">Error al cargar</p>
        </div>
      );
    }

    return (
      <>
        {!imageLoaded && (
          <div className="image-loading">
            <div className="loading-spinner"></div>
            <p>Cargando...</p>
          </div>
        )}
        <img 
          src={imageUrl} 
          alt={alt} 
          className={`main-image ${imageLoaded ? 'loaded' : ''}`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
      </>
    );
  };

  return (
    <div 
      className="image-card-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="image-card-frame">
        <img 
          src={marcoFotos} 
          alt="Marco de foto" 
          className="frame-svg"
        />
        <img 
          src={marcoFotosHover} 
          alt="Marco de foto hover" 
          className={`frame-svg hover-frame ${isHovered ? 'visible' : ''}`}
        />
        <div className="image-content">
          {renderImageContent()}
        </div>
      </div>
    </div>
  );
};

export default ImageCard;
