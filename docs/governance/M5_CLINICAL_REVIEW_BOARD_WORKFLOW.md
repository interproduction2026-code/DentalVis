# DentalVis — Clinical Review Board Workflow Design (M5)

**Architecture Baseline:** v1.9.1 (Frozen)  
**Status:** Workflow & Architecture Design Specification Only  
**Effective Date:** November 24, 2026  
**Applies to:** Clinical Governance, Reviewer Credentialing, Dossier Review Lifecycle, and Publication Gating  

---

## 1. Executive Summary

Phase M5 formalizes the operational and clinical governance workflow for the DentalVis **Clinical Review Board (CRB)**. It designs a rigorous, auditable, and legally sound process by which credentialed external dental surgeons, medical anesthesiologists, clinical specialists, and bilingual language authorities evaluate, request revisions for, and grant formal clinical sign-off on patient-facing educational content.

### Core Governance Invariants Preserved
1. **Human Professional Accountability:** Artificial Intelligence (AI) agents serve strictly as editorial, syntactical, or drafting aids. **AI cannot provide clinical sign-off or substitute for professional clinical judgment.** `[PREVIOUSLY RATIFIED POLICY]`
2. **Strict Separation of Drafting, Review, and Publication:** Content authors cannot review or approve their own work. Reviewers cannot publish content. Publication administrators cannot bypass clinical approvals. `[PREVIOUSLY RATIFIED POLICY]`
3. **Immutability of Review Instruments:** Every review decision is contextually bound to a specific, immutable content revision snapshot. An approval of Revision $N$ never applies to Revision $N+1$. `[EXISTING TECHNICAL INVARIANT]`
4. **Decoupled Visual and Video Governance:** Text review, video verification, and anatomical diagram accuracy are separate verification streams. Text approval does not imply video approval. `[PREVIOUSLY RATIFIED POLICY]`
5. **Fail-Closed Publication Gating:** The database and web applications strictly require an explicit `currentStatus = 'PUBLISHED'` on English translations backed by active, unrevoked clinical approval records (`decision = 'APPROVED'`). Zero drafts are exposed. `[EXISTING TECHNICAL INVARIANT]`

> [!IMPORTANT]
> **Workflow and Architecture Design Only:** This document defines the operational protocol and architectural specification. No real clinical approvals, reviewer account creations, database mutations, or content publications are authorized or executed in this phase.

---

## 2. Existing Governance Decisions & Policy Baseline

This design builds directly upon the authoritative baseline ratified in **M4 Clinical Governance Review Protocol** (`docs/governance/CLINICAL_GOVERNANCE_PROTOCOL.md`) and the **Clinical Review Dossier Specification** (`docs/governance/CLINICAL_REVIEW_DOSSIER_SPECIFICATION.md`):

1. **Sedation Reviewers `[PREVIOUSLY RATIFIED POLICY]`:**
   - Universal arbitrary experience rules (such as an unverified 5-year tenure threshold) are rejected as clinically and legally unsound.
   - Evaluation is based on verified jurisdiction-specific licensing, active sedation permits, formal post-graduate residency training, and recognized specialist credentials (e.g., Dental Anesthesiology, OMFS).
2. **Surgical Reviewers `[PREVIOUSLY RATIFIED POLICY]`:**
   - Prefer recognized dental specialties: Oral and Maxillofacial Surgery (OMFS) or Periodontics.
   - Standalone "implantology" certificates or commercial institute credentials do not constitute a legally recognized specialty and cannot replace statutory surgical specialty qualifications for Tier 3 procedures.
3. **Decoupled Video & Media Review `[PREVIOUSLY RATIFIED POLICY]`:**
   - Clinical text approval proceeds independently of media procurement, but public rendering of video assets requires dedicated medical suitability sign-off.
4. **Preservation of the Eight Existing Review Dossiers `[EXISTING TECHNICAL INVARIANT]`:**
   - The eight dossiers prepared under M4 remain in `PREPARED — AWAITING PROFESSIONAL REVIEW`. Their current status and content are strictly preserved:
     - `#49 Deep IV Sedation` (Tier 3) — `BATCH_5_PROCEDURE_49_DEEP_IV_SEDATION.md`
     - `#48 Oral Sedation` (Tier 2) — `BATCH_5_PROCEDURE_48_ORAL_SEDATION.md`
     - `#44 Knocked-Out Tooth / Avulsion` (Tier 2) — `BATCH_5_PROCEDURE_44_KNOCKED_OUT_TOOTH.md`
     - `#27 Sinus Lift` (Tier 3) — `BATCH_3_PROCEDURE_27_MAXILLARY_SINUS_LIFT.md`
     - `#26 Alveolar Ridge Augmentation` (Tier 3) — `BATCH_3_PROCEDURE_26_RIDGE_AUGMENTATION.md`
     - `#28 Dental Abscess Management` (Tier 3) — `BATCH_3_PROCEDURE_28_DENTAL_ABSCESS_MANAGEMENT.md`
     - `#30 Full-Arch Implant Restoration` (Tier 3) — `BATCH_3_PROCEDURE_30_FULL_ARCH_IMPLANT_REHABILITATION.md`
     - `#33 Full-Mouth Rehabilitation` (Tier 3) — `BATCH_4_PROCEDURE_33_FULL_MOUTH_REHABILITATION.md`

