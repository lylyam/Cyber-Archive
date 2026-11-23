import { assetService } from './assetService.js';

// Audio service: caches one HTMLAudioElement per file from the site's `/media/audio/`
class AudioService {
  constructor() {
    this.audioCache = new Map();
  }

  getAudioUrl(audioName) {
    return assetService.getAudioUrl(audioName);
  }

  async playAudio(audioName, options = {}) {
    try {
      let audio = this.audioCache.get(audioName);

      if (!audio) {
        audio = new Audio(this.getAudioUrl(audioName));
        audio.preload = 'auto';
        audio.addEventListener('error', (e) => {
          console.error(`Error cargando audio ${audioName}:`, e);
          this.audioCache.delete(audioName);
        });
        this.audioCache.set(audioName, audio);
      }

      if (options.volume !== undefined) audio.volume = options.volume;
      if (options.loop !== undefined) audio.loop = options.loop;

      if (audio.currentTime > 0) {
        audio.currentTime = 0;
      }

      await audio.play();
      return audio;
    } catch (error) {
      console.error(`Error reproduciendo audio ${audioName}:`, error);
      this.audioCache.delete(audioName);
      throw error;
    }
  }

  stopAudio(audioName) {
    const audio = this.audioCache.get(audioName);
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }

  stopAllAudio() {
    this.audioCache.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }

  clearCache() {
    this.audioCache.clear();
  }
}

export const audioService = new AudioService();
