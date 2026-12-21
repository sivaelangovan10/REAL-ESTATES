# Aurelia Estates — Vercel deployment

This repository is configured to serve the Vite/React frontend and the Express API from one Vercel project.

## Vercel project settings

- **Root Directory:** repository root (the folder containing `vercel.json`)
- **Framework Preset:** Other
- **Build / Install / Output settings:** leave as configured by `vercel.json`

The install command uses each app's existing `package-lock.json`. It does not require changing either `package.json` or either lockfile.

## Environment variables

Add these in Vercel → Project → Settings → Environment Variables. Do not commit either local `.env` file.

### Frontend (Production, Preview, and Development as needed)

- `VITE_API_URL` = `/api`

This is a Vercel build-time variable. The local `real-estates/.env` file is intentionally left unchanged.

### Backend (Production, Preview, and Development as needed)

Copy the values from the existing `backend/.env` into Vercel's Environment Variables. The backend expects:

- `NODE_ENV` = `production`
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `FRONTEND_URL` = the exact deployed frontend origin, for example `https://your-project.vercel.app`
- `COOKIE_NAME`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CLOUDINARY_FOLDER`

`PORT` is not required for the Vercel serverless function. Keep secrets in Vercel's environment-variable settings, not in source code.

If you use Preview deployments, add the relevant Preview origin to `FRONTEND_URL` (comma-separated origins are supported by the existing CORS configuration), or use a separate Preview environment configuration.

## MongoDB Atlas

In Atlas → Network Access, allow connections from Vercel. Vercel serverless functions do not have one fixed outbound IP on the standard setup. A broad `0.0.0.0/0` rule permits access from anywhere and is less restrictive; use it only if necessary and protect the database with a strong, least-privilege database user. Do not change or delete your existing cluster or databases.

## Deployment checks

After deployment, test:

1. `https://your-project.vercel.app/` — frontend loads.
2. `https://your-project.vercel.app/api/health` — should return the API health JSON.
3. Sign in, view properties/projects, and test an image upload as an admin.

The API uses the existing Express app and MongoDB models. The original local `backend/src/server.js` remains in place for local development.
