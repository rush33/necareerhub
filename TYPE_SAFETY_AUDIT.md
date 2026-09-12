# TYPE_SAFETY_AUDIT.md
> Generated: 2026-09-09 | Codebase: necareerhub (Next.js 15 + Supabase)

---

## 1. Supabase Typing

### 1.1 — Duplicate, Divergent Database Type Files

**Severity:** Critical  
**Files:** `types/database.types.ts` and `types/supabase.ts`

**Problem:** There are **two separate generated-type files** that describe the same database but have diverged from each other. Key differences confirmed:

| Table / Column | `database.types.ts` | `supabase.ts` |
|---|---|---|
| `blogs` | has `read_time`, `type` | missing both |
| `jobs` | has `min_qualification`, `min_qualification_rank`, `state`, `sub_category` | missing all four |
| `master_category_reservations` | column: `name` | column: `category_code` |
| `master_degrees` | has `degree_family_id`, `is_level_gate` | missing both |
| `profiles` | has `agreed_to_terms` | missing it |
| `user_preferences` | has `categories` column | missing it |
| RPC Functions | has `get_eligible_jobs_mvp`, `get_eligible_jobs_count`, `is_onboarding_complete`, `latest_job_per_state` | has `get_personalised_jobs`, `latest_job_per_state` (different set) |

`supabase.ts` also exports a `Database` type — the same export name as `database.types.ts`. Any consumer can accidentally import from the wrong file and silently operate against stale schema.

**Recommended Fix:** Delete `types/supabase.ts`. Every import site must use `types/database.types.ts` exclusively. Establish a single `supabase gen types` target and commit only one canonical file.

---

### 1.2 — Supabase Browser Client Missing `<Database>` Generic

**Severity:** High  
**File:** `lib/supabase/client.ts`, Line 4

**Problem:** `createBrowserClient()` is called **without the `<Database>` generic**. All client-side Supabase queries through this client return untyped data.

```ts
// Current — no type parameter
return createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
```

**Recommended Fix:**
```ts
import { Database } from "@/types/database.types";
return createBrowserClient<Database>(url, key);
```

---

### 1.3 — `supabaseAdmin` Client Missing `<Database>` Generic

**Severity:** High  
**File:** `lib/supabase/admin.ts`, Line 3

**Problem:** The admin client is created with bare `createClient()` — no `<Database>` type. Used in server actions for writes to `jobs`, `job_eligibility_criteria`, `saved_jobs`, `notifications`. All insert/update/delete operations are untyped. Root cause of every `(supabaseAdmin as any)` cast in the codebase.

**Recommended Fix:**
```ts
import { Database } from "@/types/database.types";
export const supabaseAdmin = createClient<Database>(url, key);
```

---

### 1.4 — `(supabase as any)` to Access Tables That Are in the Schema

**Severity:** High

| File | Lines | Table accessed |
|---|---|---|
| `lib/jobs/master.ts` | 5, 21, 37, 53, 69, 85 | `master_sectors`, `master_qualification_levels`, `master_degrees`, `master_specializations`, `master_functional_areas`, `master_certifications` |
| `lib/jobs/queryJobs.ts` | 96, 133 | `master_sectors`, `job_eligibility_criteria` |
| `app/admin/jobs/actions.ts` | 63, 223, 259 | `job_eligibility_criteria` |
| `app/admin/jobs/new/manual/actions.ts` | 153 | `job_eligibility_criteria` |

**Problem:** All these tables exist in `types/database.types.ts`. Casts exist because `supabaseAdmin` lacks `<Database>` (issue 1.3). Fixing 1.3 eliminates all of these.

---

### 1.5 — `(supabase.from as any)` for Tables That Are in the Schema

**Severity:** High

| File | Line | Table |
|---|---|---|
| `app/admin/feedback/page.tsx` | 16 | `feedback_submissions` |
| `app/(public)/feedback/actions.ts` | 48 | `feedback_submissions` |

**Problem:** `feedback_submissions` is defined in the schema. `(supabase.from as any)(...)` bypasses the full query-builder type chain — query result type becomes `any`.

**Recommended Fix:** Remove the cast; call `supabase.from("feedback_submissions")` directly.

---

### 1.6 — `(supabase as any).rpc()` for RPCs That Are in the Schema

**Severity:** High

