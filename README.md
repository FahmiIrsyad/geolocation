# GeoVault - Geolocation App

Full-stack app with JWT authentication, user-specific locations, an interactive map, and ZIP-based bulk upload.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + react-leaflet
- Backend: Node.js + Express + PostgreSQL
- Auth: JWT + bcrypt

## Project Structure

- `backend/` Express API + database schema
- `frontend/` React client

## Setup

### 1) Database

Create a PostgreSQL database and run the schema:

```sql
\i backend/db/schema.sql
```

### 2) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Update `DATABASE_URL` and `JWT_SECRET` in `backend/.env`.

### 3) Frontend

```bash
cd frontend
npm install
npm run dev
```

Optional: set `VITE_API_URL` in `frontend/.env` if the API runs elsewhere:

```
VITE_API_URL=http://localhost:4000/api
```

## Usage

1. Register a new user.
2. Login to access the map and upload pages.
3. Add locations manually on the map page.
4. Upload a ZIP file containing a single `.txt` file with lines:

```
Name, Latitude, Longitude
```

Example:

```
Suria KLCC,3.157324409,101.7121981
Zoo Negara,3.21054160,101.75920504
```

Successful uploads show a 3-second popup and add locations to the user's map.

## Docker (Backend + Postgres)

Run the backend with Postgres using Docker:

```bash
docker compose up --build
```

This starts:
- Postgres on `localhost:5432`
- Backend API on `localhost:4000`

Update the JWT secret in `docker-compose.yml` before production use.

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/locations` (auth)
- `POST /api/locations` (auth)
- `POST /api/locations/bulk-upload` (auth, multipart)

## Notes

- Each user only sees their own locations.
- Unauthenticated users are redirected to the login page.
