---
name: static-to-supabase
description: Use when the user asks to "make this dynamic", "migrate to Supabase", "move images to storage", "replace hardcoded data", or convert static UI content into Supabase-backed data. Guides the migration of static files, hardcoded arrays, and inline content to Supabase Storage, Database, and typed queries.
---

# Static-to-Supabase Migration

Migrate static UI content (images in `public/`, hardcoded data arrays, inline content) to Supabase services using MCP tools. The critical constraint: **binary files must be in Storage before database records can reference their URLs.**

## Classification: What to Migrate vs Keep Static

| Content Type | Migrate? | Target Service |
|-------------|----------|---------------|
| Recipe/dish images | Yes | Supabase Storage |
| User-uploaded photos | Yes | Supabase Storage |
| Category images | Yes | Supabase Storage |
| Hardcoded data arrays (recipes, categories) | Yes | Supabase Database |
| Inline text content (titles, descriptions) | Yes | Supabase Database |
| App logo | **No** — brand asset | Keep in `public/` |
| App icons (nav, UI chrome) | **No** — brand asset | Keep in `public/` |
| Favicon, splash screens | **No** — brand asset | Keep in `public/` |
| SVG icons (functional UI) | **No** — code asset | Keep as components or in `public/` |

**Rule of thumb:** If it's _content_ that could change or be user-managed, migrate it. If it's _brand/UI chrome_, keep it static.

## Migration Pipeline

Follow these 7 steps **in order**. Do not skip steps or reorder them.

```
1. Audit → 2. Storage → 3. Schema → 4. Seed → 5. Types → 6. Code → 7. Cleanup
```

### Step 1: Audit

Identify all static content that needs migration:

- **Binary files**: Images in `public/` that represent content (not brand assets)
- **Hardcoded arrays**: Data defined inline in components (e.g., `const recipes = [...]`)
- **Inline content**: Text, URLs, or configuration baked into JSX

Produce a migration manifest listing each item, its current location, and its target (Storage bucket or database table).

### Step 2: Storage First (Binary Files)

**Must complete before Step 4.** Database records reference Storage URLs, so images must exist first.

#### 2a. Create bucket + RLS policies via migration

Use `mcp__supabase__apply_migration` to create the storage bucket and its access policies:

```sql
-- Create the storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('recipe-images', 'recipe-images', true);

-- Allow public read access
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'recipe-images');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated upload"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'recipe-images'
  AND auth.role() = 'authenticated'
);

-- Allow users to update/delete their own uploads
CREATE POLICY "Owner manage"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'recipe-images'
  AND auth.uid()::text = (storage.foldername(name))[1]
);
```

#### 2b. Upload images

Upload images via client-side code, edge function, or SQL seed. Record each resulting public URL:

```
{SUPABASE_URL}/storage/v1/object/public/{bucket}/{path}
```

Use `mcp__supabase__get_project_url` to get the base URL for constructing Storage URLs.

### Step 3: Schema (Create/Extend Tables)

Use `mcp__supabase__apply_migration` for all DDL operations:

```sql
-- Example: extend an existing table
ALTER TABLE recipes ADD COLUMN image_url text;

-- Example: create a new table
CREATE TABLE banners (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title text NOT NULL,
  image_url text NOT NULL,
  link text,
  display_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Always add RLS
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access"
ON banners FOR SELECT
TO authenticated, anon
USING (true);
```

