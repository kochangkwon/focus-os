
# Code Guidelines

## 1. Project Overview

This document outlines the coding standards and best practices for the ADHD support and community service. The project leverages a modern, full-stack JavaScript ecosystem centered around Next.js 15 App Router, Supabase (PostgreSQL, Auth, Storage), and Tailwind CSS with shadcn/ui. Key architectural decisions include server-side rendering (RSC) for performance and SEO, direct database interaction via Server Actions, and a streamlined development workflow focusing on Time To Market (TTM).

## 2. Core Principles

1.  **Performance First:** Prioritize fast initial page loads and responsive user interfaces through Server Components and optimized data fetching.
2.  **Simplicity & Maintainability:** Favor straightforward solutions, minimize boilerplate, and ensure code is easy to understand and extend.
3.  **Security by Design:** Implement robust security measures, especially Row Level Security (RLS) and input validation, from the outset.
4.  **Developer Experience (DX):** Leverage the chosen tech stack to maximize development speed and reduce cognitive load.
5.  **Consistency:** Adhere strictly to established patterns and styles across the entire codebase.

## 3. Language-Specific Guidelines

### 3.1. Next.js 15 (App Router)

#### 3.1.1. File Organization and Directory Structure

*   **MUST:** Adhere to the `app` directory structure as defined in the TRD.
    ```
    /src
    ├── app/                  # Route handlers and pages
    │   ├── (auth)/           # Authentication routes (login, signup)
    │   ├── screening/        # Screening forms and results
    │   ├── community/        # Community posts and details
    │   └── info/             # Static information content
    ├── components/           # Reusable UI components (shared/UI)
    ├── lib/                  # Supabase client setup and utilities
    │   ├── supabase/         # server, client, middleware configurations
    │   └── utils.ts
    ├── services/             # Business logic and Server Actions
    │   ├── screening.ts      # Screening result save/fetch actions
    │   └── post.ts           # Post CRUD actions
    └── types/                # Database Type Definitions
    ```
*   **MUST:** Group related files (e.g., `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`) within their respective route segments.
*   **MUST:** Place shared UI components in the `components/` directory. Organize them into subdirectories for better categorization (e.g., `components/ui` for shadcn/ui components, `components/common` for project-specific reusable components).
*   **MUST:** Place all Server Actions and business logic related to a specific domain within the `services/` directory, e.g., `services/screening.ts`, `services/post.ts`.
*   **MUST NOT:** Create deeply nested, single-file directories without clear logical grouping.

#### 3.1.2. Import/Dependency Management

*   **MUST:** Use absolute imports for internal modules starting from the `src` directory (configured via `tsconfig.json` `baseUrl` and `paths`).
    ```typescript
    // MUST: Absolute import for clarity and refactoring ease
    import { getUserPosts } from '@/services/post';
    import { Button } from '@/components/ui/button';
    ```
    ```typescript
    // MUST NOT: Relative import for modules outside the immediate directory
    import { getUserPosts } from '../../services/post'; // Avoid this
    ```
*   **MUST:** Group imports: React/Next.js imports first, then external libraries, then internal modules, then relative imports. Leave a blank line between groups.
*   **MUST:** Use named imports consistently.

#### 3.1.3. Error Handling Patterns

*   **MUST:** Implement `error.tsx` boundary files within `app` routes to gracefully handle runtime errors in client components and Server Components.
*   **MUST:** Catch errors within Server Actions and return a structured error object or message. Do not throw unhandled exceptions from Server Actions.
    ```typescript
    // MUST: Server Action with robust error handling
    'use server';

    import { createClient } from '@/lib/supabase/server';
    import { revalidatePath } from 'next/cache';
    import { z } from 'zod';

    const postSchema = z.object({
      title: z.string().min(1),
      content: z.string().min(1),
    });

    export async function createPost(formData: FormData) {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        return { error: 'User not authenticated.' };
      }

      const validatedFields = postSchema.safeParse({
        title: formData.get('title'),
        content: formData.get('content'),
      });

      if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors };
      }

      const { title, content } = validatedFields.data;

      const { data, error } = await supabase
        .from('posts')
        .insert({ title, content, user_id: user.id });

      if (error) {
        console.error('Error creating post:', error);
        return { error: 'Failed to create post.' };
      }

      revalidatePath('/community');
      return { success: true, data };
    }
    ```
    ```typescript
    // MUST NOT: Server Action with unhandled error
    'use server';

    import { createClient } from '@/lib/supabase/server';

    export async function createPostBad(formData: FormData) {
      const supabase = createClient();
      // No input validation
      const { data, error } = await supabase
        .from('posts')
        .insert({ title: formData.get('title'), content: formData.get('content') }); // Potential SQL injection, unhandled errors
      // No error check
      return { success: true, data };
    }
    ```
