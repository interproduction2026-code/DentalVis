# DentalVis — Clinical Governance Review Protocol
## Phase 1.1: Clinical Governance Validation & Reconciliation Baseline

> **Document Version:** 1.1.0  
> **Status:** Authoritative Reconciled Governance Baseline  
> **Architecture Baseline:** Architecture Baseline v1.9.1 (Frozen)  
> **Effective Date:** November 22, 2026  
> **Applies to:** All Bilingual Patient Educational Content (English & தமிழ்)

---

## 1. Classification Taxonomy

To prevent ambiguity between what code actually enforces today and what policies govern future milestones, this protocol uses standardized status indicators throughout:

- **`[VERIFIED — EXISTING IMPLEMENTATION]`**: Built, unit/integration tested, and actively functioning in the repository.
- **`[IMPLEMENTED BUT NOT INTEGRATED]`**: Logic or helper functions exist in code/schema (e.g. `packages/database`), but the active web runtime (`apps/web`) does not yet call or bind to them.
- **`[PARTIALLY IMPLEMENTED]`**: Base data models exist, but secondary validations, flags, or workflows are incomplete.
- **`[DOCUMENTED — NOT ENFORCED]`**: Architectural intentions or rules defined in documentation, but lacking technical enforcement in software.
- **`[PROPOSED — FUTURE POLICY]`**: Operational policies, review guidelines, and administrative workflows proposed for future milestones.
- **`[REQUIRES PROJECT-OWNER DECISION]`**: Decisions requiring explicit project-owner authorization.

---

## Section A — Governance Principles

DentalVis is a specialized clinical education platform created to dismantle patient anxiety through visual and procedural clarity. Because patients make healthcare decisions based on this material, all published content must adhere to strict clinical governance standards.

1. **Patient Safety Above All `[PROPOSED — FUTURE POLICY]`:** Educational material must accurately describe clinical risks, post-treatment symptoms, red-flag complications, and emergency indications. Content must never encourage patients to delay emergency care or attempt unverified self-treatment.
2. **Evidence-Based Grounding `[PROPOSED — FUTURE POLICY]`:** Every statement concerning procedural steps, survival rates, biological mechanisms, and post-operative protocols must be substantiated by peer-reviewed literature, professional association clinical guidelines (e.g., ADA, AAP, ESE, AAE, IADT, AAPD), or Cochrane systematic reviews.
3. **Professional Human Accountability `[PROPOSED — FUTURE POLICY]`:** Artificial intelligence (AI) agents and automated linguistic checks serve strictly as drafting and formatting aids. **No AI process can legally or clinically approve medical content.** Only licensed, credentialed dental practitioners can grant clinical signoff.
4. **Transparent Review Status `[PARTIALLY IMPLEMENTED]`:** Review status is tracked via `governanceTier` and `contentStatus` in `@dentalvis/common` and `ContentStatus` in `@dentalvis/database`. Full public display of certified reviewer credentials is a proposed feature.
5. **Universal Immutable Revisions `[IMPLEMENTED BUT NOT INTEGRATED]`:** Designed in `ProcedureRevision` (`packages/database/prisma/schema.prisma`). In the current in-memory web runtime (`apps/web`), procedures are served from immutable TypeScript records in `@dentalvis/common`.
6. **No Automatic Publication `[VERIFIED — EXISTING IMPLEMENTATION]`:** Editorial completeness or automated AI checks do **not** promote content. The Next.js web application strictly enforces `contentStatus === 'PUBLISHED'` (`packages/common/src/index.ts:1572`).
7. **Educational Boundary vs. Medical Advice `[VERIFIED — EXISTING IMPLEMENTATION]`:** The platform strictly enforces educational boundaries: zero patient accounts, zero EHR/PHI, zero diagnostic triage (`docs/architecture/ARCHITECTURE_v1.9.1.md`).

---

## Section B — Clinical Review Tiers

