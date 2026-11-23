// Writes public/media/gallery/index.json: the list of gallery images the app
// reads at runtime. Runs before every build (npm "prebuild"). The media files
// are copied into public/media/ first: from the media bucket in Cloud Build,
// or from the local media/ folder by hand.
//
// Without public/media/gallery/ it writes nothing and the build goes on: the
// gallery just shows no images.
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const GALLERY_DIR = path.resolve('public/media/gallery');
const MANIFEST_PATH = path.join(GALLERY_DIR, 'index.json');

const CONTENT_TYPE_BY_EXTENSION = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
};

// Names end up in URLs and alt text: keep them plain
const SAFE_NAME = /^[a-zA-Z0-9._-]+$/;

async function listGalleryFiles() {
  try {
    return await readdir(GALLERY_DIR, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

const entries = await listGalleryFiles();

if (entries === null) {
  console.warn(`No ${path.relative(process.cwd(), GALLERY_DIR)}/: gallery manifest skipped`);
  process.exit(0);
}

const images = [];
for (const entry of entries) {
  const contentType = CONTENT_TYPE_BY_EXTENSION[path.extname(entry.name).toLowerCase()];
  if (!entry.isFile() || !contentType) continue;

  if (!SAFE_NAME.test(entry.name)) {
    console.error(`Gallery file name not allowed: ${entry.name} (must match ${SAFE_NAME})`);
    process.exit(1);
  }

  const { size, mtime } = await stat(path.join(GALLERY_DIR, entry.name));
  images.push({ name: entry.name, size, contentType, timeModified: mtime.toISOString() });
}

// Stable natural order (1, 2, … 10), never shuffled
images.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

await writeFile(MANIFEST_PATH, `${JSON.stringify({ images }, null, 2)}\n`);
console.log(`Gallery manifest: ${images.length} images`);
