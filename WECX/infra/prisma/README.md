# Prisma Configuration

This directory contains the Prisma schema for the webapp-generator database.

## Database Setup

### Recommended: Supabase (PostgreSQL)

1. Create a Supabase project at https://supabase.com
2. Copy the connection string to `.env.local`:
   ```
   DATABASE_URL="postgresql://[user]:[password]@[host]:[port]/[database]"
   ```

3. Run migrations:
   ```bash
   npx prisma migrate dev --name init
   ```

### Local: Docker PostgreSQL

For local development, a Docker setup is planned in `infra/docker/`.

## Schema Overview

- **User** - Application users (email, name, projects)
- **Project** - Generated projects with spec, repo URL, and preview URL

## Migrations

Migrations are automatically generated when you modify the schema:

```bash
npx prisma migrate dev --name <migration_name>
```

## Prisma Studio

View and manage data visually:

```bash
npx prisma studio
```
