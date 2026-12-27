# DentalVis 2.0 — Phase B4 Technical Design Document
## Database Integration Architecture & Implementation Blueprint

**Architecture Baseline:** v1.9.1 (Frozen)  
**Document Status:** DRAFT — ARCHITECTURAL BLUEPRINT ONLY (Strictly No Code Implementation)  
**Creation Date:** 2026-11-23  
**Target Execution:** Phase B4 (Subphases B4.3 through B4.7)  

---

## 1. Architecture Overview

### 1.1 Objective & Guiding Principles
The purpose of Phase B4 is to connect the existing Next.js App Router frontend (`apps/web`) to the populated local PostgreSQL database (`dentalvis-postgres-dev`) through the repository pattern established in Phase B2 (`IProcedureRepository`).

This technical design enforces five non-negotiable architectural invariants:
1. **Zero Disruption to Live Site:** The existing public website continues serving the canonical static catalogue by default until an explicit, authorized cutover is granted.
2. **Strict Server-Only Boundary:** `@dentalvis/database` and Prisma Client 6 are strictly confined to the server runtime. Zero database connection logic, credentials, or Node.js internal modules will leak into client-side JavaScript bundles.
3. **Fail-Closed Clinical Governance:** Seeded procedures currently reside in `DRAFT` status with 0 clinical approvals. The database repository's published-only filter is inviolable: draft content will **never** be exposed through public routes or treated as approved.
4. **No Silent Fallback Anti-Pattern:** In database provider mode, database errors or timeouts will **never** silently fall back to static data. A database failure must fail closed with clean, user-safe error boundaries.
5. **Strict Bilingual Separation:** English (`en`) and Tamil (`ta`) translations remain independently stored and evaluated. No language fallback or substitution is permitted.

### 1.2 System Architecture Diagram

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                            NEXT.JS APP ROUTER                               │
│                                (apps/web)                                   │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ Server Components (RSC):             │ Client Components ('use client'):    │
│ - app/explore/page.tsx (refactored)  │ - app/explore/CategoryClientView.tsx │
│ - app/explore/[category]/page.tsx    │ - app/procedures/[slug]/ClientView   │
│ - app/procedures/[slug]/page.tsx     │ - app/home/page.tsx, emergency, etc. │
└──────────────────┬───────────────────┴──────────────────┬───────────────────┘
                   │                                      │
                   │ (Calls async repository)             │ (Receives serializable
                   │                                      │  DTOs as props)
                   ▼                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    SERVER-ONLY REPOSITORY PROVIDER                          │
│               (apps/web/src/server/procedureRepository.ts)                 │
│                                                                             │
│  import 'server-only';                                                      │
│  Checks: process.env.DENTALVIS_PROCEDURE_PROVIDER                           │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ Default ('static' or unset):         │ Explicitly Configured ('database'):  │
│ -> getStaticProcedureRepository()    │ -> getDatabaseProcedureRepository()  │
└──────────────────┬───────────────────┴──────────────────┬───────────────────┘
                   │                                      │
                   ▼                                      ▼
┌──────────────────────────────────────┐ ┌────────────────────────────────────┐
│      @dentalvis/common               │ │       @dentalvis/database          │
│                                      │ │                                    │
│ - StaticProcedureRepository          │ │ - DatabaseProcedureRepository      │
│ - Authoritative in-memory catalogue  │ │ - Prisma singleton (global)        │
│ - 4 baseline published procedures    │ │ - Published-only filter (fail-     │
│   (root-canal, crowns, scaling,      │ │   closed: APPROVED revision req.)  │
│    single-implant)                   │ │ - Sanitized error mapping          │
└──────────────────────────────────────┘ └─────────────────┬──────────────────┘
                                                           │ (Port 5432)
                                                           ▼
                                         ┌────────────────────────────────────┐
                                         │ PostgreSQL 16 (dentalvis_dev)      │
                                         │ - 48 Procedures (All DRAFT)        │
                                         │ - 15 Departments / 6 Categories    │
                                         │ - 96 Translations / 96 Revisions   │
                                         │ - 0 Clinical Approvals             │
                                         └────────────────────────────────────┘
