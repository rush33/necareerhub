# TypeScript & Supabase Type Safety Audit Report

**Project:** NECareerHub (`necareerhub`)  
**Audit Date:** September 9, 2026  
**Auditor:** Antigravity AI  
**Scope:** Entire Codebase (Supabase/Database typing, escape hatches, untyped callbacks, data structure typing, TypeScript config, null safety, architecture)

---

## Executive Summary

An exhaustive type safety audit of the `necareerhub` codebase was conducted. The codebase contains severe type degradation, schema drift, unhandled build errors, and widespread bypasses of TypeScript's type system via `as any`, `(supabase as any)`, `as unknown as`, and `: any`.

Currently, **`npx tsc --noEmit` fails with 4 fatal compilation errors** caused by schema drift between the generated Supabase types and application mapping functions. Developers have increasingly resorted to `(supabase as any)` and double assertions (`as unknown as`) to bypass TypeScript instead of updating mapping interfaces.

---

# 1. Supabase and Database Type Audit

## 1.1 Supabase Client Implementations Audit

| Client File | Client Constructor | Database Typed? | Status |
| :--- | :--- | :--- | :--- |
| `lib/supabase/client.ts` | `createBrowserClient(...)` | ❌ No | **CRITICAL** (Used in 20+ frontend pages & modals) |
| `lib/supabase/server.ts` | `createServerClient<Database>(...)` | ✅ Yes | **HEALTHY** |
| `lib/supabase/admin.ts` | `createClient(...)` | ❌ No | **CRITICAL** (Used in admin server actions & job mutations) |
| `lib/supabase/public-server.ts` | `createClient<Database>(...)` | ✅ Yes | **HEALTHY** |
| `lib/supabase/service.ts` | `createClient<Database>(...)` | ✅ Yes | **HEALTHY** |
| `middleware.ts` | `createServerClient(...)` | ❌ No | **HIGH** |

### Client-by-Client Findings

```text
File:
lib/supabase/client.ts

Current:
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}

Issue:
Browser client is not typed with Database. Every query executed via createClient() across all client components, custom hooks, and modals returns `any` data.

Recommended:
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
```

```text
File:
lib/supabase/admin.ts

Current:
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
);

Issue:
Admin client is created without <Database>. This forced developers to use `(supabaseAdmin as any)` in server actions when mutating tables like `job_eligibility_criteria`.

Recommended:
export const supabaseAdmin = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
);
```

```text
File:
middleware.ts (Line 44)

Current:
const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  ...
);

Issue:
Server client in Next.js middleware is instantiated without <Database>.

Recommended:
const supabase = createServerClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  ...
);
```

---

## 1.2 Generated Supabase Database Types Analysis

The repository currently contains **TWO** database type definition files:

1. **`types/database.types.ts`** (1,050 lines) — **CURRENT & ACTIVE**
   - Generated recently. Contains latest schema updates including `read_time: number | null` and `type: string | null` on `blogs`.
   - Imported by `lib/supabase/server.ts`, `lib/supabase/public-server.ts`, `lib/supabase/service.ts`, `lib/jobs/queryJobs.ts`, `lib/blogs/queryBlogs.ts`, `types/db.ts`.

2. **`types/supabase.ts`** (1,024 lines) — **STALE & ABANDONED**
   - Older version of generated types missing recent columns (`read_time`, `type` on `blogs`).
   - **0 imports in the entire codebase**.
   - Dead file creating confusion.

---

## 1.3 Supabase Query Type Bypasses & Schema Drift

Developers have systematically cast `supabase` to `any` across query files:

```text
File:
lib/jobs/master.ts
Lines: 5, 21, 37, 53, 69, 85

Current Code:
export async function fetchMasterSectors() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await (supabase as any)
    .from("master_sectors")
    .select("id, name");
  ...
}

Issue:
`createServerSupabaseClient()` returns a strongly-typed `SupabaseClient<Database>`, but the code explicitly casts it to `(supabase as any)` in 6 separate functions.

Why it matters:
 Completely destroys type safety for all 6 master data queries (sectors, qualification levels, degrees, specializations, functional areas, certifications).

Recommended Fix:
Remove `as any`. Use `supabase.from("master_sectors").select("id, name")`.
```

