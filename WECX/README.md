# WECX

Web application generator with visual editing capabilities.

## Project Structure

### apps/
- **dashboard/** - Next.js app (user UI, generator, visual editor)
- **generator-worker/** - Backend worker that runs codegen & builders

### packages/
- **templates/** - Template repos used to generate projects
- **codegen/** - Code generation utilities, e.g., mustache/ejs helpers
- **realtime/** - Yjs server & helper libs

### infra/
- **prisma/** - Prisma schema + migration configs
- **docker/** - Dockerfiles for services

### scripts/
- **export-zip.js** - ZIP export helper
- **deploy-hooks/** - Code to invoke deploy hooks
