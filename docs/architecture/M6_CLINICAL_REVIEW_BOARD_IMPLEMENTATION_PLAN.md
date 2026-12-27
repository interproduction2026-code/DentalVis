# DentalVis — Clinical Review Board Implementation Plan (M6)

**Architecture Baseline:** v1.9.1 (Frozen)  
**Status:** Planning & Technical Architecture Blueprint Only  
**Effective Date:** November 24, 2026  
**Target Systems:** `apps/admin` (Vite SPA Client), `apps/web` (Proposed Next.js Admin API Host), `packages/database`, `packages/common`  

---

## 1. Executive Summary

Phase M6 establishes the comprehensive technical implementation blueprint for operationalizing the **Clinical Review Board (CRB)** designed in Phase M5. It translates the 15-stage clinical review lifecycle, 7-role permission separation model, and evidence audit rules into concrete software architecture, database contracts, administrative user interfaces, security controls, and testing suites.

### Core Architectural Principles
1. **Separation of Clinical Decision and Publication Authority:** Clinicians evaluate medical content; administrators verify evidence; the publication engine strictly enforces fail-closed checks (`currentStatus = 'PUBLISHED'`).
2. **Reviewer Identity & Independent Accountability:** No automated or synthetic actor may sign clinical records. Reviewer identity, statutory licensing, active jurisdiction, and conflict-of-interest status must be explicitly recorded.
3. **Immutable Revision Binding:** Approvals are cryptographically anchored to a specific, immutable revision snapshot (`ProcedureRevision.id` and RFC 8785 content hash). Content mutations strictly generate Revision $N+1$ and require re-review.
4. **Fail-Closed Policy Dependency Management:** Unratified governance thresholds (such as specific quorum numbers, 90-day verification windows, and reassessment intervals) are decoupled into policy adapters that **strictly fail closed** (throwing unconfigured errors and preventing review progression) rather than operating with unratified default values.
5. **Decoupled Architecture Boundary:** `apps/admin` is a standalone client-rendered Vite Single-Page Application (SPA). It communicates with backend governance services through an explicit, authenticated REST API layer hosted server-side by `apps/web` under `/api/admin/crb/*`.

> [!IMPORTANT]
> **Planning and Blueprint Only:** This document is an implementation plan. No code modifications, database schema updates, migrations, reviewer account setups, clinical sign-offs, or publication actions are performed in this phase.

---

## 2. System Architecture & Administrative API Hosting

The target Clinical Review Board infrastructure integrates into the DentalVis monorepo through an authenticated API boundary:

```mermaid
flowchart TD
    subgraph Client["Administrative Client Layer (apps/admin — Vite SPA)"]
        CRBDashboard["CRB Executive Dashboard"]
        ReviewQueue["Review Assignment Queue"]
        DossierView["Dossier & Split Comparison View"]
        SignoffModal["Digital Sign-Off & COI Modal"]
        RevocationCenter["Audit & Revocation Center"]
    end

    subgraph API["Administrative API Host (apps/web — Next.js Server-Side /api/admin/crb/*)"]
        APIGateway["Next.js Route Handlers & Session Validator"]
        RBACMiddleware["Server-Side RBAC Guard (7 CRB Governance Roles)"]
        AuditRecorder["Administrative Audit Interceptor"]
        GovernanceEngine["Clinical Governance Service Layer (Server-Only)"]
    end

    subgraph Data["Database Persistence Layer (PostgreSQL 16)"]
        UserTable["User (Clinician Profiles & Roles)"]
        SessionTable["UserSession & SessionFamily (Active Sessions)"]
        RevocationTable["RevocationEvent & RevocationConsumer (Distributed Fencing)"]
        ProcedureRevTable["ProcedureRevision (Immutable Snapshots)"]
        ApprovalTable["ProcedureApproval (Clinical Sign-Offs)"]
        ApprovalRevTable["ProcedureApprovalRevocation (Revocation Records)"]
        AuditLogTable["AdminAuditLog (Append-Only History)"]
    end

    Client -- "HTTPS + Secure HttpOnly Cookies (Bearer / Session Token)" --> API
    API --> Data
```