```text
File:
lib/jobs/queryJobs.ts
Lines: 96, 133, 146, 210, 252

Current Code:
const { data: sector } = await (supabase as any).from("master_sectors")...
const { data: criteriaRows } = await (supabase as any).from("job_eligibility_criteria")...
const { data, error } = await (query as unknown as PromiseLike<{ data: DbJobCardRow[] | null; error: any; }>);

Issue:
`queryJobs.ts` uses `(supabase as any)` for filtering queries and double type assertions (`as unknown as PromiseLike<...>`) to coerce complex join query results into custom `DbJobCardRow` interfaces.

Why it matters:
Hides schema mismatches between Supabase query joins and application data types.

Recommended Fix:
Use Supabase's `QueryData` helper type: `type DbJobCardRow = QueryData<typeof jobQuery>` instead of manual type assertions.
```

```text
File:
app/(protected)/jobs-for-you/page.tsx
Line: 46

Current Code:
supabase.rpc("get_eligible_jobs_mvp" as any, { p_user_id: user.id })

Issue:
The RPC function name is cast `as any` because `get_eligible_jobs_mvp` is missing from `Database["public"]["Functions"]` in `types/database.types.ts`.

Why it matters:
RPC arguments and return types are untyped, risking runtime mismatches if Postgres function signatures change.

Recommended Fix:
Regenerate `types/database.types.ts` via `supabase gen types typescript` to include all RPC functions.
```

```text
File:
app/onboarding/finish/page.tsx
Line: 38

Current Code:
const { data: matchedRows } = await (supabase as any).rpc("get_eligible_jobs_mvp", { p_user_id: user.id });
const jobIds = (matchedRows as any[]).map((r: any) => r.id);

Issue:
Casts Supabase client to `any` and then casts result rows to `any[]` and callback parameter to `(r: any)`.

Recommended Fix:
Define RPC return type from generated Supabase types or explicit return interface.
```

---

# 2. Search for Type Safety Escape Hatches

Audit of all occurrences of `any`, `as any`, `any[]`, `unknown`, `as unknown`.

### Inventory of Bypasses Found

| File | Line | Code Snippet | Classification | Problem |
| :--- | :--- | :--- | :--- | :--- |
| `lib/jobs/mappers.ts` | 44 | `data as unknown as Parameters<typeof mapJobDetails>[0]` | **CRITICAL** | Masks missing fields (`min_qualification`, `state`, `sub_category`) causing runtime `undefined` bugs. |
| `lib/jobs/mappers.ts` | 3, 18 | `mapToBlog(blog: any)` / `mapToBlogCard(blog: any)` | **HIGH** | Function parameters typed as `any`. |
| `lib/jobs/queryJobs.ts` | 62 | `applyFilters(..., query: any, ...)` | **HIGH** | Query builder passed as `any`. |
| `lib/jobs/queryJobs.ts` | 210, 252 | `as unknown as PromiseLike<{ data: DbJobCardRow[]... }>` | **HIGH** | Double assertion masking query shape drift. |
| `app/(protected)/profile/page.tsx` | 43, 45, 46 | `const [profile, setProfile] = useState<any>(null)` | **HIGH** | React state typed as `any`. |
| `app/admin/jobs/actions.ts` | 63, 223, 259 | `(supabaseAdmin as any).from("job_eligibility_criteria")` | **HIGH** | Admin mutation bypasses DB types. |
| `app/admin/jobs/actions.ts` | 138, 237 | `let eligibilityCriteria: any = [];` / `any[]` | **HIGH** | Form payload and DB insert rows typed `any`. |
| `components/admin/BlogList.tsx` | 30, 35, 40, 70 | `initialBlogs: any[]`, `useState<any[]>()`, `blog: any` | **HIGH** | Entire blog admin list typed `any[]`. |
| `components/admin/TiptapEditor.tsx` | 32 | `const Toolbar = ({ editor }: { editor: any })` | **MEDIUM** | Uses `any` instead of `@tiptap/react` `Editor`. |
| `app/(public)/[stateSlug]/page.tsx` | 148, 153 | `(nearestJob as any).last_date`, `(nearestJob as any).title` | **MEDIUM** | Unnecessary `as any` assertion on object property. |
| `types/profile.ts` | 29, 30, 37, 43, 50, 53, 60, 61, 64 | `profile: any`, `onSuccess: (updatedProfile: any) => void` | **HIGH** | Modal prop interfaces accept `any`. |
| `lib/logger.ts` | 29, 35, 48, 92, 114 | `input: unknown`, `logError(error: unknown)` | **ACCEPTABLE** | Correct error boundary and type-safe logging handling. |