---

## 3. Clinical Review Board (CRB) Structure `[PROPOSED GOVERNANCE POLICY]`

The Clinical Review Board is organized into distinct panels with specialized purviews:

```
                         CLINICAL REVIEW BOARD (CRB)
                                      │
              ┌───────────────────────┴───────────────────────┐
              ▼                                               ▼
   Executive Leadership                               Operational Panels
   • Board Chair (Chief Medical Editor)               • Restorative & Endodontic Panel
   • Clinical Governance Administrator                • Periodontics & Hygiene Panel
   • Legal & Compliance Counsel                       • Surgical & Implantology Panel
                                                      • Anesthesia & Sedation Panel
                                                      • Orthodontic & Pediatric Panel
                                                      • Tamil Medical Linguistic Panel
```

---

## 4. Reviewer Roles and Permission Matrix `[PROPOSED GOVERNANCE POLICY]`

To eliminate conflicts of interest and protect patient safety, permissions are partitioned across seven distinct administrative and clinical roles:

| Role | Classification | Primary Responsibilities | Scope of Authority & Restrictions |
| :--- | :--- | :--- | :--- |
| **Content Author** | Editorial | Drafts procedure content, compiles bibliography, creates initial revisions. | **Prohibited from reviewing, approving, or publishing own content.** `[PREVIOUSLY RATIFIED POLICY]` |
| **Clinical Reviewer** | Clinical | Evaluates Tier 1 and Tier 2 content; verifies clinical accuracy, indications, and aftercare. | Licensed General Dental Practitioner (BDS/DDS/DMD). Can issue `APPROVED`, `REJECTED`, or `REVISION_REQUIRED`. Cannot publish. `[PROPOSED GOVERNANCE POLICY]` |
| **Specialist Reviewer** | Clinical | Evaluates Tier 3 high-risk content (Surgical, Deep Sedation, Full-Mouth Rehab). | Statutory Specialist (OMFS, Periodontics, Prosthodontics, Dental Anesthesiology). Mandatory for Tier 3 procedures. Cannot publish. `[PROPOSED GOVERNANCE POLICY]` |
| **CRB Chair (Chief Editor)** | Clinical Governance | Oversees board standards, assigns dossiers, resolves reviewer disagreements. | Licensed Senior Clinician. Can escalate dossiers, request re-reviews, and revoke approvals. Cannot unilaterally bypass reviewer dissent. `[PROPOSED GOVERNANCE POLICY]` |
| **Governance Administrator** | Operational | Verifies reviewer medical licenses, validates credentials with state boards, checks COI declarations. | Non-clinical administrative role. Cannot evaluate clinical content or approve procedures. `[PROPOSED GOVERNANCE POLICY]` |
| **Publication Administrator** | Operational | Authorizes public publication (`currentStatus = 'PUBLISHED'`) once all approvals and media checks pass. | Technical role. Cannot publish any procedure lacking active clinical sign-off evidence. `[PROPOSED GOVERNANCE POLICY]` |
| **Independent Auditor** | Compliance | Inspects audit trails, reviews revocation events, checks credential currency. | Read-only access to all drafts, dossiers, approvals, revocations, and system logs. `[PROPOSED GOVERNANCE POLICY]` |

### Role Separation Matrix

```
  Action / Role              Author  Clin. Reviewer  Specialist  CRB Chair  Gov. Admin  Pub. Admin  Auditor
  ───────────────────────────────────────────────────────────────────────────────────────────────────────
  Draft Procedure               ✓          —              —          —          —           —          —
  View Review Dossier           ✓          ✓              ✓          ✓          ✓           ✓          ✓
  Accept Review Assignment      —          ✓              ✓          —          —           —          —
  Submit Clinical Assessment    —          ✓              ✓          —          —           —          —
  Request Author Revision       —          ✓              ✓          ✓          —           —          —
  Record Clinical Decision      —          ✓ (T1/T2)      ✓ (T3)     ✓ (Tie)    —           —          —
  Verify Reviewer Credentials   —          —              —          —          ✓           —          —
  Authorize Public Publication  —          —              —          —          —           ✓          —
  Revoke Clinical Approval      —          —              —          ✓          ✓ (Admin)   —          —
  Inspect Audit Log             —          —              —          ✓          ✓           ✓          ✓
```