| File | Line | RPC |
|---|---|---|
| `app/onboarding/finish/page.tsx` | 38 | `get_eligible_jobs_mvp` |
| `app/(protected)/jobs-for-you/page.tsx` | 46 | `"get_eligible_jobs_mvp" as any` |
| `components/public/jobs/BackToFeedCard.tsx` | 32 | `"get_eligible_jobs_count" as any` |

**Problem:** `get_eligible_jobs_mvp` and `get_eligible_jobs_count` are both typed in `database.types.ts`. The casts discard the return type, causing downstream `as any[]` casts. Fixing 1.2 and 1.3 eliminates all three.

---

### 1.7 — `as unknown as PromiseLike<{...}>` Overrides on Query Builder

**Severity:** High  
**File:** `lib/jobs/queryJobs.ts`, Lines 210–213 and 252–255

**Problem:** Two queries force the return type via `as unknown as PromiseLike<{ data: DbJobCardRow[] | null; error: any; }>`. Root cause is `applyFilters(query: any)` losing the builder's inferred type. The `error: any` inside the forced type also loses Supabase's structured `PostgrestError`.

**Recommended Fix:** Type the `query` parameter in `applyFilters` properly (see section 3.1).

---

### 1.8 — Manually Recreated Row Types That Should Use Generated Types

**Severity:** Medium

| Type | File | Problem |
|---|---|---|
| `DbJobCardRow` | `types/db.ts` L14–30 | Manually replicated subset of `jobs` + `departments` + `states` join result. Will silently drift if DB schema changes. |
| `DbJobRow` | `types/db.ts` L37–49 | Duplicate of `DbJobCardRow` without `states` and `saved_jobs`. |
| `DbJobDetails` | `types/db.ts` L51–75 | Manually authored join type mixing `jobs` + `departments` + `states` + `saved_jobs`. |
| `FeedbackRow` (local) | `app/admin/feedback/page.tsx` L3–12 | Local redeclaration of `feedback_submissions` row shape. Should be `Tables<"feedback_submissions">`. |

**Recommended Fix:** Replace manual shapes with `Tables<"tablename">` or `Pick<Tables<"tablename">, "col1" | "col2">`.

---

## 2. `any` and Type Safety Bypasses

### 2.1 — `any` in Public-Facing Type Definitions

**Severity:** Critical  
**File:** `types/profile.ts`

```
Line 29:  profile: any;
Line 30:  onSuccess: (updatedProfile: any) => void;
Line 37:  profile: any;
Line 43:  onSuccess: (updatedQuals: UserQualInput[], updatedProfile: any) => void;
Line 50:  profile: any;
Line 53:  onSuccess: (updatedProfile: any) => void;
Line 60:  preferences: any;
Line 61:  experience: any;
Line 64:  onSuccess: (updatedPrefs: any, updatedExp: any) => void;
```

Interfaces `AlertsModalProps`, `EducationModalProps`, `PersonalDetailsModalProps`, `PreferencesModalProps` all use `any` for their primary data props. These shapes are fully defined in `types/database.types.ts`.

**Recommended Fix:** Use `Tables<"profiles">`, `Tables<"user_preferences">`, and `Tables<"user_experiences">` (or appropriate `Pick` subsets).

---

### 2.2 — `any[]` for Eligibility Criteria Insert Rows

**Severity:** High

| File | Line |
|---|---|
| `app/admin/jobs/actions.ts` | 237 |
| `app/admin/jobs/new/manual/actions.ts` | 131 |

```ts
const criteriaInsertRows: any[] = [];
```

**Problem:** These rows are inserted into `job_eligibility_criteria`. The insert shape is fully typed in the schema as `TablesInsert<"job_eligibility_criteria">`.

**Recommended Fix:** `const criteriaInsertRows: TablesInsert<"job_eligibility_criteria">[] = [];`

---

### 2.3 — `let eligibilityCriteria: any = []`

**Severity:** High

| File | Line |
|---|---|
| `app/admin/jobs/actions.ts` | 138 |
| `app/admin/jobs/new/manual/actions.ts` | 33 |

**Problem:** Holds untrusted `JSON.parse()` result before passing to Zod. Should be `unknown`.

**Recommended Fix:** `let eligibilityCriteria: unknown = [];`

---

### 2.4 — `catch (err: any)` Patterns

