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
- `node ace make:controller` - Create new controller
- `node ace make:validator` - Create new Vine.js validator
- `node ace list:routes` - List all application routes
- Use `node ace` to scaffold models, migrations, controllers, etc.

## Architecture

**Backend (AdonisJS):**

- **Models:** `app/models/` - Lucid ORM models
- **Controllers:** `app/controllers/` - HTTP request handlers
- **Validators:** `app/validators/` - Vine.js validation schemas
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

## Authentication System

**Current Implementation:**

- Session-based authentication with `User` model
- User fields: `id`, `username` (unique, min 2 chars), `email` (unique), `password`
- Routes: `/auth/login`, `/auth/register`, `/logout`
- Middleware: `AuthMiddleware` redirects to `/auth/login` when unauthenticated
- Controllers: `AuthController` handles registration, login, logout
- Validation: Vine.js validators in `app/validators/auth.ts`

**Key Features:**

- Auto-login after successful registration
- Flash messages for success/error feedback
- Form validation with field-level error highlighting
- Password confirmation validation
- Email and username uniqueness validation

## Route Generation

**Always use dynamic route generation, never hardcode URLs:**

```typescript
// In controllers
import router from '@adonisjs/core/services/router'

// Generate URLs for named routes
const loginUrl = router.builder().make('auth.login')
const registerUrl = router.builder().make('auth.register')

// Pass to Inertia views
return inertia.render('page', { routes: { login: loginUrl } })
```

## Svelte 5 + Inertia.js Best Practices

**Component Props (Runes Mode):**

```svelte
<!-- Use $props() instead of export let -->
<script lang="ts">
  let { errors = {}, routes } = $props()
</script>
```

**Reactive Values:**

```svelte
<!-- Use $derived instead of $: -->
<script lang="ts">
  let hasErrors = $derived(Object.keys(errors).length > 0)
</script>
```

**Inertia Navigation:**

```svelte
<!-- Always use use:inertia for SPA navigation -->
<script lang="ts">
  import { inertia } from '@inertiajs/svelte'
</script>

<a use:inertia href={routes.login}>Login</a>
```

**Form Submissions:**

```svelte
<!-- Use router.post() for form submissions -->
<script lang="ts">
  import { router } from '@inertiajs/svelte'

  function handleSubmit() {
    router.post(routes.register, form, {
      onFinish: () => { /* cleanup */ }
    })
  }
</script>
```

## shadcn-svelte Integration

**Available Components:**

- `Button`, `Input`, `Label`, `Card`, `Alert`, `Checkbox`
- Located in `inertia/lib/components/ui/`
- Use `npx shadcn-svelte@latest add <component>` to add more

**Usage Pattern:**

```svelte
<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js'
  import * as Card from '$lib/components/ui/card/index.js'
  import * as Alert from '$lib/components/ui/alert/index.js'
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Title</Card.Title>
  </Card.Header>
  <Card.Content>
    <!-- content -->
  </Card.Content>
</Card.Root>
```

## Important Notes

- Development server runs with hot reload by default
- Follow "fat models, slim controllers" pattern
- Use Vine.js for request validation
- Implement proper authentication and authorization
- Use flash messages for user feedback
- Always use named routes and route helpers in templates
- Include CSRF protection for all forms
- **NEVER hardcode URLs** - always use `router.builder().make()` for route generation
- Use `use:inertia` directive for all navigation links to maintain SPA behavior
- Follow Svelte 5 runes mode patterns (`$props()`, `$derived()`) instead of legacy syntax

## Error Handling Best Practices

**CRITICAL: Avoid try/catch in Controllers for Validation**

- **DO NOT** wrap validation or authentication logic in try/catch blocks in controllers
- AdonisJS automatically handles validation errors and converts them to proper HTTP responses
- Try/catch blocks can interfere with:
  - Validation error responses (422 status codes)
  - Flash message handling
  - Proper error formatting for frontend
- Let AdonisJS's global exception handler manage errors instead
- Use try/catch only for specific business logic that requires custom error handling, not for validation

**Example of what NOT to do:**

```typescript
// ❌ BAD - This prevents validation errors from reaching the frontend
async register({ request, auth, response, session }: HttpContext) {
  try {
    const data = await request.validateUsing(registerValidator)
    // ... rest of logic
  } catch (error) {
    // This catches validation errors and prevents proper error responses
    session.flash('errors', error.messages)
    return response.redirect().back()
  }
}
```

**Example of correct approach:**

```typescript
// ✅ GOOD - Let AdonisJS handle validation errors automatically
async register({ request, auth, response, session }: HttpContext) {
  const data = await request.validateUsing(registerValidator) // Throws ValidationException on error
  const user = await User.create(data)
  await auth.use('web').login(user)
  session.flash('success', 'Registration successful!')
  return response.redirect().toRoute('home')
}
```

## Testing Best Practices

**Authentication Testing:**

- Use `UserFactory.create()` for test users with known password ('password')
- Always include `.loginAs(user)` for authenticated requests
- Use `.withCsrfToken()` for POST requests to pass CSRF protection
- Use `.withInertia()` for requests to Inertia endpoints

**Validation Error Testing:**

- Check actual error keys returned by validators (e.g., `E_INVALID_CREDENTIALS`)
- Use exact error messages from VineJS (e.g., 'The password_confirmation field and password field must be the same')
- Test validation errors with `response.assertInertiaPropsContains({ errors: { field: 'message' }})`

**Test Structure:**

```typescript
test.group('feature name', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('successful case', async ({ client, assert, route }) => {
    const response = await client
      .post(route('named.route'))
      .json(validData)
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/expected-path')
    response.assertStatus(200)
  })
})
```

**Flash Message Testing:**

- For redirected responses, flash messages are cleared and not directly accessible
- Focus on redirect URLs and database state changes instead of flash message content
- Use `response.assertRedirectsTo()` to verify successful actions

**Required Test Plugins:**

- `authApiClient(app)` - Enables `.loginAs()` method
- `sessionApiClient(app)` - Session management
- `shieldApiClient()` - CSRF token support
- `inertiaApiClient(app)` - Inertia.js testing support
