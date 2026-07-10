# LifeFundies

LifeFundies is a Vite + React application backed by Firebase Auth/Firestore, with a separate admin panel and an Express production server for SPA hosting plus API routes.

## Project structure

- Main app: `src/`
- Admin panel: `admin-panel/`
- API routes: `api/`
- Production server: `server.js`

## Local development

Main app:

```bash
npm install
npm run dev
```

Admin panel:

```bash
cd admin-panel
npm install
npm run dev
```

## Production build

Main app:

```bash
npm run build
node server.js
```

Admin panel:

```bash
cd admin-panel
npm run build
```

## Environment variables

Use [.env.production.example](/C:/Users/pushk/lifefundies-main/.env.production.example) as the deployment template.

Important groups:

- Firebase client variables
- Cashfree backend credentials
- `APP_URL` or `VITE_APP_URL`
- Optional `VITE_ERROR_REPORT_ENDPOINT`

## Production notes

- Firestore rules must be deployed separately through Firebase.
- Cashfree webhook requests are expected to be signed and are verified server-side with `CASHFREE_SECRET_KEY`.
- Static assets are cacheable for one year; `index.html` remains uncached for safe SPA deploys.

## Verification

```bash
npm run lint
npm run build
cd admin-panel && npm run build
```