---

# 3. Untyped Callback Parameters Audit

Search for callback parameters that implicitly or explicitly have type `any`:

```text
File:
app/onboarding/finish/page.tsx
Lines: 60, 88, 89

Current Code:
const jobIds = (matchedRows as any[]).map((r: any) => r.id);
(matchedRows as any[]).forEach((r: any) => {
  const details = detailedJobs?.find((j) => j.id === r.id);
  ...
});

Classification:
High

Why it is a problem:
`r` is typed as `any`. Properties `r.id`, `r.total_relevance_score`, `r.role_name`, and `r.job_origin` are accessed without type checks or auto-completion. `j` in `.find()` is typed implicitly from `detailedJobs`, which is fine, but `r` breaks safety.

Recommended Fix:
Define `type EligibleJobRpcRow = Database["public"]["Functions"]["get_eligible_jobs_mvp"]["Returns"][number]` (or explicit type) and avoid `as any[]`.
```

```text
File:
app/(protected)/profile/page.tsx
Line: 162

Current Code:
qualsRes.data.map((q: any) => ({
  id: crypto.randomUUID(),
  levelId: String(q.qualification_level_id),
  degreeId: String(q.degree_id),
  specializationId: q.specialization_id ? String(q.specialization_id) : "",
}))

Classification:
High

Why it is a problem:
`q` is explicitly typed as `any` because `qualsRes.data` came from an untyped Supabase client (`createClient()`).

Recommended Fix:
Type `supabase` client with `<Database>`. `qualsRes.data` will infer `Tables<"user_qualifications">[]`, allowing `(q)` to be automatically typed by TypeScript inference without `(q: any)`.
```

```text
File:
components/admin/CreateJobForm/EligibilityCriteriaSection.tsx
Lines: 88, 91

Current Code:
const mapped = parsed.map((g: any) => ({
  ...
  requirements: (g.requirements || []).map((r: any) => ({ ... }))
}));

Classification:
Medium

Why it is a problem:
`g` and `r` are typed as `any` during form state hydration.

Recommended Fix:
Type with `z.infer<typeof EligibilityGroupSchema>`.
```

---

# 4. Database Types vs Application Types Audit

## A. Database Types (Schema Drift & Manual Duplication)

Developers have manually duplicated database row definitions in `types/job.ts`, `types/db.ts`, and `types/onboarding.ts` instead of referencing generated Supabase types.

### Schema Drift Examples

1. **`types/job.ts` — `JobEligibilityCriteria`**
   - Manually typed interface that replicates `Database["public"]["Tables"]["job_eligibility_criteria"]["Row"]`.

2. **`types/job.ts` & `types/db.ts` — `ReelJob` & `DbReelJobRow`**
   - Contains fictional fields: `company`, `location`, `url`. The Postgres `jobs` table does NOT have `company`, `location`, or `url` columns (`department_id`, `state_id`, `apply_url` are used instead).

3. **`lib/jobs/mappers.ts` — `mapJobDetails` & `mapJobToDb` (Fatal Build Error)**
   - `mapJobDetails` accesses `data.min_qualification`, `data.state`, `data.sub_category` on `DbJobDetails`.
   - `mapJobToDb` returns `Omit<DbJobInsert, "id">` which is missing `min_qualification`, `min_qualification_rank`, `state`, `sub_category`.
   - **Root Cause:** The database schema evolved to remove legacy columns (`min_qualification`, `state`, `sub_category`) from the `jobs` table in favor of normalized relational tables (`job_eligibility_criteria`, `states`, `departments`). `database.types.ts` was updated, but `types/db.ts`, `types/job.ts`, and `lib/jobs/mappers.ts` were NOT updated!

---

## B. Insert Types Audit

- **`app/admin/jobs/actions.ts` & `new/manual/actions.ts`**:
  `criteriaInsertRows` is initialized as `const criteriaInsertRows: any[] = []` before inserting into `job_eligibility_criteria`. Should use `Database["public"]["Tables"]["job_eligibility_criteria"]["Insert"][]`.
- **`app/(public)/feedback/actions.ts`**:
  Inserts feedback using `(supabase.from as any)("feedback_submissions").insert(...)` bypassing `Tables<"feedback_submissions">["Insert"]`.

---

## C. Update Types Audit