### 1. Existing Repository Tier Definitions
In the codebase (`packages/common/src/index.ts:16`):
```typescript
export type GovernanceTier = 'TIER_1' | 'TIER_2' | 'TIER_3';
```
- **Code Presence:** `governanceTier` is an optional string literal property on `ProcedureSummary` and `ProcedureDetail`.
- **Database Schema Status:** Notice: `governanceTier` does **not** currently exist as a field on `Procedure` or `ProcedureRevision` in `packages/database/prisma/schema.prisma`. It is tracked in `@dentalvis/common`.

### 2. Reconciliation of Governance Tiers

| Governance Tier | Repository Code Presence | Risk Classification & Clinical Scope | Reviewer Qualifications `[PROPOSED POLICY]` | Specialist Requirement `[PROPOSED POLICY]` | Technical Quorum Enforcement |
|---|:---:|---|---|:---:|:---:|
| **TIER_1** | Present (`@dentalvis/common`) | **Low Risk (Reversible / Preventive / Non-Surgical)**: Prophylaxis, sealants, fluoride, night guards, sports guards, temporary recementation, superficial aphthous ulcer care. | Licensed General Dental Practitioner (BDS / DDS / DMD) with active license. | Specialist signoff optional. | Not tier-differentiated in code (`validatePublicationQuorum` takes arbitrary `requiredQuorum: number`). |
| **TIER_2** | Present (`@dentalvis/common`) | **Moderate Risk (Irreversible / Restorative / Surgical / Local Trauma)**: Enamel reduction (veneers, crowns), pulpal extirpation (RCT), scaling & root planing, routine/wisdom extractions, local trauma/avulsion, moderate oral sedation. | Licensed Dental Practitioner holding applicable national/regional permits, authorizations, or recognized competencies in the procedure scope (e.g. enteral sedation endorsement), or Relevant Clinical Specialist (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`). | Recommended; Specialist mandatory for complex trauma/surgical nuances. | Arbitrary number passed to helper; not tied to tier automatically. |
| **TIER_3** | Present (`@dentalvis/common`) | **High Risk (Advanced Surgical / Hospital / Deep Sedation / Complex Rehab)**: Sinus floor elevation, ridge reconstruction, full-arch implant loading, deep IV sedation, full-mouth reconstruction. | Licensed Dental Specialist with verified credentials in recognized clinical specialties (Oral and Maxillofacial Surgery [OMFS], Periodontics, Prosthodontics, Dental Anesthesiology; implantology recognized as surgical clinical scope rather than standalone legal specialty) (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`). | **MANDATORY** Specialist Signoff. | Arbitrary number passed to helper; no runtime enforcement of specialist role. |

> **Validation Note:** The requirement for a specific specialist or quorum count per tier is currently an **operational and policy proposal**. The database function `validatePublicationQuorum` accepts any numeric quorum argument, but no code links `TIER_1 -> 1`, `TIER_2 -> 1`, or `TIER_3 -> 2`.

---

## Section C — Reviewer Qualifications & Credential Verification

### 1. Verification of Implemented Data Models
In `packages/database/prisma/schema.prisma`:
- **`model User`**: Contains `role UserRole`, `licenseNumber String?`, `clinicalSpecialty String?`.
- **`enum UserRole`**: `PATIENT_VIEWER`, `CLINICAL_AUTHOR`, `CLINICAL_REVIEWER`, `CHIEF_EDITOR`, `SYSTEM_ADMIN`.
- **`model ProcedureApproval`**: Contains `licenseNumber String`, `clinicalSpecialty String`, `decision ApprovalDecision`, `reviewerId String`.

### 2. Implementation Status of Credential Verification

| Capability | Status | Description |
|---|:---:|---|
| **Reviewer Identity** | `[VERIFIED — EXISTING IMPLEMENTATION]` | `User` and `ProcedureApproval` models track reviewer UUIDs. |
| **Reviewer Role Differentiation** | `[PARTIALLY IMPLEMENTED]` | Roles exist in Prisma enum (`CLINICAL_AUTHOR`, `CLINICAL_REVIEWER`, `CHIEF_EDITOR`), but no authorization middleware or RBAC checks currently enforce these roles in the API or UI. |
| **Stored License Number & Specialty** | `[PARTIALLY IMPLEMENTED]` | String fields exist in `User` and `ProcedureApproval`. |
| **Credential Verification System** | `[PROPOSED — FUTURE POLICY]` | No automated or administrative credential verification check exists in the software. |
| **Specialty-Restricted Approvals** | `[DOCUMENTED — NOT ENFORCED]` | The system does not programmatically reject an approval if a dentist's `clinicalSpecialty` does not match the procedure's discipline. |
| **Conflict-of-Interest Tracking** | `[PROPOSED — FUTURE POLICY]` | Not present in schema or application logic. |

