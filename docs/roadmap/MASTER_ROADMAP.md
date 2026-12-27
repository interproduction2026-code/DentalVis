# DentalVis — Master Roadmap & Project Status Baseline

> **Authoritative System Source of Truth**  
> **Baseline Version:** Architecture Baseline v1.9.1 (Frozen)  
> **Status Date:** November 22, 2026  
> **Repository HEAD:** Commit `9cf6980` on branch `master`  
> **Working Tree Status:** Clean (Planning & Documentation Only)

---

## 1. Executive Summary & Project Baseline

**DentalVis** is a bilingual (English & தமிழ்) patient dental education platform engineered to dismantle patient anxiety through high-clarity anatomical visualizations, step-by-step clinical explanations, and evidence-grounded treatment breakdowns.

### 1.1 Core Platform Invariants
- **Healthcare Boundary:** Zero Protected Health Information (PHI), zero Electronic Health Records (EHR), zero clinic management, zero appointment bookings, and zero automated diagnostic or triage algorithms.
- **Branding Standard:** Displayed purely as **DentalVis** (the internal milestone moniker "2.0" is strictly prohibited from user-facing UI and clinical copy).
- **Architecture Baseline:** **v1.9.1 (Frozen)**. Any architectural modifications require explicit prior authorization.
- **Strict Publication Safeguards:** Production environments strictly expose procedures marked `ContentStatus.PUBLISHED`. Draft procedures (`ContentStatus.DRAFT`) are strictly non-discoverable and return HTTP 404 in production.
- **Clinical Governance Principle:** AI audits, automated bibliography checks, and model reviews do **not** constitute professional clinical approvals. Independent human clinician signoff is legally and clinically required prior to publishing draft procedures.

---

## 2. High-Level Milestone Architecture

```mermaid
flowchart TD
    M1["M1: Architecture & Design System<br/>(COMPLETE - v1.9.1)"] --> M2["M2: Canonical Taxonomy & Routing<br/>(COMPLETE - 15 Departments)"]
    M2 --> M3["M3: Clinical Catalogue Implementation<br/>(48 Implemented / 4 Published)"]
    
    subgraph Catalogue_Batches ["Catalogue Batches"]
        B1["Batch 1: #1-#10 (COMPLETE)"]
        B2["Batch 2: #11-#20 (COMPLETE)"]
        B3["Batch 3: #21-#30 (COMPLETE)"]
        B4["Batch 4: #31-#40 (COMPLETE)"]
        B5["Batch 5: #41-#50 (AUDITED / SIGNOFF PENDING)"]
        B6["Batch 6: #51-#56 (NOT STARTED)"]
        B1 --> B2 --> B3 --> B4 --> B5 -.-> B6
    end
    
    M3 --> Catalogue_Batches
    
    M3 --> M4["M4: Professional Governance Signoff<br/>(AWAITING PROFESSIONAL SIGNOFF)"]
    M4 --> M5["M5: Database & Outbox Integration<br/>(SCHEMA FROZEN / MIGRATION PENDING)"]
    
    subgraph Paused_Streams ["Paused Parallel Workstreams"]
        P1["M6: Interactive 3D Anatomy System<br/>(PAUSED - Fallback to 2D)"]
        P2["M7: Clinical Editorial Portal<br/>(PAUSED - Scaffolded Only)"]
    end
    
    M4 --> M8["M8: Production Hardening & Deployment<br/>(PENDING)"]
```

---

## 3. Master Milestone Status Registry

