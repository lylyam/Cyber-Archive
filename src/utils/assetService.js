import { MEDIA_BASE_URL, MEDIA_LIST_URL } from '../config/media';

const GALLERY_PREFIX = 'gallery/';
const IMAGE_TYPES = /^image\//;

// Encode each path segment but keep the `/` separators
const encodePath = (path) => path.split('/').map(encodeURIComponent).join('/');

// Media service: every file lives in the public bucket configured in config/media.js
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

  // Live listing of `gallery/` through the public JSON API: whatever is in the
  // bucket is what the gallery shows, no manifest to maintain.
  async getImageList() {
    const fields = 'items(name,size,contentType,timeCreated,updated),nextPageToken';
    const items = [];
    let pageToken;

    do {
      const params = new URLSearchParams({ prefix: GALLERY_PREFIX, fields });
      if (pageToken) params.set('pageToken', pageToken);

      const response = await fetch(`${MEDIA_LIST_URL}?${params}`);
      if (!response.ok) {
        throw new Error(`Error listando la galería: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      items.push(...(data.items || []));
      pageToken = data.nextPageToken;
    } while (pageToken);

    const images = items
      .filter((item) => IMAGE_TYPES.test(item.contentType || ''))
      .map((item) => ({
        name: item.name.slice(GALLERY_PREFIX.length),
        size: Number(item.size),
        contentType: item.contentType,
        timeCreated: item.timeCreated,
        timeModified: item.updated,
      }))
      .filter((image) => image.name && !image.name.includes('/'))
      // Stable natural order (1, 2, … 10), never shuffled
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    return {
      images,
      total: images.length,
      timestamp: new Date().toISOString(),
      source: 'bucket',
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
      source: 'bucket',
    };
  }
}

export const assetService = new AssetService();
