# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with Turbopack (http://localhost:3000)
npm run build    # Production build
npm run lint     # Run ESLint
npm run start    # Start production server
```

## Architecture

Next.js 15 App Router project with React 19, TypeScript, Supabase, and Tailwind CSS.

### Directory Structure

```
src/
├── app/                    # App Router pages and layouts
│   ├── (auth)/             # Auth routes group (login, signup)
│   ├── screening/          # ADHD screening forms and results
│   ├── community/          # Community posts
│   └── info/               # Static information content
├── components/ui/          # shadcn/ui components
├── hooks/                  # Shared React hooks
├── lib/                    # Utilities (includes cn() for className merging)
│   └── supabase/           # Supabase client (server, client, middleware)
├── services/               # Server Actions and business logic
├── constants/              # Shared constants
├── remote/                 # HTTP client configuration
├── types/                  # TypeScript types (generate with: supabase gen types typescript)
└── features/[name]/        # Feature-based organization
    ├── components/
    ├── hooks/
    ├── lib/
    ├── constants/
    └── api.ts
```

### Key Patterns

**Providers** (`src/app/providers.tsx`): Wraps app with React Query (1min staleTime) and next-themes ThemeProvider.

**Path Alias**: Use `@/*` for imports from `src/` directory.

**Data Flow**:
- Server Components for data fetching (default)
- Server Actions for all mutations (with Zod validation)
- Client Components only when interactivity is required

## Code Conventions

### Component Requirements
- **Always use `'use client'` directive** for all components (project convention)
- **Page params must use Promise**: `params: Promise<{ id: string }>`

### Library Usage
| Purpose | Library |
|---------|---------|
| Date/time | `date-fns` |
| Pattern matching | `ts-pattern` |
| Server state | `@tanstack/react-query` |
| Global state | `zustand` |
| Utilities | `es-toolkit` |
| Icons | `lucide-react` |
| Validation | `zod` |
| Forms | `react-hook-form` with `@hookform/resolvers` |
| Hooks | `react-use` |
| Animations | `framer-motion` |

### shadcn/ui
Components live in `src/components/ui/`. To add new components:
```bash
npx shadcn@latest add <component-name>
```

### Supabase
- Do not run Supabase locally
- Store migrations in `/supabase/migrations/*.sql`
- Use RLS (Row Level Security) for data access control
- Generate types: `supabase gen types typescript --local > types/supabase.ts`

### Server Actions Pattern
```typescript
'use server';
import { z } from 'zod';

const schema = z.object({ /* ... */ });

export async function myAction(formData: FormData) {
  const validated = schema.safeParse(/* ... */);
  if (!validated.success) {
    return { errors: validated.error.flatten().fieldErrors };
  }
  // ... perform action
  revalidatePath('/path');
  return { success: true };
}
```

### Code Style
- Functional and immutable patterns
- Early returns over nested conditionals
- Prefer returning errors over throwing exceptions
- Use descriptive names; minimize comments
- Placeholder images: use `picsum.photos`
- Maximum function length: 20 lines (prefer under 10)
- Maximum 3 parameters (use objects for more)
- Maximum nesting depth: 3 levels

### Import Order
1. React/Next.js imports
2. External libraries
3. Internal modules (`@/...`)
4. Relative imports

## Package Manager

Use `npm` for all package operations.
<guidline>
- @./claude-rules/senior-developer-guidline.md
- @./claude-rules/supabase-migrations-guideline.md
</guidline>
<vooster-docs>
- @./vooster-docs/prd.md
- @./vooster-docs/architecture.md
- @./vooster-docs/guideline.md
- @./vooster-docs/clean-code.md
</vooster-docs>