### 2.1 Administrative API Hosting Decision
The hosting boundary for administrative services is explicitly defined as follows:

- **Designated API Host:** `apps/web` (Next.js 15 App Router) will host the administrative API route handlers under `/api/admin/crb/*`.
- **Architectural Rationale:** `apps/web` already maintains the direct `@dentalvis/database` dependency, connection pooling infrastructure, and server-only execution isolation (`import 'server-only'`). Hosting the API endpoints in `apps/web` avoids introducing a third standalone backend service container, while keeping `apps/admin` a pure, lightweight Vite SPA client.
- **Client Boundary:** `apps/admin` runs independently on its own dev/production port (e.g., `http://localhost:3001` in dev) and accesses administrative capabilities strictly by dispatching authenticated cross-origin requests (`fetch` with credentials) to `apps/web` (`http://localhost:3000/api/admin/crb/*`).
- **Status:** **Proposed architecture for future implementation.** No `/api/admin/crb/*` endpoints currently exist in `apps/web`.

### 2.2 API Security & Operational Invariants
1. **API Ownership:** All administrative endpoints are owned and executed server-side by `apps/web` under `apps/web/src/app/api/admin/crb/`.
2. **Authentication Flow:**
   - The user submits credentials (MFA / WebAuthn) from `apps/admin` to `POST /api/admin/crb/auth/login`.
   - `apps/web` authenticates the credentials against the database, provisions a new `UserSession` linked to an active `SessionFamily`, and returns an encrypted, signed `HttpOnly`, `Secure`, `SameSite=Strict` cookie containing the session token.
3. **Session Validation:**
   - Every administrative request validates the session token against `UserSession.tokenHash`.
   - Confirms `UserSession.status === 'ACTIVE'` and `SessionFamily.status === 'ACTIVE'`.
   - Validates that the session has not been superseded or revoked via distributed `RevocationEvent` records.
4. **Server-Side RBAC Enforcement:**
   - The server resolves the user's technical role (`User.role`) and maps it to permitted CRB governance actions using the explicit role reconciliation engine (§3).
   - If the user's role or qualification is insufficient for the requested action, the server immediately rejects the request with HTTP 403 Forbidden.
5. **Revocation Checks:**
   - Mutation requests (e.g. submitting an approval) execute a real-time check against `ProcedureApprovalRevocation` and reviewer active status (`User.isActive === true`).
6. **Request Validation:**
   - Ingress request bodies are validated against strict Zod schemas. Any extraneous or unexpected fields are stripped, preventing prototype pollution or privilege escalation.
7. **Sanitized Error Handling:**
   - Errors are returned as RFC 7807 problem details with sanitized error codes (e.g., `UNAUTHORIZED_GOVERNANCE_ACTION`, `SPECIALIST_QUORUM_MISMATCH`). Internal PostgreSQL syntax, Prisma error digests, and server stack traces are never sent to the client.
8. **Audit Recording:**
   - All non-GET administrative actions automatically write an entry to `AdminAuditLog` detailing `userId`, `action`, `targetType`, `targetId`, `metadata`, and pseudonymized `ipHash`.

---

## 3. Role Reconciliation: Five Technical Roles to Seven CRB Roles

The Prisma database schema (`packages/database/prisma/schema.prisma`) defines exactly five values in `enum UserRole`:
1. `PATIENT_VIEWER`
2. `CLINICAL_AUTHOR`
3. `CLINICAL_REVIEWER`
4. `CHIEF_EDITOR`
5. `SYSTEM_ADMIN`

Phase M5 defines a **seven-role** clinical governance permission model to enforce strict separation of duties. To reconcile these without breaking existing contracts or prematurely modifying the schema, the following explicit role-mapping and authorization matrix is established:

| CRB Governance Role (M5) | Existing Technical Role (`UserRole`) | Mapping Nature & Additional Authorization Logic | Permitted Actions | Prohibited Actions |
| :--- | :--- | :--- | :--- | :--- |
| **1. Content Author** | `CLINICAL_AUTHOR` | **Direct Mapping.** | Drafts procedures, compiles bibliographies, submits revisions for review. | **Prohibited from reviewing, approving, or publishing own content.** Blocked by DB trigger `check_procedure_approval_governance()`. |
| **2. Clinical Reviewer** | `CLINICAL_REVIEWER` | **Direct Mapping + Tier Scope.** Requires verified general dental license. | Evaluates Tier 1 and Tier 2 content; submits line-item feedback; records `APPROVED`, `REVISION_REQUIRED`, or `REJECTED`. | Prohibited from evaluating Tier 3 specialist content; prohibited from authorizing public publication. |
| **3. Specialist Reviewer** | `CLINICAL_REVIEWER` | **Requires Additional Authorization Logic.** Shares technical role `CLINICAL_REVIEWER`, but server-side authorization checks `User.clinicalSpecialty` and verifies active statutory specialty credentials (OMFS, Periodontics, etc.). *Future milestone M6.1 may propose adding `CLINICAL_SPECIALIST` to enum.* | Evaluates Tier 3 high-risk content (Surgical, Deep Sedation, Full-Mouth Rehab). Mandatory for Tier 3 quorum. | Prohibited from approving procedures outside verified specialty scope; prohibited from authorizing public publication. |
| **4. CRB Chair (Chief Editor)** | `CHIEF_EDITOR` | **Direct Mapping.** Senior clinical leadership. | Assigns review dossiers; manages reviewer panels; resolves review deadlocks; invokes emergency approval revocations. | Prohibited from overriding specialist dissent on Tier 3 content; prohibited from approving procedures authored by themselves. |
| **5. Governance Administrator** | `SYSTEM_ADMIN` | **Requires Additional Authorization Logic.** Non-clinical administrative role. Shares `SYSTEM_ADMIN` technical role, but API authorization restricts scope to credential verification and board operations. | Verifies reviewer statutory licenses; records primary-source verification checks; manages reviewer accounts; monitors COI forms. | **Strictly prohibited from submitting clinical evaluations or granting clinical approvals.** |
| **6. Publication Administrator** | `CHIEF_EDITOR` or `SYSTEM_ADMIN` | **Requires Additional Authorization Logic.** Technical operator role. Authorized to trigger publication transition (`currentStatus = 'PUBLISHED'`). | Authorizes public publication only after automated pre-flight checks confirm all clinical approvals and media reviews are verified. | **Strictly prohibited from creating, modifying, or clinically approving educational content.** |
| **7. Independent Auditor** | `PATIENT_VIEWER` or `SYSTEM_ADMIN` | **Requires Future Schema Extension.** No exact read-only administrative audit role exists in the 5-role enum. *Requires proposing `COMPLIANCE_AUDITOR` in a future schema migration.* | Read-only inspection across all dossiers, revisions, approvals, revocations, and audit logs. | Prohibited from modifying data, assigning reviewers, or submitting reviews. |

### Critical Governance Invariant on Role Mapping
Broad technical roles (such as `SYSTEM_ADMIN` or `CHIEF_EDITOR`) **must not be treated as blanket clinical permissions**. A `SYSTEM_ADMIN` cannot evaluate clinical text, and a `CHIEF_EDITOR` cannot override specialist quorum requirements on Tier 3 procedures. All permissions are enforced by fine-grained server-side authorization logic based on verified clinical credentials.

---

## 4. Session & Revocation Architecture Reconciliation

A direct audit of the Prisma schema and applied migration SQL reconciled the session and revocation architecture:

