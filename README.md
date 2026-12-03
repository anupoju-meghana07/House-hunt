# HouseHunt — React + Axios + JSON Server

An eye-catching, full-featured rental property discovery app built with **React**, **Vite**, **Axios**, and **json-server** (`db.json`).

## Features
- **Live Search & Filtering**: Filter by city, maximum budget, BHK type (`1BHK`, `2BHK`, `3BHK`), furnishing, keyword search, and sort order.
- **Axios REST API (`src/api/housesApi.js`)**:
  - `GET /api/houses` — Load listings from `db.json`
  - `POST /api/houses` — Publish a new rental listing via the **List Property** modal
  - `PATCH /api/houses/:id` — Persist favorite/shortlisted homes
  - `DELETE /api/houses/:id` — Remove a listing
  - `GET /api/inquiries` & `POST /api/inquiries` — Schedule & persist property visits
- **JSON Backend (`db.json`)**: Powered by `json-server` on port `3001`, proxied cleanly through Vite `/api`.

## Running Locally

```bash
npm install
npm run dev
```

This starts both:
- **JSON Server API**: `http://localhost:3001`
- **React Frontend**: `http://localhost:5173`