```

---

## 2. Server-Only Repository Provider Design

### 2.1 Proposed File Path & Structure
To guarantee server-side isolation, a dedicated server module will be introduced in `apps/web`:
- **File:** `apps/web/src/server/procedureRepository.ts`
- **Enforcement:** The first line of the file must be `import 'server-only';`. Any accidental import into a Client Component (`'use client'`) will cause Next.js / Turbopack compilation to abort with an immediate build-time error.

### 2.2 Provider Module Blueprint
```ts
// apps/web/src/server/procedureRepository.ts
// DentalVis 2.0 — Server-Only Procedure Repository Provider
// Architecture Baseline v1.9.1 — Phase B4.3

import 'server-only';
import { IProcedureRepository } from '@dentalvis/common';
import { getProcedureRepository as getStaticRepository } from '@dentalvis/common';
import { DatabaseProcedureRepository, prisma } from '@dentalvis/database';

export type ProcedureProviderType = 'static' | 'database';

/**
 * Validates and resolves the active procedure repository provider.
 * DEFAULT: 'static' (fail-safe for public stability).
 */
export function resolveProcedureProvider(): ProcedureProviderType {
  const providerEnv = process.env.DENTALVIS_PROCEDURE_PROVIDER?.trim().toLowerCase();

  if (!providerEnv || providerEnv === 'static') {
    return 'static';
  }

  if (providerEnv === 'database') {
    return 'database';
  }

  // Fail-Safe: Log invalid configuration in server logs and safely default to static
  console.warn(
    `[DentalVis Server] Invalid DENTALVIS_PROCEDURE_PROVIDER="${providerEnv}". Defaulting safely to "static".`
  );
  return 'static';
}

// Module-level singletons to avoid repeated instantiation
let databaseRepoInstance: DatabaseProcedureRepository | null = null;

/**
 * Server-only factory providing access to the authoritative procedure repository.
 */
