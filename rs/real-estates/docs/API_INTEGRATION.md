# REAL ESTATES: API integration guide

This document is the contract between the React frontend and the Node.js / Express / MongoDB backend.
The frontend never stores listings itself and never fabricates API responses. If a request fails it shows an error state with a retry button.

Base URL: `VITE_API_URL` (default `http://localhost:5000/api`). Every path below is relative to it.

## 1. Conventions

### Authentication
- JWT stored in an **HttpOnly, Secure, SameSite cookie** set by the backend on login and register. The frontend never reads or stores the token.
- Axios is configured with `withCredentials: true`, so the backend must send CORS headers:
  - `Access-Control-Allow-Origin: <exact frontend origin>` (not `*`)
  - `Access-Control-Allow-Credentials: true`
- Use `SameSite=Lax` or `Strict` plus a CSRF strategy (for example a double-submit token or an Origin check) for state-changing requests.
- A `401` on any protected request signs the user out in the UI. A `403` is shown as an error message.
- Roles: `user` and `admin`. Admin-only routes must be enforced by the backend, not just hidden in the UI.

> If you must use a Bearer token instead of cookies, change `src/api/client.js` only (add a request interceptor). No other file reads the token.

### Response envelope
Success:
```json
{ "success": true, "data": { }, "message": "optional" }
```
Paginated lists add:
```json
{ "success": true, "data": [ ], "pagination": { "page": 1, "limit": 9, "total": 42, "totalPages": 5 } }
```
Error (any non-2xx):
```json
{ "success": false, "message": "Human-readable message", "errors": { "email": "Email is already registered" } }
```
`errors` is optional and maps field names to messages. The frontend shows them next to the matching input.

### Pagination and sorting
`page` (1-based) and `limit` query parameters. `sort` accepts: `newest` (default), `price_asc`, `price_desc`, `bedrooms_desc`.

### IDs
All `_id` values are MongoDB ObjectId strings. Endpoints that take `:idOrSlug` accept either the `_id` or the `slug`.

## 2. Data models

### User
```json
{ "_id": "", "name": "", "email": "", "phone": "", "role": "user | admin", "createdAt": "ISO date" }
```

### Property
```json
{
  "_id": "", "slug": "", "title": "", "description": "Paragraphs separated by \n",
  "listingType": "sale | rent",
  "propertyType": "apartment | villa | penthouse | townhouse | mansion | land",
  "price": 0, "currency": "USD",
  "status": "available | sold | rented | draft",
  "featured": false,
  "location": { "city": "", "area": "", "address": "", "country": "", "coordinates": { "lat": 0, "lng": 0 } },
  "bedrooms": 0, "bathrooms": 0, "areaSqft": 0, "parking": 0, "yearBuilt": 2024,
  "images": [ { "url": "https://...", "alt": "" } ],
  "amenities": [ "Private pool" ],
  "specifications": [ { "label": "Floor", "value": "42" } ],
  "project": "Project _id or populated { _id, name, slug }",
  "isSaved": false,
  "createdAt": "ISO date"
}
```
`isSaved` is only returned by `GET /properties/:idOrSlug` for an authenticated user.

### Project
```json
{
  "_id": "", "slug": "", "name": "", "tagline": "", "description": "",
  "status": "upcoming | ongoing | completed",
  "location": { "city": "", "area": "", "country": "" },
  "heroImage": "https://...", "gallery": [ { "url": "", "alt": "" } ],
  "startingPrice": 0, "currency": "USD",
  "completionDate": "ISO date", "progress": 0,
  "unitTypes": [ "1 bedroom" ], "amenities": [ "" ],
  "createdAt": "ISO date"
}
```

### Enquiry
```json
{
  "_id": "", "type": "property | project | general",
  "property": "populated { _id, title, slug } or null",
  "project": "populated { _id, name, slug } or null",
  "user": "_id or null",
  "name": "", "email": "", "phone": "", "subject": "", "message": "",
  "status": "new | contacted | closed", "createdAt": "ISO date"
}
```

### Booking
```json
{
  "_id": "", "property": "populated { _id, title, slug }",
  "user": "populated { _id, name, email }",
  "date": "ISO date", "timeSlot": "09:00", "phone": "", "notes": "",
  "status": "pending | confirmed | completed | cancelled", "createdAt": "ISO date"
}
```
Valid `timeSlot` values: `09:00 10:00 11:00 12:00 14:00 15:00 16:00 17:00`.

## 3. Endpoints

Legend: **Public**, **User** (signed in), **Admin** (role = admin).

### Authentication (`src/api/authApi.js`)
| Method | Path | Access | Request body | Response `data` |
|---|---|---|---|---|
| POST | `/auth/register` | Public | `{ name, email, phone?, password }` | `{ user }` and sets cookie |
| POST | `/auth/login` | Public | `{ email, password }` | `{ user }` and sets cookie |
| POST | `/auth/logout` | User | none | none (clears cookie) |
| GET | `/auth/me` | User | none | `{ user }` (401 if not signed in) |
| POST | `/auth/forgot-password` | Public | `{ email }` | none. Always return 200 so emails cannot be enumerated |
| POST | `/auth/reset-password/:token` | Public | `{ password }` | none. The email link should open `<frontend>/reset-password/<token>` |