---

### 3. Visual & Video Asset Review Decoupling `[APPROVED GOVERNANCE DECISION]`
- Clinical text review and approval may proceed independently of video procurement.
- However, educational videos must receive separate content and suitability review prior to public rendering.
- Cover illustrations must be checked for clinical appropriateness.
- 3D visualizations must be checked for anatomical accuracy when 3D work resumes.
- Missing video assets do not automatically block clinical text review; however, publication authorization must verify all required media assets.
- No visual asset may be presented as professionally validated without actual review evidence.

---

## Section D — Review Workflow & State Machine Compatibility

### 1. Lifecycle State Reconciliation Matrix

| State Label | Present in `@dentalvis/common`? | Present in `schema.prisma`? | Exists in Active Web Runtime? | Classification | Description / Notes |
|---|:---:|:---:|:---:|:---:|---|
| **`DRAFT`** | Yes (`ContentStatus`) | Yes (`ContentStatus`) | Yes (`apps/web`) | **`[VERIFIED — EXISTING IMPLEMENTATION]`** | Initial authoring state. Gated from public routes (returns HTTP 404). |
| **`AI_AUDITED`** | No | No | No | **`[PROPOSED — FUTURE POLICY]`** | Editorial milestone marker only. No technical state exists. |
| **`AWAITING_PROFESSIONAL_REVIEW`** | No | No | No | **`[PROPOSED — FUTURE POLICY]`** | Proposed queue state. In Prisma, this is represented by `PENDING_APPROVAL`. |
| **`PENDING_APPROVAL`** | Yes (`ContentStatus`) | Yes (`ContentStatus`) | Gated as Draft | **`[PARTIALLY IMPLEMENTED]`** | Defined in schema/common; gated like DRAFT in production runtime. |
| **`REVIEW_IN_PROGRESS`** | No | No | No | **`[PROPOSED — FUTURE POLICY]`** | Operational tracking state only. |
| **`REVISION_REQUIRED`** | No | No | No | **`[PROPOSED — FUTURE POLICY]`** | Operational tracking state. Handled technically by `ApprovalDecision.REJECTED` or returning translation to `DRAFT`. |
| **`RESUBMITTED`** | No | No | No | **`[PROPOSED — FUTURE POLICY]`** | Operational tracking state only. |
| **`APPROVED`** | Yes (`ContentStatus`) | Yes (`ContentStatus`) | Gated as Draft | **`[PARTIALLY IMPLEMENTED]`** | Defined in schema/common. Gated from public until set to `PUBLISHED`. |
| **`PUBLISHED`** | Yes (`ContentStatus`) | Yes (`ContentStatus`) | Yes (`apps/web`) | **`[VERIFIED — EXISTING IMPLEMENTATION]`** | Actively rendered and publicly discoverable. |
| **`ARCHIVED`** | Yes (`ContentStatus`) | Yes (`ContentStatus`) | Gated (404) | **`[VERIFIED — EXISTING IMPLEMENTATION]`** | Soft-deleted / retired from public view. |

### 2. Architecture-Compatible Workflow Architecture

```
[Content Authoring]
       │
       ▼
    DRAFT ──────────────────────────────────┐
       │                                    │ Clinician Rejects
       ▼ (Editorial Submission)            │
 PENDING_APPROVAL ◄─────────────────────────┘
       │
       ▼ (Human Clinician Signs Approval Record)
   APPROVED
       │
       ▼ (Privileged Administrator Promotes Content)
   PUBLISHED
       │
       ▼ (Deprecated / Invalidation)
   ARCHIVED
```