---

## 5. Complete Clinical Review Lifecycle

The Clinical Review Board workflow follows a strict 15-stage lifecycle from authoring to post-publication surveillance:

```
  [Stage 1: Content Preparation] ──► [Stage 2: Eligibility Check] ──► [Stage 3: Credential Verification]
                                                                                   │
  [Stage 6: Invitation & Accept] ◄── [Stage 5: COI Declaration] ◄─── [Stage 4: Reviewer Assignment]
            │
            ▼
  [Stage 7: Clinical Assessment] ──► [Stage 8: Feedback/Revisions] ──► [Stage 9: Author Resubmission]
            │                                                                  │
            ▼ (If clean / approved)                                            ▼ (Re-review)
  [Stage 10: Final Decision] ──► [Stage 11: Evidence Recording] ──► [Stage 12: Publication Check]
                                                                                 │
  [Stage 15: Revocation / Audit] ◄── [Stage 14: Periodic Reassessment] ◄── [Stage 13: Publication]
```

### Stage-by-Stage Specifications

#### Stage 1: Content Prepared for Review `[EXISTING TECHNICAL INVARIANT]`
- **Responsible Role:** Content Author (`CLINICAL_AUTHOR`).
- **Required Inputs:** Complete bilingual procedure draft (Title, Summary, Overview, Indications, Step-by-Step, Aftercare, Risks, FAQs), primary and secondary department taxonomy, evidence citations register.
- **Required Evidence:** Content Revision Hash computed via RFC 8785 canonical JSON `[TECHNICAL RECOMMENDATION]`; full clinical review dossier generated following `CLINICAL_REVIEW_DOSSIER_TEMPLATE.md` `[PREVIOUSLY RATIFIED POLICY]`.
- **Resulting Status:** `PREPARED — AWAITING PROFESSIONAL REVIEW`.

#### Stage 2: Review Eligibility Validation `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** Clinical Governance Administrator (`SYSTEM_ADMIN` / Board Secretary).
- **Checks:** Confirm English and Tamil content trees are fully populated; verify absence of placeholder text; verify that all bibliographic entries have confirmed DOIs or authoritative professional association sources (ADA, AAP, ESE, AAE, IADT); verify tier classification.
- **Fail-Closed Condition:** If any mandatory section or citation is unverified, dossier is returned to author as `INCOMPLETE`.

#### Stage 3: Reviewer Qualification Verification `[REQUIRES PROFESSIONAL RATIFICATION]`
- **Responsible Role:** Clinical Governance Administrator.
- **Proposed Requirements:**
  - Active, unrestricted dental or medical practitioner license.
  - Verification against primary statutory licensing registry (e.g., State Dental Board, General Dental Council, Dental Council of India, AHPRA) conducted within a proposed **90-day** validity window `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`.
  - Specialty credential verification for Tier 3 procedures (OMFS, Periodontics, Prosthodontics, Dental Anesthesiology) `[JURISDICTION-DEPENDENT REQUIREMENT]`.
  - Clean disciplinary history with no active license suspensions or sanctions `[JURISDICTION-DEPENDENT REQUIREMENT]`.

#### Stage 4: Reviewer Assignment `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** CRB Chair.
- **Proposed Quorum Logic:**
  - Tier 1: 1 Licensed General Dental Practitioner `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`.
  - Tier 2: 1 Licensed Dental Practitioner with verified competency/endorsement or 1 Specialist `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`.
  - Tier 3: Minimum 2 Independent Reviewers (at least 1 must be a verified statutory Specialist in the primary discipline; e.g. OMFS/Dental Anesthesiology for `#49 Deep IV Sedation`) `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`.
- **Author Separation:** System strictly prohibits assigning the content author as a reviewer `[PREVIOUSLY RATIFIED POLICY]`.

#### Stage 5: Conflict-of-Interest (COI) Declaration `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** Assigned Reviewer.
- **Required Input:** Standardized digital COI declaration certifying:
  - No commercial, financial, or consulting relationship exceeding a proposed $1,000 threshold `[PROPOSED M5 POLICY REQUIRING RATIFICATION]` with specific dental implant, biomaterial, or pharmaceutical brands mentioned in the procedure.
  - No personal financial stake in the outcome of the educational guidance.
  - Agreement to maintain strict confidentiality of unreleased drafts.

#### Stage 6: Review Invitation and Acceptance `[TECHNICAL RECOMMENDATION]`
- **Responsible Role:** Assigned Reviewer.
- **Action:** Reviewer formally accepts dossier assignment within a proposed **5-business-day** service level target `[TECHNICAL RECOMMENDATION RATHER THAN GOVERNANCE POLICY]`. If declined or expired, dossier is reallocated.

