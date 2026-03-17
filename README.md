# Thermal Health Scanner

Thermal Health Scanner is a hospital dashboard for AI-assisted thermal screening in clinics and hospitals. It provides a React web frontend, an Express API, PostgreSQL persistence, and a rule-based triage engine that escalates patient risk based on temperature and symptoms.

## Project Architecture

See [docs/architecture.md](./docs/architecture.md).

## Project Structure

```text
thermal-health-scanner/
|-- frontend/
|   |-- android/
|   |-- public/
|   |-- src/
|   |   |-- components/
|   |   |-- layouts/
|   |   |-- pages/
|   |   `-- services/
|   |-- capacitor.config.json
|   |-- package.json
|   |-- tailwind.config.js
|   `-- vite.config.js
|-- backend/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middleware/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- services/
|   |   `-- utils/
|   |-- test/
|   |-- package.json
|   `-- .env.example
|-- database/
|   `-- schema.sql
|-- docs/
|   |-- api.md
|   `-- architecture.md
|-- docker-compose.yml
`-- README.md
```

## Features

- Dashboard with hospital-style navigation and quick action cards
- Thermal scanner page with digital temperature display and symptom checklist
- AI triage result card with recommendation output
- Scan history with date, temperature, and risk filters
- Scan detail page from the history table
- Patient records management
- Admin overview with risk breakdown
- Android wrapper via Capacitor for emulator and device testing

## Triage Rules

- Temperature below 37.5 C -> Normal
- Temperature from 37.5 C to 38.5 C -> Monitor
- Temperature above 38.5 C -> High Risk
- Symptoms increase risk level based on weighted severity

## Database Schema

Run the SQL in [database/schema.sql](./database/schema.sql).

Tables:
- `patients(id, name, age, gender, created_at)`
- `scans(id, patient_id, temperature, symptoms, risk, recommendation, created_at)`

## Backend Setup

1. Install Node.js 20+
2. Install PostgreSQL and create a database named `thermal_health_scanner`
3. Apply the schema from [database/schema.sql](./database/schema.sql)
4. Create backend env file from [backend/.env.example](./backend/.env.example)

Run backend:

```powershell
cd d:\Healthdevice\thermal-health-scanner\backend
npm install
copy .env.example .env
npm run dev
```

Run backend tests:

```powershell
cd d:\Healthdevice\thermal-health-scanner\backend
npm test
```

Backend runs on `http://localhost:4000`.

## Frontend Setup

```powershell
cd d:\Healthdevice\thermal-health-scanner\frontend
npm install
copy .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Android App Setup

The React app is wrapped with Capacitor in [frontend/android](./frontend/android).

### Android emulator

1. Start the backend on your computer.
2. Keep [frontend/public/runtime-config.js](./frontend/public/runtime-config.js) as:

```js
window.__THERMAL_CONFIG__ = {
  API_BASE_URL: 'http://10.0.2.2:4000/api'
};
```

3. Sync the Android wrapper:

```powershell
cd d:\Healthdevice\thermal-health-scanner\frontend
npm run android:sync
```

4. Open Android Studio:

```powershell
npm run android:open
```

5. Run the app on the emulator from Android Studio.

### Real Android device

1. Connect your phone and computer to the same Wi-Fi.
2. Find your computer IP with:

```powershell
ipconfig
```

3. Replace the API URL in [frontend/public/runtime-config.js](./frontend/public/runtime-config.js) with your computer IP, for example:

```js
window.__THERMAL_CONFIG__ = {
  API_BASE_URL: 'http://192.168.1.5:4000/api'
};
```

4. Sync again:

```powershell
cd d:\Healthdevice\thermal-health-scanner\frontend
npm run android:sync
```

5. Open Android Studio and run on your USB-connected device:

```powershell
npm run android:open
```

### Android command summary

```powershell
cd d:\Healthdevice\thermal-health-scanner\frontend
npm run android:sync
npm run android:open
```

## API Endpoints

See [docs/api.md](./docs/api.md).

Main endpoints:
- `GET /api/health`
- `GET /api/dashboard/summary`
- `GET /api/scans`
- `GET /api/scans/:id`
- `POST /api/scans/analyze`
- `POST /api/scans`
- `GET /api/patients`
- `POST /api/patients`
- `GET /api/patients/:id/scans`
- `GET /api/admin/overview`

## Suggested Local Run Order

1. Start PostgreSQL and create the database.
2. Apply [database/schema.sql](./database/schema.sql).
3. Start the backend.
4. Start the frontend for web testing, or sync/open the Android app for device testing.
5. Add a patient from the Patient Records page.
6. Open the Thermal Scanner page and submit a scan.

## Deployment Notes

- Frontend can be deployed to Vercel, Netlify, or any static host after `npm run build`
- Backend can be deployed to Render, Railway, Fly.io, or a VM running Node.js
- PostgreSQL can be hosted on Neon, Supabase, RDS, or self-managed Docker

## Legacy Note

The earlier Flutter prototype still exists in `mobile_app/`, but the current production implementation is the React + Express + PostgreSQL system in `frontend/` and `backend/`. The screenshot you shared with the very basic UI is from that older Flutter prototype, not from the current hospital dashboard.
