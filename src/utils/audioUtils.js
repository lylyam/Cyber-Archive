import { audioService } from './audioService.js';

// Variables para controlar el estado del audio
let audioEnabled = false;
let audioInitialized = false;
let initializationAttempted = false;

export const initializeAudio = async () => {
  if (initializationAttempted) {
    return audioEnabled && audioInitialized;
  }
  
  initializationAttempted = true;
  
  try {
    // Verificar si el navegador soporta audio
    if (typeof Audio === 'undefined') {
      console.warn('Audio no soportado en este navegador');
      return false;
    }

    if (audioEnabled && audioInitialized) {
      console.log('✅ Audio ya inicializado');
      return true;
    }

    // Audio API is available; nothing is played until user interaction
    audioEnabled = true;
    audioInitialized = true;
    console.log('✅ Audio inicializado correctamente');
    return true;
  } catch (error) {
    console.warn('⚠️ Audio no inicializado:', error.message);
    audioEnabled = false;
    audioInitialized = false;
    return false;
  }
};

export const isAudioEnabled = () => {
  return audioEnabled && audioInitialized;
};

export const enableAudio = () => {
  audioEnabled = true;
  console.log('🔊 Audio habilitado manualmente');
};

const playAudioSafely = async (audioName, options = {}) => {
  try {
    if (!audioEnabled) {
      console.log('🔇 Audio deshabilitado, saltando reproducción');
      return;
    }

    if (!audioInitialized) {
      console.log('🔇 Audio no inicializado, intentando inicializar...');
      const initialized = await initializeAudio();
      if (!initialized) {
        console.log('🔇 No se pudo inicializar el audio');
        return;
      }
    }

    console.log('🎵 Intentando reproducir audio:', audioName);
    await audioService.playAudio(audioName, options);
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      console.log('🔇 Audio bloqueado por el navegador (requiere interacción del usuario)');
      audioEnabled = false;
      audioInitialized = false;
    } else if (error.name === 'NotSupportedError') {
      console.warn('⚠️ Formato de audio no soportado');
    } else if (error.message && error.message.includes('Failed to load')) {
      console.warn('⚠️ Error cargando archivo de audio:', error.message);
      console.log('🔍 Detalles del error:', {
        audioName,
        error: error.message,
        stack: error.stack
      });
    } else {
      console.error(`❌ Error reproduciendo ${audioName}:`, error);
    }
  }
};

export const playHoverSound = async () => {
  await playAudioSafely('hover.mp3', { volume: 0.3 });
};

export const playClickSound = async () => {
  await playAudioSafely('click.mp3', { volume: 0.5 });
};

export const playLoadingbarSound = async () => {
  await playAudioSafely('loadingbar.mp3', { volume: 0.4 });
};

// Función para reproducir música de fondo
export const playBackgroundMusic = async () => {
  await playAudioSafely('soundtrack.mp3', { 
    volume: 0.2, 
    loop: true 
  });
};

export const stopAllAudio = () => {
  audioService.stopAllAudio();
};

export const getAudioStatus = () => {
  return {
    enabled: audioEnabled,
    initialized: audioInitialized,
    supported: typeof Audio !== 'undefined',
    attempted: initializationAttempted
  };
};

export const resetAudioState = () => {
  audioEnabled = false;
  audioInitialized = false;
  initializationAttempted = false;
  audioService.clearCache();
  console.log('🔄 Estado de audio reseteado');
}; 