// Public Cloud Storage bucket that holds every media file (gallery and audio).
// The bucket name comes from the build environment, never from code:
// set VITE_MEDIA_BUCKET in `.env` (see `.env.example`).
//
// Expected bucket layout:
//   gallery/<image>.webp
//   audio/soundtrack.mp3, audio/hover.mp3, audio/click.mp3, audio/loadingbar.mp3
export const MEDIA_BUCKET = import.meta.env.VITE_MEDIA_BUCKET;

if (!MEDIA_BUCKET) {
  console.error('VITE_MEDIA_BUCKET is not set: media files will not load. See .env.example');
}

const GCS_ORIGIN = 'https://storage.googleapis.com';

// Public object URL (XML API endpoint, cacheable at Google's edge)
export const MEDIA_BASE_URL = `${GCS_ORIGIN}/${MEDIA_BUCKET}/`;

// JSON API endpoint used to list objects anonymously
export const MEDIA_LIST_URL = `${GCS_ORIGIN}/storage/v1/b/${MEDIA_BUCKET}/o`;
