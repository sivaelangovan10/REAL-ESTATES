# Real Estates API (Express + MongoDB)

Backend built to match the uploaded React frontend's `docs/API_INTEGRATION.md` contract.

## Requirements
- Node.js 18.18+
- MongoDB local instance or MongoDB Atlas database

## Setup (Windows CMD)
```bat
cd real-estates-backend
npm install
copy .env.example .env
```
Edit `.env` and set `MONGODB_URI` and a long random `JWT_SECRET`. Keep `FRONTEND_URL=http://localhost:5173` for local Vite development.

```bat
npm run seed
npm run dev
```
API health check: `http://localhost:5000/api/health`

Seed creates an admin:
- Email: `admin@example.com`
- Password: `ChangeMe123!` unless `ADMIN_PASSWORD` is configured in `.env`
Change this immediately and never use the default in production.

## Connect the frontend
In the frontend folder, create/edit `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Restart Vite after editing `.env`:
```bat
npm run dev
```
The frontend already uses this API base URL; no source-code server URL replacements are required.

## Deploy
Deploy this folder as a separate Node web service. Configure `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`, `FRONTEND_URL` (exact deployed frontend origin), and `COOKIE_NAME`. Set the service's start command to `npm start`. Then set the frontend's `VITE_API_URL` to `https://YOUR-API-DOMAIN/api` and redeploy the frontend.

**Cookie note:** the API uses an HttpOnly cookie. For production frontend and API on different sites, browser third-party-cookie restrictions can prevent sessions from working. Prefer frontend and API on the same registrable domain (for example `www.example.com` and `api.example.com`) and configure cookie `sameSite`/`secure` appropriately. Add CSRF protection before public production use.

## Included API
Auth, property/project CRUD, enquiry + newsletter, bookings, user profile/password, separate wishlist and saved lists, and admin stats/enquiry/booking/user management.

## Important production tasks
- Add an email provider for password-reset delivery. Development logs a reset URL to the backend terminal; production currently returns the generic response but does not send email.
- Add CSRF token / strict Origin validation for cookie-authenticated state-changing requests.
- Add schema-level business validation, audit logs, image upload storage, and automated tests before launch.
- Set a strong unique admin password and rotate all secrets.
