#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
echo "Root: $ROOT_DIR"

echo "Installing workspace dependencies (root)..."
npm install

echo "Prisma generate (for any packages that need it)..."
# Generate Prisma client for packages that include Prisma
if command -v npx >/dev/null 2>&1; then
  (cd infra/prisma && if [ -n "${DATABASE_URL:-}" ]; then npx prisma migrate dev --name init || true; else echo "DATABASE_URL not set - skipping migrations"; fi) || true
else
  echo "npx not found - skipping prisma commands"
fi

echo "Starting services (dashboard, generator-worker, realtime) in background"
# Start dashboard
(cd apps/dashboard && npm run dev) &
sleep 1

# Start generator worker (CLI mode)
(cd apps/generator-worker && node worker.js) &
sleep 1

# Start realtime yjs server
(cd packages/realtime && node yjs-server.js) &

echo "Bootstrap complete. Check logs for each process."
