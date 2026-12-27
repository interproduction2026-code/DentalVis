# DentalVis — Clinical Review Dossier Specification
## Standardized Review Dossier Architecture & Quality Guidelines

> **Document Version:** 1.0.0  
> **Status:** Authoritative Review Specification  
> **Architecture Baseline:** Architecture Baseline v1.9.1 (Frozen)  
> **Effective Date:** November 22, 2026  
> **Applies to:** All Clinical Review Dossiers across TIER_1, TIER_2, and TIER_3 Procedures

---

## 1. Purpose & Scope

The **Clinical Review Dossier** is the formal, immutable review instrument used by qualified external dental practitioners, academic specialists, and clinical auditors to verify the safety, clinical accuracy, evidence currency, and bilingual equivalence of DentalVis procedures prior to public publication.

Every dossier is cryptographically and contextually bound to a single, immutable snapshot of clinical content. An approval applies strictly to the exact text revision documented in the dossier.

---

## 2. Dossier Identity & Immutability Rules

Every clinical review dossier must begin with a standardized metadata block:

```markdown
# Clinical Review Dossier: [Procedure Title] ([Canonical Code])

- **Dossier ID:** `DOSSIER-[CANONICAL_CODE]-REV-[REVISION_NUMBER]`
- **Procedure ID:** `[UUIDv4 from @dentalvis/common or database]`
- **Canonical Code:** `[e.g., SEDA-IVS-01]`
- **Procedure Slug:** `[e.g., intravenous-dental-sedation]`
- **Primary Clinical Department:** `[Department Name & Code]`
- **Secondary Department(s):** `[Optional Code(s)]`
- **Catalogue Batch:** `[Batch 1–6]`
- **Governance Review Tier:** `[TIER_1 | TIER_2 | TIER_3]`
- **Content Revision Hash:** `[SHA-256 of Canonical JSON Content]`
- **Dossier Version:** `[e.g., 1.0.0]`
- **Preparation Date:** `[ISO-8601 Date]`
- **Dossier Status:** `[PREPARED — AWAITING PROFESSIONAL REVIEW]`
```

### Version Binding & Traceability:
1. **Strict Content Hash:** The `Content Revision Hash` represents the exact SHA-256 digest of the canonical procedure text. Any modification to text, durations, or visual guides invalidates this hash, rendering the dossier **SUPERSEDED**.
2. **Audit Preservation:** Superseded dossiers are never deleted; they are archived with their reviewer findings to provide a permanent audit trail.
3. **No Automatic Carry-Forward:** Reviewer approvals granted to Revision $N$ cannot be carried forward to Revision $N+1$ without re-review.

---

## 3. Structural Sections of a Dossier

Every dossier must contain the following eleven standardized sections:

### Section A — Procedure Overview & Educational Scope
- Clinical purpose, target audience, and primary specialty classification.
- Treatment duration, anesthesia modality, and clinical boundaries.
- Prominent educational disclaimer distinguishing patient education from medical advice.

### Section B — Complete English Clinical Content
- Full, unsummarized clinical copy as rendered to patients:
  - English Title & Summary.
  - Clinical Overview / Mechanism of Action.
  - Clinical Indications & Contraindications.
  - Pre-procedure Patient Preparation.
  - Step-by-Step Procedural Breakdown (Steps 1–N).
  - Recovery, Healing Milestones & Post-Operative Aftercare.
  - Complications, Risks & Red-Flag Emergency Guidance.
  - Frequently Asked Questions (FAQs).

### Section C — Complete Tamil Clinical Content
- Corresponding full Tamil clinical copy:
  - Tamil Title & Summary (`பல் மருத்துவ விளக்கம்`).
  - Clinical Overview (`செயல்முறை கண்ணோட்டம்`).
  - Indications & Contraindications (`சிகிச்சைக்கான காரணங்கள் & எச்சரிக்கைகள்`).
  - Step-by-Step Breakdown (`படிநிலைகள் 1–N`).
  - Aftercare & Emergency Warnings (`அவசர கால வழிகாட்டல்`).
- Explicit Tamil reviewer checklist ensuring clinical equivalence and absence of mixed-language leaks.

### Section D — Clinical Evidence & Bibliography Register
Structured register cataloging every supporting citation:
| Ref ID | Clinical Claim Supported | Author / Association | Year | Source / Journal | DOI / URL | Evidence Level | Verification Status |
|:---:|---|---|:---:|---|---|:---:|:---:|

