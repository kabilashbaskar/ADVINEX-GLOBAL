<<<<<<< HEAD
# ADVINEX GLOBAL — stage 1
Next.js App Router, TypeScript, Tailwind, Prisma, PostgreSQL.

## Run (Node 20.19+)
1. `npm install`
2. `cp .env.example .env` and set DATABASE_URL (local PostgreSQL, Neon or Supabase)
3. `npm run db:migrate -- --name init`
4. `npm run dev` → http://localhost:3000
View enquiries with `npx prisma studio` (local use only).

## Deploy
Push to GitHub, import in Vercel, set DATABASE_URL and SITE_URL, run `npx prisma migrate deploy` against production. Add your domain in Vercel and point Cloudflare DNS to it.

## Architecture
Static pages from `src/lib/services.ts`; contact form → server action → Zod → Prisma → PostgreSQL.

## Not built yet
Admin dashboard, authentication/roles, careers and applications, other database models, migrations/seed, sitemap/robots/schema, social images, automated tests, imagery, animation.
=======
# ADVINEX-GLOBAL
>>>>>>> 988b2c6f3ae7d4adf11d7bfa87e35ee8ae57b740