> **Invariant:** In both `@dentalvis/common` and Prisma `ContentStatus`, **`APPROVED` and `PUBLISHED` are distinct states**. A procedure marked `APPROVED` is **not** visible to public users until explicitly promoted to `PUBLISHED`.

---

## Section E — Clinical Review Checklist `[PROPOSED — FUTURE POLICY]`

The 18-point checklist provides a standardized evaluation framework for certified reviewers:
1. Clinical Indication Accuracy
2. Evidence Quality & Currency
3. Patient Safety Warnings
4. Procedure Sequence Accuracy
5. Preparation & Anesthesia Choice
6. Post-Operative Expectations
7. Emergency Escalation Guidance
8. Lay Language Readability
9. English Clinical Precision
10. Tamil Clinical Precision
11. Bilingual Clinical Equivalence
12. No Mixed-Language Leaks
13. Reference DOI Verification
14. Visual / Anatomical Fidelity
15. Instrumentation Representation
16. Disclaimers & Non-Diagnostic Boundary
17. Scope Limitations
18. Unresolved Clinical Inquiries

**Operational Rule:** Any `FAIL` or `NEEDS_CLARIFICATION` blocks signoff. This checklist is currently an **operational process requirement**; automated checklist enforcement is not yet built into the application UI.

---

## Section F — Review Decision Rules `[PROPOSED — FUTURE POLICY]`

Reviewers must record one of the following decisions:
- **`APPROVE`**: All checklist criteria met; citations verified; bilingual versions aligned.
- **`REVISION_REQUIRED`**: Minor clinical or linguistic remediation needed.
- **`REJECT`**: Obsolete, hazardous, or clinically unsupportable content.
- **`ESCALATE_TO_SPECIALIST`**: Topic exceeds reviewer's clinical scope.

*Technical Note:* Prisma `ApprovalDecision` only includes `APPROVED` and `REJECTED`. `REVISION_REQUIRED` and `ESCALATE_TO_SPECIALIST` are operational policies mapped to `REJECTED` or comments in `ProcedureApproval.clinicalNotes`.

---

## Section G — Clinical Evidence Hierarchy `[PROPOSED — FUTURE POLICY]`

1. **Level 1:** Professional Association Practice Guidelines (ADA, AAP, ESE, IADT, AAPD, AAOMS).
2. **Level 2:** Cochrane Systematic Reviews & High-Impact Meta-Analyses.
3. **Level 3:** Peer-Reviewed Randomized Controlled Trials (RCTs).
4. **Level 4:** Peer-Reviewed Retrospective Studies & Observational Cohorts.
5. **Level 5:** Authoritative Academic Textbooks & Consensus Statements.
*Unacceptable:* Commercial marketing, personal blogs, unreferenced websites.

---

## Section H — Bilingual Approval Representation

### 1. Repository Reality Check
In `packages/database/prisma/schema.prisma`:
- **`model ProcedureTranslation`**: Primary key is `@@id([procedureId, language])`.
- **`model ProcedureRevision`**: Linked to `ProcedureTranslation` via `fields: [procedureId, language]`. Revisions are tracked **per language**.
- **`model ProcedureApproval`**: Linked to `ProcedureRevision` via `revisionId String`.
- **`packages/common/src/index.ts`**: Both languages (`titleEn`/`titleTa`, `overviewHtmlEn`/`overviewHtmlTa`) are bundled into a single TypeScript object `ProcedureDetail`.

### 2. Bilingual Approval Capability Findings

| Capability | Current Status | Analysis |
|---|:---:|---|
| **Independent Language Revision Tracking** | `[IMPLEMENTED BUT NOT INTEGRATED]` | Prisma schema explicitly models independent translations (`ProcedureTranslation`) and per-language revisions (`ProcedureRevision`). The active Next.js web runtime does not yet use this database structure. |
| **Separate Tamil Approval Tracking** | `[PARTIALLY IMPLEMENTED]` | In Prisma, because approvals link to a specific `ProcedureRevision` (which has a `language: ContentLanguage` field), an approval is technically tied to a single language. However, there is no logic verifying that *both* EN and TA revisions have received approved quorum before publishing. |
| **Tamil Linguistic Verification** | `[PROPOSED — FUTURE POLICY]` | No programmatic linguistic verification exists. Tamil review depends entirely on human bilingual clinician signoff. |

