import { GALLERY_MANIFEST_URL, MEDIA_BASE_URL } from '../config/media';

const GALLERY_PREFIX = 'gallery/';

// Encode each path segment but keep the `/` separators
const encodePath = (path) => path.split('/').map(encodeURIComponent).join('/');

// Media service: every file is served by the site under /media/ (config/media.js)
class AssetService {
  getAssetUrl(assetPath) {
    return `${MEDIA_BASE_URL}${encodePath(assetPath)}`;
  }

  getAudioUrl(audioName) {
    return this.getAssetUrl(`audio/${audioName}`);
  }

  getImageUrl(imageName) {
    return this.getAssetUrl(`${GALLERY_PREFIX}${imageName}`);
  }

  // The gallery is the manifest written at build time, already sorted. A new
  // image shows up after the next deploy.
  async getImageList() {
    const response = await fetch(GALLERY_MANIFEST_URL, { cache: 'no-cache' });
    if (!response.ok) {
      throw new Error(`Error cargando la galería: ${response.status} ${response.statusText}`);
    }

    const { images = [] } = await response.json();

    return {
      images,
      total: images.length,
      timestamp: new Date().toISOString(),
      source: 'manifest',
    };
  }

  // Batch URL resolution, same shape the gallery has always consumed
  getMultipleImageUrls(imageNames) {
    const results = imageNames.map((imageName) => ({
      imageName,
      url: this.getImageUrl(imageName),
    }));

    return {
      results,
      errors: [],
      totalRequested: imageNames.length,
      totalSuccessful: results.length,
      totalErrors: 0,
      timestamp: new Date().toISOString(),
      source: 'site',
    };
  }
}

export const assetService = new AssetService();
