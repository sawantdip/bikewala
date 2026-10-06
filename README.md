# Bikewala

Premium motorcycle storefront built with MongoDB, Express, React and Node.js. Includes responsive inventory, brand/category/search filters, sorting, persistent wishlist, bike details, EMI estimate and test-ride enquiries. Protected admin dashboard manages bikes, enquiries and homepage/contact settings.

## Local setup

Requires Node.js 22+ and MongoDB locally or a MongoDB Atlas database.

```powershell
npm.cmd install
Copy-Item server/.env.example server/.env
# Edit server/.env with your database and private admin credentials
npm.cmd run seed
npm.cmd run dev
```

Storefront: http://localhost:5173 · Admin: http://localhost:5173/admin · API: http://localhost:5000/api

Without `server/.env`, inventory runs in read-only demo mode. Enquiries and admin mutations require MongoDB. Set `JWT_SECRET` to a randomly generated string of at least 32 characters. Login uses the `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment values. There are no hardcoded admin passwords. Admin sessions expire after four hours.

```powershell
npm.cmd test
npm.cmd run build
npm.cmd start
```

Production serves the React build and API together on port 5000 (or `PORT`).

## Project structure

```text
client/src/
  components/       BikeCard and BikeDetail / enquiry / finance form
  pages/            Admin dashboard
  lib/              API client and price formatting
  App.jsx           Storefront
  styles.css        Responsive design
server/src/
  data/             Sample inventory
  middleware/       JWT admin protection
  models/           MongoDB bikes, enquiries, settings
  routes/           Public and admin endpoints
  validation.js     Request validation
  seed.js           Non-destructive inventory seeding
  index.js          API and production static server
render.yaml         Render Blueprint
```

## Deploy to Render: Static Site + Web Service

Both services use the same GitHub repo. Leave Root Directory blank because the project uses npm workspaces and shared files.

### 1. Backend Web Service

- Runtime: Node; branch: main.
- Build command: `npm ci --omit=dev`
- Start command: `npm start -w server`
- Health check: `/api/health`
- Environment: `NODE_ENV=production`, `SERVE_CLIENT=false`, `MONGODB_URI`, `JWT_SECRET` (random 32+ characters), `ADMIN_EMAIL`, `ADMIN_PASSWORD` from your private server/.env.
- Set `FRONTEND_URL` to the frontend's exact HTTPS origin when it is created. Multiple allowed origins can be comma-separated.
- Add this service's Connect → Outbound IP ranges to MongoDB Atlas Network Access.

### 2. Frontend Static Site

- Build command: `npm ci && npm run build`
- Publish directory: `client/dist`
- Environment: `VITE_API_URL=https://YOUR-BACKEND.onrender.com` (the real backend origin, without /api).
- Redirects/Rewrites: source `/*`, destination `/index.html`, action Rewrite. This enables direct /admin navigation.
- After receiving the frontend URL, update backend `FRONTEND_URL=https://YOUR-FRONTEND.onrender.com`, then redeploy backend.
- Changing VITE_API_URL requires a new frontend build/deploy. Never put database/admin secrets into frontend variables.

The two-service render.yaml Blueprint describes the same setup. Supply the real public frontend/backend URLs when prompted; do not guess assigned Render URLs. Uploaded photos and logos resolve against the backend URL. Local development uses Vite's /api proxy when VITE_API_URL is blank. The backend can still serve the local React build when SERVE_CLIENT is unset.

Use the existing Atlas database to keep bikes, reviews, settings and photos. No reseeding is needed for deployment.

See https://render.com/docs/deploy-node-express-app and https://render.com/docs/static-sites.

## Admin and API

Availability: Inventory → Edit motorcycle → Availability → Available/Sold → Save motorcycle. Cards and details show the status, and customers can filter by availability. Existing motorcycles default to Available. Sold bikes remain visible, but their test-ride form is hidden; the server checks current availability before accepting enquiries, including requests opened before the bike was sold.

Public: `GET /api/bikes`, `GET /api/settings`, `POST /api/enquiries`, `GET /api/health`.

Admin: `POST /api/admin/login`, bike create/update/delete, enquiry list/status update and website settings update. All admin data routes require an expiring bearer token. Login and enquiry endpoints are rate limited; forms are validated server side.

## Content notes

Inventory specifications/prices are illustrative and must be verified before launch. Unsplash photos are illustrative and may not depict the named model; replace them with your own exact product photos via admin. The EMI calculator estimates a 9.5% annual loan rate and excludes fees. Enquiries are stored in the dashboard; no email/SMS integration or online payment is configured. Wishlist is stored in the visitor's browser. To change other page sections, edit React components.

## Admin photo uploads

Website logo: Admin → Settings → Website logo (header and browser tab). Upload a square PNG/WebP/JPG and save changes to use it in the header, footer and browser tab. The bundled bike icon is used by default. Clear the logo URL and save to restore it. Browser favicons may require a hard refresh after changes.

Inventory → Add/Edit motorcycle → Motorcycle photo: choose a JPG, PNG or WebP file up to 5 MB, wait for upload, then save the motorcycle. Settings includes homepage hero and journey banner photo upload controls; save changes after uploading. HTTPS image URLs also work. Clear a homepage photo URL and save to restore its default image.

Images are stored in MongoDB, so they persist across Render restarts. MongoDB must be configured for uploads. Image uploads require admin authentication and validate allowed file signatures and size. Changing a photo reference does not delete the old stored photo.

## Homepage content management

Featured / New Arrival: use the respective checkboxes in Inventory → Edit motorcycle. The homepage highlights section has two tabs and shows all matching available bikes, most recently added first. New Arrival is a manual flag that stays on until an admin turns it off. New Arrival bikes are excluded from the main collection; ticking Featured also includes them in the Featured tab. Unchecking New Arrival returns them to the main collection. Sold bikes are excluded from highlights. Saved bikes remain accessible in the visitor's wishlist regardless of New Arrival status. Admin inventory always includes every bike.

Why choose us uses the editable experience section cards. Customer reviews are managed in Admin → Settings: add customer name, optional motorcycle/city, rating (1–5), review text, and Published checkbox. Reviews can be edited, removed, reordered or hidden. Only published reviews are returned in the public settings API. No fabricated testimonials are seeded; the empty section displays a placeholder until real feedback is added. The headings for highlights and reviews are also editable.

Customer photos: Settings → Customer reviews → Customer photo. Upload an optional JPG/PNG/WebP (max 5 MB), or paste an HTTPS URL, then Save changes. Remove customer photo restores the initials avatar. Photos persist in MongoDB. New Arrivals has its own admin sidebar tab: Add motorcycle starts with New Arrival checked. Existing bikes can also be marked New Arrival from Inventory. Sold new arrivals remain manageable in admin but are excluded from homepage highlights.

Admin → Settings also manages the brand strip, experience section and journey banner. Add, rename, remove and reorder up to 20 displayed brands; these names are independent of bike inventory. Add, edit, remove and reorder up to 12 feature cards, including descriptions and shield/compass/heart icons. Edit section headings, supporting text, journey banner heading and button label. Use newlines for multiline headings. Save changes to persist the full settings page. Empty brand/feature lists stay empty; existing installations without these settings use the original defaults. Page layout and other sections still require component edits.