---

## Section I — Approval Quorum & Invariant Enforcement

### 1. Invariant Analysis in `packages/database/src/domainInvariants.ts`

| Guard / Function | Present in Code? | Tested in Vitest? | Integrated in Web Runtime? | Technical Reality |
|---|:---:|:---:|:---:|---|
| **`enforceNoAuthorSelfApproval`** | Yes | Yes (100% pass) | **No** | Helper function exists and prevents `authorId === reviewerId`. It is tested in isolation, but not called by any API or Next.js route. |
| **`validatePrimaryDepartmentInvariant`** | Yes | Yes (100% pass) | **Partially** | Helper exists in database package. In Next.js web runtime, `getVisibleProceduresByDepartment` checks `primaryDepartmentCode`, but database invariant enforcement is not connected to the in-memory runtime. |
| **`validatePublicationQuorum`** | Yes | Yes (100% pass) | **No** | Filters `approvals.filter(a => a.decision === 'APPROVED' && !a.isRevoked)`. Helper exists, but runtime publication in `apps/web` checks only `proc.contentStatus === 'PUBLISHED'` in memory. |
| **`ProcedureApprovalRevocation`** | Yes | Yes | **No** | Schema supports revocation records, but Next.js runtime does not query approvals. |

> **Crucial Finding:** The database domain invariants are **unit tested and verified in isolation**, but the patient web application currently operates on static canonical mock objects in `@dentalvis/common`. Until Milestone M5 (Database Integration) is executed, these database guards are **implemented but not integrated into the runtime**.

---

## Section J — Seven Publication Preconditions Reconciliation

The governance document previously described seven automated publication preconditions. Here is their verified technical status:

| # | Precondition | Current Status | Enforcing Code / Reality |
|---|---|:---:|---|
| **1** | Revision `contentStatus` is `'APPROVED'` | **`[PARTIALLY ENFORCED]`** | Defined in schema/common. However, Next.js runtime only checks `contentStatus === 'PUBLISHED'`. |
| **2** | Valid unrevoked `ProcedureApproval` count $\ge$ required quorum | **`[IMPLEMENTED BUT NOT INTEGRATED]`** | Logic exists in `domainInvariants.ts:144` (`validatePublicationQuorum`), but is not invoked by the active web runtime. |
| **3** | Approver `reviewerId` $\ne$ Author `authorId` | **`[IMPLEMENTED BUT NOT INTEGRATED]`** | Logic exists in `domainInvariants.ts:6` (`enforceNoAuthorSelfApproval`), but is not invoked by the active web runtime. |
| **4** | Tier 3 specialist specialty match | **`[DOCUMENTED — NOT ENFORCED]`** | No code or schema check compares `clinicalSpecialty` with procedure category. |
| **5** | Both English & Tamil marked `APPROVED` | **`[DOCUMENTED — NOT ENFORCED]`** | No code verifies dual-language approval quorum. |
| **6** | Exactly 1 primary clinical department mapped | **`[PARTIALLY ENFORCED]`** | Helper `validatePrimaryDepartmentInvariant` exists in database. In web runtime, all published procedures have exactly 1 primary department defined in `@dentalvis/common`. |
| **7** | Outbox cache invalidation task dispatched | **`[IMPLEMENTED BUT NOT INTEGRATED]`** | Outbox pattern and atomic leasing are tested in `domainInvariants.ts:113`, but no live queue worker is connected to Next.js. |

> **Operational Mandate:** Because preconditions 2, 3, 4, 5, and 7 are **not yet integrated into the live web runtime**, publication of content must be governed by **manual administrative and clinical verification** until Milestone M5 binds the application to the database layer.

---

## Section K — Incident Response Targets

