# DentalVis — Phase B4.7: Database Cutover Readiness Assessment

**Architecture Baseline:** v1.9.1 (Frozen)  
**Status:** Evaluation and Blueprint Only (Read-Only)  
**Date:** 2026-11-23  

---

## 1. Executive Summary

Phase B4.7 conducts the formal technical, operational, and clinical governance assessment for transitioning DentalVis public educational content delivery from the static provider (`StaticProcedureRepository`) to the PostgreSQL-backed database provider (`DatabaseProcedureRepository`).

### Core Conclusion & Verdict
- **Technical Architecture Readiness:** **READY (PASS)**. Server-side abstraction (`getProcedureRepository()`), Next.js App Router RSC integration, fail-closed configuration handling, and strict client-bundle boundary isolation are fully verified.
- **Clinical Governance & Publication Readiness:** **NOT READY (BLOCKER)**. All 48 seeded database procedures, 96 translations, and 96 revisions remain in `DRAFT` status with exactly **0 clinical approvals**. Under the publication contract, zero procedures qualify as published.
- **User Experience Impact:** If switched to database mode today, `/explore` and `/explore/[category]` will display empty treatment catalogues, and all procedure detail URLs (`/procedures/[slug]`) will return 404 (Not Found).
- **Official Recommendation:** **`B4.7 ACCEPTED WITH BLOCKERS — CUTOVER NOT RECOMMENDED`**. Retain `DENTALVIS_PROCEDURE_PROVIDER=static` (or unset default) until clinical governance workflows (Phase B5 / Clinical Review Board) formally review and approve the required procedures.

---

## 2. Current Architecture & Route Review

All public routes in `apps/web` have been audited to ensure consistent use of the repository abstraction:

```
                      CURRENT ROUTE DATA ACCESS ARCHITECTURE

      apps/web/src/app/explore/page.tsx (RSC)
      apps/web/src/app/explore/[category]/page.tsx (RSC)
      apps/web/src/app/procedures/[slug]/page.tsx (RSC)
                         │
                         ▼
      apps/web/src/server/procedureRepository.ts ('server-only')
                         │
            ┌────────────┴────────────┐
            │ DENTALVIS_PROCEDURE_    │
            │ PROVIDER resolution     │
            ▼                         ▼
   [ 'static' (Default) ]   [ 'database' (Explicit) ]
            │                         │
            ▼                         ▼
  StaticProcedureRepository  DatabaseProcedureRepository
  (@dentalvis/common)        (@dentalvis/database)
            │                         │
            ▼                         ▼
  In-memory Catalogue       Prisma Client Singleton
  (4 Published Procs)       PostgreSQL (dentalvis_dev)
```

### Route-by-Route Verification

| Route | Component Type | Provider Integration | Direct Prisma / DB Import? | Static Bypass? |
| :--- | :---: | :---: | :---: | :---: |
| `/explore` | RSC (`page.tsx`) | `getProcedureRepository()` | **No** (Strictly forbidden) | **No** |
| `/explore/[category]` | RSC (`page.tsx`) | `getProcedureRepository()` | **No** | **No** |
| `/procedures/[slug]` | RSC (`page.tsx`) | `getProcedureRepository()` | **No** | **No** |
| `/home` | Client Component | N/A (Portal Hub navigation) | **No** | **No** |
| `/symptoms` | Client Component | N/A (Educational symptoms) | **No** | **No** |
| `/emergency` | Client Component | N/A (Triage advice) | **No** | **No** |

---

## 3. Static Dependency Inventory

A comprehensive audit of `@dentalvis/common` imports across `apps/web/src` was conducted:

1. **Required Static UI Taxonomy & DTO Contracts (Retained by Design):**
   - `DepartmentDto`, `ExploreCategory`, `ProcedureDetail`: Shared TypeScript data-transfer interfaces defining the domain shape across package boundaries.
   - `CANONICAL_DEPARTMENTS`: 15 approved dental specialties used in `apps/web/src/app/explore/page.tsx` for fast metadata rendering without database round-trips.
2. **Emergency & Symptom Guidance (Intentionally Outside Procedure Repository):**
   - `apps/web/src/app/emergency/page.tsx` and `apps/web/src/app/symptoms/page.tsx` contain immediate first-aid, pain-triage, and hospital escalation guidance. These do not depend on procedure revision snapshots.
