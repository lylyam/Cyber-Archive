import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Menu from './ui/Menu';
import CyberpunkBackground from './ui/CyberpunkBackground';
import CyberButton2 from './ui/CyberButton2';
import CyberButtonMini from './ui/CyberButtonMini';
import ImageCard from './ui/ImageCard';
import { galleryService } from '../utils/galleryService';
import './styles/gallery.css';
import { useIsMobile } from '../hooks/useIsMobile';

function Gallery({ onNavigate }) {
  const [currentPage, setCurrentPage] = useState(0);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [signedUrls, setSignedUrls] = useState({});
  const isMobile = useIsMobile();
  const imagesPerPage = 10;

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const isHealthy = await galleryService.checkHealth();
      if (!isHealthy) {
        throw new Error('La función de galería no está disponible');
      }

      const imageListResponse = await galleryService.getImageList();
      
      const imageList = imageListResponse.images || imageListResponse || [];
      
      if (!Array.isArray(imageList)) {
        throw new Error('Formato de respuesta inválido: se esperaba un array de imágenes');
      }
      
      setImages(imageList);
      console.log('Lista de imágenes:', imageList);
      
      await preloadSignedUrls(isMobile ? imageList : imageList.slice(0, imagesPerPage));
      console.log('signedUrls:', signedUrls);
      
    } catch (err) {
      console.error('Error cargando imágenes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const preloadSignedUrls = async (imageList) => {
    try {
      const imageNames = imageList.map(img => img.name);
      const chunkSize = 20;
      for (let i = 0; i < imageNames.length; i += chunkSize) {
        const chunk = imageNames.slice(i, i + chunkSize);
        const result = await galleryService.getMultipleSignedUrls(chunk);
        
        const newSignedUrls = {};
        result.results.forEach(item => {
          newSignedUrls[item.imageName] = item.url;
        });
        
        setSignedUrls(prev => ({ ...prev, ...newSignedUrls }));

        if (result.errors.length > 0) {
          console.warn('Algunas imágenes no se pudieron cargar:', result.errors);
        }
      }
    } catch (err) {
      console.error('Error precargando URLs firmadas:', err);
    }
  };

  const currentImages = useMemo(() => {
    if (isMobile) {
      return images;
    }
    const startIndex = currentPage * imagesPerPage;
    const endIndex = startIndex + imagesPerPage;
    return images.slice(startIndex, endIndex);
  }, [currentPage, images, imagesPerPage, isMobile]);

  useEffect(() => {
    if (images.length > 0 && !isMobile) {
      const nextPage = currentPage + 1;
      if (nextPage < Math.ceil(images.length / imagesPerPage)) {
        const startIndex = nextPage * imagesPerPage;
        const endIndex = startIndex + imagesPerPage;
        const nextImages = images.slice(startIndex, endIndex);
        
        preloadSignedUrls(nextImages);
      }
    }
  }, [currentPage, images, imagesPerPage, isMobile]);

  const handlePreviousPage = useCallback(() => {
    setCurrentPage(prev => Math.max(0, prev - 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage(prev => Math.min(Math.ceil(images.length / imagesPerPage) - 1, prev + 1));
  }, [images.length, imagesPerPage]);

  const handleRetry = () => {
    loadImages();
  };

  if (loading) {
    return (
      <div className="gallery-container">
        <Menu onNavigate={onNavigate} bottomLeftContent={
          isMobile && (
            <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
              BACK TO MENU
            </CyberButton2>
          )
        } />
        <CyberpunkBackground />
        <div className="gallery-content">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Cargando galería...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="gallery-container">
        <Menu onNavigate={onNavigate} bottomLeftContent={
          isMobile && (
            <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
              BACK TO MENU
            </CyberButton2>
          )
        } />
        <CyberpunkBackground />
        <div className="gallery-content">
          <div className="error-container">
            <h3>Error al cargar la galería</h3>
            <p>{error}</p>
            <CyberButton2 onClick={handleRetry}>
              Reintentar
            </CyberButton2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <Menu onNavigate={onNavigate} bottomLeftContent={
        isMobile && (
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        )
      } />
      {!isMobile && (
        <div className="bottom-left-container">
          <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
            BACK TO MENU
          </CyberButton2>
        </div>
      )}
      <CyberpunkBackground />
      <div className="gallery-content">
        
        <div className="gallery-grid">
          {currentImages.map((image) => (
            <ImageCard 
              key={`${currentPage}-${image.name}`}
              imageUrl={signedUrls[image.name] || null}
              alt={`${image.name}`}
              fallbackText={image.name}
              onError={() => {
                galleryService.getSignedUrl(image.name)
                  .then(url => {
                    setSignedUrls(prev => ({ ...prev, [image.name]: url }));
                  })
                  .catch(err => console.error(`Error cargando ${image.name}:`, err));
              }}
            />
          ))}
        </div>
        
        {!isMobile && (
          <>
            <div className="nav-arrow left">
              <CyberButtonMini 
                onClick={handlePreviousPage}
                disabled={currentPage === 0}
              />
            </div>
            <div className="nav-arrow right">
              <CyberButtonMini 
                onClick={handleNextPage}
                disabled={currentPage >= Math.ceil(images.length / imagesPerPage) - 1}
              />
            </div>
          </>
        )}
      </div>
      
      <div className="bottom-left-container">
        <CyberButton2 variant="secondary" onClick={() => onNavigate('main')}>
          BACK TO MENU
        </CyberButton2>
      </div>
    </div>
  );
}

export default React.memo(Gallery);