### 4.1 Verified Status of Session Models
1. **`UserSession` (`model UserSession`):** **Existing and verified.** Represents an individual authenticated session instance. Contains `id` (UUID), `userId`, `sessionFamilyId`, `tokenHash` (SHA-256 of refresh token), `status` (`ACTIVE`, `SUPERSEDED`, `REVOKED_MANUAL`, `REVOKED_REPLAY_ATTACK`, `EXPIRED`), `expiresAt`, `ipHash`, and `userAgent`.
2. **`SessionFamily` (`model SessionFamily`):** **Existing and verified.** Groups all rotated sessions belonging to a continuous authentication lifecycle. Contains `id` (UUID), `userId`, `status` (`ACTIVE`, `REVOKED`, `EXPIRED`), and `revokedAt`. When token replay or credential theft is detected, the entire `SessionFamily` is revoked, invalidating all child `UserSession` records instantly.
3. **`RevocationEvent` (`model RevocationEvent`):** **Existing and verified.** Immutable log of security revocation actions. Contains polymorphic target pointers (`targetSessionId`, `targetFamilyId`, `targetUserId`), `type` (`REVOKE_SESSION`, `REVOKE_FAMILY`, `REVOKE_USER`), `reason`, and `occurredAt`. Bound by `ON DELETE RESTRICT` foreign keys.
4. **`RevocationConsumer` (`model RevocationConsumer`):** **Existing and verified.** Implements distributed revocation cursor synchronization. Tracks `consumerId`, `leaseOwner`, `leaseExpiresAt`, `fencingGeneration`, and `lastProcessedCursor`.

### 4.2 Current Operational Status vs Proposed Implementation
- **Current Operational Status:** The session and revocation tables exist in the database schema and are verified by database invariant test suites (`domainInvariants.test.ts`). However, **they are not currently wired to an active HTTP authentication middleware in `apps/web` or `apps/admin`**.
- **Proposed Future Implementation:** In Phase M6.1, the administrative API gateway in `apps/web` will wire incoming HTTP requests directly to `UserSession` and `SessionFamily` verification logic.

---

## 5. Audit-Log Security: Application-Level vs Database-Enforced Immutability

### 5.1 Verified SQL Schema State
- Table definition: `CREATE TABLE "AdminAuditLog"` exists in `migration.sql` (lines 452–462).
- The PostgreSQL trigger function `enforce_append_only()` exists in `migration.sql` (lines 474–479) and is attached to `ProcedureRevision`, `ProcedureApproval`, and `ProcedureApprovalRevocation`.
- **`AdminAuditLog` does NOT have an `enforce_append_only()` trigger attached.**

### 5.2 Accurate Security Classification
- **Current Software State:** Immutability of `AdminAuditLog` is an **application-level convention** (the application code only issues `INSERT` and `SELECT` queries), **NOT a database-enforced invariant**.
- **Future Plan (M6.1):** A formal database migration will create `trg_admin_audit_log_immutable` to attach `enforce_append_only()` directly to `AdminAuditLog`, guaranteeing physical database-level rejection of `UPDATE` and `DELETE` operations.

---

## 6. Administrative User Interfaces (`apps/admin`)

The existing prototype in `apps/admin` (Vite + React + `@dentalvis/ui`) will be structured into nine dedicated, brand-aligned clinical administration modules:

```
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ DentalVis CRB Administration Portal                                 [Dr. A. Specialist, DDS] ▼ │
  ├───────────────────┬────────────────────────────────────────────────────────────────────────────┤
  │ Navigation        │ Review Assignment Queue (Tier 3 Specialist Allocation)                     │
  │                   ├────────────────────────────────────────────────────────────────────────────┤
  │ • Dashboard       │ Dossier: DOSSIER-SEDA-IVS-01-REV-01 (#49 Deep IV Sedation)                 │
  │ • Review Queue    │ • Primary Discipline: Dental Anesthesiology / OMFS                         │
  │ • Clinicians      │ • Required Quorum: Unratified Policy (Blocked)                             │
  │ • Dossiers        │ • Current Status: ASSIGNED — UNDER INDEPENDENT EVALUATION                  │
  │ • Revisions       ├────────────────────────────────────────────────────────────────────────────┤
  │ • Evidence Vault  │ Review Dimensions:                                                         │
  │ • Revocations     │ [✓] Biological & Anatomical Accuracy    [✓] Emergency Airway Rescue Criteria│
  │ • Publication Gate│ [✓] Citation Source Verification (DOIs) [ ] Tamil Equivalency Sign-Off     │
  │ • Audit Log       ├────────────────────────────────────────────────────────────────────────────┤
  │                   │ Actions: [Request Clinical Revision] [Decline (COI)] [Grant Clinical Approval] │
  └───────────────────┴────────────────────────────────────────────────────────────────────────────┘
```

