# filip-cv

Personal CV/portfolio site for Filip Csupka — DevOps / SRE / Kubernetes Engineer.

Node.js and React render static HTML for Slovak at `/` and English at `/en/`. nginx serves the generated files in Docker. Deployed on a Hetzner K8s cluster via Cloudflare Tunnel. Live cluster metrics are pulled at deploy time by a K8s init container and served as `/status.json`.

---

## Stack

| Layer | Tech |
| --- | --- |
| Frontend | React 18, JSX, CSS, GSAP, Lenis |
| Fonts | Oxanium (display), JetBrains Mono (mono) |
| Build output | Prerendered HTML and an esbuild client bundle (`out/`) |
| Server | nginx 1.27 alpine |
| Container | Docker multi-stage build |
| CI/CD | GitHub Actions → GHCR |
| Deployment | Kubernetes (Hetzner) + Cloudflare Tunnel |

---

## Local development

```bash
npm ci
npm run dev
```

The dev command builds and serves `out/` at [http://localhost:3000](http://localhost:3000). Run `npm run build` to regenerate the output after editing. `npm run lint` compiles the server and client modules and renders all pages in memory.

---

## Docker

**Build:**

```bash
docker build -t filip-cv:local .
```

**Run:**

```bash
docker compose up
# → http://localhost:8080
```

The Node.js stage runs `npm ci` and `npm run build`. The nginx stage serves `out/`.

---

## CI/CD

GitHub Actions workflow at `.github/workflows/build.yml`:

| Trigger | Action |
| --- | --- |
| Push to `main` | Lint → build → push `latest` to GHCR, auto-bump patch tag |
| Push tag `v*.*.*` | Lint → build → push versioned tags to GHCR |
| Pull request | Lint → build only (no push) |

Image is published to `ghcr.io/filipcsupka/filip-cv`.

**First-time setup** — add write permission for GHCR in your repo settings:
`Settings → Actions → General → Workflow permissions → Read and write`

---

## Live cluster metrics

When deployed on K8s, an init container queries the cluster API before nginx starts and writes `/status.json` into the nginx html root. The frontend fetches it on load and displays real node/pod/namespace counts.

Requires the RBAC manifests from the `../infra` repo to be applied first:

```bash
kubectl apply -f infra/k8s/rbac.yaml
```

On localhost the metrics section shows `—` with a `deploy to K8s for live metrics` hint.

---

## Project structure

```text
cv-web/
├── static/
│   ├── app.jsx
│   ├── client.jsx
│   ├── company.js
│   ├── copy.js
│   ├── data.js
│   ├── data.sk.js
│   ├── index.html
│   └── privacy.jsx
├── scripts/
│   ├── build.mjs
│   └── render.jsx
├── nginx/
│   └── nginx.conf                # gzip, cache headers, Cloudflare real IP, /healthz
├── Dockerfile                    # Multi-stage: node:24-alpine → nginx:1.27-alpine
├── docker-compose.yml            # Local container testing
└── .github/
    └── workflows/
        └── build.yml             # CI: lint → build → push to GHCR
```

Infrastructure (K8s manifests, Cloudflare tunnel) lives in the separate `../infra` repo.

---

## Infra repo

K8s deployment, RBAC, and Cloudflare Tunnel config are managed separately in `../infra`. Will be migrated to GitOps (ArgoCD) + Terraform for full declarative cluster provisioning.