**Severity:** Low  
**Files:** `app/admin/jobs/actions.ts` (L58, L111), `components/admin/BlogList.tsx` (L95), `components/admin/JobList.tsx` (L92, L135), `components/admin/BlogForm.tsx` (L92), `components/admin/JobUploader/JobUploader.tsx` (L206)

**Problem:** With `strict: true`, the catch variable is already `unknown`. `err: any` silently disables that protection.

**Recommended Fix:** Use `catch (err)` and narrow with `err instanceof Error` before accessing `.message`.

---

## 3. Untyped Data and Objects

### 3.1 — `query: any` in `applyFilters`

**Severity:** Critical  
**File:** `lib/jobs/queryJobs.ts`, Line 62

```ts
async function applyFilters(
  supabase: SupabaseClient<Database>,
  query: any,   // ← root cause of the forced casts at lines 210 & 252
  params: JobSearchParams,
)
```

**Problem:** `any` loses the Supabase query builder's full generic chain (table shape, selected columns, return type), forcing `as unknown as PromiseLike<{...}>` at call sites.

**Recommended Fix:** Type the parameter with the query builder's inferred type, e.g. restrict to `PostgrestFilterBuilder` from `@supabase/postgrest-js`.

---

### 3.2 — `(criteriaRows ?? []) as any[]` After Typed Query

**Severity:** High  
**File:** `lib/jobs/queryJobs.ts`, Line 146

```ts
const jobIds = ((criteriaRows ?? []) as any[]).map((r) => r.job_id);
```

**Problem:** `criteriaRows` comes from `.select("job_id")` on `job_eligibility_criteria`. With a proper typed client it would be `{ job_id: string }[]`. The `as any[]` discards the type.

---

### 3.3 — `mapToBlog` / `mapToBlogCard` Accept `any`

**Severity:** High  
**File:** `lib/blogs/mappers.ts`, Lines 3 and 18

```ts
export function mapToBlog(blog: any): Blog { ... }
export function mapToBlogCard(blog: any): BlogCardProps { ... }
```

**Problem:** The blog row shape (with `profiles` join) is deterministic from the query. `any` removes compile-time protection against wrong data shapes.

**Recommended Fix:** Define `DbBlogRow` derived from `Tables<"blogs">` and use it as the parameter type.

---

### 3.4 — `initialBlogs: any[]` and `useState<any[]>` in `BlogList`

**Severity:** High  
**File:** `components/admin/BlogList.tsx`, Lines 30, 35, 40, 70

```ts
interface BlogListProps { initialBlogs: any[]; }
const [blogsList, setBlogsList] = useState<any[]>(initialBlogs);
const [blogToDelete, setBlogToDelete] = useState<any | null>(null);
const openDeleteConfirm = (blog: any) => { ... }
```

**Problem:** The component accesses `.id`, `.slug`, `.title`, `.profiles?.name`, `.profiles?.avatar_url`, `.updated_at`, `.created_at`. All known properties — `any[]` provides no safety.

**Recommended Fix:** Define `BlogAdminRow` derived from `Tables<"blogs">` extended with the `profiles` join fields.

---

### 3.5 — `initialValues?: any` in `CreateJobForm`

**Severity:** High  
**File:** `components/admin/CreateJobForm/CreateJobForm.tsx`, Line 27

**Problem:** `initialValues` is spread into form state in the edit-job flow. Shape is effectively `JobFormValues` but typed as `any`.

**Recommended Fix:** `initialValues?: Partial<JobFormValues>`

---

### 3.6 — `parsed.map((item: any) => ...)` in JSON Parsing Sections

**Severity:** Medium

| File | Line | Context |
|---|---|---|
| `components/admin/CreateJobForm/ApplyUrlSection.tsx` | 30 | Parsing apply URL JSON |
| `components/admin/CreateJobForm/AdvertisementUrlsSection.tsx` | 30 | Parsing advertisement URL JSON |
| `components/admin/CreateJobForm/EligibilityCriteriaSection.tsx` | 88, 91 | Parsing eligibility criteria JSON |

**Problem:** All three parse user-controlled JSON and immediately map with callback parameters typed as `any`. Items should be validated before mapping.

**Recommended Fix:** Use Zod schemas (e.g. `z.array(LabelledLinkSchema).safeParse(parsed)`) before mapping.

---

### 3.7 — `qualsRes.data.map((q: any) => ...)` for a Typed Query Result