3. **Unintended Procedure-Content Bypasses:**
   - **ZERO**. No route or client component imports static procedure objects directly.

---

## 4. Clinical Publication Readiness Audit

### 4.1 Publication Contract & Invariant Definition
In strict alignment with the Prisma schema and `DatabaseProcedureRepository.buildPublicationFilter()`, a procedure is visible to the public if and only if all of the following conditions are simultaneously met:
1. The `Procedure` is not archived (`isArchived: false`).
2. The English `ProcedureTranslation` has status `currentStatus: 'PUBLISHED'`.
3. The English `ProcedureTranslation` is not archived (`isArchived: false`).
4. The English `ProcedureTranslation` has a valid non-null link to a published revision (`publishedRevisionId: { not: null }`).
5. The linked `ProcedureRevision` has at least one active clinical approval decision (`decision: 'APPROVED'`).
6. The approval decision has not been revoked (`isRevoked: false`).

> [!NOTE]
> `currentStatus` on `ProcedureTranslation` is an enum with values `DRAFT`, `PENDING_APPROVAL`, `APPROVED`, `PUBLISHED`, and `ARCHIVED`. The required publication status is explicitly **`PUBLISHED`** (not merely `APPROVED`), backed by an approved revision with unrevoked clinical sign-off.

### 4.2 Live Database State (PostgreSQL `dentalvis_dev`)
A direct SQL audit of the live database verified the following exact entity counts:

```sql
SELECT 'Department' AS item, count(*) FROM "Department"
UNION ALL SELECT 'ExploreCategory', count(*) FROM "ExploreCategory"
UNION ALL SELECT 'Procedure', count(*) FROM "Procedure"
UNION ALL SELECT 'ProcedureTranslation (DRAFT)', count(*) FROM "ProcedureTranslation" WHERE "currentStatus" = 'DRAFT'
UNION ALL SELECT 'ProcedureTranslation (PUBLISHED)', count(*) FROM "ProcedureTranslation" WHERE "currentStatus" = 'PUBLISHED'
UNION ALL SELECT 'ProcedureTranslation (publishedRevisionId IS NOT NULL)', count(*) FROM "ProcedureTranslation" WHERE "publishedRevisionId" IS NOT NULL
UNION ALL SELECT 'ProcedureRevision (Total)', count(*) FROM "ProcedureRevision"
UNION ALL SELECT 'ProcedureApproval', count(*) FROM "ProcedureApproval"
UNION ALL SELECT 'ProcedureApprovalRevocation', count(*) FROM "ProcedureApprovalRevocation"
UNION ALL SELECT 'User', count(*) FROM "User";
```

**Results:**
- `Department`: 15
- `ExploreCategory`: 6
- `Procedure`: 48
- `ProcedureTranslation (DRAFT)`: 96 (48 English + 48 Tamil)
- `ProcedureTranslation (PUBLISHED)`: **0**
- `ProcedureTranslation (publishedRevisionId IS NOT NULL)`: **0**
- `ProcedureRevision (Total)`: 96
- `ProcedureApproval`: **0**
- `ProcedureApprovalRevocation`: **0**
- `User`: 1 (`system-migration@dentalvis.internal`, Role: `CLINICAL_AUTHOR`)

### 4.3 Clinical Governance Assessment
- **Eligible Procedures:** **0 / 48**.
- **Required Approvals:** In accordance with DentalVis Clinical Governance Policy (Architecture Baseline v1.9.1), Tier 2 (Restorative/Endodontics) and Tier 3 (Surgical/Implantology) procedures require dual sign-off from licensed clinical reviewers with verifiable license numbers and specialty qualifications.
- **Current Approvals Count:** Exactly **0**.
- **Bilingual Review Status:** Neither English nor Tamil translation revisions have undergone formal Clinical Review Board sign-off.
- **Media Assets:** Medical 3D models and clinical photographic assets remain unlinked to approved revisions.
- **Conclusion:** **Technical cutover readiness does NOT imply clinical publication readiness.** Executing a cutover now would produce an entirely empty public procedure catalogue.

---

## 5. Operational Readiness Assessment

