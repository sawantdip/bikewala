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

## Deploy to Render

1. Push this folder to your GitHub repository; never commit `.env`.
2. In Render, create a Blueprint from the repository. `render.yaml` configures a single Node web service, build/start commands and health check.
3. Supply `MONGODB_URI` (MongoDB Atlas connection string), `ADMIN_EMAIL` and a strong `ADMIN_PASSWORD`. Render generates `JWT_SECRET`.
4. Allow Render's outbound connections in Atlas network access and use a database user limited to this database.
5. Seed your Atlas database from your local terminal by setting the same MongoDB URI in `server/.env` and running `npm.cmd run seed`. Seeding preserves existing bikes.
6. Open the Render URL and `/admin` to sign in and manage content.

See https://render.com/docs/deploy-node-express-app and https://render.com/docs/blueprint-spec.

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
