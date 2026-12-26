# Centralis

Centralis is a pnpm workspace monorepo hosting multiple static official websites and documentation portals built with Astro.

## Sites

| Directory | Domain | Description | Default Port |
| :--- | :--- | :--- | :--- |
| `sites/qishusolution` | `qishusolution.com` | Qishu Archives (Astro + Starlight documentation & official site) | `3009` |
| `sites/rhebar` | `rhebar.com.my` | Rhebar Malaysia Official Website (Thermal label printers, supplies & software) | `3051` |

## Repository Structure

```text
.
├── Dockerfile              # Multi-site Docker build (ARG SITE=qishusolution by default)
├── Justfile                # Unified dev / build / preview commands per site
├── pnpm-workspace.yaml
├── package.json
├── docs/                   # Shared repository governance & reference docs
└── sites/
    ├── qishusolution/      # qishusolution.com
    └── rhebar/             # rhebar.com.my
```

## Commands

All commands run from the repository root:

```bash
pnpm install

# Default site (qishusolution)
just dev                       # http://0.0.0.0:3009
just build
just preview

# Specific site & port
just dev rhebar 3051           # http://0.0.0.0:3051
just build rhebar
just preview rhebar 3051

# Build all sites
just build-all
```

## Docker Build

The root `Dockerfile` defaults to `SITE=qishusolution` so existing CI workflows remain unaffected:

```bash
# Build qishusolution (default)
docker build -t centralis-qishusolution .

# Build rhebar
docker build --build-arg SITE=rhebar -t centralis-rhebar .
```

## Adding a New Static Site

1. Create a new package directory under `sites/<site-name>/` with its own `package.json`, `astro.config.mjs`, `src/`, `public/`, and `nginx.conf`.
2. Run `pnpm install` from the repo root.
3. Preview with `just dev <site-name> <port>` or build with `just build <site-name>`.