### 5.1 Database Hosting & Connection Pooling Architecture
- **Engine:** PostgreSQL 16+.
- **Prisma Client Runtime:** `@dentalvis/database/src/index.ts` instantiates a global PrismaClient singleton.
- **Connection Pooling Requirements (Deployment-Dependent):**
  - **Long-Running Containerized Hosts (e.g., Docker, Kubernetes, AWS ECS, Google Cloud Run with min-instances):** The built-in Prisma connection pool is generally sufficient when appropriately configured with `connection_limit` matching database capacity and service concurrency limits.
  - **Serverless / Ephemeral Execution Hosts (e.g., Vercel, AWS Lambda):** Each function invocation can spin up isolated Node runtimes, risking database connection limit exhaustion under concurrent traffic spikes. For these environments, an external connection pooler (e.g., PgBouncer, Supabase Pooler, AWS RDS Proxy) using transaction-mode pooling is recommended or required, alongside Prisma driver adapters or pooled connection strings.
- **Database Connection Limits:** Current development container allocates default connection maximums. Production configuration must align maximum application instances with PostgreSQL `max_connections`.

### 5.2 Environment Configuration & Secret Handling
- **Authoritative Loading:** Deterministic root `.env` loading established in Phase B3.5.2.
- **Variables:**
  - `DATABASE_URL`: Sensitive connection string (username, password, host, port, DB name). Kept strictly server-side.
  - `DENTALVIS_PROCEDURE_PROVIDER`: Controls repository selection (`static` vs `database`).
- **Secret Protection:** Client bundles generated during `next build` contain **zero** references to `DATABASE_URL`, PostgreSQL drivers, or Prisma engines.

### 5.3 Failure Handling & Fail-Closed Behavior
- **Database Outages:** When PostgreSQL is unreachable, `DatabaseProcedureRepository.executeQuery()` catches the Prisma error and throws a sanitized `DatabaseConnectionError`.
- **Zero Fallback Policy:** The server **never** silently falls back to static catalogue data upon database error. This prevents subtle data split-brain and protects unapproved clinical drafts.
- **Error Presentation:** Next.js Server Components catch unhandled errors via route `error.tsx` boundaries, presenting reassuring patient messaging without leaking SQL statements, connection strings, or internal table schemas.

### 5.4 Performance Latency Assessment
- **Static Provider Performance:** Fast in-memory lookup; previously reported in earlier phases, not independently benchmarked in B4.7.
- **Local Database Provider Performance:** Executes indexed Prisma queries against local PostgreSQL; not formally benchmarked in B4.7.
- **Production Network Latency:** **Unverified** (Dependent on production cloud host location, VPC network hops, and connection pooling latency).
- **Static Site Generation (SSG):** `generateStaticParams()` queries `repository.getVisibleProcedures()`, emitting 4 pre-rendered HTML pages under static mode, and 0 pre-rendered pages under database mode.

---

## 6. Empty Catalogue & User Experience Impact

Because the database currently contains only unapproved draft content, activating `DENTALVIS_PROCEDURE_PROVIDER=database` today produces the following user experience:

1. **`/explore` Treatment Directory:**
   - Displays all 15 clinical department cards (showing `0 Published Guides`).
   - The procedure cards grid collapses into the deliberate Liquid Glass empty state:
     - *English:* "No Published Clinical Guides Available — Clinical content is currently undergoing governance review. Published visual educational guides will appear here once approved."
     - *Tamil:* "வெளியிடப்பட்ட சிகிச்சை வழிகாட்டிகள் இல்லை — மருத்துவ உள்ளடக்கங்கள் தற்போது மதிப்பாய்வில் உள்ளன. அங்கீகரிக்கப்பட்ட சிகிச்சை வழிகாட்டிகள் விரைவில் இங்கு தோன்றும்."
2. **`/explore/[category]` Category Pages:**
   - Renders category hero and empty state notification.
3. **`/procedures/[slug]` Procedure Pages:**
   - All 4 previously published URLs (`root-canal-treatment`, `dental-crowns`, `deep-cleaning-scaling`, `single-dental-implant`) return **404 Not Found**.
4. **UX Assessment:**
   - An immediate cutover would degrade public user experience from a functioning 4-procedure educational pilot to a completely empty catalogue.

---

## 7. Security and Governance Audit