### Properties (`src/api/propertyApi.js`)
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/properties` | Public | Paginated list. Query params below |
| GET | `/properties/:idOrSlug` | Public | Single property, includes `isSaved` when signed in |
| POST | `/properties` | Admin | Body: Property without `_id`, `slug`, `isSaved`, `createdAt` |
| PUT | `/properties/:id` | Admin | Same body as POST |
| DELETE | `/properties/:id` | Admin | |

`GET /properties` query parameters (all optional): `search` (title, area, keywords), `location` (matches city or area), `listingType` (`sale`/`rent`), `propertyType`, `minPrice`, `maxPrice`, `bedrooms` (**minimum** bedrooms), `featured` (`true`), `project` (project `_id`), `exclude` (property `_id` to omit, used for similar properties), `includeAll` (`true`, honoured only for admins; includes `draft`/`sold`/`rented`), `sort`, `page`, `limit`. Public requests should return only `available` properties by default.

### Projects (`src/api/projectApi.js`)
| Method | Path | Access | Notes |
|---|---|---|---|
| GET | `/projects` | Public | Query: `status`, `page`, `limit` |
| GET | `/projects/:idOrSlug` | Public | |
| POST | `/projects` | Admin | Body: Project without `_id`, `slug`, `createdAt` |
| PUT | `/projects/:id` | Admin | |
| DELETE | `/projects/:id` | Admin | |

### Enquiries and newsletter (`src/api/enquiryApi.js`)
| Method | Path | Access | Request body / query |
|---|---|---|---|
| POST | `/enquiries` | Public (attach user if signed in) | `{ type, propertyId?, projectId?, name, email, phone, subject?, message }` |
| GET | `/enquiries/me` | User | Query: `page`, `limit`. Returns the user's enquiries (paginated) |
| POST | `/newsletter/subscribe` | Public | `{ email }` |

### Bookings (`src/api/bookingApi.js`)
| Method | Path | Access | Request body / query |
|---|---|---|---|
| POST | `/bookings` | User | `{ propertyId, date: "YYYY-MM-DD", timeSlot, phone, notes? }` |
| GET | `/bookings/me` | User | Query: `page`, `limit` (paginated) |
| PATCH | `/bookings/:id/cancel` | User (owner) | none |

### Current user (`src/api/userApi.js`)
| Method | Path | Access | Request body / response |
|---|---|---|---|
| PUT | `/users/me` | User | `{ name, phone }` returns `{ user }` |
| PUT | `/users/me/password` | User | `{ currentPassword, newPassword }` |
| GET | `/users/me/wishlist` | User | Returns the **full array** of Property objects (no pagination) |
| POST | `/users/me/wishlist/:propertyId` | User | |
| DELETE | `/users/me/wishlist/:propertyId` | User | |
| GET | `/users/me/saved` | User | Paginated Property list. Query: `page`, `limit` |
| POST | `/users/me/saved/:propertyId` | User | |
| DELETE | `/users/me/saved/:propertyId` | User | |

The dashboard has two lists on purpose: **Wishlist** (heart icon on property cards) and **Saved properties** (Save button on the details page). They are separate collections.

### Admin (`src/api/adminApi.js`)
All require role `admin`.

| Method | Path | Request / query | Response `data` |
|---|---|---|---|
| GET | `/admin/stats` | none | `{ properties, projects, users, enquiries, bookings, newEnquiries, pendingBookings, recentEnquiries: Enquiry[5], recentBookings: Booking[5] }` |
| GET | `/admin/enquiries` | `page`, `limit`, `status?` | Enquiry[] (paginated) |
| PATCH | `/admin/enquiries/:id` | `{ status }` | updated Enquiry |
| DELETE | `/admin/enquiries/:id` | | |
| GET | `/admin/bookings` | `page`, `limit`, `status?` | Booking[] (paginated, `user` populated) |
| PATCH | `/admin/bookings/:id` | `{ status }` | updated Booking |
| GET | `/admin/users` | `page`, `limit`, `search?` | User[] (paginated) |
| PATCH | `/admin/users/:id` | `{ role }` | updated User |
| DELETE | `/admin/users/:id` | | |

Property and project create / update / delete use the admin-only methods on `/properties` and `/projects` listed above.

## 4. Frontend behaviour you should know about

- **Loading**: skeletons while a request is in flight.
- **Errors**: network failures, timeouts (15 s) and API errors show the `message` from the envelope, with a retry button on lists and pages.
- **Empty**: a `200` with an empty array shows an empty state, never an error.
- **Filters** on `/properties` live in the URL (`?propertyType=villa&bedrooms=3&page=2`), so searches can be shared.
- **Image URLs** are stored as plain URLs. If you add uploads later, keep returning `{ url, alt }` objects.
- **Slugs**: detail pages link to `/properties/:slug` and `/projects/:slug`. If `slug` is missing, `_id` is used.
- **Currency** defaults to `USD` if the API omits it. Rent prices are shown as "per year".

## 5. Suggested Express route map

```
/api/auth        register, login, logout, me, forgot-password, reset-password/:token
/api/properties  GET /, GET /:idOrSlug, POST /, PUT /:id, DELETE /:id
/api/projects    GET /, GET /:idOrSlug, POST /, PUT /:id, DELETE /:id
/api/enquiries   POST /, GET /me
/api/bookings    POST /, GET /me, PATCH /:id/cancel
/api/newsletter  POST /subscribe
/api/users       PUT /me, PUT /me/password, wishlist, saved
/api/admin       stats, enquiries, bookings, users
```
