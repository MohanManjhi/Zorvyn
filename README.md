# Finance Dashboard Backend API

Backend for the finance dashboard managing user roles, financial records, and summary-level analytics. Built with Node.js, Express, TypeScript, and SQLite.

## Features
- **Prisma + SQLite**: Zero setup database. File-based so anyone can run it locally without docker or pgAdmin.
- **Role-Based Access Control**: `Viewer`, `Analyst`, and `Admin` roles enforced by middleware.
- **Soft Deletes**: Financial records aren't permanently wiped, just flagged (`isDeleted = true`).
- **Pagination & Filtering**: Useful listing endpoints instead of simple CRUD.
- **RESTful + Zod**: Strict runtime validation of API payloads.

## Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Environment Variables
Copy the `.env.example` file to `.env`:
```bash
cp .env.example .env
```
Default DB and port config should work perfectly out-of-the-box.

### 3. Setup Database & Seed Data
This command pushes the Prisma schema and creates sample users & records:
```bash
npx prisma generate
npx prisma db push
npx ts-node -O '{"types":["node"]}' prisma/seed.ts
```

*Notes on Seed Data:*
- Admin: `admin@example.com` / `password123`
- Analyst: `analyst@example.com` / `password123`
- Viewer: `viewer@example.com` / `password123`

### 4. Run the API
```bash
# dev mode
npm run dev

# production build
npm run build
npm start
```

## API Documentation
Once the server is running, the Swagger UI docs are available at:
👉 **[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

## Assumptions Made
1. Roles are strict hierarchical structures: Admin has all access, Analyst can view records & dashboards, Viewer can only view basic data.
2. Kept DB on SQLite for easy evaluation logic without external dependencies.
3. Added soft deletion because deleting financial logs permanently in a real system is usually bad design.
4. Used Bearer JWTs instead of sessions since this is purely a REST setup designed to sit behind a React/Vue frontend.
