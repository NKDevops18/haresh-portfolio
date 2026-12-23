# HARESH J — Full-Stack Portfolio Architecture & Deployment Guide

This project pairs the preserved **Royal Navy (`#071A35`) + Metallic Gold (`#D4AF37`)** cinematic frontend with a secure **Node.js + Express + MongoDB (Mongoose)** REST API and a matching **Admin Dashboard** at `/admin`.

## Architecture Overview

- **Frontend (`/`):** React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion
  - Automatically hydrates live data from `/api/profile`, `/api/skills`, `/api/experience`, `/api/education` when the backend is connected.
  - Preserves exact visuals, animations, portrait, circuit traces, and layout even when running frontend-only.
  - Includes a validated, rate-limited, honeypot-protected **Contact Form** inside the Contact section.
- **Admin Dashboard (`/admin`):** Matching Royal Navy + Gold CMS studio (no public registration).
  - Manage Profile, About Me, Contact links, Hero & About portraits (JPG/PNG/WebP), Skills, Experience, Education, Contact Messages inbox, and Admin password.
- **Backend (`/backend`):**
  - Express 4 + Mongoose 8 + Helmet + strict CORS allowlist + cookie-parser + express-rate-limit + recursive MongoDB operator sanitizer + Zod validation.
  - Authentication: `bcryptjs` (12 salt rounds) + `httpOnly` JWT cookies. **No public registration route.**
  - Uploads: `multer` (memory storage, 5 MB limit) + magic-byte validation + `sharp` optimization + Cloudinary storage (with safe non-executable `./uploads` fallback for local dev).
  - Health Check: `GET /api/health`

## Local Setup

### 1. Backend Environment
```bash
cd backend
cp .env.example .env
```
Fill in `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `backend/.env`.
*(Optionally add Cloudinary credentials for cloud image storage.)*

Generate a strong JWT secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 2. Seed Database & Initial Admin Account
```bash
cd backend
npm run seed
```
This creates the initial owner account (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`) and seeds the `Profile`, `Skills`, `Experience`, and `Education` collections.

### 3. Run Backend & Frontend
```bash
# Terminal 1 — Backend API (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend Preview (http://localhost:5173)
npm run dev
```
Vite automatically proxies `/api` and `/uploads` to `http://localhost:5000` in development.

### 4. Run Backend Security Tests
```bash
cd backend
node --test tests/api.test.js
```

## Production Deployment

### Database — MongoDB Atlas
1. Create a free M0 cluster in MongoDB Atlas.
2. Add a database user and configure Network Access (`0.0.0.0/0` for Render or specific egress IPs).
3. Copy the connection string into `MONGODB_URI`.

### Backend — Render
1. Deploy `/backend` using the included `backend/render.yaml` blueprint (or create a Node Web Service with root dir `backend`, build `npm install`, start `npm start`).
2. Set env vars on Render:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your atlas uri>`
   - `JWT_SECRET=<64-byte random hex>`
   - `CLIENT_ORIGIN=https://<your-vercel-domain>.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (recommended for persistent uploads)
3. Verify health at `https://<your-render-service>.onrender.com/api/health`.

### Frontend — Vercel
1. Import the root directory into Vercel (`vercel.json` handles SPA rewrites for `/admin`).
2. Set env var:
   - `VITE_API_URL=https://<your-render-service>.onrender.com`
3. Deploy!

## REST API Reference

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Server & MongoDB health status |
| `POST` | `/api/auth/login` | Public (rate-limited) | Admin sign-in (sets `httpOnly` JWT cookie) |
| `POST` | `/api/auth/logout` | Public | Clear auth cookie |
| `GET` | `/api/auth/me` | Admin | Current authenticated admin |
| `PUT` | `/api/auth/change-password` | Admin | Change admin password |
| `GET` | `/api/profile` | Public | Fetch profile & contact info |
| `PUT` | `/api/profile` | Admin | Update profile, About Me & contact info |
| `GET` | `/api/skills` | Public | List skills |
| `POST` / `PUT` / `DELETE` | `/api/skills(/:id)` | Admin | Manage skills |
| `GET` | `/api/experience` | Public | List experience entries |
| `POST` / `PUT` / `DELETE` | `/api/experience(/:id)` | Admin | Manage experience |
| `GET` | `/api/education` | Public | List education entries |
| `POST` / `PUT` / `DELETE` | `/api/education(/:id)` | Admin | Manage education |
| `POST` | `/api/contact` | Public (rate-limited) | Submit validated contact form message |
| `GET` | `/api/contact/messages` | Admin | List contact submissions |
| `PATCH` | `/api/contact/messages/:id/read` | Admin | Toggle read/unread |
| `DELETE` | `/api/contact/messages/:id` | Admin | Delete message |
| `POST` | `/api/upload/portrait` | Admin | Upload & optimize JPG/PNG/WebP portrait |