| Milestone ID | Milestone Name | Status | Priority | Dependencies | Explicit Authorization Required |
|---|---|---|---|---|:---:|
| **M1** | **Architecture Baseline v1.9.1 & Design System** | **COMPLETE** | Critical | None | Yes (Changes Frozen) |
| **M2** | **15 Clinical Departments & Explore Taxonomy** | **COMPLETE** | Critical | M1 | Yes (Taxonomy Frozen) |
| **M3-B1** | **Catalogue Batch 1 (Procedures #1–#10)** | **COMPLETE** | High | M1, M2 | No |
| **M3-B2** | **Catalogue Batch 2 (Procedures #11–#20)** | **COMPLETE** | High | M3-B1 | No |
| **M3-B3** | **Catalogue Batch 3 (Procedures #21–#30)** | **COMPLETE** | High | M3-B2 | No |
| **M3-B4** | **Catalogue Batch 4 (Procedures #31–#40)** | **COMPLETE** | High | M3-B3 | No |
| **M3-B5** | **Catalogue Batch 5 (Procedures #41–#50)** | **COMPLETE (AUDITED)** | High | M3-B4 | No |
| **M3-B6** | **Catalogue Batch 6 (Procedures #51–#56)** | **NOT STARTED** | Medium | M3-B5, Authorization | **YES** |
| **M4** | **Clinical Governance Protocol & Priority Review Dossiers** | **PHASES 1, 2, 3A & 3B COMPLETE / SIGNOFF PENDING** | Critical | M3-B1 to M3-B5 | **YES** |
| **M5** | **PostgreSQL / Prisma Database Integration** | **PENDING** | High | M1, M4 | **YES** |
| **M6** | **Interactive 3D WebGL Anatomy System** | **PAUSED** | Medium | M1 | **YES** |
| **M7** | **Clinical Editorial Admin Portal (`apps/admin`)** | **PAUSED** | Medium | M5 | **YES** |
| **M8** | **Comprehensive Automated Test Harness (E2E/CI)** | **PENDING** | High | M1, M3, M5 | No |
| **M9** | **Production Deployment & Release Hardening** | **PENDING** | Critical | M4, M5, M8 | **YES** |

---

## 4. Detailed Catalogue & Clinical Governance Breakdown

### 4.1 Canonical Catalogue Inventory Summary
- **Canonical Department Count:** **15 Clinical Departments** (All accessible, verified).
- **Total Planned Catalogue Slots:** **56 Procedures**.
- **Implemented Canonical Procedures:** **48 Procedures** (Batches 1–5).
- **Publicly Published Procedures:** **4 Procedures** (`root-canal-treatment`, `dental-crowns`, `deep-cleaning-scaling`, `single-dental-implant`).
- **Protected Draft Procedures:** **44 Procedures** (Strictly returning HTTP 404 in production mode).
- **Unimplemented Planned Slots:** **6 Procedures** (Batch 6 canonical positions #51–#56).

### 4.2 Governance Tiers, Review Protocol & Dossier System
- **Authoritative Governance Protocol:** [docs/governance/CLINICAL_GOVERNANCE_PROTOCOL.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/CLINICAL_GOVERNANCE_PROTOCOL.md) (Phase 1 & 1.1 Complete).
- **Dossier Specification & System:** [docs/governance/CLINICAL_REVIEW_DOSSIER_SPECIFICATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/CLINICAL_REVIEW_DOSSIER_SPECIFICATION.md) (Phase 2 Complete).
- **Reusable Dossier Template:** [docs/governance/templates/CLINICAL_REVIEW_DOSSIER_TEMPLATE.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/templates/CLINICAL_REVIEW_DOSSIER_TEMPLATE.md).
- **Pilot Dossier (Tier 3):** [docs/governance/dossiers/BATCH_5_PROCEDURE_49_DEEP_IV_SEDATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_5_PROCEDURE_49_DEEP_IV_SEDATION.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
- **Priority Dossier Rollout (Phase 3A):**
  1. #48 Oral Sedation (Tier 2): [docs/governance/dossiers/BATCH_5_PROCEDURE_48_ORAL_SEDATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_5_PROCEDURE_48_ORAL_SEDATION.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
  2. #44 Knocked-Out Tooth / Avulsion (Tier 2): [docs/governance/dossiers/BATCH_5_PROCEDURE_44_KNOCKED_OUT_TOOTH.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_5_PROCEDURE_44_KNOCKED_OUT_TOOTH.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
  3. #27 Maxillary Sinus Lift (Tier 3): [docs/governance/dossiers/BATCH_3_PROCEDURE_27_MAXILLARY_SINUS_LIFT.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_3_PROCEDURE_27_MAXILLARY_SINUS_LIFT.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
  4. #26 Alveolar Ridge Augmentation (Tier 3): [docs/governance/dossiers/BATCH_3_PROCEDURE_26_RIDGE_AUGMENTATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_3_PROCEDURE_26_RIDGE_AUGMENTATION.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
- **Phase 3B Ratifications & Tier 3 Dossier Rollout:**
  - **Governance Decision 1 (Sedation Qualifications):** Universal 5-year requirement removed; eligibility verified via regional permits, authorized scope, and statutory enteral credentials.
  - **Governance Decision 2 (Surgical Specialty Terminology):** Commercial terms replaced with statutory dental specialties (Oral & Maxillofacial Surgery, Periodontics).
  - **Governance Decision 3 (Decoupled Visual/Video Review):** Clinical narrative review proceeds independently of video procurement; missing media does not block text review.
  - **Phase 3B Dossiers Rolled Out (3 Tier-3 Procedures):**
    1. #28 Dental Abscess Management (Tier 3): [docs/governance/dossiers/BATCH_3_PROCEDURE_28_DENTAL_ABSCESS_MANAGEMENT.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_3_PROCEDURE_28_DENTAL_ABSCESS_MANAGEMENT.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
    2. #30 Full-Arch Implant Restoration (Tier 3): [docs/governance/dossiers/BATCH_3_PROCEDURE_30_FULL_ARCH_IMPLANT_REHABILITATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_3_PROCEDURE_30_FULL_ARCH_IMPLANT_REHABILITATION.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
    3. #33 Full-Mouth Rehabilitation (Tier 3): [docs/governance/dossiers/BATCH_4_PROCEDURE_33_FULL_MOUTH_REHABILITATION.md](file:///c:/Users/Admin/OneDrive/Desktop/DentalViz/docs/governance/dossiers/BATCH_4_PROCEDURE_33_FULL_MOUTH_REHABILITATION.md) (`PREPARED — AWAITING PROFESSIONAL REVIEW`).
- **Core Governance Baseline:**
  1. **Tier 1 (Routine / Preventive / Reversible):** Requires General Dental Practitioner (BDS/DDS) verification.
  2. **Tier 2 (Irreversible / Restorative / Surgical / Trauma):** Requires Senior Dental Practitioner or Relevant Specialty verification.
  3. **Tier 3 (Advanced Surgical / Hospital / Sedation / Complex Rehab):** Requires Board-Certified Dental Specialist (e.g., OMFS, Anesthesiologist, Prosthodontist) review.
- **Protocol Verification:** 18-point clinical checklist, bilingual English/Tamil clinical equivalence verification, strict quorum rules, and immutable version binding enforced.

### 4.3 Batch-by-Batch Implementation & Governance Status

```
[========================================================================================]
  Total Canonical Catalogue Progress: 48 / 56 Implemented (85.7%)
  Published: 4 (7.1%) | Audited Drafts: 44 (78.6%) | Planned Remaining: 6 (10.7%)
[========================================================================================]
```

#### Batch 1: Foundational Procedures (#1–#10)
- **Status:** **COMPLETE & CLINICALLY AUDITED**
- **Published (4):**
  - #1: `ENDO-RCT-01` Root Canal Treatment (Tier 2, Published)
  - #2: `PROS-CRW-01` Dental Crowns (Tier 2, Published)
  - #3: `PERIO-SCL-01` Deep Cleaning & Scaling (Tier 2, Published)
  - #4: `IMPL-SNGL-01` Single Dental Implant (Tier 2, Published)
- **Drafts Awaiting Professional Signoff (6):**
  - #5: `REST-CMP-01` Composite Dental Fillings (Tier 2, Draft)
  - #6: `PREV-CLN-01` Routine Cleaning & Polishing (Tier 1, Draft)
  - #7: `OMFS-EXT-01` Routine Tooth Extraction (Tier 2, Draft)
  - #8: `OMFS-WIS-01` Surgical Wisdom Tooth Extraction (Tier 2, Draft)
  - #9: `ORTH-BRC-01` Fixed Metal & Ceramic Braces (Tier 2, Draft)
  - #10 / #41: `COSM-WHT-01` Professional Teeth Whitening (Tier 1, Draft)

#### Batch 2: Preventive & Restorative Procedures (#11–#20)
- **Status:** **COMPLETE — AI AUDIT COMPLETE — PROFESSIONAL SIGNOFF PENDING**
- **Bibliography File:** [BATCH_2_CLINICAL_BIBLIOGRAPHY.md](file:///C:/Users/Admin/OneDrive/Desktop/DentalViz/docs/clinical/BATCH_2_CLINICAL_BIBLIOGRAPHY.md)
- **Procedures (10 Drafts):**
  - #11: `PREV-SEA-01` Dental Sealants (Tier 1)
  - #12: `PREV-FLU-01` Topical Fluoride Treatment (Tier 1)
  - #13: `PREV-NGD-01` Custom Night Guard for Bruxism (Tier 1)
  - #14: `PREV-SMG-01` Custom Sports Mouthguard (Tier 1)
  - #15: `REST-INO-01` Inlays & Onlays (Tier 2)
  - #16: `REST-BND-01` Direct Composite Bonding (Tier 1)
  - #17: `REST-PUL-01` Direct & Indirect Pulp Capping (Tier 2)
  - #18: `ENDO-RET-01` Endodontic Retreatment (Tier 2)
  - #19: `ENDO-API-01` Apicoectomy (Root-End Microsurgery) (Tier 2)
  - #20: `ENDO-BLE-01` Internal Tooth Bleaching (Tier 1)

#### Batch 3: Periodontal, Surgical & Implantology (#21–#30)
- **Status:** **COMPLETE — AI AUDIT COMPLETE — PROFESSIONAL SIGNOFF PENDING**
- **Bibliography File:** [BATCH_3_CLINICAL_BIBLIOGRAPHY.md](file:///C:/Users/Admin/OneDrive/Desktop/DentalViz/docs/clinical/BATCH_3_CLINICAL_BIBLIOGRAPHY.md)
- **Procedures (10 Drafts):**
  - #21: `PERIO-FLP-01` Gingival Flap Surgery (Tier 2)
  - #22: `PERIO-GRF-01` Soft Tissue Gum Grafting (Tier 2)
  - #23: `PERIO-CRN-01` Aesthetic & Functional Crown Lengthening (Tier 2)
  - #24: `PERIO-FRN-01` Labial & Lingual Frenectomy (Tier 2)
  - #25: `OMFS-SOC-01` Socket Preservation & Bone Grafting (Tier 2)
  - #26: `OMFS-RDG-01` Alveolar Ridge Augmentation (Tier 3)
  - #27: `OMFS-SIN-01` Maxillary Sinus Floor Elevation (Tier 3)
  - #28: `OMFS-ABS-01` Acute Odontogenic Abscess Incision & Drainage (Tier 3)
  - #29: `IMPL-BRG-01` Implant-Supported Fixed Partial Denture (Tier 2)
  - #30: `IMPL-FAL-01` Full-Arch Fixed Implant Rehabilitation (Tier 3)

#### Batch 4: Prosthodontics, Orthodontics & Pediatric (#31–#40)
- **Status:** **COMPLETE — AI AUDIT COMPLETE — PROFESSIONAL SIGNOFF PENDING**
- **Bibliography File:** [BATCH_4_CLINICAL_BIBLIOGRAPHY.md](file:///C:/Users/Admin/OneDrive/Desktop/DentalViz/docs/clinical/BATCH_4_CLINICAL_BIBLIOGRAPHY.md)
- **Procedures (10 Drafts):**
  - #31: `PROS-CDT-01` Complete Removable Dentures (Tier 1)
  - #32: `PROS-RPD-01` Removable Partial Dentures (Tier 1)
  - #33: `PROS-FMR-01` Full-Mouth Occlusal Rehabilitation (Tier 3)
  - #34: `ORTH-ALN-01` Clear Aligner Therapy (Tier 2)
  - #35: `ORTH-EXP-01` Rapid Palatal Expansion (Tier 2)
  - #36: `ORTH-RET-01` Orthodontic Retention Appliances (Tier 1)
  - #37: `PEDO-POT-01` Primary Tooth Pulpotomy (Tier 2)
  - #38: `PEDO-SSC-01` Preformed Stainless Steel Crowns (Tier 1)
  - #39: `PEDO-SPC-01` Space Maintainers (Tier 1)
  - #40: `PEDO-SDF-01` Silver Diamine Fluoride Therapy (Tier 1)

#### Batch 5: Cosmetic, Emergency, Sedation & Oral Medicine (#41–#50)
- **Status:** **IMPLEMENTATION COMPLETE — AI AUDIT COMPLETE — PROFESSIONAL SIGNOFF PENDING**
- **Bibliography File:** [BATCH_5_CLINICAL_BIBLIOGRAPHY.md](file:///C:/Users/Admin/OneDrive/Desktop/DentalViz/docs/clinical/BATCH_5_CLINICAL_BIBLIOGRAPHY.md)
- **Clinical Corrections Applied:** Commit `9cf6980`
- **Procedures (10 Drafts / 9 New + 1 Enriched):**
  - #41: `COSM-WHT-01` In-Office Chemically Activated Teeth Whitening (Tier 1)
  - #42: `COSM-VEN-01` Custom Porcelain Veneers (Tier 2)
  - #43: `COSM-GNG-01` Aesthetic Gingival Recontouring (Tier 2)
  - #44: `EMRG-AVL-01` Knocked-Out Permanent Tooth Emergency Management (Tier 2)
  - #45: `EMRG-BRK-01` Emergency Broken or Chipped Tooth Repair (Tier 1)
  - #46: `EMRG-RCM-01` Recementation of Dislodged Crown or Bridge (Tier 1)
  - #47: `SEDA-N2O-01` Nitrous Oxide Inhalation Sedation (Tier 1)
  - #48: `SEDA-ORL-01` Moderate Oral Conscious Sedation (Tier 2)
  - #49: `SEDA-IVS-01` Deep Intravenous Dental Sedation (Tier 3)
  - #50: `ORAL-APU-01` Recurrent Aphthous Stomatitis Management (Tier 1)

#### Batch 5 Outstanding Clinical Concerns for Professional Reviewers
1. **#42 Porcelain Veneers:** Enamel preparation depth nuances (0.3–0.7 mm facial reduction boundary vs. dentin exposure risks).
2. **#43 Gingival Recontouring:** Biologic width invasion risk and bone-sounding requirements to determine whether gingivectomy alone or osseous crown lengthening is indicated.
3. **#44 Knocked-Out Tooth:** Strict enforcement of the prohibition against replanting avulsed primary teeth; distinct handling pathways for mature closed apices vs. immature open apices per IADT 2020.
4. **#47 Nitrous Oxide:** Relative vs. absolute contraindication classification regarding middle ear surgery and Eustachian tube dysfunction.
5. **#48 Oral Sedation:** Half-life variations, active metabolites, and strict chaperone transport instructions.
6. **#49 Deep IV Sedation:** Mandatory board-certified specialist anesthesia oversight and ASA hemodynamic monitoring protocols.

#### Batch 6: Oral Medicine, TMJ & Sleep Dentistry (#51–#56)
- **Status:** **NOT STARTED (Awaiting Explicit User Authorization)**
- **Planned Procedures (6 Slots):**
  - #51: `dry-mouth-xerostomia-care` (Oral Medicine - Tier 1)
  - #52: `oral-soft-tissue-biopsy` (Oral Medicine / OMFS - Tier 2)
  - #53: `tmj-splint-therapy` (TMJ & Orofacial Pain - Tier 1)
  - #54: `masticatory-muscle-physical-therapy` (TMJ & Orofacial Pain - Tier 1)
  - #55: `botulinum-toxin-jaw-therapy` (TMJ & Orofacial Pain - Tier 2)
  - #56: `mandibular-advancement-splint-sleep-apnea` (Sleep & Airway - Tier 2)

---

## 5. Architectural & Technical Workstreams

### 5.1 Architecture Baseline v1.9.1 (Frozen)
- **Token Security:** Option A Bearer Token Rotation with recovery envelope and 10-second grace window.
- **Revocation:** Fail-Closed Distributed Revocation via startup sweep and outbox queue acknowledgements.
- **Auditability:** Immutable universal append-only revision records for all clinical content modifications.
- **Content Decoupling:** Patient-facing explore symptom taxonomy decoupled from 15 internal canonical clinical departments.
- **Design Standard:** Liquid Glass Light Healthcare palette meeting strict WCAG AAA contrast ratios.

### 5.2 Database & Domain Invariants (Phase 2.2 Ready)
- **Schema Location:** `packages/database/prisma/schema.prisma`
- **Migration Script:** `packages/database/prisma/migrations/20261119000000_phase2_2_initial_schema/migration.sql`
- **Domain Invariant Suite:** `packages/database/test/domainInvariants.test.ts` (19 passing unit tests).
- **Core Invariants Enforced:**
  1. *Author Self-Approval Guard:* Clinician who authors or edits a procedure revision cannot approve their own content.
  2. *Single Primary Department Invariant:* Every published procedure must link to exactly one primary clinical department. Secondary department relationships are maintained via join table.
  3. *Publication Quorum Guard:* Procedures require verified, unrevoked approvals matching the tier quorum before status promotion.
  4. *Session Succession & Cyclicity Guard:* Rejects multi-session cycles and cross-user succession hijacking.
  5. *Outbox Fencing:* Enforces atomic generational fencing on asynchronous cache invalidations.

### 5.3 Interactive 3D Anatomy System (PAUSED)
- **Current State:** Paused in favor of production reliability.
- **Baseline Behavior:** Honest 2D fallback. The procedure page features an interactive 2D/3D toggle. In 2D mode, lightweight, crisp vector SVG diagrams render with interactive hotspots and layer callouts. In 3D mode, the WebGL Three.js canvas renders procedural geometry.
- **Planned Work (When Unpaused):**
  - High-fidelity GLTF/GLB biological models for all 56 canonical procedures.
  - Multi-layer procedural slicing (enamel, dentin, pulp, alveolar bone, periodontal ligament).
  - Mobile GPU optimization and memory management for low-power mobile viewports.
  - Interactive clinical instrumentation models (e.g., ultrasonic Cavitron tips, endodontic files, implant fixtures).

### 5.4 Clinical Editorial Portal (`apps/admin`) (PAUSED)
- **Current State:** Scaffolded Vite 6 + React 19 single-page application.
- **Planned Work (When Unpaused):**
  - Rich-text bilingual (EN/TA) clinical content editor.
  - Visual layer annotation and hotspot placement tools.
  - Dual-clinician peer review and signoff dashboard.
  - Outbox revalidation monitoring and revocation inspection.

---

## 6. Dependencies, Sequencing & Roadblock Matrix

```mermaid
graph TD
    classDef complete fill:#10b981,stroke:#059669,color:#fff;
    classDef paused fill:#f59e0b,stroke:#d97706,color:#fff;
    classDef pending fill:#3b82f6,stroke:#2563eb,color:#fff;
    classDef blocked fill:#ef4444,stroke:#dc2626,color:#fff;

    M1["M1: Arch v1.9.1"]:::complete --> M2["M2: 15 Departments"]:::complete
    M2 --> M3B["Batches 1-5 Implemented"]:::complete
    
    M3B --> G1["Professional Signoff Review"]:::blocked
    G1 --> G2["Batch 5 Gated Publication"]:::pending
    
    M3B -. Authorization .-> M3B6["Batch 6 (Slots #51-#56)"]:::pending
    
    M1 --> D1["PostgreSQL Production DB Deploy"]:::pending
    D1 --> D2["Seed & Migration Validation"]:::pending
    D2 --> D3["Next.js Web -> DB Binding"]:::pending
    
    M1 -. Paused .-> T1["3D GLTF Asset Pipeline"]:::paused
    D3 -. Paused .-> A1["Admin Editorial Portal"]:::paused
    
    G2 & D3 --> H1["Automated E2E Test Suite"]:::pending
    H1 --> R1["Production Deployment & Release"]:::pending
```

### Critical Sequencing Rules
1. **Rule 1 (No Premature Promotion):** No draft procedure (from Batches 1 to 5) can be changed from `DRAFT` to `PUBLISHED` without verified external professional clinician signoff.
2. **Rule 2 (No Unilateral Batch 6):** Batch 6 implementation requires explicit user authorization before creating procedure definitions.
3. **Rule 3 (No Unilateral 3D Extension):** 3D development remains paused. No new Three.js geometry or asset pipelines may be introduced without prior alignment.
4. **Rule 4 (Preserve Architectural Invariants):** Baseline v1.9.1 must not be modified or bypassed.

---

## 7. Recommended Next Actions for Project Owner

When resuming development, the project owner should choose one of the following authorized paths:

1. **Option A: Professional Governance Audit & Signoff Protocol (Recommended)**
   - Format and package the clinical bibliographies and bilingual content of Batches 1–5 for formal review by certified dental practitioners.
   - Establish digital signoff records satisfying the `ProcedureApproval` schema requirements.
2. **Option B: Authorize Catalogue Batch 6 Implementation**
   - Authorize drafting canonical procedures #51–#56 (Oral Medicine, TMJ & Sleep Dentistry), completing the 56-procedure canonical catalogue.
3. **Option C: Authorize PostgreSQL Backend Migration**
   - Provision a PostgreSQL 16 database, execute the verified Phase 2.2 Prisma migration, run the database seed, and transition the Next.js patient web application from in-memory canonical objects to the authoritative database layer.

---

*Document created and verified under strict planning constraints. No application code, database records, or clinical statuses were modified.*
