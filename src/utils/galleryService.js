import { assetService } from './assetService.js';

// Gallery facade consumed by gallery.jsx. Public method names and return
// shapes are kept stable; everything resolves to the public media bucket.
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

  // No backend to probe: the bucket is public
  async checkHealth() {
    return true;
  }
}

export const galleryService = new GalleryService();
