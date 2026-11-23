// Every media file (gallery and audio) is served by the site itself, under
// /media/. The files are not in git: the build copies them from a private
// bucket into public/media/, and scripts/generate-gallery-manifest.mjs lists
// the gallery in index.json.
//
// Layout:
//   /media/gallery/<image>.webp, /media/gallery/index.json
//   /media/audio/soundtrack.mp3, hover.mp3, click.mp3, loadingbar.mp3
export const MEDIA_BASE_URL = '/media/';

// Gallery manifest written at build time
export const GALLERY_MANIFEST_URL = `${MEDIA_BASE_URL}gallery/index.json`;