| Severity Level | Response Action | Documented Target | Technical Classification |
|---|---|:---:|:---:|
| **SEVERITY_1 (Critical)** | Unpublish content; revert to `DRAFT`. | Within 15 minutes | **`[PROPOSED RESPONSE TARGET]`** |
| **SEVERITY_2 (High)** | Apply clinical warning; review content. | Within 48 hours | **`[PROPOSED RESPONSE TARGET]`** |
| **SEVERITY_3 (Medium)** | Editorial backlog revision. | Next Release | **`[PROPOSED RESPONSE TARGET]`** |

> **Validation Note:** The 15-minute response target is a **proposed operational target**, not a technically guaranteed service level agreement (SLA). The repository contains no automated alerting, on-call pager integration, or emergency unpublish webhooks.

---

## Section L — Current Catalogue Prioritization Validation

The 48 canonical procedures in `@dentalvis/common` break down into the following verified tiers:
- **TIER_1 (16 Procedures):** Routine hygiene, sealants, fluoride, night guards, sports guards, bonding, internal bleaching, complete dentures, partial dentures, retainers, pediatric SSC, space maintainers, SDF, teeth whitening, aphthous care, emergency recementation.
- **TIER_2 (24 Procedures):** Root canal therapy, dental crowns, deep cleaning/scaling, single implant, composite fillings, routine extraction, wisdom tooth extraction, braces, inlays/onlays, pulp capping, retreatment, apicoectomy, gingival flap, gum graft, crown lengthening, frenectomy, socket preservation, implant bridge, aligners, palatal expander, pulpotomy, veneers, gingival recontouring, avulsion emergency, broken tooth repair, oral sedation.
- **TIER_3 (8 Procedures):** Alveolar ridge augmentation, sinus floor elevation, acute abscess management, full-arch implant restoration, full-mouth rehabilitation, deep IV sedation.

### Review Prioritization Groups (44 Drafts)
1. **Priority Group 1 (High Risk / Tier 3 & Critical Trauma/Sedation):**
   - #49: `SEDA-IVS-01` Deep IV Sedation (Tier 3)
   - #44: `EMRG-AVL-01` Knocked-Out Permanent Tooth (Tier 2 / Trauma)
   - #48: `SEDA-ORL-01` Moderate Oral Sedation (Tier 2)
   - #47: `SEDA-N2O-01` Nitrous Oxide Inhalation (Tier 1)
   - #26: `OMFS-RDG-01` Alveolar Ridge Augmentation (Tier 3)
   - #27: `OMFS-SIN-01` Sinus Floor Elevation (Tier 3)
   - #28: `OMFS-ABS-01` Acute Odontogenic Abscess (Tier 3)
   - #30: `IMPL-FAL-01` Full-Arch Implant Restoration (Tier 3)
   - #33: `PROS-FMR-01` Full-Mouth Rehabilitation (Tier 3)
2. **Priority Group 2 (Moderate Risk / Tier 2):** Procedures #5, #7, #8, #9, #15, #17–#19, #21–#25, #29, #34, #35, #37, #42, #43.
3. **Priority Group 3 (Low Risk / Tier 1):** Procedures #6, #10/#41, #11–#14, #16, #20, #31, #32, #36, #38–#40, #45, #46, #50.

---

## Section M — Project Owner Decisions Required

Before Milestone M4 Phase 2 (Signoff Protocol Execution) begins, the project owner must decide:

1. **Decision 1: Quorum Tier Mapping `[REQUIRES PROJECT-OWNER DECISION]`**
   - *Proposal:* Formalize Tier 1 = 1 Clinician, Tier 2 = 1 Senior Clinician or Specialist, Tier 3 = 1 Certified Specialist (+ Optional Secondary Auditor).
2. **Decision 2: Tamil Language Approval Model `[REQUIRES PROJECT-OWNER DECISION]`**
   - *Proposal:* Require explicit dual-language approval records before a procedure can be marked `APPROVED`.
3. **Decision 3: Timing of Database Integration vs. Clinical Signoff `[REQUIRES PROJECT-OWNER DECISION]`**
   - *Option A:* Collect external clinical signoffs on paper/dossier format first, then import into database during M5.
   - *Option B:* Implement M5 (Database Integration & Admin Signoff UI) first, so clinicians sign off directly inside the platform.

---

*End of Reconciled Clinical Governance Review Protocol.*
