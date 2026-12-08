# DailyBit

A full-stack todo app with user authentication.

## Tech stack

**Client** (`/client`)
- Next.js (App Router) + TypeScript
- Tailwind CSS
- TanStack Query for server state
- React Hook Form + Zod for forms and validation

**Server** (`/server`)
- Node.js + Express + TypeScript
- Prisma 7 ORM with PostgreSQL
- JWT auth, stored in an httpOnly cookie
- argon2, express-validator, helmet, cors, cookie-parser

## Prerequisites

- Node.js 22 or newer
- PostgreSQL running locally (or a hosted database)
- npm

## Setup

### 1. Clone and install

```bash
git clone https://github.com/nadobrranichh/dailybit
cd dailybit

cd server && npm install
cd ../client && npm install
```

### 2. Create the database

```bash
psql -U postgres -c "CREATE DATABASE dailybit;"
```

### 3. Environment variables

**`server/.env`**

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/dailybit"
JWT_SECRET="replace-with-a-long-random-string"
CLIENT_URL="http://localhost:3000"
PORT=5000
```

**`client/.env.local`**

```env
NEXT_PUBLIC_API_URL="http://localhost:5000"
```

### 4. Run migrations and generate the Prisma client

```bash
cd server
npx prisma migrate dev
npx prisma generate
```

### 5. Start both apps

In two terminals:

```bash
# Terminal 1: API on http://localhost:4000
cd server
npm run dev

# Terminal 2: client on http://localhost:3000
cd client
npm run dev
```

Open http://localhost:3000.

## Project structure

```
dailybit/
├── client/          # Next.js app
│   └── src/
│       ├── app/         # pages and layouts
│       ├── components/  # UI components, forms, modals
└── server/          # Express API
    ├── prisma/          # schema and migrations
    └── src/
        ├── config/      # env, prisma client
        ├── controllers/
        ├── middleware/  # auth, validation
        ├── routes/
        └── index.ts
```

## Notes

- Prisma is pinned to **v7**. Don't run `npm install prisma@latest`, because v8 uses a different setup and won't read `schema.prisma`.
- The generated Prisma client is not committed. Run `npx prisma generate` after cloning.