*   **MUST:** Use `try...catch` blocks for asynchronous operations within client components where appropriate, especially for user interactions that might fail.

### 3.2. Supabase

#### 3.2.1. Client Configuration

*   **MUST:** Centralize Supabase client initialization in `lib/supabase/client.ts` (for client components) and `lib/supabase/server.ts` (for Server Components/Server Actions).
*   **MUST:** Use the `createClient` helper functions provided by Supabase for Next.js to ensure proper cookie handling and authentication across server and client.

#### 3.2.2. Database Interaction

*   **MUST:** Perform all write operations (INSERT, UPDATE, DELETE) via Server Actions to leverage server-side validation and RLS.
*   **MUST:** Use Supabase's `from().select()` for data fetching.
*   **MUST:** Implement Row Level Security (RLS) policies directly in the Supabase database for all sensitive tables. This is the primary security layer.
*   **MUST NOT:** Directly expose Supabase service role keys or any sensitive credentials in client-side code.
*   **MUST NOT:** Perform direct database mutations from client components without Server Actions as an intermediary.

#### 3.2.3. Type Definitions

*   **MUST:** Generate database type definitions using `supabase gen types typescript --local > types/supabase.ts` and use them for type safety.
    ```typescript
    // MUST: Use generated Supabase types
    import { Database } from '@/types/supabase';

    type Post = Database['public']['Tables']['posts']['Row'];

    async function getPosts(): Promise<Post[]> {
      // ...
    }
    ```

### 3.3. Tailwind CSS & shadcn/ui

#### 3.3.1. Styling

*   **MUST:** Use Tailwind CSS utility classes for all styling. Avoid custom CSS files unless absolutely necessary for complex, non-utility-based styles.
*   **MUST:** Use shadcn/ui components as the primary building blocks for UI. Customize them via Tailwind classes or `variants` if needed.
*   **MUST:** Prefer composability over prop drilling for styling. Use `className` prop to pass Tailwind classes to components.
*   **MUST NOT:** Use inline styles unless dynamically calculated and absolutely necessary.
*   **MUST NOT:** Introduce new CSS frameworks or libraries.

## 4. Code Style Rules

### 4.1. MUST Follow

*   **Consistent Naming Conventions:**
    *   Variables: `camelCase`
    *   Functions: `camelCase`
    *   Components: `PascalCase`
    *   Files: `kebab-case` for routes, `PascalCase` for components, `camelCase` for utilities/services.
    *   Constants: `UPPER_SNAKE_CASE`
    *   Rationale: Enhances readability and predictability.
*   **Strict Type Checking:**
    *   **MUST:** Use TypeScript everywhere.
    *   **MUST:** Explicitly define types for function parameters, return values, and complex objects.
    *   Rationale: Catches errors early, improves code maintainability, and provides better IDE support.
*   **ESLint and Prettier:**
    *   **MUST:** Configure and use ESLint for code quality and Prettier for code formatting.
    *   **MUST:** Ensure all code passes linting checks before committing.
    *   Rationale: Automates style enforcement and identifies potential issues.
*   **Meaningful Variable and Function Names:**
    *   **MUST:** Use descriptive names that clearly indicate the purpose or content.
    *   ```typescript
      // MUST: Descriptive naming
      const userProfile = await fetchUserProfile(userId);
      function calculateTotalPrice(items: Item[]): number { /* ... */ }
      ```
      ```typescript
      // MUST NOT: Ambiguous naming
      const data = await get(id); // What data? from where?
      function calc(arr: number[]): number { /* ... */ }
      ```
    *   Rationale: Improves code readability and reduces the need for comments.
*   **Component Encapsulation:**
    *   **MUST:** Components should be small, focused, and responsible for a single piece of UI or functionality.
    *   Rationale: Enhances reusability, testability, and maintainability.
*   **Input Validation:**
    *   **MUST:** Validate all user inputs, especially in Server Actions, using a library like Zod.
    *   Rationale: Prevents security vulnerabilities (e.g., SQL injection) and ensures data integrity.

### 4.2. MUST NOT Do

*   **Avoid Large, Multi-Responsibility Modules:**
    *   **MUST NOT:** Create single files or components that handle too many unrelated concerns.
    *   Rationale: Leads to "God objects," making code difficult to understand, test, and maintain.
*   **Define Complex Client-Side State Management Patterns:**
    *   **MUST NOT:** Introduce Redux, Zustand, or Context API for global state unless absolutely necessary and justified.
    *   Rationale: Next.js Server Components and Server Actions are designed to minimize client-side state complexity by fetching and mutating data on the server.
*   **Avoid Prop Drilling:**
    *   **MUST NOT:** Pass props through many layers of components unnecessarily. Consider component composition or lifting state up/down.
    *   Rationale: Makes components tightly coupled and harder to refactor.
