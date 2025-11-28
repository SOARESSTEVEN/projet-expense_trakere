Migration 20251125000002_init (generated via `prisma migrate diff --from-empty --to-schema-datamodel`)

To apply this migration on your database:

1. Ensure Docker Postgres is running and `.env` DATABASE_URL matches.
2. Apply the migration using the Prisma CLI (this SQL was generated using the schema snapshot):

   npx prisma migrate deploy

3. Or, if you cannot use `migrate deploy`, apply the SQL directly (e.g., using psql):

   psql $DATABASE_URL -f migration.sql

Notes:
- This migration was generated without connecting to a live DB (`prisma migrate diff`), so it may require adjustments in some environments.
- For production: prefer `npx prisma migrate dev` (with DB running) to generate migration files managed by Prisma.
