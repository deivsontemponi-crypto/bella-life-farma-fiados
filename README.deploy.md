# Deployment guide — Vercel (frontend) + Railway (backend) / Docker alternative

This guide shows two recommended ways to deploy the Fiados system:

## Option A — Vercel (frontend) + Railway (backend + Postgres)
Recommended for simplicity and small team.

### Backend (Railway)
1. Create a new project on Railway (https://railway.app).
2. Connect your GitHub repository (push the code to GitHub first).
3. In Railway, add a new Postgres plugin (managed Postgres).
4. Set environment variables in Railway:
   - `DATABASE_URL` (Railway provides it)
   - `JWT_SECRET` (generate a long random value)
5. Deploy — Railway will detect the backend service and build it.
6. Note the public URL for the backend (e.g. `https://fiados-api.up.railway.app`).

### Frontend (Vercel)
1. Create a new project on Vercel and connect the same GitHub repo.
2. Set environment variable in Vercel:
   - `VITE_API_URL=https://<your-backend-url>/api`
3. Deploy — Vercel will build the frontend and publish it.
4. Configure custom domain if desired.

## Option B — Docker Compose (self-hosted or VPS)
1. Ensure Docker & Docker Compose are installed on server.
2. Copy `.env` with production values (Postgres credentials, JWT_SECRET).
3. Run:
   ```
   docker compose up -d --build
   ```
4. Backend will be available on port 4000, frontend on 5173.

## Post-deploy checklist
- Configure backups for Postgres (Railway has plugins).
- Configure HTTPS / custom domains.
- Set up monitoring (Sentry) and logs (Papertrail/LogDNA).
- Add CI/CD secrets in GitHub (if you configure pushing images).

If you want I can:
- Create the GitHub repo content and the exact deploy steps for Railway/Vercel with screenshots (instructions).
- Provide GitHub Actions that trigger a deploy to Railway (using Railway/GitHub integration) or publish Docker images to a registry.