export function getProcedureRepository(): IProcedureRepository {
  const provider = resolveProcedureProvider();

  if (provider === 'database') {
    if (!databaseRepoInstance) {
      databaseRepoInstance = new DatabaseProcedureRepository(prisma);
    }
    return databaseRepoInstance;
  }

  // Fallback / Default: Static in-memory catalogue
  return getStaticRepository();
}
```

### 2.3 Responsibilities & Boundaries
1. **No Duplicated Business Logic:** The provider does not re-implement queries; it delegates directly to `StaticProcedureRepository` or `DatabaseProcedureRepository`.
2. **Lifecycle Management:** Reuses the existing `prisma` instance from `@dentalvis/database`, preventing connection pool starvation during Next.js hot-reloads.
3. **No Secret Leakage:** Database credentials (`DATABASE_URL`, `POSTGRES_PASSWORD`) never touch client code or API responses.

---

## 3. Repository Provider Selection Configuration

### 3.1 Environment Control Specification
Repository selection will be governed by an explicit environment variable:
`DENTALVIS_PROCEDURE_PROVIDER=static|database`

| Configuration Value | Resolved Provider | Website Behaviour |
| :--- | :--- | :--- |
| *(unset / undefined)* | **`static`** | Exposes the 4 baseline published procedures (Default). |
| `static` | **`static`** | Exposes the 4 baseline published procedures. |
| `database` | **`database`** | Exposes procedures from PostgreSQL that satisfy the publication filter. |
| *(invalid, e.g. "db", "mongo")*| **`static`** | Warns on server console; defaults safely to `static`. |

### 3.2 Security & Determinism Rules
- **No Automatic Fallback:** If `DENTALVIS_PROCEDURE_PROVIDER=database` is configured, queries execute against PostgreSQL. If the database is offline or query execution fails, the repository throws `DatabaseConnectionError`. It will **never** silently fall back to `static` data.
- **Production Guardrail:** In production (`NODE_ENV === 'production'`), if `DENTALVIS_PROCEDURE_PROVIDER` is not explicitly declared as `database`, it defaults strictly to `static`.
- **Environment Integrity:** No modifications to `.env` or `.env.example` are made during design phases. The variable will be explicitly supplied in testing commands or deployment environment manifests.

---

## 4. Public Publication Boundary & Governance Safety

### 4.1 Catalogue Disparity Analysis
The current data states between the two systems are fundamentally different:

| Feature / Metric | Static Catalogue (`@dentalvis/common`) | Database Catalogue (`dentalvis-postgres-dev`) |
| :--- | :--- | :--- |
| **Total Procedures** | 48 canonical procedures defined | 48 procedures persisted |
| **Published Content** | **4 procedures published** (`root-canal-treatment`, `dental-crowns`, `deep-cleaning-scaling`, `single-dental-implant`) | **0 procedures published** |
| **Draft Content** | 44 draft procedures | 48 draft procedures |
| **Clinical Approvals** | Mock approved revisions for 4 baseline procedures | **0 clinical approvals** (Strict Governance Invariant) |

### 4.2 Publication Enforcement Invariant
The database repository's publication filter ([DatabaseProcedureRepository.ts#L38-L62](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/packages/database/src/repository/DatabaseProcedureRepository.ts#L38-L62)) mandates:
1. `isArchived: false`
2. English translation `currentStatus === 'PUBLISHED'` and `publishedRevisionId !== null`
3. Linked `publishedRevision` must possess at least one approval with `decision === 'APPROVED'` and `isRevoked === false`.

### 4.3 Public Website Impact in Database Mode
- **Expected Outcome:** When `DENTALVIS_PROCEDURE_PROVIDER=database`, `getVisibleProcedures()` returns `[]` (empty list) and `getVisibleProcedureBySlug()` returns `undefined` (404).
- **Clinical Governance Requirement:** This empty state is **correct, safe, and expected**. It proves that unapproved draft dental procedures cannot be viewed by the public.
- **Controlled Transition:** The static repository must remain the active default provider until clinical approvals are formally introduced or mock approvals are created during a dedicated, authorized testing subphase.

---

## 5. Server Component Integration Strategy

### 5.1 Route Refactoring Plan
The Next.js App Router routes will be refactored to consume the server repository asynchronously:

#### Route 1: Explore Page (`apps/web/src/app/explore/page.tsx`)
- **Current State:** Client Component (`'use client'`). Directly imports `CANONICAL_DEPARTMENTS` and executes synchronous functions `getVisibleProcedures()` and `getVisibleProceduresByDepartment()`.
- **Refactored Architecture:** Convert `app/explore/page.tsx` into an async **Server Component (RSC)**.
  - Server fetch:
    ```ts
    const repository = getProcedureRepository();
    const visibleProcedures = await repository.getVisibleProcedures();
    ```
  - Precomputes department counts on the server.
  - Passes pre-computed data and serializable DTOs to interactive Client Components (e.g. `ExploreClientView.tsx`).

#### Route 2: Explore Department & Category Page (`apps/web/src/app/explore/[category]/page.tsx`)
- **Current State:** Async Server Component. However, it calls static functions synchronously: `getDepartmentBySlugOrCode(slug)`, `getVisibleProceduresByDepartment()`, and filters `getVisibleProcedures()`.
- **Refactored Architecture:** Await asynchronous repository methods:
  ```ts
  const repository = getProcedureRepository();
  const department = await repository.getDepartmentBySlugOrCode(slug);
  if (department) {
    const relatedProcedures = await repository.getVisibleProceduresByDepartment(department.code);
    return <DepartmentOrCategoryClientView itemType="department" department={department} relatedProcedures={relatedProcedures} />;
  }
  const category = await repository.getExploreCategoryBySlug(slug);
  if (category) {
    const visibleProcedures = await repository.getVisibleProcedures();
    const relatedProcedures = visibleProcedures.filter((p) => p.exploreCategorySlugs.includes(category.slug));
    return <DepartmentOrCategoryClientView itemType="category" category={category} relatedProcedures={relatedProcedures} />;
  }
  notFound();
  ```

#### Route 3: Procedure Detail Page (`apps/web/src/app/procedures/[slug]/page.tsx`)
- **Current State:** Async Server Component. Calls synchronous `getVisibleProcedureBySlug(slug)` and `getVisibleProcedures()`.
- **Refactored Architecture:**
  ```ts
  const repository = getProcedureRepository();
  const procedure = await repository.getVisibleProcedureBySlug(slug);
  if (!procedure) {
    notFound();
  }
  const allVisible = await repository.getVisibleProcedures();
  const relatedProcedures = allVisible.filter((p) => p.id !== procedure.id).slice(0, 3);
  return <ProcedureDetailClientView procedure={procedure} relatedProcedures={relatedProcedures} />;
  ```

### 5.2 Static Parameter Generation (`generateStaticParams`)
In `apps/web/src/app/procedures/[slug]/page.tsx`:
```ts
export async function generateStaticParams() {
  const repository = getProcedureRepository();
  const publishedProcedures = await repository.getVisibleProcedures();
  return publishedProcedures.map((p) => ({
    slug: p.slug,
  }));
}
```
- In static mode, returns the 4 published slugs (`root-canal-treatment`, etc.).
- In database mode (while 0 are approved), returns `[]`. Combined with Next.js dynamic rendering (`dynamicParams = true`), requests to unapproved slugs invoke `notFound()` cleanly without build errors.

---

## 6. Explore Page Architecture & Clinical Taxonomy

### 6.1 Clinical Department Hierarchy Preservation
- The 15 canonical clinical dental specialties (`ENDO`, `PROS`, `PERIO`, `OMFS`, `PEDO`, `ORTH`, etc.) remain the primary architectural taxonomy.
- The Explore page grid will continue rendering all 15 clinical departments.
- In database mode, procedure counts per department are derived asynchronously from the repository:
  ```ts
  const departmentCounts: Record<string, number> = {};
  for (const dept of CANONICAL_DEPARTMENTS) {
    const procs = await repository.getVisibleProceduresByDepartment(dept.code);
    departmentCounts[dept.code] = procs.length;
  }
  ```
- Visual styling (mint, powder blue, liquid glass specular rim) and Lucide icon mappings remain completely unchanged.

---

## 7. Procedure Detail Architecture & 3D Integration

### 7.1 DTO Ingestion
`ProcedureDetailClientView` receives `procedure: ProcedureDetail` as a serializable prop. The database mapper `mapProcedureToDetail` produces an object identical in shape to static `ProcedureDetail`:
- `id`, `slug`, `code`
- `titleEn`, `titleTa`, `summaryEn`, `summaryTa`
- `overviewHtmlEn`, `overviewHtmlTa`
- `durationMinutes`, `anesthesiaType`, `governanceTier`
- `primaryDepartmentName`, `primaryDepartmentCode`, `secondaryDepartmentCodes`
- `coverImage` (url, altEn, altTa, caption)

### 7.2 3D Canvas Compatibility
- The 3D scene configuration registry (`apps/web/src/components/3d/procedure3DRegistry.ts`) resolves configurations by `procedure.slug`.
- Because all 48 database slugs match `CANONICAL_PROCEDURES` slugs 1:1, the 3D anatomical model (upper/lower jaw, individual tooth models, interactive hotspots, and camera pivots) loads identically without changes to 3D components.

---

## 8. Bilingual Integration (English / Tamil)

### 8.1 Independence & Non-Substitution
- Database DTOs carry `titleEn` and `titleTa`, `summaryEn` and `summaryTa`, `overviewHtmlEn` and `overviewHtmlTa`.
- If a Tamil revision is missing or unapproved, `titleTa` and `summaryTa` are empty strings (`''`).
- Under **no circumstances** will English content be copied into Tamil fields.
- The client-side UI checks:
  ```tsx
  const title = isTamil && procedure.titleTa ? procedure.titleTa : procedure.titleEn;
  ```
  If Tamil is explicitly empty, the UI displays a clean localized notice (*"தமிழ் விளக்கம் விரைவில் சேர்க்கப்படும்"* / *"Tamil clinical guide in preparation"*), avoiding confusing English fallback.

### 8.2 Client-Side Language Context
- `LanguageContext` maintains user preference (`en` or `ta`) in `localStorage`.
- Language switching happens purely on the client side without triggering server page reloads, because both language strings are embedded in the initial page payload.

---

## 9. Static Catalogue Compatibility & Legacy Metadata

### 9.1 Compatibility Verification Matrix

| Domain Feature | Static Implementation | Database Implementation | Compatibility Strategy |
| :--- | :--- | :--- | :--- |
| **Procedure Slugs** | 48 slugs | 48 identical slugs | 100% Compatible |
| **Department Codes** | 15 codes (`COSM`..`TMJD`) | 15 identical codes | 100% Compatible |
| **Explore Categories** | 6 canonical slugs | 6 identical slugs | 100% Compatible |
| **Legacy Category Tags** | E.g. `emergency`, `pediatric` | Stored in `snapshotData` | `exploreCategorySlugs` carries canonical slugs only; legacy tags preserved in JSON snapshotData |
| **3D Anatomical Configs** | 56 configs keyed by slug | Keyed by slug | 100% Compatible |
| **Secondary Departments**| Array of strings | Array of strings | 100% Compatible |

---

## 10. Failure & Empty-State Design

### 10.1 Failure Scenarios & Behavioral Matrix

| Failure Condition | Repository Behaviour | UI / Route Response | User-Facing Display |
| :--- | :--- | :--- | :--- |
| **PostgreSQL Unreachable** | Throws `DatabaseConnectionError` | Catches in Server Component or Next.js `error.tsx` | Clean liquid-glass alert: *"Service Temporarily Unavailable. Our clinical catalogue is updating. Please try again shortly."* (Zero raw SQL/Prisma details). |
| **Connection Timeout** | Throws `DatabaseConnectionError` | Catches in Server Component or Next.js `error.tsx` | Clean service alert. Zero fallback to static. |
| **Unpublished Procedure (Slug lookup)** | Returns `undefined` | Server Component calls `notFound()` | Renders standard Next.js `not-found.tsx` (404). |
| **Non-Existent Procedure Slug** | Returns `undefined` | Server Component calls `notFound()` | Renders standard Next.js `not-found.tsx` (404). |
| **Empty Published Catalogue (Database Mode)** | Returns `[]` | Renders page layout with Empty State | *"Clinical content is currently undergoing governance review. Published visual guides will appear here shortly."* |
| **Invalid Provider Config** | Server warns; falls back to `static` | Renders static catalogue | Normal static catalogue display. |

---

## 11. Caching & Rendering Strategy

### 11.1 Dynamic vs. Static Rendering
- **Server Components:** Default to Next.js dynamic rendering in development to reflect immediate database state.
- **Request Deduplication:** Next.js automatically dedupes concurrent `fetch` requests. For direct Prisma calls within a single render pass, repository query calls can be wrapped with React's `cache()`:
  ```ts
  import { cache } from 'react';
  export const getCachedVisibleProcedures = cache(async () => {
    return getProcedureRepository().getVisibleProcedures();
  });
  ```
- **Stale Publication Protection:** Do not introduce aggressive long-term ISR (`revalidate = 86400`) during development or integration testing. Publication status changes must be immediately verifiable.

---

## 12. Phased Implementation Roadmap

```text
  Phase B4.2 (Current)     Phase B4.3               Phase B4.4               Phase B4.5               Phase B4.6
┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐
│  Integration Design  │ │ Server-Side Wiring   │ │ Route Integration    │ │ Testing & Validation │ │ Cutover Readiness    │
│                      │ │                      │ │                      │ │                      │ │                      │
│ - Architecture Doc   │ │ - Add @dentalvis/    │ │ - Refactor Explore   │ │ - Run unit & E2E     │ │ - Governance audit   │
│ - Boundary specs     │ │   database to web    │ │   pages to async RSC │ │   tests              │ │ - Provider switch    │
│ - Failure matrix     │ │ - Create server-only │ │ - Connect repository │ │ - Verify draft       │ │   verification       │
│ - Subphase plan      │ │   provider module    │ │   calls              │ │   invisibility       │ │ - Deployment check   │
│                      │ │ - Smoke test Prisma  │ │ - Preserve static    │ │ - Test fail-closed   │ │                      │
│                      │ │   connection         │ │   default            │ │   error states       │ │                      │
└──────────────────────┘ └──────────────────────┘ └──────────────────────┘ └──────────────────────┘ └──────────────────────┘
```

### Subphase Specifications

#### Phase B4.3 — Server-Side Database Wiring
- **Target:** Connect `@dentalvis/database` to `apps/web` behind a server-only barrier.
- **Files Affected:**
  - `apps/web/package.json` (add `"@dentalvis/database": "workspace:*"`)
  - `apps/web/src/server/procedureRepository.ts` (create server-only provider)
  - `apps/web/src/server/__tests__/procedureRepository.test.ts` (unit tests for provider resolution)
- **Acceptance Criteria:** Provider returns `StaticProcedureRepository` by default; returns `DatabaseProcedureRepository` when `DENTALVIS_PROCEDURE_PROVIDER=database`. Turbo build and typecheck pass cleanly. Zero Prisma symbols in client bundles.

#### Phase B4.4 — Controlled Route Integration
- **Target:** Refactor routes to consume repository asynchronously while maintaining static default.
- **Files Affected:**
  - `apps/web/src/app/explore/page.tsx` (convert to RSC)
  - `apps/web/src/app/explore/ExploreClientView.tsx` (new interactive client component)
  - `apps/web/src/app/explore/[category]/page.tsx` (update to await repository)
  - `apps/web/src/app/procedures/[slug]/page.tsx` (update to await repository)
- **Acceptance Criteria:** In default mode (`static`), all existing routes render identical data and UI. In `database` mode, routes gracefully display empty states without crashing or exposing drafts.

#### Phase B4.5 — Integration Testing & Governance Validation
- **Target:** Rigorous test suite execution verifying published-only filtering, draft invisibility, and error handling.
- **Acceptance Criteria:** Automated integration tests pass for both static and database provider modes. Zero regressions across web and database packages.

#### Phase B4.6 — Cutover Readiness Assessment
- **Target:** Formal audit of clinical approvals and decision on when to transition the primary public provider.

---

## 13. Security & Testing Requirements

### 13.1 Test Matrix for Integration

| Test Category | Description | Target Condition |
| :--- | :--- | :--- |
| **Server-Only Boundary** | Attempt importing `src/server/procedureRepository` into a `'use client'` component. | Must trigger immediate compilation build failure (`server-only`). |
| **Default Provider Resolution**| Call `resolveProcedureProvider()` with unset env. | Must return `'static'`. |
| **Explicit Database Selection**| Call `resolveProcedureProvider()` with `DENTALVIS_PROCEDURE_PROVIDER=database`. | Must return `'database'`. |
| **Invalid Provider Fallback** | Call with `DENTALVIS_PROCEDURE_PROVIDER=invalid`. | Must log server warning and return `'static'`. |
| **Draft Invisibility** | Query `DatabaseProcedureRepository.getVisibleProcedures()`. | Must return `[]` (0 drafts exposed). |
| **Database Failure Handling** | Mock Prisma connection failure in database mode. | Must throw `DatabaseConnectionError`; must NOT return static data. |
| **Bilingual Parity** | Inspect mapped DTO for procedure with missing Tamil. | `titleTa` is `''`; `titleEn` is preserved; no cross-field copying. |
| **3D Registry Compatibility** | Look up 3D configuration using DTO `slug`. | Resolves valid `Procedure3DConfig` for all 48 canonical procedures. |

---

## 14. Risks & Unresolved Architectural Decisions

1. **Empty Catalogue in Database Mode:**
   - *Risk:* Enabling `DENTALVIS_PROCEDURE_PROVIDER=database` immediately results in an empty public website because all 48 seeded procedures are DRAFT.
   - *Mitigation:* The static provider remains the authoritative default until a formal clinical approval or mock-approval testing phase is scheduled.
2. **Explore Page RSC Refactor:**
   - *Risk:* `apps/web/src/app/explore/page.tsx` contains interactive state (`useLanguage`). Converting it to an RSC requires moving interactive elements into a client subcomponent (`ExploreClientView.tsx`).
   - *Mitigation:* Standard Next.js architecture pattern; keeps server data fetching at the route level while preserving interactive glass cards in the client component.
3. **Build-Time Database Dependency:**
   - *Risk:* If `next build` attempts to query the database during `generateStaticParams` when Docker is offline, CI/CD builds could fail.
   - *Mitigation:* In default static mode, `generateStaticParams` queries in-memory data (0 network requests). In database mode, if database is unreachable, `generateStaticParams` can fail gracefully or fallback to dynamic on-demand rendering.

---

## 15. Conclusion & Readiness Recommendation

The technical design provides a comprehensive, fail-closed blueprint for bridging DentalVis Web and PostgreSQL. It isolates database operations to the server, protects clinical governance, guarantees bilingual separation, and keeps the live static website completely intact.

**Recommendation:** Proceed to **Phase B4.3 (Server-Side Database Wiring)** upon user authorization.