- **`app/admin/jobs/actions.ts` (`updateJobPosting`)**:
  Performs `supabaseAdmin.from("jobs").update(updatableJobData)` where `updatableJobData` is produced by destructuring `mapJobToDb(...)`. Because `mapJobToDb` has type errors, `update` lacks strong type checking against `Tables<"jobs">["Update"]`.

---

## D. Application / Transformation Types Audit

Transformed domain models exist for UI display (e.g., `JobCardProps`, `JobDetails`, `FinishJobCard`, `BlogCardProps`). These are valid application types, but their mapper functions currently accept `any` instead of strict source database types.

---

# 5. Object and Data Structure Typing Audit

Found multiple instances where objects or arrays are initialized as untyped containers:

```ts
// app/admin/jobs/actions.ts
let eligibilityCriteria: any = []; // Should be EligibilityCriteriaInput[]
const criteriaInsertRows: any[] = []; // Should be Tables<"job_eligibility_criteria">["Insert"][]

// components/admin/BlogList.tsx
const [blogsList, setBlogsList] = useState<any[]>(initialBlogs); // Should be BlogCardProps[]
const [blogToDelete, setBlogToDelete] = useState<any | null>(null); // Should be BlogCardProps | null

// app/(protected)/profile/page.tsx
const [profile, setProfile] = useState<any>(null); // Should be Tables<"profiles"> | null
const [experience, setExperience] = useState<any>(null); // Should be Tables<"user_experiences"> | null
const [preferences, setPreferences] = useState<any>(null); // Should be Tables<"user_preferences"> | null

// components/admin/CreateJobForm/CreateJobForm.tsx
initialValues?: any; // Should be Partial<JobFormValues>
```

---

# 6. Dangerous Type Assertions Audit

```text
File:
lib/jobs/job-detail.ts
Line: 44

Code:
const mapped = mapJobDetails(data as unknown as Parameters<typeof mapJobDetails>[0]);

Classification:
Unsafe Assertion / Critical

Why it is a problem:
Forces `data` (returned by Supabase query) to fit `DbJobDetails`. Because `DbJobDetails` references legacy non-existent columns (`min_qualification`, `state`, `sub_category`), this assertion masks runtime `undefined` values.

Recommended Fix:
Update `DbJobDetails` to match current query output and remove double assertion.
```

```text
File:
lib/jobs/queryJobs.ts
Lines: 210, 252

Code:
await (query as unknown as PromiseLike<{ data: DbJobCardRow[] | null; error: any; }>);

Classification:
Unsafe Assertion / High

Why it is a problem:
Bypasses Supabase Postgrest query builder return type.

Recommended Fix:
Use `QueryData<typeof query>` for automatic return type inference.
```

```text
File:
lib/jobs/saved-jobs.ts & app/(protected)/jobs-for-you/page.tsx
Lines: 34 (saved-jobs), 170 (jobs-for-you)

Code:
.overrideTypes<DbSavedJobRow[]>() / .overrideTypes<DbJobCardRow[]>()

Classification:
Unsafe Assertion / Medium

Why it is a problem:
Overrides Supabase type inference. If joined columns in `.select(...)` change, TypeScript won't catch discrepancies.
```

---

# 7. API and External Data Typing Audit

- **Server Actions (`actions.ts`)**: Server actions extract form fields using `formData.get("key") as string`. Zod schemas (`JobPostingSchema`, `EligibilityCriteriaSchema`) ARE used for job creation and update validation (Good practice!).
- **JSON Parsing**: Raw `JSON.parse(eligibilityCriteriaJson)` is used, but correctly validated with `EligibilityCriteriaSchema.safeParse(...)`.
- **`parseJsonSafe` Helper**: Used for URLs (`apply_url`, `noticeLinks`), but returns `any`. Should return `unknown` and be validated with Zod (`AdvertisementsUrlSchema`).

---

# 8. Null and Undefined Handling Audit

1. **Falsy Checks Masking Null vs String Numbers**:
   - `app/admin/jobs/edit/[id]/page.tsx` line 81: `degree_id: row.degree_id ? String(row.degree_id) : ""`
   - `app/onboarding/qualification/QualificationForm.tsx` line 202: `degreeId: q.degree_id ? String(q.degree_id) : ""`
   - `components/admin/CreateJobForm/EligibilityCriteriaSection.tsx` line 96: `degree_id: r.degree_id ? String(r.degree_id) : ""`
   - **Risk**: If an ID or numeric field is `0`, truthiness `0 ? ...` evaluates to `false`, converting valid ID `0` to empty string `""`.
   - **Fix**: Use explicit nullish checks: `degree_id: row.degree_id != null ? String(row.degree_id) : ""` or `String(row.degree_id ?? "")`.