### UI Module Overview
1. **Clinical Review Board Dashboard:** Real-time metrics on review bottlenecks, pending tier escalations, and expiring credentials.
2. **Review Assignment Queue:** Dossier allocation interface matching clinician specialties to procedural disciplines.
3. **Reviewer Credential Records:** Searchable registry tracking statutory license numbers, verification dates, and sedation permits.
4. **Procedure Dossier Details:** High-fidelity presentation of bilingual clinical text and verified evidence registers.
5. **Clinical Review Workspace:** Interactive review canvas allowing line-item clinical commenting and risk evaluations.
6. **Revision Comparison (Diff View):** Side-by-side graphical split comparison highlighting modifications between Revision $N$ and Revision $N+1$.
7. **Approval Evidence Vault:** Cryptographic inspector displaying RFC 8785 content hashes, license metadata, and digital assertions.
8. **Audit & Revocation Center:** Immediate kill-switch interface for the Board Chair to revoke clinical approvals fail-closed.
9. **Publication Authorization Gate:** Pre-flight compliance dashboard displaying verified sign-offs and the final publication authorization action.

---

## 7. Fail-Closed Policy Configuration Architecture

To ensure unratified M5 governance thresholds do not operate with active or synthetic defaults, the system architecture establishes a **Fail-Closed Policy Configuration Adapter**:

```typescript
export interface IClinicalGovernancePolicy {
  getReviewerQuorum(tier: GovernanceTier): number;
  isSpecialistMandatory(tier: GovernanceTier): boolean;
  getCredentialVerificationValidityDays(): number;
  getPeriodicReassessmentMonths(tier: GovernanceTier): number;
  getCommercialConflictThresholdUSD(): number;
  isBilingualDentistMandatory(tier: GovernanceTier): boolean;
}

export class FailClosedGovernancePolicyAdapter implements IClinicalGovernancePolicy {
  getReviewerQuorum(tier: GovernanceTier): number {
    // Strictly fails closed: unratified quorum throws error, preventing review completion
    throw new UnconfiguredGovernancePolicyError(
      `Quorum policy for ${tier} is not ratified. Review completion is blocked.`
    );
  }

  getCredentialVerificationValidityDays(): number {
    // Strictly fails closed: missing verification interval prevents reviewer qualification
    throw new UnconfiguredGovernancePolicyError(
      'Reviewer credential verification interval is not ratified. Reviewer qualification is blocked.'
    );
  }

  getCommercialConflictThresholdUSD(): number {
    // Strictly fails closed: missing COI threshold prevents assignment
    throw new UnconfiguredGovernancePolicyError(
      'Conflict-of-interest threshold is not ratified. Reviewer assignment is blocked.'
    );
  }

  getPeriodicReassessmentMonths(tier: GovernanceTier): number {
    // Strictly fails closed: missing reassessment rule prevents assumption of validity
    throw new UnconfiguredGovernancePolicyError(
      `Periodic reassessment interval for ${tier} is not ratified.`
    );
  }

  isSpecialistMandatory(tier: GovernanceTier): boolean {
    if (tier === 'TIER_3') return true; // Ratified M4 baseline
    return false;
  }

  isBilingualDentistMandatory(tier: GovernanceTier): boolean {
    throw new UnconfiguredGovernancePolicyError(
      'Bilingual reviewer qualification policy is not ratified. Linguistic sign-off is blocked.'
    );
  }
}
```