**Every new table needs:**
1. `ENABLE ROW LEVEL SECURITY`
2. At least one RLS policy (even if it's public read)

### Step 4: Seed Data

Use `mcp__supabase__execute_sql` for all DML operations (INSERT, UPDATE, SELECT):

```sql
INSERT INTO recipes (title, cooking_time, image_url, rating, type, category_id)
VALUES
  ('Classic Margherita', '30 min', 'https://{project}.supabase.co/storage/v1/object/public/recipe-images/margherita.jpg', 4.5, 'dish', 1),
  ('Pad Thai', '25 min', 'https://{project}.supabase.co/storage/v1/object/public/recipe-images/pad-thai.jpg', 4.8, 'dish', 2);
```

**Image URLs must point to files uploaded in Step 2.** If an image wasn't uploaded yet, go back to Step 2.

### Step 5: Regenerate Types

After any schema change, regenerate TypeScript types:

```
mcp__supabase__generate_typescript_types
```

Save the output to `src/lib/supabase/database.types.ts`. This ensures your Supabase client has accurate types for all new/modified tables and columns.

**Always do this after Steps 3 or 4 if schema changed.**

### Step 6: Update Code

Replace hardcoded data and static paths with Supabase queries. Follow the existing pattern from the project:

**Server component pattern** (existing in `src/app/(main)/home/page.tsx`):

```tsx
import { createClient } from "@/lib/supabase/server";

export default async function Page() {
  const supabase = await createClient();
  const { data: recipes } = await supabase
    .from("recipes")
    .select("id, title, rating, cooking_time, image_url");

  return <RecipeList recipes={recipes ?? []} />;
}
```

**Image URL pattern** — replace static paths:

```tsx
// Before: static
<Image src="/images/recipe-1.jpg" ... />

// After: dynamic from Supabase
<Image src={recipe.image_url} ... />
```

When using `next/image` with Supabase Storage URLs, ensure the Supabase hostname is in `next.config.ts`:

```ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "*.supabase.co" }
  ]
}
```

### Step 7: Cleanup

- Remove migrated images from `public/` (only those now served from Storage)
- Remove hardcoded data arrays from components
- Remove unused imports
- Verify the app still renders correctly

## Authentication

Auth is already set up (email/password + Google OAuth). Key files:

- **Server actions**: `src/app/(auth)/actions.ts` — `signInWithEmail`, `signUpWithEmail`, `signInWithGoogle`, `signOut`
- **OAuth callback**: `src/app/auth/callback/route.ts`
- **Middleware**: `src/middleware.ts` → `src/lib/supabase/middleware.ts` (session refresh + redirect)
- **Public routes**: `/`, `/sign-in`, `/sign-up`, `/auth/*`

### Rules for Migrated Data

- **Reads**: Server client handles session via cookies — just query, RLS enforces access
- **Writes**: Use server actions in `src/app/(auth)/actions.ts`, always verify `auth.getUser()` before mutating
- **New tables with ownership**: Add `creator_id uuid REFERENCES profiles(id)` + RLS policies using `auth.uid()`
- **Storage uploads**: Use `{user_id}/filename.jpg` path convention so RLS can scope per-user access
- **Middleware already protects `(main)/` routes** — no extra redirect logic needed

## MCP Tool Quick Reference

| Tool | Purpose | When to Use |
|------|---------|------------|
| `mcp__supabase__apply_migration` | DDL: CREATE TABLE, ALTER TABLE, bucket creation, RLS policies | Steps 2a, 3 |
| `mcp__supabase__execute_sql` | DML: INSERT, UPDATE, DELETE, SELECT | Step 4 (seed), ad-hoc queries |
| `mcp__supabase__generate_typescript_types` | Regenerate `database.types.ts` | Step 5 (after any schema change) |
| `mcp__supabase__get_project_url` | Get Supabase project URL for constructing Storage URLs | Step 2b |
| `mcp__supabase__list_tables` | Inspect existing tables before adding columns | Step 1 (audit) |
| `mcp__supabase__list_storage_buckets` | Check existing buckets before creating new ones | Step 2a |
| `mcp__supabase__list_migrations` | Review migration history | Any time |

## Common Mistakes

| Mistake | Why It's Wrong | Fix |
|---------|---------------|-----|
| INSERT rows with `image_url` before uploading images | URL points to nothing; broken images | Complete Step 2 (Storage) before Step 4 (Seed) |
| Using `execute_sql` for CREATE TABLE | DML tool; won't be tracked as a migration | Use `apply_migration` for all DDL |
| Using `apply_migration` for INSERT data | DDL tool; seed data doesn't belong in migrations | Use `execute_sql` for DML |
| Forgetting to regenerate types | Client code has stale types; runtime errors | Always run `generate_typescript_types` after schema changes |
| Missing RLS policies on new tables | Data exposed or inaccessible | Every table: `ENABLE ROW LEVEL SECURITY` + at least one policy |
| Missing RLS policies on storage buckets | Uploads fail or files publicly writable | Add SELECT/INSERT/UPDATE policies on `storage.objects` |
| Migrating brand assets (logo, icons) | Adds latency, unnecessary dependency on Storage | Keep brand/UI assets in `public/` |
| Hardcoding Supabase URL in seed data | Breaks across environments | Use `get_project_url` to resolve the correct base URL |
| Forgetting `next/image` remote patterns | Images fail to load with Next.js Image component | Add Supabase hostname to `next.config.ts` `remotePatterns` |
| Missing `creator_id` FK on owned content | Can't enforce ownership in RLS | Add `creator_id uuid REFERENCES profiles(id)` |
| Flat storage paths (no user folder) | Can't scope per-user RLS on storage | Use `{user_id}/filename.jpg` convention |

## Project Context

| Item | Path |
|------|------|
| TypeScript types | `src/lib/supabase/database.types.ts` |
| Server client | `src/lib/supabase/server.ts` |
| Browser client | `src/lib/supabase/client.ts` |
| Middleware | `src/middleware.ts` → `src/lib/supabase/middleware.ts` |
| Auth actions | `src/app/(auth)/actions.ts` (`signInWithEmail`, `signUpWithEmail`, `signInWithGoogle`, `signOut`) |
| OAuth callback | `src/app/auth/callback/route.ts` |
| Public routes | `/`, `/sign-in`, `/sign-up`, `/auth/*` |
| Existing tables | `profiles`, `recipes`, `categories`, `bookmarks` |
| Existing enums | `recipe_type`: `"dish"` \| `"recipe"` |
| Existing pattern | Server components fetch from Supabase (see `src/app/(main)/home/page.tsx`) |
| Next.js config | `next.config.ts` (add `remotePatterns` for Supabase Storage) |