2. **Default fallback evaluation**:
   - `app/admin/jobs/actions.ts` line 252: `exp_years_required: req.exp_years_required || 0`. Safe for numbers, but `req.exp_years_required ?? 0` is cleaner.

---

# 9. Supabase Type Architecture Audit

### Current Architecture

```text
types/
  database.types.ts  <-- Active generated types (1050 lines)
  supabase.ts        <-- Stale unused duplicate (1024 lines) [DELETE]
  db.ts              <-- Manual helper types with schema drift
  job.ts             <-- Mixed UI props, Zod types, and manual DB duplicates

lib/
  supabase/
    client.ts        <-- UNTYPED createBrowserClient()
    server.ts        <-- Typed createServerClient<Database>()
    admin.ts         <-- UNTYPED createClient()
    public-server.ts <-- Typed createClient<Database>()
    service.ts       <-- Typed createClient<Database>()
```

### Recommended Architecture

```text
types/
  database.types.ts  <-- Single source of truth (generated via Supabase CLI)
  db.ts              <-- Database utility types derived directly via Tables<T>, TablesInsert<T>, TablesUpdate<T>, QueryData<T>

lib/
  supabase/
    client.ts        <-- export const createClient = () => createBrowserClient<Database>(...)
    server.ts        <-- export const createServerSupabaseClient = () => createServerClient<Database>(...)
    admin.ts         <-- export const supabaseAdmin = createClient<Database>(...)
    public-server.ts <-- export const createPublicServerClient = () => createClient<Database>(...)
    service.ts       <-- export const createServiceClient = () => createClient<Database>(...)
```

---

# 10. Duplicate and Inconsistent Types

| Type 1 | Type 2 | Status / Finding | Recommendation |
| :--- | :--- | :--- | :--- |
| `types/database.types.ts` | `types/supabase.ts` | **Duplicate File** (`types/supabase.ts` is stale & unused). | Delete `types/supabase.ts`. |
| `DbJob` (`types/db.ts`) | `JobDetails` (`types/job.ts`) | **Inconsistent** (`DbJob` is raw DB row, `JobDetails` is transformed UI model). | Keep both, but derive `DbJob` strictly from `Tables<"jobs">`. |
| `JobEligibilityCriteria` (`types/job.ts`) | `Tables<"job_eligibility_criteria">` | **Duplicate** (`JobEligibilityCriteria` is manually written). | Replace with `Tables<"job_eligibility_criteria">`. |
| `LevelObj` (`types/profile.ts`) | `MasterLevel` (`types/onboarding.ts`) | **Duplicate** (Both defined `{ id: number; name: string }`). | Consolidate into `Tables<"master_qualification_levels">`. |

---

# 11. TypeScript Configuration Audit