#### Stage 7: Independent Clinical Assessment `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** Assigned Reviewer.
- **Review Dimensions:**
  1. *Clinical Soundness & Anatomical Accuracy:* Are biological concepts, anatomical structures, and tissue interactions described accurately?
  2. *Safety & Emergency Clarity:* Are red-flag symptoms, surgical risks, nerve damage risks, and urgent hospital escalation criteria prominently detailed?
  3. *Patient Comprehension:* Is medical terminology explained in reassuring, accessible language without patronizing or downplaying genuine risks?
  4. *Evidence Grounding:* Do cited references support the specific clinical claims made in the text?
  5. *Bilingual Equivalence Check:* Are Tamil technical terms and cultural translations accurate and free of misleading idioms or English transliteration artifacts?

#### Stage 8: Review Comments and Requested Changes `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** Assigned Reviewer.
- **Permitted Actions:** Submit structured line-item feedback specifying required amendments, clinical inaccuracies, or missing safety warnings.

#### Stage 9: Author Revision and Resubmission `[EXISTING TECHNICAL INVARIANT]`
- **Responsible Role:** Content Author.
- **Permitted Actions:** Modify draft text to address reviewer findings.
- **Invariant:** Modifying text generates a **new immutable content revision** (Revision $N+1$) with a new RFC 8785 hash. The previous dossier is archived as `SUPERSEDED`. The new revision is resubmitted to the assigned reviewer.

#### Stage 10: Final Professional Decision `[PROPOSED GOVERNANCE POLICY]`
- **Responsible Role:** Assigned Reviewer.
- **Permitted Outcomes:** `APPROVED`, `REJECTED`, or `REVISION_REQUIRED`.

#### Stage 11: Approval Evidence Recording `[EXISTING TECHNICAL INVARIANT / PROPOSED SPECIFICATION]`
- **Responsible Role:** CRB Chair & System Engine.
- **Required Evidence:** Create immutable `ProcedureApproval` record linked to the exact `revisionId`:
  - Reviewer UUID, verified license number, clinical specialty.
  - Decision (`APPROVED`), detailed clinical notes.
  - Timestamp of sign-off.
- **Dual-Quorum Rule (Tier 3):** For Tier 3 content, approval is not recorded as complete until both independent specialist sign-offs are logged `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`.

#### Stage 12: Publication Eligibility Verification `[EXISTING TECHNICAL INVARIANT]`
- **Responsible Role:** Technical Automated Pre-flight & Governance Administrator.
- **Verification Invariants:**
  - Procedure is unarchived.
  - Translation has `currentStatus = 'PUBLISHED'`.
  - Linked revision has unrevoked `ProcedureApproval` records meeting tier quorum.
  - Media review complete: Cover images, 2D vector diagrams, and 3D configs validated.
  - Tamil translation review signed off.

#### Stage 13: Publication Authorization `[EXISTING TECHNICAL INVARIANT]`
- **Responsible Role:** Publication Administrator (`CHIEF_EDITOR` / System Admin).
- **Action:** Transition English and Tamil `ProcedureTranslation.currentStatus` to **`PUBLISHED`**, set `publishedRevisionId = revisionId`.
- **System Outcome:** Procedure becomes visible in `DatabaseProcedureRepository.getVisibleProcedures()`.

#### Stage 14: Periodic Review and Reassessment `[REQUIRES PROFESSIONAL RATIFICATION]`
- **Responsible Role:** CRB Surveillance Panel.
- **Proposed Interval:** Published procedures undergo proposed mandatory re-evaluation every **24 months** (Tier 1) or **12 months** (Tier 2/3) `[PROPOSED M5 POLICY REQUIRING RATIFICATION]`, or immediately upon significant updates to ADA/AAP/AAE clinical guidelines.

#### Stage 15: Approval Revocation and Withdrawal `[EXISTING TECHNICAL INVARIANT]`
- **Responsible Role:** CRB Chair or System Administrator.
- **Trigger:** Discovery of clinical errors, newly emergent patient risks, regulatory drug advisories, or fraudulent reviewer credentials.
- **Action:** Create `ProcedureApprovalRevocation` record linked to the approval, set `isRevoked: true`.
- **System Outcome:** `DatabaseProcedureRepository` publication query immediately excludes the procedure; Next.js Server Components return 404 on subsequent requests fail-closed.

---

## 6. Tier-Based Review Requirements Matrix

