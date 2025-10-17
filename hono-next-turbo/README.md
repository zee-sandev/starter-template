# Full-Stack Monorepo Starter Template

A production-ready full-stack monorepo template featuring **Next.js 15**, **Hono**, **oRPC**, **Prisma**, and **shadcn/ui**.

## ✨ Features

- 🚀 **Next.js 15** - React 19, App Router, Turbopack
- 🎨 **shadcn/ui** - Beautiful, accessible components (Tailwind v4)
- 🔒 **JWT Authentication** - Login, register, refresh tokens
- 🌐 **Type-Safe API** - End-to-end type safety with oRPC
- 🗄️ **Prisma ORM** - PostgreSQL with multi-tenant architecture
- 📝 **Auto-Generated Docs** - Swagger UI from contracts
- 🌍 **Internationalization** - English + Thai with next-intl
- 📦 **Monorepo** - pnpm workspaces + Turbo

## 🏗️ Project Structure

```
monorepo/
├── apps/
│   ├── web/          # Next.js 15 frontend
│   └── api/          # Hono + oRPC backend
├── packages/
│   ├── ui/           # Shared shadcn/ui components
│   ├── eslint-config/
│   └── typescript-config/
└── docs/
    ├── ARCHITECTURE.md
    └── GETTING-STARTED.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm 10.4.1+
- PostgreSQL database

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd monorepo
pnpm install
```

### 2. Setup Database

```bash
# Create .env file in apps/api
cd apps/api
cp .env.example .env

# Edit .env with your database URL
# DATABASE_URL="postgresql://user:password@localhost:5432/dbname"

# Run migrations and generate Prisma client
pnpm db:push
pnpm db:generate
```

### 3. Start Development

```bash
# From root directory
pnpm dev
```

This starts:
- 🌐 Frontend: http://localhost:3001
- 🔌 API: http://localhost:3000
- 📚 Swagger UI: http://localhost:3000

## 📦 Available Scripts

### Root Commands

```bash
pnpm dev              # Start all apps in dev mode
pnpm build            # Build all packages and apps
pnpm lint             # Lint all packages
pnpm format           # Format all code with Prettier
```

### Web App (apps/web)

```bash
cd apps/web
pnpm dev              # Start Next.js dev server
pnpm build            # Build production bundle
pnpm start            # Start production server
pnpm typecheck        # Type-check without emitting
```

### API (apps/api)

```bash
cd apps/api
pnpm dev              # Start dev server with hot-reload
pnpm build            # Build TypeScript to dist/
pnpm start            # Run production build

# Database (Prisma)
pnpm db:generate      # Generate Prisma client
pnpm db:push          # Push schema changes to database
pnpm db:migrate       # Create and run migrations
pnpm db:studio        # Open Prisma Studio GUI
```

## 🎯 What's Included

### Backend Features

- ✅ **Posts CRUD** - Example feature with full CRUD operations
- ✅ **JWT Authentication** - Login, register, me, refresh, logout
- ✅ **Multi-tenant** - Tenant isolation at database level
- ✅ **Type-safe API** - oRPC contracts with automatic validation
- ✅ **Auto-documentation** - OpenAPI/Swagger generated from contracts

### Frontend Features

- ✅ **Authentication Pages** - Login & Register with forms
- ✅ **Posts Management** - List, create, edit, delete (example)
- ✅ **Dashboard Home** - Welcome page with quick links
- ✅ **i18n Support** - English (default) + Thai
- ✅ **Type-safe Client** - Direct imports from API contracts

## 📚 Documentation

- [Architecture Overview](./ARCHITECTURE.md) - Tech stack and design decisions
- [Getting Started Guide](./GETTING-STARTED.md) - Step-by-step tutorial
- [API Documentation](./apps/api/CLAUDE.md) - Backend architecture
- [Root CLAUDE.md](./CLAUDE.md) - Project overview for AI assistants

## 🔧 Adding Features

### 1. Add shadcn/ui Components

```bash
# From root directory
pnpm dlx shadcn@latest add <component-name> -c apps/web
```

Components are installed to `packages/ui/src/components/` and shared across apps.

### 2. Create a New Feature

See [GETTING-STARTED.md](./GETTING-STARTED.md) for a complete tutorial on:
1. Creating Prisma models
2. Writing schemas and contracts
3. Implementing controllers
4. Building frontend pages

## 🌍 Internationalization

Default locale is **English**. Thai translations are also included.

To change the default locale, edit `apps/web/i18n/request.ts`:

```typescript
const locale = "th"; // Change to "th" for Thai
```

## 🔐 Environment Variables

### Backend (.env in apps/api)

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
JWT_ACCESS_SECRET="your-access-token-secret-change-this"
JWT_REFRESH_SECRET="your-refresh-token-secret-change-this"
PORT=3000
```

## 📝 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15, React 19, Tailwind v4 |
| UI Components | shadcn/ui, Radix UI |
| i18n | next-intl |
| Backend | Hono, oRPC, Prisma |
| Database | PostgreSQL |
| Auth | JWT (jsonwebtoken, bcrypt) |
| Validation | Zod |
| Build System | Turbo, pnpm workspaces |
| Type Safety | TypeScript, end-to-end via oRPC |

## 🤝 Contributing

This is a starter template. Fork it and make it your own!

1. Remove the example `Posts` feature if you don't need it
2. Update the database schema for your needs
3. Add your own features following the existing patterns
4. Customize the theme in `packages/ui/src/styles/globals.css`

## 📄 License

MIT

---

**Built with ❤️ using modern web technologies**