### `tsconfig.json` Settings

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "moduleResolution": "node"
  }
}
```

- **Strict Mode Status:** `"strict": true` is enabled in `tsconfig.json`.
- **Build Errors Status:** `npx tsc --noEmit` fails with 4 compilation errors in `lib/jobs/mappers.ts`.
- **Next.js Config (`next.config.js`):** Does NOT explicitly set `ignoreBuildErrors: true`, meaning standard `next build` will fail until mapper errors are resolved.

---

# 12. Type Safety Red Flags Summary

## Critical Architecture Problems
1. **Fatal Build Failure**: `npx tsc --noEmit` fails due to schema drift in `lib/jobs/mappers.ts`.
2. **Untyped Browser Supabase Client**: `lib/supabase/client.ts` omits `<Database>`, causing 100% of client-side queries to return `any`.
3. **Untyped Admin Supabase Client**: `lib/supabase/admin.ts` omits `<Database>`, forcing `(supabaseAdmin as any)` in server actions.
4. **Stale Duplicate Type File**: `types/supabase.ts` is abandoned.

## Database / Supabase Problems
1. `(supabase as any)` used in `lib/jobs/master.ts` (6 functions), `app/(public)/feedback/actions.ts`, `app/admin/feedback/page.tsx`, `lib/jobs/queryJobs.ts`, `app/onboarding/finish/page.tsx`.
2. `as unknown as PromiseLike` double assertions in `lib/jobs/queryJobs.ts` and `lib/jobs/job-detail.ts`.
3. Fictional column definitions (`company`, `location`, `url`) in `ReelJob` and `DbReelJobRow`.

## Application Type Problems
1. Extensive `any` usage in `ProfilePage` (`useState<any>`), `BlogList` (`any[]`), `types/profile.ts` (modal props `profile: any`).
2. Transformed objects typed with `any` in mapping functions (`mapToBlog(blog: any)`).

## Callback and Inference Problems
1. Implicitly/explicitly `any` callback parameters in `app/onboarding/finish/page.tsx` (`map((r: any)`), `app/(protected)/profile/page.tsx` (`map((q: any)`).

## Null Safety Problems
1. Truthiness checks `row.degree_id ? String(row.degree_id) : ""` masking `null` vs `0`.

---

# 13. Prioritized Migration Plan

### Phase 1 — Critical Foundation (Risk: Low, Order: 1)
- Delete dead file `types/supabase.ts`.
- Update `lib/supabase/client.ts`, `lib/supabase/admin.ts`, `middleware.ts` to include `<Database>`.
- Fix the 4 compilation errors in `lib/jobs/mappers.ts` by updating `DbJobDetails` and `mapJobToDb` to match `types/database.types.ts`.
- Verify clean `npx tsc --noEmit` build.

### Phase 2 — Supabase & Database Query Safety (Risk: Medium, Order: 2)
- Remove `(supabase as any)` from `lib/jobs/master.ts` (6 functions).
- Remove `(supabase.from as any)` from `app/(public)/feedback/actions.ts` and `app/admin/feedback/page.tsx`.
- Refactor `lib/jobs/queryJobs.ts` and `lib/jobs/job-detail.ts` to use Supabase `QueryData` helper types instead of `as unknown as PromiseLike`.
- Regenerate Supabase types if `get_eligible_jobs_mvp` RPC is missing from `Database["public"]["Functions"]`.

### Phase 3 — Component & State Type Safety (Risk: Low, Order: 3)
- Update `app/(protected)/profile/page.tsx` states (`profile`, `experience`, `preferences`) to use `Tables<"profiles"> | null`, etc.
- Update `types/profile.ts` modal prop types to replace `profile: any`.
- Update `components/admin/BlogList.tsx` and `BlogForm.tsx` to use `BlogCardProps` / `Blog` instead of `any[]`.
- Type `TiptapEditor.tsx` toolbar parameter with `Editor` from `@tiptap/react`.

### Phase 4 — Null Safety & Form Validation (Risk: Low, Order: 4)
- Replace truthiness checks (`degree_id ? String(...) : ""`) with nullish checks (`degree_id != null ? String(...) : ""`).
- Replace raw `parseJsonSafe(...) as any` with Zod schema validation.

### Phase 5 — Type Consolidation & Cleanup (Risk: Low, Order: 5)
- Consolidate duplicate master types (`LevelObj`, `MasterLevel`) into `Tables<"master_qualification_levels">`.
- Remove fictional fields (`company`, `location`, `url`) from `ReelJob`.

---

# 14. Final Audit Score & Risk Assessment

| Category | Score / 10 | Summary Note |
| :--- | :---: | :--- |
| **Supabase Type Safety** | **3 / 10** | Client and Admin clients untyped; widespread `(supabase as any)` usage. |
| **Database Type Architecture** | **4 / 10** | Active generated types exist, but stale duplicate file exists & manual types drifted from schema. |
| **TypeScript Strictness** | **5 / 10** | `"strict": true` set in `tsconfig.json`, but `tsc --noEmit` currently fails with 4 errors. |
| **Application Type Safety** | **4 / 10** | High reliance on `any`, `any[]`, and `useState<any>` in core pages. |
| **Null Safety** | **6 / 10** | Some good `!= null` checks, but several truthiness checks on numeric IDs. |
| **API / External Data Safety** | **7 / 10** | Good use of Zod schemas in job forms, but JSON helpers return `any`. |
| **Overall Type Safety** | **4.8 / 10** | **POOR** |

### Current Risk Level
**HIGH**

### Technical Debt Assessment
The type safety issues in this codebase are **widespread and architectural**. They stem from a historical schema migration where database tables were restructured, but application interfaces and mappers were not updated accordingly. To bypass compiler errors, developers introduced `(supabase as any)` and `as unknown as` double assertions. Restoring type safety does NOT require rewriting the application, but requires executing the 5-phase migration plan outlined above.
