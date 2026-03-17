# CLAUDE.md — AI Assistant Guide for snap-scaffold

## Project Overview

`snap-scaffold` is a **Next.js 15 + React 19** starter scaffold implementing **Clean Architecture**. It demonstrates authentication flow (mock localStorage), MUI theming, Zustand state management, and Storybook component documentation.

**Package manager:** `pnpm` (preferred; `package-lock.json` also present but use pnpm)

---

## Commands

```bash
pnpm dev               # Start Next.js dev server
pnpm build             # Production build
pnpm start             # Start production server
pnpm lint              # Biome check (entire codebase) — MUST pass before push
pnpm format            # Biome format
pnpm check             # Biome check + auto-fix
pnpm ensure:stories    # Auto-generate missing Storybook stories
pnpm storybook         # Storybook dev server (port 6006)
pnpm build-storybook   # Build Storybook
```

### Git Hooks (Husky)
- **pre-commit**: runs `ensure:stories` then `lint-staged` (Biome on staged `.ts/.tsx/.js/.jsx/.json`, Prettier on `.md`)
- **pre-push**: runs `pnpm lint` — must pass or push is blocked

---

## Architecture

The project follows **Clean Architecture** with strict layer separation:

```
src/
├── core/           # Cross-cutting: DI factory, errors, types, utils
├── domain/         # Pure business logic — NO UI or data dependencies
│   ├── entities/   # Plain TypeScript interfaces (e.g., User)
│   ├── repositories/ # Abstract repository interfaces
│   └── usecases/   # Business use cases (LoginUseCase, LogoutUseCase, GetCurrentUserUseCase)
├── data/           # Implementations — depends on domain only
│   ├── datasources/ # Data sources (currently: mock localStorage)
│   ├── models/     # Data models with toDomain/fromDomain conversion
│   └── repositories/ # Concrete repository implementations
└── presentation/   # UI — depends on domain + data (via DI)
    ├── app/        # Next.js pages (source of truth — copied to /app/)
    ├── components/ # React components (auth, common, layout)
    ├── state/      # Zustand stores
    ├── theme/      # MUI theme + ThemeRegistry
    └── styles/     # Global CSS
```

**Dependency rule:** `domain` ← `data` ← `presentation` ← `core` wires them together

### Dependency Injection

Located in `src/core/config/di.ts`. Use factory functions — never instantiate classes directly in components:

```typescript
makeAuthRepository()     // Returns singleton AuthRepositoryImpl
makeLoginUseCase()       // Returns LoginUseCase with injected repository
makeLogoutUseCase()
makeGetCurrentUserUseCase()
```

---

## App Router Setup

Next.js pages live in **two places**:
- `src/presentation/app/` — **source of truth** for page files
- `app/` — the actual Next.js App Router directory (may be copies)

Always modify pages under `src/presentation/app/`. The `@/*` alias maps to `src/`, so pages in `app/` must use `@/presentation/...` import paths.

**Route structure:**
- `/` — Home (`app/page.tsx`)
- `/(auth)/login` — Login page
- `/(protected)/dashboard` — Protected dashboard (wrapped by Guard component)

---

## Coding Conventions

### File Naming
Every component lives in its own folder with three files:

```
components/auth/LoginForm/
├── LoginForm.tsx          # Component (PascalCase)
├── LoginForm.styles.ts    # Styled components
└── LoginForm.stories.tsx  # Storybook stories (required)
```

### Styling Rules — CRITICAL

| Allowed | Forbidden |
|---------|-----------|
| `styled()` from MUI/emotion | `style={{}}` inline props |
| CSS Modules | `sx={{}}` MUI prop |
| Separate `.styles.ts` files | Any inline styles |

```typescript
// ✅ Correct
import { styled } from "@mui/material/styles";
export const StyledBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
}));

// ❌ Wrong
<Box sx={{ padding: 2 }} />
<div style={{ padding: 8 }} />
```

### TypeScript Conventions
- Use `import type` for type-only imports (Biome enforces this as an error)
- No `any` types (Biome warns)
- All domain entities are plain interfaces, never classes

### Client Components
Mark as `"use client"` when using:
- MUI `styled()` components
- React hooks (`useState`, `useEffect`, etc.)
- Zustand stores

### Imports
- Always use the `@/` alias: `import { User } from "@/domain/entities/User"`
- No `.js` extensions in story file imports
- Import order enforced by Biome (auto-fixable)

---

## Linting & Formatting

**Biome** (`biome.json`) is the primary tool — handles both linting and formatting:
- Indentation: 2 spaces
- Quotes: double
- Trailing commas: ES5
- Line width: 100
- `useImportType`: error (disabled in story files)
- `noExplicitAny`: warn

**Prettier** is only used for Markdown files.

Run `pnpm check` to auto-fix most issues before committing.

---

## Storybook

Every component **must** have a `.stories.tsx` file. The pre-commit hook runs `ensure:stories` which auto-generates stub stories for missing components.

- Config: `.storybook/main.ts` (webpack5 + babel, path alias configured)
- Preview: `.storybook/preview.ts` (wraps all stories with MUI ThemeRegistry via `StorybookThemeDecorator`)
- Next.js navigation is mocked: `.storybook/next-navigation-mock.js`

When writing stories, import the component without `.js` extension and wrap stories with the theme if not using the global decorator.

---

## State Management

Zustand stores live in `src/presentation/state/`. Current stores:
- `authStore.ts` — authentication state (user, loading, error)

Stores call use cases from `src/core/config/di.ts`, never repositories directly.

---

## Tech Stack Summary

| Concern | Library | Version |
|---------|---------|---------|
| Framework | Next.js (App Router) | 15.2.3 |
| UI | React | 19.2.3 |
| Component library | MUI (Material UI) | 6.1.9 |
| Styling | emotion (via MUI styled) | 11.x |
| State | Zustand | 5.0.2 |
| Linter/Formatter | Biome | 1.9.4 |
| Component docs | Storybook (webpack5) | 8.6.15 |
| Git hooks | Husky + lint-staged | 8.x / 15.x |
| Language | TypeScript | 5.x |

---

## Common Pitfalls

1. **Don't use `sx` prop** — Biome won't catch it but it violates project conventions.
2. **Always add a `.stories.tsx`** — The pre-commit hook will auto-generate one, but write meaningful stories.
3. **Don't import from `app/`** — Import from `src/` using `@/` alias.
4. **Don't skip layers** — Presentation components must not import from `data/` directly; use DI factories from `core/config/di.ts`.
5. **Use `pnpm`** — Not `npm` or `yarn`.
6. **`pnpm lint` must pass** before pushing (pre-push hook enforces this).