| Governance Dimension | TIER_1 (Low Risk) | TIER_2 (Moderate Risk) | TIER_3 (High Risk) | Classification |
| :--- | :--- | :--- | :--- | :---: |
| **Clinical Scope** | Preventive, Non-surgical, Reversible (Prophylaxis, Fluoride, Nightguards). | Restorative, Irreversible, Local Trauma, Moderate Sedation (Crowns, RCT, Scaling, Extractions, Oral Sedation, Avulsion). | Advanced Surgical, Implant Reconstruction, Deep Sedation, Systemic Infiltration (Sinus Lift, Ridge Augmentation, Full Arch, Deep IV Sedation, Abscess Management). | `[PREVIOUSLY RATIFIED POLICY]` |
| **Minimum Credential** | Licensed General Dentist (BDS, DDS, DMD). | Licensed Dentist with verified competency / permits. | Statutory Dental / Medical Specialist. | `[PREVIOUSLY RATIFIED POLICY]` |
| **Mandatory Specialty** | General Dentistry or any recognized specialty. | General Practice with sedation permit (sedation procedures); Endodontics (RCT); Periodontics (Deep Cleaning). | OMFS (Surgical/Sedation); Periodontics (Ridge/Sinus/Perio); Dental Anesthesiology (IV Sedation); Prosthodontics (Full Arch / Rehab). | `[PREVIOUSLY RATIFIED POLICY]` |
| **Reviewer Quorum** | 1 Licensed Reviewer. | 1 Licensed Reviewer with domain competency. | **2 Independent Reviewers** (at least 1 statutory Specialist in primary discipline). | `[REQUIRES PROFESSIONAL RATIFICATION]` |
| **Jurisdictional Validation** | Verified against national/state registry within proposed 90 days. | Mandatory verification of state/national procedural permits (e.g. Enteral Sedation Permit). | Mandatory verification of statutory specialist register and hospital surgical privileges where applicable. | `[JURISDICTION-DEPENDENT REQUIREMENT]` |
| **Tamil Linguistic Review** | 1 Bilingual Clinical Practitioner or Certified Medical Translator. | 1 Bilingual Clinical Practitioner with specialized vocabulary check. | 1 Bilingual Clinical Specialist with anatomical nuance check. | `[REQUIRES PROFESSIONAL RATIFICATION]` |
| **Visual / Media Sign-Off** | Clinical appropriateness check of 2D diagrams. | Verification of clinical steps against 2D/3D anatomy overlays. | Full anatomical layer, nerve proximity, and surgical boundary audit on 3D/2D models. | `[PREVIOUSLY RATIFIED POLICY]` |
| **Reassessment Interval** | Proposed 24 Months. | Proposed 12 Months. | Proposed 12 Months. | `[REQUIRES PROFESSIONAL RATIFICATION]` |

---

## 7. Review Outcome Definitions & Technical Consequences `[PROPOSED GOVERNANCE POLICY]`

Every formal review submitted by an assigned clinician must terminate in one of six mutually exclusive outcomes:

```
                          REVIEW OUTCOME DECISION TREE
                                       │
     ┌───────────────────────┬─────────┴─────────┬───────────────────────┐
     ▼                       ▼                   ▼                       ▼
 [ APPROVED ]       [ REVISION_REQUIRED ]   [ REJECTED ]        [ ADMINISTRATIVE ]
     │                       │                   │              • WITHDRAWN
     ▼                       ▼                   ▼              • CONFLICT_OF_INTEREST
Proceeds to            Archived as          Terminated;         • REVIEWER_UNAVAILABLE
Approval Evidence &    SUPERSEDED;          Re-authoring                 │
Publication Check      Author creates       required                     ▼
                       Revision N+1                                Reassign dossier
```

1. **`APPROVED` `[FORMAL CLINICAL SIGN-OFF]`:**
   - *Definition:* Reviewer certifies that the text, anatomy, aftercare, risks, and emergency advisories are clinically accurate, safe for patient education, and properly referenced.
   - *Technical Consequence:* A `ProcedureApproval` record is inserted with `decision: 'APPROVED'`, reviewer license number, specialty, and signature acknowledgment.
2. **`REVISION_REQUIRED` `[EDITORIAL / CLINICAL AMENDMENT]`:**
   - *Definition:* Reviewer identifies clinical inaccuracies, omitted risks, misleading step descriptions, or inadequate evidence requiring author intervention.
   - *Technical Consequence:* Current dossier is marked `REVISION_REQUIRED`. A request for revision **strictly does not constitute approval**. When the author resubmits, a new `ProcedureRevision` is generated with an incremented revision number and new content hash.
3. **`REJECTED` `[FUNDAMENTAL CLINICAL INCOMPATIBILITY]`:**
   - *Definition:* Reviewer concludes that the proposed procedure description is fundamentally dangerous, obsolete, unevidenced, or outside the scope of acceptable patient education.
   - *Technical Consequence:* Dossier transitions to `REJECTED`. Content is locked from publication. Requires full re-authoring from scratch before any future submission.
