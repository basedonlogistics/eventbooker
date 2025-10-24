# EventBooker — Event Center Booking Management

Overview
This repository implements a dual-interface event center booking system (client portal + admin dashboard) with a TypeScript Express backend and a React + Vite frontend.

Quick features
- REST API for bookings (GET, POST, PATCH, DELETE)
- Shared Zod schemas for runtime validation and TypeScript inference
- In-memory storage implementation for quick development
- Plans for Drizzle ORM + PostgreSQL for production persistence

Prerequisites
- Node.js 18+
- npm or yarn
- (Optional) PostgreSQL if you intend to switch to the planned database

Getting started (development)
1. Install dependencies:
   npm install

2. Start dev server (frontend + backend via tsx):
   npm run dev

This runs Vite for the client and the Express server at server/index.ts (configured for development in package.json).

Environment
Copy the example file and set values:
cp .env.example .env

Key variables
- DATABASE_URL — Postgres connection string (for Drizzle)
- PORT — port for Express server (default in code: 4000)
- NODE_ENV — development | production

API (basic)
- GET /api/bookings — list bookings
- GET /api/bookings/:id — get a single booking
- POST /api/bookings — create a booking
- PATCH /api/bookings/:id — update a booking
- DELETE /api/bookings/:id — delete booking

Schemas and validation are in `shared/schemas.ts`. The backend uses these schemas to validate incoming requests.

Switching to Postgres / Drizzle
The repo already has drizzle-orm and drizzle-kit in package.json. To move from the in-memory storage to Drizzle:
1. Create migration and schema using drizzle-kit configuration
2. Implement a storage class using Drizzle queries that implements the same IStorage interface (located in `server/storage.ts`)
3. Update initialization in `server/index.ts` to use the DB-backed storage when a DATABASE_URL is present

Next steps I recommend
- Wire up Drizzle + migrations and a DB-backed storage implementation
- Build frontend pages to call the endpoints and use the shared Zod schemas for client-side validation
- Add tests for API endpoints
- Add rate-limiting, authentication (passport/local is present), and production session store (connect-pg-simple or memorystore is present now)
