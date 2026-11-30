# Cyber-Archive

**Live:** [cyber-archive.web.app](https://cyber-archive.web.app)

A cyberpunk single-page web experience: a used data shard bought in a Night
City market, once owned by **STATIC**, a merc who vanished on the edge of the
Badlands. Crack the shard, browse the gallery, decrypt her logs and read the
gigs that led there.

All in-world text is an original story set in Night City, the Cyberpunk 2077
setting, with no characters or plots from the game (see
[`docs/lore.md`](docs/lore.md)).
The gallery images, sound effects and a few pieces of game art come from
Cyberpunk 2077 and belong to CD PROJEKT RED (see [`CREDITS.md`](CREDITS.md)).
This is a non-commercial fan project, not affiliated with or endorsed by
CD PROJEKT RED.

## Stack

- React 19 + Vite
- Tailwind CSS 4 + hand-written CSS
- Fully static build, no backend
- Media (gallery and audio) kept in a private bucket and copied into each build
- Firebase Hosting in production; an nginx container for the private dev environment
- Background gameplay video embedded from YouTube (`youtube-nocookie.com`)

## Getting started

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run media:local    # copies media/ into public/media/ and writes the gallery manifest
npm run dev            # http://localhost:5173
npm run lint
npm run build          # outputs to dist/
npm run preview        # serves dist/ locally
```

There are no settings and no environment variables.

The media files are not in this repo. Without them the app still runs, but
the gallery shows a loading error and the sounds stay silent. To try it with
your own files, put images in `media/gallery/` and the audio files listed in
[Media](#media) in `media/audio/`, then run `npm run media:local`.

The 12-digit code on the welcome screen is part of the story, not a login: it
is shown in the info popup at the bottom of that screen.

## Project layout

```
src/
  components/       screens (welcome, main, gallery, profile, decryption,
                    mission, gameplay) plus ui/, styles/, icons/, igm/
  content/          in-world texts: missions.json, decryption.json
  config/media.js   /media/ paths and the gallery manifest URL
  hooks/            useIsMobile
  utils/            assetService (media URLs + gallery manifest),
                    galleryService, audio helpers
public/favicon.png
docs/
  lore.md           lore bible: every in-world string derives from it
scripts/            generate-gallery-manifest.mjs (runs before every build)
media/              local copies of the media files (git-ignored)
public/media/       media copied in for a build (git-ignored)
firebase.json       Firebase Hosting: SPA fallback, cache headers, CSP (production)
Dockerfile          container image: Vite build, then nginx serving dist/ (dev)
nginx/              nginx config: same headers as firebase.json
cloudbuild.yaml     push to main: build and publish to Firebase Hosting
cloudbuild-dev.yaml push to dev: build the image and deploy the private dev service
CREDITS.md          source and license of every third-party asset
```

## Media

Gallery images and audio are not in git. They live in a private bucket, and
every build copies them into `public/media/`, so the site serves them itself
under `/media/`. Only the UI art (icons, buttons, the profile attribute screen)
and three pieces of game art for the main screen live in `src/`.

| Path                            | Use                   | Budget            |
|---------------------------------|-----------------------|-------------------|
| `gallery/*.webp`                | Gallery               | ≤ 120 KB each, ≤ 6 MB total |
| `audio/soundtrack.mp3`          | Gameplay screen loop  | ≤ 3 MB, 128 kbps  |
| `audio/hover.mp3`, `click.mp3`, `loadingbar.mp3` | UI SFX | ≤ 50 KB each |

Before each build, `scripts/generate-gallery-manifest.mjs` lists
`public/media/gallery/` into `index.json`, which the gallery reads. A new image
shows up after the next deploy. Name images `archive-NNN.webp` (must match
`^[a-zA-Z0-9._-]+$`, names are shown as alt text) and resize them to ~1200 px
on the long side, e.g. `cwebp -q 72 -resize 1200 0 in.jpg -o media/gallery/archive-051.webp`.

Everything in the media bucket ends up public on the site.

Record every new file in [`CREDITS.md`](CREDITS.md).

## Container image

The container image runs the private dev environment. It is built in two
stages: Node compiles the site, then `nginx-unprivileged` serves `dist/` as a
non-root user on `$PORT` (default 8080). nginx provides the SPA fallback, long
caching for hashed `/assets/**`, `no-cache` for `index.html`, and the security
headers and Content-Security-Policy in
[`nginx/security-headers.conf`](nginx/security-headers.conf).

The media must be in `public/media/` before building the image.

```bash
npm run media:local
docker build -t cyber-archive .
docker run --rm -p 9000:9000 -e PORT=9000 cyber-archive
curl -I localhost:9000/any/route          # 200, serves index.html
curl -I localhost:9000/assets/missing.js  # 404
```

If you add a new third-party origin (fonts, embeds, APIs), add it to the CSP.

## Deployment

| Branch | Cloud Build file      | Result |
|--------|-----------------------|--------|
| `main` | `cloudbuild.yaml`     | Published to Firebase Hosting at `cyber-archive.web.app` |
| `dev`  | `cloudbuild-dev.yaml` | Image deployed to a private Cloud Run service |

Builds run only on pushes to those branches, never on pull requests, so a pull
request from a fork runs nothing in Google Cloud. The infrastructure (projects,
bucket, registry, service accounts, triggers) is in a separate Terraform repo,
[`cyber-archive-iac`](https://github.com/lylyam/cyber-archive-iac).

Production runs in a project with no billing account, so traffic can never
create a cost. The dev service is private: only the project owner can open it,
with `gcloud run services proxy cyber-archive-app-dev --region us-central1`.

The security headers live twice, in `firebase.json` and in
`nginx/security-headers.conf`: change both together.

## Security

- No secrets, keys or environment files are in this repo. The project, bucket
  and registry names in the Cloud Build files are public by design: they grant
  nothing without an authorized Google identity.
- The site is static: no backend, no API, no user data.
- Strict security headers and a Content-Security-Policy on every response.

## License

The code, the in-world texts and the original UI art are under the
[MIT License](LICENSE). Cyberpunk 2077 material is not: it belongs to
CD PROJEKT RED. See [`CREDITS.md`](CREDITS.md) for every third-party asset,
its source and license.