*   **Directly Access Environment Variables in Client Components:**
    *   **MUST NOT:** Access sensitive environment variables (e.g., API keys) directly from client components. Use Server Actions or API routes as intermediaries.
    *   Rationale: Prevents exposure of sensitive information.
*   **Unnecessary Client Components:**
    *   **MUST NOT:** Mark components as `"use client"` unless they absolutely require client-side interactivity (e.g., event listeners, hooks, browser APIs).
    *   Rationale: Prioritize Server Components for better performance, SEO, and reduced client-side bundle size.

## 5. Architecture Patterns

### 5.1. Component/Module Structure Guidelines

*   **Server Components First:**
    *   **MUST:** Default to Server Components (`.tsx` without `"use client"`) for pages and layout.
    *   **MUST:** Only use Client Components (`.tsx` with `"use client"`) when interactivity, state, or browser APIs are required.
    *   Rationale: Optimizes initial page load, reduces client-side JavaScript, and improves SEO.
*   **UI Components (`components/`):**
    *   **MUST:** Keep UI components stateless and reusable. They should receive data and callbacks via props.
    *   **MUST:** Use shadcn/ui components where applicable.
*   **Feature Components (`app/<feature>/`):**
    *   **MUST:** Organize components specific to a feature within its `app` route directory.
    *   Rationale: Improves co-location and maintainability.

### 5.2. Data Flow Patterns

*   **Server Actions for Mutations:**
    *   **MUST:** All data mutations (create, update, delete) to Supabase **MUST** be handled by Next.js Server Actions.
    *   **MUST:** Server Actions should perform input validation (e.g., with Zod) and interact directly with Supabase.
    *   **MUST:** Server Actions should revalidate necessary paths using `revalidatePath` or `revalidateTag` to ensure UI reflects changes.
    *   Rationale: Centralizes business logic, enhances security (RLS), and simplifies data fetching patterns.
*   **Server Components for Reads:**
    *   **MUST:** Data fetching for display purposes should primarily occur in Server Components, directly querying Supabase.
    *   ```typescript
      // MUST: Data fetching in Server Component
      import { createClient } from '@/lib/supabase/server';
      import PostCard from '@/components/PostCard';

      export default async function CommunityPage() {
        const supabase = createClient();
        const { data: posts, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching posts:', error);
          return <div>Failed to load posts.</div>;
        }

        return (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        );
      }
      ```
      ```typescript
      // MUST NOT: Client-side data fetching for initial load
      'use client';
      import { useEffect, useState } from 'react';
      import { createClient } from '@/lib/supabase/client';

      export default function CommunityPageBad() {
        const [posts, setPosts] = useState([]);
        useEffect(() => {
          async function fetchPosts() {
            const supabase = createClient();
            const { data, error } = await supabase.from('posts').select('*');
            if (data) setPosts(data);
          }
          fetchPosts();
        }, []);
        return (
          // ... render posts
        );
      }
      ```
    *   Rationale: Reduces client-side JavaScript bundle, improves initial page load, and simplifies state management.
*   **Client Components for Dynamic Reads:**
    *   **MUST:** If data needs to be fetched dynamically on the client-side (e.g., infinite scroll, real-time updates), use `supabase-js` client in a Client Component.
    *   Rationale: Provides interactivity where Server Components cannot.

### 5.3. State Management Conventions

*   **Local Component State:**
    *   **MUST:** Use `useState` and `useReducer` for managing local component state within Client Components.
    *   Rationale: Standard React practice for encapsulated state.
*   **URL State:**
    *   **MUST:** Leverage URL query parameters for managing application state that should be shareable and persist across refreshes (e.g., filters, pagination).
    *   Rationale: Integrates well with Next.js routing and improves user experience.
*   **Server-Driven State:**
    *   **MUST:** Rely on Server Components and Server Actions to manage most application state, fetching data on the server and revalidating caches after mutations.
    *   Rationale: Reduces client-side complexity and improves performance.
*   **MUST NOT:** Introduce global state management libraries (e.g., Redux, Zustand, Recoil) unless a clear, complex global state requirement cannot be met by Next.js's built-in patterns.

### 5.4. API Design Standards

*   **Server Actions as API:**
    *   **MUST:** Treat Server Actions as the primary API layer for interacting with the backend.
    *   **MUST:** Design Server Actions to be focused on a single logical operation (e.g., `createPost`, `updateUserProfile`).
    *   **MUST:** Return clear success/error objects from Server Actions.
    *   Rationale: Simplifies API development by eliminating explicit API routes and leveraging direct database access.
*   **Supabase RLS:**
    *   **MUST:** Define and enforce Row Level Security (RLS) policies on all Supabase tables to control data access based on user roles and ownership.
    *   Rationale: Provides a robust, database-level security layer, reducing the need for extensive backend authorization code.
