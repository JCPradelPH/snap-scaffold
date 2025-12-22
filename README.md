# Next.js + React Clean Architecture Scaffold

A production-ready scaffold for Next.js 15 with React 19, implementing Clean Architecture principles with MUI, Biome, Storybook, and Husky.

## Tech Stack

- **Framework**: Next.js 15.2.3 (App Router)
- **UI Library**: React 19.2.3
- **Styling**: Material-UI (MUI) v6 with Emotion
- **State Management**: Zustand
- **Linting/Formatting**: Biome + Prettier
- **Component Documentation**: Storybook 8.6.15
- **Git Hooks**: Husky + lint-staged
- **Package Manager**: pnpm
- **TypeScript**: Enabled

## Project Structure

```
src/
  core/              # Shared utilities, config, errors, types
    config/          # Dependency injection configuration
    errors/
    types/
    utils/

  domain/            # Pure business logic (no UI dependencies)
    entities/        # Domain entities (User, etc.)
    repositories/    # Repository interfaces
    usecases/        # Business logic use cases

  data/              # Data layer implementations
    datasources/     # Data sources (localStorage mock, API clients)
    models/          # Data models (conversion between domain and data)
    repositories/    # Repository implementations

  presentation/      # UI layer
    app/             # Next.js App Router pages (copied to app/ at root)
    components/      # React components
      layout/        # Layout components (AppShell)
      auth/          # Auth components (LoginForm)
      common/        # Common components (Guard, LoadingState, ErrorState)
    state/           # Zustand stores
    theme/           # MUI theme configuration
    styles/          # Global styles

app/                 # Next.js App Router (copied from src/presentation/app/)
  (auth)/            # Auth route group
    login/
  (protected)/       # Protected route group
    dashboard/
  layout.tsx         # Root layout
  page.tsx           # Home page
```

## Architecture Overview

This project follows **Clean Architecture** principles with a layer-first organization:

1. **Domain Layer** (`src/domain/`): Contains pure business logic
   - Entities: Core business objects
   - Repository Interfaces: Contracts for data access
   - Use Cases: Business logic operations

2. **Data Layer** (`src/data/`): Implements data access
   - Models: Data transfer objects
   - Data Sources: Actual data fetching (localStorage mock in this scaffold)
   - Repository Implementations: Concrete implementations of domain interfaces

3. **Presentation Layer** (`src/presentation/`): UI components and pages
   - Components: React components with styled components
   - State: Zustand stores that use domain use cases
   - Theme: MUI theme configuration

4. **Core Layer** (`src/core/`): Shared utilities and configuration
   - Dependency Injection: Factory functions for creating use cases

### Layer Rules

- Domain **must not** depend on data or presentation layers
- Presentation can depend on domain and data (via dependency injection)
- All dependencies flow inward (presentation → domain ← data)

## Styling Rules

**CRITICAL**: This project does NOT allow inline styling.

- ❌ **NO** `style={{...}}` props
- ❌ **NO** MUI `sx={{...}}` props
- ✅ **USE** `styled()` components from MUI (`@emotion/styled`)
- ✅ **USE** CSS Modules for complex styles if needed

All styling is done via separate `.styles.ts` files using MUI's `styled()` API.

### Example

```tsx
// ComponentName.tsx
import { StyledContainer } from "./ComponentName.styles";

export function ComponentName() {
  return <StyledContainer>Content</StyledContainer>;
}

// ComponentName.styles.ts
import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

export const StyledContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
}));
```

## Authentication Flow

This scaffold includes a **mock authentication** system:

1. **Login**: Accepts any email/password, stores user in localStorage
2. **Protected Routes**: Dashboard page is protected by `<Guard>` component
3. **Logout**: Clears localStorage and redirects to login

### Mock Auth Details

- No real authentication provider
- User data stored in browser localStorage
- Accepts any email/password combination
- User ID is generated based on timestamp

## Commands

### Development

```bash
# Start Next.js dev server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

### Code Quality

```bash
# Run Biome linter/formatter
pnpm lint

# Format code with Biome
pnpm format

# Check and auto-fix with Biome
pnpm check
```

### Storybook

```bash
# Start Storybook dev server
pnpm storybook

# Build Storybook for production
pnpm build-storybook

# Ensure all components have story files
pnpm ensure:stories
```

## Git Hooks

### Pre-commit Hook

Runs automatically before each commit:

1. `pnpm ensure:stories` - Ensures all components have Storybook stories
2. `pnpm lint-staged` - Runs Biome checks on staged files

### Pre-push Hook

Runs automatically before each push:

1. `pnpm biome check .` - Validates entire codebase

## Storybook

Storybook is configured for component documentation and testing:

- **Framework**: `@storybook/react-webpack5` (compatible with Next.js 15)
- **Stories Location**: `src/presentation/components/**/*.stories.tsx`
- **Mock**: Next.js navigation hooks are mocked for Storybook

### Story Requirements

Every component **must** have a corresponding `.stories.tsx` file. The pre-commit hook will automatically generate stub stories for missing components.

### Story Conventions

- Story files must use imports WITHOUT `.js` extensions
- Use `import type` for type-only imports
- Escape apostrophes in JSX: use `&apos;` instead of `'`

## Configuration Files

- `biome.json` - Biome linter/formatter configuration
- `.prettierrc` - Prettier configuration (for Markdown files)
- `.storybook/main.ts` - Storybook configuration
- `.storybook/preview.ts` - Storybook preview configuration
- `.husky/pre-commit` - Pre-commit git hook
- `.husky/pre-push` - Pre-push git hook
- `.cursorrules` - Cursor IDE rules

## Next.js App Router Setup

The project uses Next.js App Router with a Clean Architecture structure:

- Pages are located in `src/presentation/app/` for architecture organization
- Pages are **copied** to `app/` at project root for Next.js compatibility
- All imports in `app/` directory use `@/presentation/...` alias
- `tsconfig.json` paths: `"@/*": ["./src/*"]`
- `next.config.ts` webpack alias: `"@": "./src"`

### Client Components

Pages that use:
- MUI `styled()` components (via `.styles.ts` imports)
- React hooks (`useState`, `useEffect`, etc.)
- Client-side libraries (Zustand stores, etc.)

**MUST** have `"use client"` directive at the top.

## Development Workflow

1. **Create Component**:
   - Create component in `src/presentation/components/`
   - Create styles file `ComponentName.styles.ts`
   - Create story file `ComponentName.stories.tsx`

2. **Create Page**:
   - Create page in `src/presentation/app/`
   - Copy to `app/` directory (or use symlink)
   - Update imports to use `@/presentation/...` alias

3. **Run Checks**:
   - `pnpm check` - Format and lint code
   - `pnpm ensure:stories` - Ensure story coverage
   - `pnpm storybook` - View components in Storybook

## Troubleshooting

### Storybook Build Errors

If Storybook fails to build:

1. Clear caches: `rm -rf node_modules/.cache .next storybook-static`
2. Reinstall dependencies: `pnpm install`
3. Check `.storybook/main.ts` webpack configuration

### Import Errors

- Ensure `tsconfig.json` paths are correct: `"@/*": ["./src/*"]`
- Ensure `next.config.ts` webpack alias is configured
- Use `@/presentation/...` alias in `app/` directory files

### Biome Errors

- Run `pnpm check` to auto-fix most issues
- Check `biome.json` configuration
- Ensure `import type` is used for type-only imports

## License

MIT
