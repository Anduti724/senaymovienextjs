This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:s

```bash
npm run dev
# ors
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.
see the [`next/font` documentation](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) for more details.

## Learn Mores

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!
s

## Deploy on Vercel

s
The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## TMDB API proxy routes ✅

This project includes API routes that proxy The Movie Database (TMDB) endpoints for convenience and to keep your API key server-side.

Files added:

- `lib/tmdb.ts` — small helper using `fetch` and a timeout
- `app/api/movies/*` — movie endpoints (popular, paging, detail, search, get)
- `app/api/tv/*` — tv endpoints (discover, detail)
- `app/api/genres` and `app/api/config/tv/genres` — genre lists

Usage:

1. Copy `.env.local.example` to `.env.local` and set your bearer token:

   ```env
   TMDB_BEARER="eyJhbGciOiJI..."
   TMDB_TIMEOUT=10000
   ```

2. Run `npm run dev` and call the routes, e.g.:
   - `GET /api/movies` => popular movies
   - `GET /api/movies/page/1?genreId=18` => discover movies
   - `GET /api/movies/detail/123` => movie detail
   - `GET /api/movies/search/inception` => search
   - `GET /api/tv/1` => discover tv

Security note: keep `TMDB_BEARER` out of source control. Use environment variables in production.
