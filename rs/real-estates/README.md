# REAL ESTATES (frontend)

A luxury real estate website built with React, Vite, Tailwind CSS, Framer Motion, React Router, Lucide icons and Axios.
The backend (Node.js, Express, MongoDB) is developed separately. See `docs/API_INTEGRATION.md` for every endpoint and data shape.

## Requirements
- Node.js 18 or newer

## Run it
```bash
npm install
cp .env.example .env      # on Windows: copy .env.example .env
npm run dev
```
Open http://localhost:5173.

Production build: `npm run build`, preview with `npm run preview`.

## Environment
| Variable | Example | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000/api` | Base URL of the backend API |

Restart the dev server after changing `.env`.

## Backend checklist
1. Enable CORS for `http://localhost:5173` with `credentials: true`.
2. Issue the JWT in an HttpOnly cookie on login and register.
3. Return the response envelope described in the API guide.
4. Enforce `admin` role checks on admin routes.

Until the backend is running, pages show loading and then error states. Nothing is mocked.

## Making an admin
Register a normal account, then set `role: "admin"` on that user in MongoDB. The Admin link appears in the account menu.

## Structure
```
src/
  api/          Axios client + one service file per domain (auth, properties, projects, enquiries, bookings, users, admin)
  components/
    common/     Button, Field, Modal, Pagination, skeletons, empty and error states
    layout/     Navbar, Footer, Layout
    home/       Home page sections
    property/   Card, filters, gallery, enquiry form, visit modal
    project/    Project card and sections
    auth/       Route guards, auth layout, password field
    dashboard/  Panel layout, data table, page header
  context/      AuthContext (session), WishlistContext
  content/      Placeholder editorial copy and imagery (replace before launch)
  hooks/        useFetch, useForm, useDebounce, usePageTitle
  pages/        Public pages, auth pages, user/ and admin/ dashboards
  utils/        Formatting and validation helpers
```

## Routes
| Path | Access |
|---|---|
| `/` | Public |
| `/properties`, `/properties/:slug` | Public |
| `/projects`, `/projects/:slug` | Public |
| `/about`, `/contact` | Public |
| `/login`, `/register`, `/forgot-password`, `/reset-password/:token` | Guests only |
| `/dashboard`, `/dashboard/saved`, `/wishlist`, `/enquiries`, `/visits`, `/profile` | Signed in |
| `/admin`, `/admin/properties`, `/projects`, `/enquiries`, `/bookings`, `/users` | Admin only |

## Content to replace
`src/content/site.js` holds placeholder copy: company details, hero imagery, testimonials, leadership and statistics. Images are hot-linked from Unsplash for demonstration; replace them with licensed photography. The map areas are placeholders ready for Google Maps, Mapbox or Leaflet.
