/**
 * UI-only preview mode: serve the sample snapshot in src/mock/data.json instead of Payload/Postgres.
 * On when USE_MOCK_DATA=true, or automatically on Vercel when there is no DATABASE_URL and the build is
 * not marked ASUL_ENV=production (so a forgotten env var still gives a working preview).
 * Never on for production: `pnpm guard` fails the build if mock mode meets ASUL_ENV=production.
 */
export const MOCK =
  process.env.USE_MOCK_DATA === 'true' ||
  (Boolean(process.env.VERCEL) && !process.env.DATABASE_URL && process.env.ASUL_ENV !== 'production')
