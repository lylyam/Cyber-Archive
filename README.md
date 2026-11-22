# Cyber-Archive

A cyberpunk single-page web experience: a used data shard bought in a Night
City market, once owned by **STATIC**, a merc who vanished on the edge of the
Badlands. Crack the shard, browse the gallery, decrypt her logs and read the
gigs that led there.

All in-world text is an original story set in Night City, the Cyberpunk 2077
setting, with no characters or plots from the game (see
[`docs/lore.md`](docs/lore.md)).
All media is royalty-free (see [`CREDITS.md`](CREDITS.md)).

## Stack

- React 19 + Vite
- Tailwind CSS 4 + hand-written CSS
- Fully static build, no backend
- A public Google Cloud Storage bucket for all media (gallery and audio)
- Background gameplay video embedded from YouTube (`youtube-nocookie.com`)

## Getting started

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
cp .env.example .env   # set VITE_MEDIA_BUCKET to your bucket name
npm run dev            # http://localhost:5173
npm run lint
npm run build          # outputs to dist/
npm run preview        # serves dist/ locally
```

`VITE_MEDIA_BUCKET` is the only setting. It is read at build time; it is not
a secret.

## Project layout

```
src/
  components/       screens (welcome, main, gallery, profile, decryption,
                    mission, gameplay) plus ui/, styles/, icons/, igm/
  config/media.js   bucket name and public GCS endpoints
  utils/            assetService (bucket URLs + gallery listing),
                    galleryService, audio helpers
public/favicon.png
docs/
  lore.md           lore bible: every in-world string derives from it
media/              local copies of the media files (git-ignored, never bundled)
Dockerfile          production image: Vite build, then nginx serving dist/
nginx/              nginx config: SPA fallback, cache headers, CSP
```

## Media

Gallery images and audio are not bundled with the app; they are read from the
bucket configured in `VITE_MEDIA_BUCKET`. Only the UI art (icons, buttons,
the profile attribute screen) ships inside the build.

Bucket contents:

| Bucket path                     | Use                   | Budget            |
|---------------------------------|-----------------------|-------------------|
| `gallery/*.webp`                | Gallery               | ≤ 120 KB each, ≤ 6 MB total |
| `audio/soundtrack.mp3`          | Gameplay screen loop  | ≤ 3 MB, 128 kbps  |
| `audio/hover.mp3`, `click.mp3`, `loadingbar.mp3` | UI SFX | ≤ 50 KB each |

The gallery is listed live from the bucket's `gallery/` prefix: upload an
image and it shows up on the next visit, with no rebuild, manifest or
redeploy. Name images `archive-NNN.webp` (must match `^[a-zA-Z0-9._-]+$`,
names are shown as alt text) and resize them to ~1200 px on the long side,
e.g. `cwebp -q 72 -resize 1200 0 in.jpg -o media/gallery/archive-051.webp`.

Record every new file in [`CREDITS.md`](CREDITS.md).

## Container image

The production image is built in two stages: Node compiles the site, then
`nginx-unprivileged` serves `dist/` as a non-root user on `$PORT` (default
8080). nginx provides the SPA fallback, long caching for hashed `/assets/**`,
`no-cache` for `index.html`, and the security headers and
Content-Security-Policy in [`nginx/security-headers.conf`](nginx/security-headers.conf).

`VITE_MEDIA_BUCKET` is a required build argument: Vite bakes it into the
bundle, so each image is tied to one bucket.

```bash
docker build --build-arg VITE_MEDIA_BUCKET=<bucket> -t cyber-archive .
docker run --rm -p 9000:9000 -e PORT=9000 cyber-archive
curl -I localhost:9000/any/route          # 200, serves index.html
curl -I localhost:9000/assets/missing.js  # 404
```

If you add a new third-party origin (fonts, embeds, APIs), add it to the CSP.

## Infrastructure

Where the image runs, the media bucket and every other cloud resource are
managed outside this repo. The media bucket must allow anonymous `GET` and
object listing, with CORS open to the site's origin.

## Credits

See [`CREDITS.md`](CREDITS.md) for every third-party asset, its source and
license. UI icons and button art under `src/components/icons/`,
`src/components/ui/`, `src/components/igm/button*.svg` and the profile
attribute screen (`src/components/igm/perfil*.png`) are original work.