### Policy Fail-Closed Invariants
1. **Unratified Quorum:** Review completion and approval recording are blocked.
2. **Unratified Credential Verification Window:** Clinician qualification validation is blocked.
3. **Unratified COI Threshold:** Reviewer assignment is blocked.
4. **Unratified Reassessment Schedule:** Procedure validity cannot be automatically renewed.
5. **Unratified Signature Rules:** Technical cryptographic tokens cannot be represented as statutory medical signatures.

---

## 8. Comprehensive Testing Strategy

Prior to production activation, the implementation must pass an automated test suite across seven validation domains:
1. **Access Control & RBAC Tests:** Confirm unauthenticated users cannot access administrative endpoints; assert authors cannot evaluate their own content (enforced by DB trigger `check_procedure_approval_governance()`).
2. **Qualification & Specialty Enforcement Tests:** Verify that non-specialist reviewers attempting Tier 3 evaluations throw errors; verify expired reviewer credentials block sign-off.
3. **Conflict-of-Interest Tests:** Assert that declaring a commercial conflict immediately recuses the reviewer.
4. **Revision Integrity Tests:** Confirm that modifying text alters the RFC 8785 hash and requires a new revision number; assert approvals on Revision 1 do not approve Revision 2.
5. **Publication Gating Tests:** Confirm that procedures with 0 approvals fail closed and return 404 under `DatabaseProcedureRepository`.
6. **Approval Revocation Tests:** Confirm that executing revocation sets `isRevoked: true` and immediately excludes the procedure from public read queries.
7. **Fail-Closed Policy Tests:** Confirm that unconfigured policy methods throw clean administrative errors without crashing the server or bypassing checks.

---

## 9. Implementation Sequencing & Roadmap Alignment

Implementation is structured across five sequential milestones (strictly future work):

1. **Phase M6.1 — Governance API Layer, RBAC Foundations & Audit Immutability:** Implement `/api/admin/crb/*` endpoints in `apps/web`, wire session validation to `UserSession`/`SessionFamily`, and attach `trg_admin_audit_log_immutable`.
2. **Phase M6.2 — Dossier Viewer & Reviewer Workspace:** Build read-only dossier presentation and revision split-comparison interfaces in `apps/admin`.
3. **Phase M6.3 — Credential Registry & COI Workflow:** Implement statutory credential verification tracking, primary-source logging, and digital COI declaration modals.
4. **Phase M6.4 — Clinical Review & Evidence Vault:** Implement line-item commenting, professional decision recording (`APPROVED`, `REVISION_REQUIRED`, `REJECTED`), and RFC 8785 content hashing.
5. **Phase M6.5 — Publication Pre-Flight Gate & Revocation Center:** Wire the publication authorization dashboard to `DatabaseProcedureRepository` and implement emergency approval revocation controls.

---

## 10. Final Phase M6 Plan Recommendation

**Verdict: `M6 PLAN ACCEPTED`**

### Summary of Reconciled Findings
- **API Hosting Boundary:** Accurately designates `apps/web` as the server-side API host providing `/api/admin/crb/*` route handlers to the standalone `apps/admin` Vite SPA client.
- **Role Reconciliation:** Accurately reconciles the 7 CRB governance roles with the 5 Prisma `UserRole` values without conflating broad technical roles with clinical authority.
- **Session Architecture:** Verified that `UserSession` and `SessionFamily` exist in the database schema and defines their future wiring to administrative API authentication.
- **Audit Immutability:** Accurately identifies that `AdminAuditLog` currently relies on application-level conventions and schedules a database trigger migration for M6.1.
- **Policy Fail-Closed Invariants:** Guarantees that unratified M5 policies fail closed rather than executing with unapproved default values.