**Severity:** Medium  
**File:** `app/(protected)/profile/page.tsx`, Line 162

**Problem:** `qualsRes.data` comes from a typed Supabase client query on `user_qualifications`. The `any` annotation is unnecessary; the result would be `Tables<"user_qualifications">[]`.

---

### 3.8 — `(matchedRows as any[]).forEach((r: any) => ...)` After Typed RPC

**Severity:** Medium  
**File:** `app/onboarding/finish/page.tsx`, Lines 60, 88

**Problem:** `matchedRows` comes from `get_eligible_jobs_mvp` which has a typed return in `database.types.ts`: `{ id: string; match_tier: number; role_name: string; total_relevance_score: number }[]`. The casts discard that type entirely.

---

## 4. Unsafe Type Assertions

### 4.1 — `data as unknown as Parameters<typeof mapJobDetails>[0]`

**Severity:** High

| File | Line |
|---|---|
| `lib/jobs/job-detail.ts` | 44 |
| `lib/jobs/jobs.ts` | 137 |

**Problem:** The Supabase query selects specific columns and infers a precise return type. `mapJobDetails` expects `DbJobDetails` (a manually crafted type). Because the two types don't align, `as unknown as ...` is used to bridge the gap, hiding incompatible arguments at compile time.

**Recommended Fix:** Align `DbJobDetails` with what the query actually selects, removing the need for the double-cast.

---

### 4.2 — `job as any` to Call `mapToJobCardWithAuth`

**Severity:** High  
**File:** `app/admin/jobs/page.tsx`, Line 39

**Problem:** The query selects a subset that matches `DbJobCardRow` without `states`. Instead of fixing the mapper or the type, a blanket `as any` cast is used.

---

### 4.3 — `(nearestJob as any).last_date` / `(nearestJob as any).title`

**Severity:** Medium  
**File:** `app/(public)/[stateSlug]/page.tsx`, Lines 148, 153

**Problem:** `nearestJob` is inferred as `(typeof activeJobs)[0] | null` where `activeJobs` comes from `.select("title, last_date")`. Both `.last_date` and `.title` are already on the inferred type — the `as any` casts are completely unnecessary.

---

### 4.4 — `data.apply_url as LabelledLink[]` and `data.advertisement_url as LabelledLink[]`

**Severity:** Medium  
**File:** `lib/jobs/mappers.ts`, Lines 53, 57

**Problem:** Both fields are `Json` in the database schema. The casts assume runtime structure matches `LabelledLink[]` without validation. A different JSON structure would produce a silent runtime failure.

**Recommended Fix:** Validate at runtime with Zod before asserting the shape.

---

### 4.5 — `j as DbJobCardRow & { salary_min?: ...; salary_max?: ... }`

**Severity:** Medium  
**File:** `app/(protected)/jobs-for-you/page.tsx`, Lines 187–190

