import { assetService } from './assetService.js';

// Gallery facade consumed by gallery.jsx. Public method names and return
// shapes are kept stable; everything resolves to the site's /media/ path.
class GalleryService {
  async getImageList() {
    return assetService.getImageList();
  }

  async getSignedUrl(imageName) {
    return assetService.getImageUrl(imageName);
  }

  async getMultipleSignedUrls(imageNames) {
    return assetService.getMultipleImageUrls(imageNames);
  }

  // No backend to probe: the media ships with the site
  async checkHealth() {
    return true;
  }
}

export const galleryService = new GalleryService();
