# Deployment Guide

The prototype runtime is deployable as a single dependency-free Node service.

## Local production run

```bash
npm run start
```

Health check:

```bash
curl http://127.0.0.1:4173/api/health
```

## Docker

```bash
docker build -t zel-code-prototype .
docker run --rm -p 4173:4173 zel-code-prototype
```

## Render

Use `render.yaml` and create a Blueprint deployment. The health check path is `/api/health`.

## Railway

Use `railway.json`. Railway will build from the Dockerfile and run `node server.js`.

## Fly.io

Use `fly.toml` after creating the app:

```bash
fly launch --no-deploy
fly deploy
```

## Production caveat

This deployment serves the current prototype runtime. File-backed `.data/runtime-store.json` is suitable for demos only. Production deployment should replace it with PostgreSQL, Redis, object storage, and managed secrets.