*Permitted Verification Statuses:*
- `VERIFIED (DOI CONFIRMED)`
- `EXISTING REFERENCE (UNVERIFIED DOI)`
- `MISSING CITATION`
- `REQUIRES SPECIALIST CONFIRMATION`

### Section E — Clinical Safety & Emergency Risk Review
Dedicated safety analysis covering:
- Absolute and relative contraindications.
- Anatomical danger zones and proximity to vital structures (e.g., IAN, maxillary sinus).
- Physiological monitoring standards and sedation safety.
- Emergency rescue protocols, red-flag symptoms, and immediate hospital escalation criteria.

### Section F — Visual & Educational Media Review
Audit of visual assets associated with the procedure:
- Cover illustration (`/images/procedures/[slug].svg`).
- Interactive diagrams, layer callouts, and 2D anatomical cross-sections.
- 3D WebGL model configurations (if active) or 2D fallback representations.
- Educational video source URL and player caption verification.
- Reviewers evaluate anatomical fidelity, accurate tool representation, and absence of alarmist visuals.

### Section G — Outstanding Clinical Questions Register
Log of unresolved clinical disputes, boundary queries, or pharmacology nuances:
| Question ID | Clinical Query | Background & Context | Risk Severity | Required Reviewer Specialty | Resolution Status |
|:---:|---|---|:---:|:---:|:---:|

*Rule:* Unresolved questions remain open until explicitly cleared in writing by the designated specialist.

### Section H — Standardized Professional Review Checklist
The 18-point clinical evaluation framework supporting ratings of `PASS`, `FAIL`, `NEEDS_CLARIFICATION`, or `NOT_APPLICABLE`:
- Criteria 1–8: Clinical Accuracy, Indications, Safety Warnings, Steps, Aftercare, Readability.
- Criteria 9–12: English/Tamil Clinical Precision, Translation Equivalence, No Mixed-Language Leaks.
- Criteria 13–16: Citation DOI Validity, Anatomical Fidelity, Instrumentation Accuracy, Disclaimers.
- Criteria 17–18: Scope Boundaries, Unresolved Clinical Inquiries.

### Section I — Review Decision & Required Remediation
Formal professional decision:
- `APPROVE`
- `REVISION_REQUIRED`
- `REJECT`
- `ESCALATE_TO_SPECIALIST`
Includes detailed clinical rationale and line-by-line remediation instructions for any non-approval decision.

### Section J — Reviewer Credentials & Signoff Record
Standardized reviewer record:
- Reviewer Identifier (UUID).
- Full Professional Name & Degree (BDS, DDS, MDS, FDSRCS, etc.).
- Medical/Dental License Registration Number & State/National Board.
- Clinical Specialty (General Practice, OMFS, Endodontics, Periodontics, etc.).
- Scope of Review (English Only, Tamil Only, Both Languages).
- Conflict of Interest Disclosure.
- Date of Signoff.

---

## 4. Professional Review Workflow & Governance Lifecycle

```
[1. Snapshot & Hash] ──> [2. Dossier Assembly] ──> [3. Editorial Check]
                                                            │
                                                            ▼
[6. Approval Signoff] <── [5. Specialist Review] <── [4. External Assignment]
         │                          │
         ▼ (Approved)               ▼ (Revision Required)
[7. Publication Gate]      [8. Author Remediation] ──> [New Revision N+1]
```

### Reviewer Escalation Rules:
1. **Tier 1 (Low Risk):** Can be reviewed and approved by any licensed General Dental Practitioner in good standing.
2. **Tier 2 (Moderate Risk):** Must be reviewed by a Licensed Dental Practitioner holding applicable national/regional permits, authorizations, or recognized competencies in the procedure scope (e.g., enteral sedation endorsement; no universal 5-year experience requirement enforced), or a relevant clinical specialist (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`).
3. **Tier 3 (High Risk):** **Mandatory Specialist Signoff.** Must be reviewed by a certified specialist in a recognized discipline (Oral and Maxillofacial Surgery [OMFS], Periodontics, Prosthodontics, Dental Anesthesiology; implantology recognized as clinical scope rather than standalone legal specialty) (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`). A general dental practitioner cannot approve Tier 3 procedures.
4. **Visual & Video Asset Decoupling:** Clinical text review may proceed independently of video procurement. Missing videos do not block text signoff, but separate media review is mandatory before publication.
5. **Tamil Review:** If the clinical specialist is not fluent in Tamil, a qualified bilingual dentist or professional medical translator working under clinician supervision must conduct an independent Tamil linguistic review.

---

*End of Clinical Review Dossier Specification.*
