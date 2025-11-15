# Wecx

A platform that generates production-ready full-stack web apps from plain-language prompts.

Structure:
- `apps/dashboard`: Next.js dashboard and API for user interaction and preview
- `apps/generator-worker`: background worker to run heavy codegen tasks and packaging
- `packages/codegen`: renderer + LLM adapters + GitHub helper
- `packages/templates`: starter project templates
- `infra/prisma`: database schema (Prisma)
- `scripts/`: zip/export and provider deploy scripts
