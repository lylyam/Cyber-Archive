<div align="center">

<a href="https://cyber-archive.web.app"><img src="docs/readme/banner-v2.svg" alt="Cyber-Archive: a recovered data shard from Night City" width="100%" /></a>

# 💾 Cyber-Archive

**A data shard from Night City.** You bought it used at the Kabuki market. It belonged to
**STATIC**, a merc who vanished on the edge of the Badlands. Crack it, browse the gallery,
decrypt her logs and read the gigs that led there.

<a href="https://cyber-archive.web.app"><img src="https://img.shields.io/badge/▶_open_the_shard-cyber--archive.web.app-5BC8CF?style=for-the-badge&labelColor=260F0E" alt="Open the live site: cyber-archive.web.app" /></a>

![React](https://img.shields.io/badge/React-19-5BC8CF?logo=react&logoColor=5BC8CF&labelColor=260F0E)
![Vite](https://img.shields.io/badge/Vite-8-5BC8CF?logo=vite&logoColor=5BC8CF&labelColor=260F0E)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-5BC8CF?logo=tailwindcss&logoColor=5BC8CF&labelColor=260F0E)
![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-F3514C?logo=firebase&logoColor=F3514C&labelColor=260F0E)
![Cloud Build](https://img.shields.io/badge/Cloud_Build-CI%2FCD-F3514C?logo=googlecloud&logoColor=F3514C&labelColor=260F0E)
![nginx](https://img.shields.io/badge/nginx-container-F3514C?logo=nginx&logoColor=F3514C&labelColor=260F0E)

</div>

---

## 🎬 Demo

<div align="center">

<img src="docs/readme/demo.gif" alt="Cyber-Archive demo: entering the shard code, the loading bar, the main screen, the profile attributes, solving a decryption level to read one of STATIC's logs and opening a gig in the mission screen" width="720" />

</div>

## 🗂️ Inside the shard

<table>
  <tr>
    <td width="50%"><img src="docs/readme/welcome.jpg" alt="Welcome screen: THE NIGHT CITY, recovered shard from the Kabuki market, with a field for the access code" /></td>
    <td width="50%"><img src="docs/readme/profile.jpg" alt="Profile screen: STATIC's attributes, level 100, with 20 points in style, strength, technique, logic and charisma" /></td>
  </tr>
  <tr>
    <td>🔐 <b>Crack the shard</b><br><sub>A 12-digit code opens it. It is part of the story, not a login: it is in the info popup at the bottom of the screen.</sub></td>
    <td>🧬 <b>Profile</b><br><sub>STATIC's attribute screen, drawn for the project.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/readme/decryption.jpg" alt="Decryption screen: successful decryption showing LOG 0x01, a log written by STATIC" /></td>
    <td><img src="docs/readme/mission.jpg" alt="Mission screen: list of five gigs with the details of 'SOS: Sin cobertura', a rescue with high difficulty" /></td>
  </tr>
  <tr>
    <td>🔓 <b>Decryption</b><br><sub>Three levels of a memory mini-game. Each one unlocks one of STATIC's logs.</sub></td>
    <td>🎯 <b>Missions</b><br><sub>The five gigs that led her to the Badlands: type, difficulty, briefing and reward.</sub></td>
  </tr>
</table>

Also on the shard: a 🖼️ **gallery** of Night City captures, a 🎧 **soundtrack** and UI sounds,
a gameplay video playing behind the last screen, and 📱 **mobile layouts** with their own art.

> [!NOTE]
> All in-world text is an original story set in Night City, the Cyberpunk 2077 setting, with no
> characters or plots from the game (see [`docs/lore.md`](docs/lore.md)). The gallery images,
> sound effects and a few pieces of game art come from Cyberpunk 2077 and belong to
> CD PROJEKT RED (see [`CREDITS.md`](CREDITS.md)). This is a non-commercial fan project, not
> affiliated with or endorsed by CD PROJEKT RED.

## 🛠️ Tech stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** + hand-written CSS, with **Share Tech Mono**
- Fully static build, no backend
- Media (gallery and audio) kept in a private bucket and copied into each build
- **Firebase Hosting** in production; an **nginx** container on **Cloud Run** for the private dev environment
- Background gameplay video embedded from YouTube (`youtube-nocookie.com`)
- Infrastructure as code in a separate Terraform repo: [`cyber-archive-iac`](https://github.com/lylyam/cyber-archive-iac)

## 🚀 Getting started

> Requirements: **Node.js 20.19+ or 22.12+** and npm.

```bash
npm install
npm run media:local    # copies media/ into public/media/ and writes the gallery manifest
npm run dev            # http://localhost:5173
```

```bash
npm run lint
npm run build          # outputs to dist/
npm run preview        # serves dist/ locally
```

There are no settings and no environment variables.

> [!TIP]
> The media files are not in this repo. Without them the app still runs, but the gallery
> shows a loading error and the sounds stay silent. To try it with your own files, put images
> in `media/gallery/` and the audio files listed in [Media](#-media) in `media/audio/`, then run
> `npm run media:local`.

<details>
<summary><b>📁 Project layout</b></summary>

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
  readme/           images used by this README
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

</details>

## 🎵 Media

Gallery images and audio are not in git. They live in a private bucket, and every build copies
them into `public/media/`, so the site serves them itself under `/media/`. Only the UI art
(icons, buttons, the profile attribute screen) and three pieces of game art for the main screen
live in `src/`.

| Path                            | Use                   | Budget            |
|---------------------------------|-----------------------|-------------------|
| `gallery/*.webp`                | Gallery               | ≤ 120 KB each, ≤ 6 MB total |
| `audio/soundtrack.mp3`          | Gameplay screen loop  | ≤ 3 MB, 128 kbps  |
| `audio/hover.mp3`, `click.mp3`, `loadingbar.mp3` | UI SFX | ≤ 50 KB each |

Before each build, `scripts/generate-gallery-manifest.mjs` lists `public/media/gallery/` into
`index.json`, which the gallery reads. A new image shows up after the next deploy. Name images
`archive-NNN.webp` (must match `^[a-zA-Z0-9._-]+$`, names are shown as alt text) and resize them
to ~1200 px on the long side, e.g. `cwebp -q 72 -resize 1200 0 in.jpg -o media/gallery/archive-051.webp`.

Everything in the media bucket ends up public on the site. Record every new file in
[`CREDITS.md`](CREDITS.md).

<details>
<summary><b>🐳 Container image</b></summary>
<br>

The container image runs the private dev environment. It is built in two stages: Node compiles
the site, then `nginx-unprivileged` serves `dist/` as a non-root user on `$PORT` (default 8080).
nginx provides the SPA fallback, long caching for hashed `/assets/**`, `no-cache` for
`index.html`, and the security headers and Content-Security-Policy in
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

</details>

## ☁️ Deployment

| Branch | Cloud Build file      | Result |
|--------|-----------------------|--------|
| `main` | `cloudbuild.yaml`     | Published to Firebase Hosting at `cyber-archive.web.app` |
| `dev`  | `cloudbuild-dev.yaml` | Image deployed to a private Cloud Run service |

Builds run only on pushes to those branches, never on pull requests, so a pull request from a
fork runs nothing in Google Cloud. A push that only changes `README.md` or `docs/` starts no
build. The infrastructure (projects, bucket, registry, service accounts, triggers) is in a
separate Terraform repo, [`cyber-archive-iac`](https://github.com/lylyam/cyber-archive-iac).

Production runs in a project with no billing account, so traffic can never create a cost. The
dev service is private: only the project owner can open it, with
`gcloud run services proxy cyber-archive-app-dev --region us-central1`.

The security headers live twice, in `firebase.json` and in `nginx/security-headers.conf`:
change both together.

## 🔒 Security

- No secrets, keys or environment files are in this repo. The project, bucket and registry
  names in the Cloud Build files are public by design: they grant nothing without an
  authorized Google identity.
- The site is static: no backend, no API, no user data.
- Strict security headers and a Content-Security-Policy on every response.

## 📄 License

The code, the in-world texts and the original UI art are under the [MIT License](LICENSE).
Cyberpunk 2077 material is not: it belongs to CD PROJEKT RED. See [`CREDITS.md`](CREDITS.md)
for every third-party asset, its source and license.

<div align="center">
<br/>
<sub>A lym's project 💾 · <i>nobody leaves Night City</i></sub>
</div>
