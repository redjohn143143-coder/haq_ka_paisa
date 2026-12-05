# Haq Ka Paisa

React + TypeScript frontend for the Express API in `../server`. The Vite development server forwards `/api` requests to `http://localhost:3000`.

## Run locally

Use Node.js 20 or newer. From the project folder (`the new civic pulse`), install each app's dependencies once, then run the backend and frontend in separate terminals:

```powershell
cd server
npm install
npm start
```

```powershell
cd haq_ka_paisa
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). Keep the backend running while using API features. The backend's default CORS origin already allows this local URL.

## API connection

The frontend calls `/api/extract`, `/api/variants`, and `/api/letter`. Vite proxies these paths during development. For a separately hosted frontend, set `VITE_API_BASE_URL` to the backend origin when building, and set the backend's `ALLOWED_ORIGIN` to the frontend origin. Do not put provider API keys in frontend environment variables.

Document scans accept JPEG, PNG, and WebP images. The backend can run in mock mode, which returns its demo extraction fixture; verify all extracted details against the original document. The interface keeps only the last four account digits in the displayed claim profile.

## Build

```powershell
npm run build
```
