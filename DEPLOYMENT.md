# Deployment & Registry Push Guide

This document explains how to build the production image and push it to a registry (GitHub Container Registry or Docker Hub), plus simple deployment options.

1) Build the image locally

```bash
docker build -t devops-course:local .
```

2) Tag and push to GitHub Container Registry (GHCR)

```bash
# replace OWNER and REPO with your GitHub account and repo
docker tag devops-course:local ghcr.io/OWNER/REPO:latest
echo $CR_PAT | docker login ghcr.io -u OWNER --password-stdin
docker push ghcr.io/OWNER/REPO:latest
```

Set a GitHub Personal Access Token (with packages:write) as `CR_PAT` or use GitHub Actions' `GITHUB_TOKEN`.

3) Tag and push to Docker Hub

```bash
docker tag devops-course:local yourdockerhubuser/devops-course:latest
docker login --username yourdockerhubuser
docker push yourdockerhubuser/devops-course:latest
```

4) Deployment options
- Vercel: recommended for Next.js (connect repository and deploy), or
- Container host: pull image and run `docker run -p 3000:3000 ghcr.io/OWNER/REPO:latest`
- Kubernetes: create Deployment and Service manifests referencing the image.

5) CI integration
- The included GitHub Actions workflow builds and pushes to GHCR using `GITHUB_TOKEN` by default. Configure registry and secrets if you need Docker Hub or other registries.