**Problem:** The query explicitly selects `salary_min` and `salary_max` — both already in the inferred type. The `.overrideTypes<DbJobCardRow[]>()` on line 170 then strips them (since `DbJobCardRow` doesn't declare them), requiring a patch intersection cast.

---

## 5. TypeScript Configuration

### 5.1 — `strict: true` Is Enabled ✅

**Status:** No issue. `strict: true` is correctly set in `tsconfig.json`.

---

### 5.2 — No `ignoreBuildErrors` in Next.js Config ✅

**Status:** No issue. `typescript.ignoreBuildErrors` is not set in `next.config.js`.

---

### 5.3 — `moduleResolution: "node"` Is Outdated

**Severity:** Low  
**File:** `tsconfig.json`, Line 12

**Problem:** `"moduleResolution": "node"` is the legacy resolver. For Next.js 14+/15, `"moduleResolution": "bundler"` is recommended. The legacy resolver can misresolve package exports.

**Recommended Fix:** Change to `"moduleResolution": "bundler"`.

---

### 5.4 — `skipLibCheck: true` Masks Library Type Errors

**Severity:** Low  
**File:** `tsconfig.json`, Line 6

**Problem:** Necessary for most projects but worth noting — type errors in `node_modules` (including Supabase client types) are silently ignored. If SDK types conflict with `database.types.ts`, you won't see the error at compile time.

---

---

## Final Summary

### Critical Issues

| # | Issue |
|---|---|
| 1 | **Dual diverged database type files** (`database.types.ts` vs `supabase.ts`) — schema drift confirmed across 6+ tables and RPC sets |
| 2 | **`applyFilters(query: any)`** — root cause of forced double-casts on every paginated job query |
| 3 | **`any` throughout `types/profile.ts`** — primary data prop is `any` in every profile modal interface (9 occurrences) |

### High Priority Issues

| # | Issue |
|---|---|
| 4 | `createBrowserClient()` missing `<Database>` — all client-side Supabase queries untyped |
| 5 | `supabaseAdmin` missing `<Database>` — root cause of all `(supabaseAdmin as any)` casts across admin actions |
| 6 | 6× `(supabase as any)` in `lib/jobs/master.ts` for fully-typed tables |
| 7 | `(supabase.from as any)` for `feedback_submissions` — typed table bypassed in 2 files |
| 8 | `(supabase as any).rpc()` for typed RPCs (`get_eligible_jobs_mvp`, `get_eligible_jobs_count`) |
| 9 | `as unknown as PromiseLike<{error: any}>` forced casts in `queryJobs.ts` (2 occurrences) |
| 10 | `initialBlogs: any[]`, `useState<any[]>`, `openDeleteConfirm(blog: any)` in `BlogList.tsx` |
| 11 | `mapToBlog(blog: any)` / `mapToBlogCard(blog: any)` — mapper inputs typed as `any` |
| 12 | `criteriaInsertRows: any[]` when `TablesInsert<"job_eligibility_criteria">[]` is available |
| 13 | `data as unknown as Parameters<typeof mapJobDetails>[0]` double-cast in `job-detail.ts` and `jobs.ts` |
| 14 | `job as any` in admin jobs page to call `mapToJobCardWithAuth` |
| 15 | `initialValues?: any` in `CreateJobForm` |

### Medium Priority Issues

| # | Issue |
|---|---|
| 16 | Manually authored `DbJobCardRow`, `DbJobRow`, `DbJobDetails`, `FeedbackRow` — should derive from generated types |
| 17 | `(item: any)` in JSON parse callbacks across 3 form section components |
| 18 | `(q: any)` in `qualsRes.data.map` on a typed query result |
| 19 | `(matchedRows as any[]).forEach((r: any) => ...)` after a typed RPC call |
| 20 | `(nearestJob as any).last_date` / `.title` — properties already on the inferred type |
| 21 | `data.apply_url as LabelledLink[]` — unsafe cast on `Json` type without runtime validation |
| 22 | Intersection cast `j as DbJobCardRow & { salary_min?; salary_max? }` — properties already in query result |

---

### Recommended Fix Order

1. **Delete `types/supabase.ts`** and canonicalize on `types/database.types.ts` — unblocks everything else.
2. **Add `<Database>` to `createBrowserClient` and `supabaseAdmin`** — eliminates ~10 `as any` casts in one change.
3. **Fix `applyFilters(query: any)`** — eliminates forced double-casts on all paginated queries.
4. **Fix `types/profile.ts`** — replace 9 `any` occurrences with derived DB types.
5. **Fix `lib/jobs/master.ts`** — all 6 `(supabase as any)` casts go away after step 2.
6. **Fix `lib/blogs/mappers.ts` and `BlogList.tsx`** — define `DbBlogRow` and use it consistently.
7. **Fix `criteriaInsertRows: any[]`** in both action files.
8. **Address medium-priority items** (JSON parse callbacks, `DbJobDetails` alignment, `as LabelledLink[]` validation).

---

### Scores

| Area | Score | Rationale |
|---|---|---|
| **Supabase Typing** | **3 / 10** | `database.types.ts` is well-generated and most server clients use `<Database>`, but the browser client and admin client are untyped, there's a diverged duplicate type file, and the majority of `master_*` and `job_eligibility_criteria` queries bypass types with `(supabase as any)`. |
| **TypeScript Safety** | **4 / 10** | `strict: true` is on and Zod is used at form boundaries. However, `any` appears in type definition files, mapper inputs, component props, and insert row arrays — defeating strict mode in the areas that matter most. |
| **Overall Type Safety** | **4 / 10** | The foundation (generated types, strict config, Zod schemas) is solid. But the execution has significant gaps: untyped client factories, a diverged schema file, and pervasive `any` across the data layer and component types. Admin and onboarding paths are most severely affected. |
