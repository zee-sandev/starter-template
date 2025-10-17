# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A full-stack monorepo using **pnpm workspaces** and **Turbo** for build orchestration. Consists of:

- **apps/web** - Next.js 15 frontend with App Router, shadcn/ui, and next-intl
- **apps/api** - Type-safe backend with @outscope/orpc-hono, Hono, oRPC, and Prisma
- **packages/ui** - Shared shadcn/ui component library (Tailwind v4)
- **packages/eslint-config** - Shared ESLint configuration
- **packages/typescript-config** - Shared TypeScript configuration

## Essential Commands

### Monorepo Management (run from root)

```bash
pnpm dev              # Start all apps in dev mode
pnpm build            # Build all packages and apps
pnpm lint             # Lint all packages
pnpm lint:fix         # Fix linting issues across all packages
pnpm format           # Format all code with Prettier
```

### Web App (apps/web)

```bash
cd apps/web
pnpm dev              # Start Next.js dev server with Turbopack
pnpm build            # Build production bundle
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint issues
pnpm typecheck        # Type-check without emitting
```

### API (apps/api)

```bash
cd apps/api
pnpm dev              # Start dev server with hot-reload (tsx watch)
pnpm build            # Build TypeScript to dist/
pnpm start            # Run production build

# Database (Prisma)
pnpm db:generate      # Generate Prisma client (required after schema changes)
pnpm db:push          # Push schema changes to database
pnpm db:migrate       # Create and run migrations
pnpm db:studio        # Open Prisma Studio GUI
```

**Important**: Prisma client is generated to `apps/api/src/generated/prisma` (not default location).

### Adding shadcn/ui Components

```bash
# Run from repository root
pnpm dlx shadcn@latest add button -c apps/web
```

Components are installed to `packages/ui/src/components/` and shared across apps.

## Architecture

### Monorepo Structure

- **Workspace protocol**: Uses `workspace:*` for internal dependencies
- **Package manager**: pnpm 10.4.1+ (strict requirement)
- **Node version**: 20+
- **Build system**: Turbo with TUI mode
- **Code quality**: Husky pre-commit hooks + lint-staged

### Web App (Next.js 15)

**Framework**: Next.js 15 with App Router, Turbopack dev mode, React 19

**Key Technologies**:

- **UI**: shadcn/ui components (New York style) + Tailwind CSS v4
- **i18n**: next-intl (currently hardcoded to Thai locale in `i18n/request.ts`)
- **State**: Zustand for client state
- **API Client**: @orpc/client (type-safe client for API contracts)
- **Theming**: next-themes for dark mode support

**Path Aliases** (apps/web/tsconfig.json):

```typescript
@/*           → apps/web/*
@workspace/ui → packages/ui
```

**shadcn/ui Configuration**:

- Style: new-york
- Base color: neutral
- CSS Variables: enabled
- Icons: lucide-react
- Components path: `packages/ui/src/components/` (shared)
- Tailwind config: `packages/ui/src/styles/globals.css`

**Import Pattern**:

```typescript
import { Button } from "@workspace/ui/components/button";
import { useToast } from "@workspace/ui/hooks/use-toast";
import { cn } from "@workspace/ui/lib/utils";
```

### API (apps/api)

**Framework**: Type-safe API with @outscope/orpc-hono (decorator-based OOP pattern)

Refer to `apps/api/CLAUDE.md` for detailed API architecture including:

- Contract-first development pattern
- Auto-controller loading
- Multi-tenant database structure
- Path aliases
- Adding new features

**API Endpoints**:

- Swagger UI: http://localhost:3000
- OpenAPI Spec: http://localhost:3000/openapi.json
- API Base: http://localhost:3000/api

**Database**: PostgreSQL with multi-tenant architecture (all business data scoped by `tenantId`)

### Shared UI Package (packages/ui)

**Exports Structure** (package.json):

```json
{
  "./globals.css": "./src/styles/globals.css",
  "./lib/*": "./src/lib/*.ts",
  "./components/*": "./src/components/*.tsx",
  "./hooks/*": "./src/hooks/*.ts"
}
```

**Key Dependencies**:

- Radix UI primitives
- Tailwind CSS v4 (@tailwindcss/postcss)
- class-variance-authority + tailwind-merge for component variants
- Zod for validation schemas

### Type Safety Between Apps

The web app imports API contracts directly:

```typescript
// apps/web/package.json
"devDependencies": {
  "api": "workspace:^"  // Provides access to contracts
}

// In web app code
import { planet } from "api/contracts"
```

This enables end-to-end type safety from API contracts to frontend.

## Development Workflow

1. **Starting development**: Run `pnpm dev` from root to start both web and API
2. **Database changes**: Always run `pnpm db:generate` after Prisma schema changes
3. **Adding UI components**: Use shadcn CLI with `-c apps/web` flag to install to shared package
4. **Code quality**: Pre-commit hooks automatically run lint-staged (ESLint + Prettier)
5. **Type checking**: Turbo includes `check-types` task for all packages

## Git Workflow

- Main branch: `main`
- Current branch: `feature/RAR-108-init-backend`
- Pre-commit hooks enforce linting and formatting via lint-staged
- Workspace-scoped linting (see `.lintstagedrc.json` for per-package commands)

## Important Notes

- **Tailwind CSS**: v4 is used in the UI package (uses @tailwindcss/postcss)
- **i18n**: Currently hardcoded to Thai (`th`) locale - see `apps/web/i18n/request.ts`
- **Prisma location**: Client generated to `src/generated/prisma` not `node_modules`
- **ESLint on save**: Configured in `.vscode/settings.json` for auto-fix
- **Turbopack**: Enabled by default in Next.js dev mode for faster builds
