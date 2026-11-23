# syntax=docker/dockerfile:1

# --- build: compile the static site into /app/dist ---
# Vite 8 needs Node ^20.19 or >=22.12; 24 is the active LTS.
FROM node:24-alpine AS build
WORKDIR /app

# Lockfile first: the npm ci layer stays cached until dependencies change.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# public/media/ must be in the build context (copied from the media bucket, or
# with `npm run media:local`). Fail here instead of shipping a site with no media.
RUN test -d public/media/gallery || { echo "public/media/gallery is missing: copy the media first" >&2; exit 1; }
# prebuild writes the gallery manifest, then Vite copies public/ into dist/
RUN npm run build

# --- runtime: only nginx and the built files, running as non-root ---
FROM nginxinc/nginx-unprivileged:1.30-alpine AS runtime

COPY --from=build /app/dist /usr/share/nginx/html
# The nginx entrypoint renders /etc/nginx/templates/*.template with envsubst
# into /etc/nginx/conf.d/ at start, so ${PORT} comes from the platform.
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY nginx/security-headers.conf /etc/nginx/security-headers.conf

ENV PORT=8080
EXPOSE 8080
