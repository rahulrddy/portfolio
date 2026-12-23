# Rahul Origanti · Portfolio

A statically prerendered Angular 21 editorial portfolio driven by public professional-profile highlights, with responsive light/dark presentation, interactive engineering practice layers, case study disclosures and a filterable technology ecosystem.

## Local development

Use Node.js 22 (the same major version as the NAS image).

```sh
npm ci
npm run build -- --configuration production --base-href /portfolio/
npm run preview
```

Open the localhost URL printed by the preview server. This portfolio intentionally uses a build-time Angular renderer and a small native enhancement module; preview the generated static output rather than a client-only development shell.

## Production-path preview and testing

```sh
npm run typecheck
npm test -- --watch=false
npm run build -- --configuration production --base-href /portfolio/
npm run preview
```

Open `http://127.0.0.1:4178/portfolio/`. The preview server binds only to localhost and reproduces the existing subpath and text-compression contract. Set `PORTFOLIO_PREVIEW_PORT` to choose a different local port. It is a development/test helper, not a replacement for Nginx.

For the end-to-end suite:

```sh
npx playwright install chromium
npm run test:e2e
```

This suite verifies the real built app, prerendered HTML without JavaScript, responsive widths from 320px to 1920px, keyboard-operable case studies, filter and theme behavior, clipboard copying, reduced motion and relative asset URLs. Use `PORTFOLIO_CHROMIUM` for an independently installed, compatible Chromium binary. The existing GitHub Actions workflow now requires type, unit, and end-to-end checks before building the container.

## Deployment (unchanged)

GitHub Actions builds and tests the Docker image, then publishes `ghcr.io/rahulrddy/portfolio:latest` on successful pushes to `master`. The image targets the Intel NAS (`linux/amd64`).

The Angular build statically prerenders the public landing page; it does not require a Node.js server at runtime. The visitor downloads a compact native enhancement module rather than a full Angular hydration runtime. Semantic content, anchors and case disclosures work without JavaScript. Visual interactivity activates only when needed. The same Cloudflare gateway routes `/portfolio/` to the existing Nginx container. The Docker build retains its `--base-href /portfolio/`, existing container name and shared `web` network. No deployment configuration, secrets or Cloudflare routing need changing.

Copy `deploy/docker-compose.yml` to the portfolio directory on the NAS. Once image publication and GHCR access are configured, updates need only:

```sh
docker compose pull
docker compose up -d
```

See [the NAS deployment guide](docs/deploying-to-the-nas.md) for first deployment, authentication, and rollback.

## Content and accessibility

The typed data service is the editorial source of content. Metrics summarize claims Rahul published in his professional profile; they are not third-party audits. Workflow diagrams are conceptual and deliberately exclude internal systems, user data and source code. No external tracking or runtime font requests. Space Grotesk and Inter are self-hosted with OFL license notices in `public/licenses`. The interface respects system theme, remembers explicit theme choice, supports reduced motion and provides semantic keyboard-operable disclosures.


## Local quality measurement

Initial production JS fell from approximately 211 KB to 3.9 KB raw (98% smaller), with no runtime Angular hydration. The initial bundle has a 60 KB warning and 90 KB error budget. Local Lighthouse mobile observations vary with the shared CPU; exact measured reports should be reviewed with the build, not treated as a guarantee of deployed performance. The Docker/Nginx image and browser regressions must pass GitHub Actions before publication.

## Public résumé and ambient motion

The one-page public résumé at `public/resume.pdf` includes only the public portfolio's reviewed professional facts and public contact links. Do not substitute private résumé files, unpublished employer metrics, or personal contact details. To regenerate after a reviewed content update, run `python scripts/generate-public-resume.py` with ReportLab and Liberation Sans installed; visually inspect the one-page PDF and verify extractable text. The production image serves it at `/portfolio/resume.pdf` with a short revalidation cache policy.

Ambient blueprint and architectural signals are decorative, require no third-party assets, and are paused offscreen, when the tab is hidden, or when reduced-motion/data-saving preferences apply. The accessible Pause/Resume control remembers the choice. With JavaScript unavailable, the background artwork and all professional content remain visible without motion.
