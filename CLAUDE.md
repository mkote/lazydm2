# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a LazyDM project built with AdonisJS 6 and Svelte 5 using Inertia.js for the frontend. The application uses PostgreSQL as the database and includes authentication, session management, and server-side rendering. The frontend uses TailwindCSS 4 and shadcn-svelte component library.

## Development Commands

**Core Development:**

- `npm run dev` - Start development server with hot module reload
- `npm run build` - Build the application for production
- `npm start` - Start production server

**Code Quality:**

- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript compiler checks

**Testing:**

- `node ace test` - Run all tests
- `node ace test unit` - Run unit tests only
- `node ace test functional` - Run functional tests only

**Database:**

- `node ace migration:run` - Run pending migrations
- `node ace migration:rollback` - Rollback last migration
- `node ace make:migration` - Create new migration
- `node ace make:model` - Create new model
- `node ace db:seed` - Run database seeders

**Component Generation:**

- `npx shadcn-svelte@latest add <component>` - Add shadcn-svelte components

**AdonisJS CLI:**

- `node ace` - Show available Ace commands
- Use `node ace` to scaffold models, migrations, controllers, etc.

## Architecture

**Backend (AdonisJS):**

- **Models:** `app/models/` - Lucid ORM models
- **Controllers:** `app/controllers/` - HTTP request handlers
- **Middleware:** `app/middleware/` - Authentication and request processing
- **Routes:** `start/routes.ts` - HTTP route definitions
- **Config:** `config/` - Application configuration
- **Database:** `database/migrations/` - Database schema migrations

**Frontend (Svelte + Inertia):**

- **Pages:** `inertia/pages/` - Svelte page components
- **App:** `inertia/app/` - Main application entry points (app.ts, ssr.ts)
- **Components:** `inertia/lib/components/` - Reusable Svelte components
- **UI Components:** `inertia/lib/components/ui/` - shadcn-svelte components
- **Styles:** `inertia/css/` - Global CSS styles with TailwindCSS
- **Views:** `resources/views/` - Edge.js layout templates

**Key Patterns:**

- Uses path imports with `#` prefix (e.g., `#models/user`, `#controllers/*`)
- Frontend uses `$lib` alias pointing to `inertia/lib`
- Inertia.js for SPA-like experience with server-side routing
- Server-side rendering (SSR) enabled for Svelte components
- Hot module reload configured for controllers and middleware
- Component library integration with shadcn-svelte and TailwindCSS variants

**Import/Path Configuration:**

- Backend: `#` prefix imports defined in package.json (e.g., `#models/*`, `#controllers/*`)
- Frontend: `$lib` alias points to `inertia/lib`, `~` points to `inertia/`
- shadcn-svelte components configured with aliases in `components.json`

## Database

- PostgreSQL database (configured via Docker Compose)
- Uses Lucid ORM for database operations
- Prefer eager loading over lazy loading for associated models
- Use `psql` CLI to query database (credentials in `.env`)
- Session-based authentication with User model using auth finder mixin

## Testing

- Uses Japa testing framework
- Write integration tests over mocked tests
- Use AdonisJS model factories for test data
- All tests must pass before completing tasks
- Test files: `tests/unit/**/*.spec.ts` and `tests/functional/**/*.spec.ts`
- Unit tests timeout: 2000ms, Functional tests timeout: 30000ms

## Important Notes

- Development server runs with hot reload by default
- Follow "fat models, slim controllers" pattern
- Use Vine.js for request validation
- Implement proper authentication and authorization
- Use flash messages for user feedback
- Always use named routes and route helpers in templates
- Include CSRF protection for all forms