4. **`WITHDRAWN` `[EDITORIAL CANCELLATION]`:**
   - *Definition:* Content Author or CRB Chair withdraws the dossier prior to review completion (e.g., procedure re-scoped or merged).
   - *Technical Consequence:* Review process halts; dossier archived with reason.
5. **`CONFLICT_OF_INTEREST` `[REVIEWER RECUSAL]`:**
   - *Definition:* Reviewer declares a commercial, financial, or personal relationship after assignment.
   - *Technical Consequence:* Reviewer is immediately unassigned; dossier returns to assignment queue for a replacement reviewer.
6. **`REVIEWER_UNAVAILABLE` `[ASSIGNMENT TIMEOUT]`:**
   - *Definition:* Reviewer fails to accept invitation within 5 business days or misses review deadline without notice.
   - *Technical Consequence:* Assignment cancelled; reassigned to alternate reviewer.

---

## 8. Digital Signatures, Cryptographic Hashes, and Evidence Requirements

To ensure clear legal and technical boundaries, the system explicitly distinguishes between cryptographic artifacts and legally recognized professional signatures:

### 8.1 Critical Distinctions in Evidence Architecture

| Layer | Mechanism / Artifact | Scope & Purpose | Legal / Clinical Standing |
| :--- | :--- | :--- | :--- |
| **Content Integrity** | RFC 8785 Canonical JSON SHA-256 Digest | Detects any character, whitespace, or formatting changes in procedure data. | **Mathematical integrity only.** Does not prove review, accuracy, or authorization. `[TECHNICAL RECOMMENDATION]` |
| **Reviewer Authentication** | Session token, MFA assertion, or SSO login | Confirms that a specific authenticated user account performed the action. | **Identity proof only.** Does not prove professional qualifications or legal intent. `[EXISTING TECHNICAL INVARIANT]` |
| **Approval Evidence Record** | Immutable `ProcedureApproval` record in PostgreSQL | Binds reviewer UUID, license, specialty, decision, timestamp, and revision ID. | **System audit trail.** Documents that an internal record was logged. `[EXISTING TECHNICAL INVARIANT]` |
| **Electronic Signature** | Digital acknowledgment token (e.g. Ed25519 signature of review payload) | Demonstrates that the private key or session of the reviewer signed the payload. | **Technical electronic acknowledgment.** Satisfies platform non-repudiation. `[PROPOSED TECHNICAL SPECIFICATION]` |
| **Legally Recognized Signature** | Jurisdiction-specific professional attestation | Satisfies statutory requirements (e.g. eIDAS, ESIGN, state dental board regulations) for medical sign-off. | **Statutory professional signature.** Must be professionally verified per jurisdiction; **a hash or database boolean alone is NOT proof of a legally recognized signature.** `[JURISDICTION-DEPENDENT REQUIREMENT]` |

### 8.2 Minimum Immutable Evidence Record `[PROPOSED TECHNICAL SPECIFICATION]`
For every clinical sign-off, the following payload must be cryptographically hashed and stored:

```json
{
  "dossierId": "DOSSIER-SEDA-IVS-01-REV-01",
  "procedureId": "33333333-3333-4333-a333-333333333349",
  "revisionId": "44444444-4444-4444-a444-444444444449",
  "revisionNumber": 1,
  "contentHash": "9cf698069b5ce5857c20a7fbf9bffa735c36f079-SEDA-IVS-01",
  "reviewer": {
    "userId": "55555555-5555-4555-a555-555555555501",
    "fullName": "Verified Reviewer Name, DDS, MS",
    "licenseNumber": "DENT-STATE-XXXXX",
    "licensingAuthority": "State Dental Board / Medical Council",
    "clinicalSpecialty": "Dental Anesthesiology",
    "credentialVerifiedAt": "2026-11-20T10:00:00Z"
  },
  "review": {
    "decision": "APPROVED",
    "governanceTier": "TIER_3",
    "conflictOfInterestDeclared": false,
    "signedAt": "2026-11-24T12:00:00Z",
    "digitalSignatureToken": "SIG_ED25519_HEX_DIGEST_OR_PKI_ASSERTION",
    "clinicalNotes": "Full protocol reviewed. Anesthetic depth, airway rescue protocols, and patient escort requirements satisfy current clinical standards.",
    "citationsVerifiedCount": 8
  }
}
```

---

## 9. Conflict-of-Interest (COI) Policy `[PROPOSED GOVERNANCE POLICY]`