| Security / Governance Gate | Evaluation | Status |
| :--- | :--- | :---: |
| **Server-Only Boundary** | `import 'server-only'` enforced in provider module. | **PASS** |
| **Draft Exposure Prevention** | Database queries filter strictly on English `currentStatus = 'PUBLISHED'` and unrevoked `APPROVED` clinical sign-offs. | **PASS** |
| **Preview Bypass Protection** | No URL query parameter or header allows unauthorized preview of draft procedures. | **PASS** |
| **Credential Leakage** | Next.js production build bundle analysis confirms 0 database credentials in client JS. | **PASS** |
| **Error Sanitization** | Connection failures throw generic `DatabaseConnectionError`; no raw PostgreSQL errors leak. | **PASS** |
| **Admin Route Isolation** | Admin portal remains a separate application (`apps/admin`) with independent authentication. | **PASS** |
| **Database Immutability** | All audit actions executed strictly read-only; 0 writes, 0 schema changes. | **PASS** |

---

## 8. Deployment and Documented Rollback Strategy

### Step-by-Step Production Cutover Procedure (Future)

```
                       FUTURE CUTOVER WORKFLOW

  [1. Provision Database] ──► [2. Run Migrations] ──► [3. Perform Clinical Sign-Off]
                                                              │
  [6. Smoke Test Database] ◄── [5. Deploy Apps] ◄─── [4. Seed Approved Content]
            │
            ▼
  [7. Verify Zero Leakage] ──► [8. Explicit Provider Activation] ──► [9. Post-Cutover Audit]
```

1. **Database Provisioning:** Deploy managed PostgreSQL 16+ instance. Evaluate connection pooling requirements based on target hosting model.
2. **Migration Verification:** Apply `20261119000000_phase2_2_initial_schema` and confirm `_prisma_migrations` status.
3. **Clinical Sign-Off:** Execute clinical review board workflows to review, approve, and sign procedure revisions, transitioning English translations to `PUBLISHED`.
4. **Read-Only Pre-flight Check:** Verify `SELECT count(*) FROM "ProcedureApproval"` matches approved procedures.
5. **Baseline Verification:** Verify public website operates normally under static provider.
6. **Provider Activation:** Set production environment variable `DENTALVIS_PROCEDURE_PROVIDER=database` in hosting console (e.g. Vercel / Cloud Run).
7. **Smoke Testing:**
   - Verify `/explore` displays approved procedure count.
   - Verify canonical procedure URLs resolve and render 3D models.
   - Verify draft procedures return 404.
   - Verify English and Tamil content toggle.
8. **Post-Cutover Monitoring:** Monitor error rates, Prisma query latencies, and connection pool saturation.

### Documented Rollback Strategy
If any unexpected defect, database connection failure, or clinical inconsistency arises:
1. In hosting environment console, update:
   ```bash
   DENTALVIS_PROCEDURE_PROVIDER=static
   ```
   *(or remove the variable entirely to restore the default static provider).*
2. Trigger deployment / configuration restart to reload the provider selection.
3. Verify all 4 published baseline procedures immediately resolve from in-memory catalogue data.
4. **Operational Safeguard:** The rollback strategy requires **zero database writes**, zero migrations, and does not alter database clinical approval records. Downtime or disruption during rollback depends on the host's configuration deployment speed and container restart mechanics; zero downtime is not unconditionally guaranteed without platform-level blue-green or rolling update verification.

---

## 9. Outstanding Risks & Mitigations

| Risk | Severity | Mitigation Strategy |
| :--- | :---: | :--- |
| **Empty Public Catalogue** | **HIGH** | Do NOT perform cutover until Phase B5 completes clinical approval of core procedures. |
| **Connection Pool Exhaustion** | **MEDIUM** | Evaluate host architecture (serverless vs long-running container) and configure appropriate local or external pooling (e.g., PgBouncer / RDS Proxy) prior to production cutover. |
| **Draft Content Leakage** | **LOW** | Formally verified in automated tests (`106/106 passing`); database query joins enforce publication contract (`PUBLISHED` status + unrevoked approval). |
| **Client Bundle Secret Leak** | **LOW** | Enforced by Next.js `server-only` and verified by production build output. |

---

## 10. Official Phase B4.7 Recommendation

**Verdict: `B4.7 ACCEPTED WITH BLOCKERS — CUTOVER NOT RECOMMENDED`**

### Summary of Findings
1. **The application is technically ready** to transition to the database provider at any time via configuration.
2. **The catalogue is clinically unready** because all 48 procedures are drafts awaiting medical board approval.
3. **DentalVis must remain on `DENTALVIS_PROCEDURE_PROVIDER=static`** to preserve the live public educational service until clinical reviews are complete.