1. **Disclosure Threshold:** Reviewers must disclose any financial interest, speaker bureau fees, sponsored research grants, or advisory positions exceeding a proposed $1,000 threshold `[PROPOSED M5 POLICY REQUIRING RATIFICATION]` annually from manufacturers of dental products, implants, bone grafting materials, or pharmaceuticals featured in the procedure.
2. **Mandatory Recusal:** A reviewer must recuse themselves from evaluating a procedure if they hold intellectual property rights, royalties, or commercial equity in a proprietary device or treatment system referenced in that procedure (e.g. specific patented full-arch implant hardware).
3. **Institutional Independence:** Academic faculty or clinicians cannot evaluate content authored by colleagues within their direct clinical practice or immediate department.

---

## 10. Publication Eligibility Rules & Database Boundary `[EXISTING TECHNICAL INVARIANT]`

Clinical approval and public publication are strictly decoupled:

```
  [ Clinical Approval Granted ]
               │
               ▼
  [ Technical Pre-flight Check ] ──► (Fail: All unverified items halt publication)
               │
               ▼
  [ Publication Authorization by Admin ]
               │
               ▼
  [ currentStatus = 'PUBLISHED' ]
  [ publishedRevisionId = revisionId ]
               │
               ▼
  [ Publicly Visible via DatabaseProcedureRepository ]
```

### Invariants Enforced by Software
1. **Unarchived:** `Procedure.isArchived === false` and `ProcedureTranslation.isArchived === false`.
2. **Published Status:** `ProcedureTranslation.currentStatus === 'PUBLISHED'`.
3. **Revision Pointer:** `ProcedureTranslation.publishedRevisionId` must strictly equal the approved `ProcedureRevision.id`.
4. **Approval Signature:** `ProcedureRevision.approvals` must contain at least one record with `decision === 'APPROVED'` and `isRevoked === false`.
5. **No Draft Exposure:** If any of these conditions are unmet, `DatabaseProcedureRepository` excludes the procedure, and Next.js Server Components return 404 (Not Found).

---

## 11. Approval Revocation and Exception Handling `[EXISTING TECHNICAL INVARIANT]`

### Revocation Triggers
1. **Clinical Inaccuracy / Emerging Risk:** Post-publication clinical review reveals outdated guidelines or newly documented drug interactions.
2. **Regulatory Alert:** National medical/dental health advisories (e.g., FDA, MHRA, CDSCO) alter sedation dosages or recall biomaterials.
3. **Credential Invalidation:** Reviewer license suspended, revoked, or found to have expired prior to sign-off.
4. **Editorial Tampering:** Content hash mismatch detected between stored approval evidence and rendered revision.

### Revocation Procedure
1. Authorized user (`CRB Chair` or `SYSTEM_ADMIN`) invokes the revocation handler.
2. A `ProcedureApprovalRevocation` record is written to the database specifying `approvalId`, `revokedByUserId`, `reason`, and `timestamp`.
3. The referenced `ProcedureApproval.isRevoked` is set to `true`.
4. Immediate Impact: The procedure is dropped from subsequent `getVisibleProcedures()` database query results.

---

## 12. Future Workflow Architecture (Target Implementation) `[TECHNICAL RECOMMENDATION]`

When technical implementation of Phase M5 is explicitly authorized, the following target architecture will integrate with DentalVis:

```
                               TARGET WORKFLOW ARCHITECTURE

   [ Clinical Reviewer UI ]                [ Admin / CRB Chair UI ]
              │                                        │
              ▼                                        ▼
   apps/admin/src/reviews/                 apps/admin/src/governance/
   • Review Queue & Assignments            • Dossier Generation & Allocation
   • Line-Item Clinical Comments           • Credential Verification Register
   • Digital Sign-off Modal                • Revocation Control Center
              │                                        │
              └───────────────────┬────────────────────┘
                                  │
                                  ▼
                    Server Actions & API Routes
                    ('server-only' Governance Service)
                                  │
            ┌─────────────────────┴─────────────────────┐
            ▼                                           ▼
   packages/database Prisma                    Evidence Vault
   • ProcedureApproval                         • Immutable Signed JSON
   • ProcedureApprovalRevocation               • Audit Trail Log
   • User (Reviewer Profiles)                  • COI Declarations
```

---

## 13. Consolidated Policy Ratification Register

The following register provides a comprehensive audit of all governance policies, operational rules, numerical thresholds, and evidence requirements defined in this specification. It clearly documents the responsible authority and whether implementation is blocked pending ratification:

| Policy or Requirement | Section | Current Classification | Reason Ratification is Needed | Responsible Authority | Implementation Status |
| :--- | :---: | :---: | :--- | :--- | :---: |
| **No AI Clinical Sign-off** | §1, §2 | `[PREVIOUSLY RATIFIED POLICY]` | Established in M4; non-negotiable legal and clinical governance baseline. | Clinical Review Board / Legal | **Active Rule** |
| **Fail-Closed Database Publication Filter** | §1, §10 | `[EXISTING TECHNICAL INVARIANT]` | Implemented in `DatabaseProcedureRepository.ts`; prevents draft leaks. | Architecture Baseline (v1.9.1) | **Active Invariant** |
| **Preservation of 8 Prepared Dossiers** | §2 | `[EXISTING TECHNICAL INVARIANT]` | Established in M4; maintains audit continuity for pilot procedures. | Architecture Baseline (v1.9.1) | **Active Invariant** |
| **Sedation Qualification Protocol (Permits/Residency)** | §2 | `[PREVIOUSLY RATIFIED POLICY]` | Rejects 5-year tenure rule; mandates statutory permit verification. | Sedation & Anesthesia Panel | **Active Policy** |
| **Surgical Specialist Priority (OMFS/Perio)** | §2 | `[PREVIOUSLY RATIFIED POLICY]` | Commercial implantology certificates rejected as standalone specialty. | Surgical & Implant Panel | **Active Policy** |
| **Decoupled Visual & Video Asset Review** | §2 | `[PREVIOUSLY RATIFIED POLICY]` | Established in M4; text approval does not authorize video rendering. | Media Governance Panel | **Active Policy** |
| **15-Stage Clinical Review Lifecycle** | §5 | `[PROPOSED GOVERNANCE POLICY]` | Defines formal operational stages from drafting to revocation. | Full Clinical Review Board | **Pending Ratification** |
| **7-Role Permission & Separation Model** | §4 | `[PROPOSED GOVERNANCE POLICY]` | Establishes role boundaries and prevents authors from approving own work. | CRB Executive Committee | **Pending Ratification** |
| **6-Outcome Review Framework** | §7 | `[PROPOSED GOVERNANCE POLICY]` | Standardizes clinical review results (`APPROVED`, `REVISION_REQUIRED`, etc.). | Full Clinical Review Board | **Pending Ratification** |
| **90-Day Credential Verification Validity Window** | §5 (St. 3) | `[REQUIRES PROFESSIONAL RATIFICATION]` | Numerical validity interval for state licensing checks requires operational audit. | Governance Administrator / Legal | **Blocked Pending Ratification** |
| **5-Business-Day Assignment Acceptance SLA** | §5 (St. 6) | `[TECHNICAL RECOMMENDATION]` | Operational turnaround target; should not be a rigid statutory rule. | Operations Committee | **Guideline Only** |
| **Tier 1 Quorum (1 General Dentist)** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Establishes single-reviewer sufficiency for low-risk preventive care. | Restorative & Hygiene Panel | **Blocked Pending Ratification** |
| **Tier 2 Quorum (1 Dentist with Competency / Specialist)** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Establishes reviewer standards for restorative and oral sedation. | Restorative & Sedation Panel | **Blocked Pending Ratification** |
| **Tier 3 Dual-Reviewer Quorum (≥1 Specialist)** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Mandates 2 independent reviewers for surgical and deep sedation procedures. | Surgical & Anesthesia Panel | **Blocked Pending Ratification** |
| **Annual (12-Mo) Reassessment for Tier 2/3** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Recurring review cycle for moderate and high risk procedures. | Full Clinical Review Board | **Blocked Pending Ratification** |
| **Biennial (24-Mo) Reassessment for Tier 1** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Recurring review cycle for preventive procedures. | Full Clinical Review Board | **Blocked Pending Ratification** |
| **Mandatory Bilingual Reviewer Standards** | §5, §6 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Defines whether Tamil review requires a dentist vs certified translator. | Tamil Medical Linguistic Panel | **Blocked Pending Ratification** |
| **$1,000 Commercial Conflict-of-Interest Threshold** | §5, §9 | `[REQUIRES PROFESSIONAL RATIFICATION]` | Financial disclosure threshold for commercial dental manufacturers. | Legal & Compliance Counsel | **Blocked Pending Ratification** |
| **Statutory Professional Signature Standards** | §8 | `[JURISDICTION-DEPENDENT REQUIREMENT]` | Digital token is technical proof only; legal medical signature varies by region. | Legal Counsel / State Boards | **Requires Legal Review** |
| **RFC 8785 Canonical JSON Hashing** | §5, §8 | `[TECHNICAL RECOMMENDATION]` | Recommended technical mechanism for deterministic content integrity digests. | Technical Architecture Team | **Technical Spec Only** |
| **Ed25519 Cryptographic Signature Tokens** | §8 | `[PROPOSED TECHNICAL SPECIFICATION]` | Proposed cryptographic mechanism for non-repudiation in API payload. | Security Architecture Team | **Technical Spec Only** |
