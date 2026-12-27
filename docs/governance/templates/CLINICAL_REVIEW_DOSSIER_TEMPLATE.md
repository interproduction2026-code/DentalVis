# Clinical Review Dossier Template
## Reusable External Professional Review Dossier

> **Template Version:** 1.0.0  
> **Applicable Tiers:** TIER_1 | TIER_2 | TIER_3  
> **Instructions for Reviewers:** Please review the clinical accuracy, patient safety, educational scope, evidence quality, and bilingual equivalence of this procedure. All fields marked `[REVIEWER INPUT]` require your professional evaluation.

---

## 1. Dossier Metadata & Snapshot Identity

| Metadata Field | Value / Snapshot Detail |
|---|---|
| **Dossier ID** | `DOSSIER-[PROCEDURE_CODE]-REV-[REVISION_NUMBER]` |
| **Procedure ID** | `[UUIDv4 from @dentalvis/common]` |
| **Canonical Code** | `[e.g., ENDO-RCT-01, SEDA-IVS-01]` |
| **Procedure Slug** | `[e.g., root-canal-treatment]` |
| **Primary Department** | `[Department Name & Code]` |
| **Secondary Department(s)**| `[Optional Code(s)]` |
| **Governance Tier** | `[TIER_1 / TIER_2 / TIER_3]` |
| **Catalogue Batch** | `[Batch 1–6]` |
| **Content Revision Hash** | `[SHA-256 Digest of Canonical JSON]` |
| **Dossier Status** | `PREPARED — AWAITING PROFESSIONAL REVIEW` |
| **Preparation Date** | `[YYYY-MM-DD]` |

---

## 2. Procedure Overview & Clinical Boundaries

- **Clinical Title (English):** `[Procedure Title]`
- **Clinical Title (Tamil):** `[தமிழ் தலைப்பு]`
- **Estimated Duration:** `[Minutes]`
- **Anesthesia / Comfort Modality:** `[e.g., Local Infiltration, IV Sedation, Topical]`
- **Target Audience:** Patients and family members seeking clear, reassuring procedural education.
- **Educational Scope:** General patient education regarding standard-of-care clinical workflows.
- **Mandatory Disclaimer:** *"DentalVis provides visual educational content to help patients understand common dental procedures. It does not provide medical diagnosis, individual treatment planning, or clinical advice."*

---

## 3. English Clinical Content

### 3.1 Summary
> `[Exact English Summary from Source]`

### 3.2 Clinical Overview & Biological Mechanism
```html
[Exact English Overview HTML from Source]
```

### 3.3 Clinical Indications & Contraindications
- **Indications:** `[List of primary indications]`
- **Contraindications:** `[List of absolute & relative contraindications]`

### 3.4 Procedural Steps (Patient-Facing Sequence)
| Step # | Clinical Step Title | Patient Description |
|:---:|---|---|
| 1 | `[Step 1 Title]` | `[Step 1 Description]` |
| 2 | `[Step 2 Title]` | `[Step 2 Description]` |
| 3 | `[Step 3 Title]` | `[Step 3 Description]` |
| 4 | `[Step 4 Title]` | `[Step 4 Description]` |

### 3.5 Recovery, Aftercare & Red-Flag Complications
- **Normal Recovery Sensations:** `[Expected recovery symptoms]`
- **Home Care Instructions:** `[Hygiene, diet, medication guidelines]`
- **Red-Flag Symptoms (Immediate Emergency Escalation):** `[Warning signs requiring immediate care]`

---

## 4. Tamil Clinical Content (தமிழ் உள்ளடக்கம்)

### 4.1 சுருக்கம் (Summary)
> `[Exact Tamil Summary from Source]`

### 4.2 செயல்முறை கண்ணோட்டம் (Clinical Overview)
```html
[Exact Tamil Overview HTML from Source]
```

### 4.3 படிநிலைகள் (Procedural Steps)
| படி # | படி தலைப்பு | நோயாளி விளக்கம் |
|:---:|---|---|
| 1 | `[படி 1]` | `[விளக்கம் 1]` |
| 2 | `[படி 2]` | `[விளக்கம் 2]` |
| 3 | `[படி 3]` | `[விளக்கம் 3]` |
| 4 | `[படி 4]` | `[விளக்கம் 4]` |

### 4.4 பிந்தைய பராமரிப்பு & அவசர கால எச்சரிக்கைகள் (Aftercare & Red Flags)
- **எதிர்பார்க்கப்படும் குணமடைதல்:** `[இயல்பான அறிகுறிகள்]`
- **பராமரிப்பு வழிகாட்டல்:** `[உணவு மற்றும் வாய் சுகாதாரம்]`
- **அவசர மருத்துவ எச்சரிக்கை:** `[உடனடி மருத்துவ உதவி தேவைப்படும் ஆபத்து அறிகுறிகள்]`

---

## 5. Clinical Evidence & Bibliography Register

| Ref ID | Supported Clinical Claim | Primary Source / Authors | Year | Journal / Publisher | DOI / URL | Level of Evidence | Verification Status |
|:---:|---|---|:---:|---|---|:---:|:---:|
| REF-01 | `[Claim supported]` | `[Authors]` | `[YYYY]` | `[Source]` | `[DOI / Link]` | `[Level 1–5]` | `[VERIFIED / UNVERIFIED]` |
| REF-02 | `[Claim supported]` | `[Authors]` | `[YYYY]` | `[Source]` | `[DOI / Link]` | `[Level 1–5]` | `[VERIFIED / UNVERIFIED]` |

---

## 6. Clinical Safety, Risk & Emergency Review

| Safety Dimension | Content Evaluation Criteria | Reviewer Findings / Notes |
|---|---|---|
| **Contraindication Coverage** | Are absolute contraindications clearly highlighted? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Pharmacology & Comfort** | Are anesthesia/sedation descriptions realistic and safe? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Complication Transparency**| Are realistic clinical risks explained without inducing panic? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Emergency Red Flags** | Are emergency symptoms (fever, swelling, hemorrhage) clear? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Special Populations** | Are pregnancy, pediatric, or geriatric nuances noted? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |

---

## 7. Visual & Educational Media Review

| Asset Identifier | Asset Type & Purpose | Reviewer Visual Accuracy Assessment |
|---|---|---|
| `Cover Illustration` | SVG / Diagram preview | `[REVIEWER INPUT: Accurate / Inaccurate / Notes]` |
| `Anatomical Layers` | SVG / 3D Cross-section | `[REVIEWER INPUT: Accurate / Inaccurate / Notes]` |
| `Educational Video` | Click-to-load YouTube | `[REVIEWER INPUT: Verified / Discrepancy Found]` |

---

## 8. Outstanding Clinical Questions Register

| Query ID | Clinical Question | Context & Risk | Required Specialty | Resolution Finding |
|:---:|---|---|:---:|---|
| Q-01 | `[Clinical Query]` | `[Why this requires review]` | `[e.g., OMFS, Endo]` | `[REVIEWER RESOLUTION / NOTES]` |

---

## 9. Standardized 18-Point Review Checklist

| # | Evaluation Criterion | Rating (`PASS` / `FAIL` / `NEEDS_CLARIFICATION` / `NA`) | Detailed Written Explanation (Mandatory for FAIL/Clarification) |
|:---:|---|:---:|---|
| 1 | Clinical Indication Accuracy | `[REVIEWER INPUT]` | |
| 2 | Evidence Quality & Currency | `[REVIEWER INPUT]` | |
| 3 | Patient Safety Warnings | `[REVIEWER INPUT]` | |
| 4 | Procedure Sequence Accuracy | `[REVIEWER INPUT]` | |
| 5 | Preparation & Comfort Modality | `[REVIEWER INPUT]` | |
| 6 | Post-Operative Expectations | `[REVIEWER INPUT]` | |
| 7 | Emergency Escalation Guidance | `[REVIEWER INPUT]` | |
| 8 | Lay Language Readability | `[REVIEWER INPUT]` | |
| 9 | English Clinical Precision | `[REVIEWER INPUT]` | |
| 10 | Tamil Clinical Precision | `[REVIEWER INPUT]` | |
| 11 | Bilingual Clinical Equivalence | `[REVIEWER INPUT]` | |
| 12 | No Mixed-Language Leaks in Tamil | `[REVIEWER INPUT]` | |
| 13 | Citation DOI Validity | `[REVIEWER INPUT]` | |
| 14 | Visual Anatomical Fidelity | `[REVIEWER INPUT]` | |
| 15 | Clinical Tool Representation | `[REVIEWER INPUT]` | |
| 16 | Non-Diagnostic Disclaimers | `[REVIEWER INPUT]` | |
| 17 | Scope & Boundary Limitations | `[REVIEWER INPUT]` | |
| 18 | Unresolved Inquiries Clearance | `[REVIEWER INPUT]` | |

---

## 10. Review Decision & Remediation Instructions

- **Professional Decision:** `[ APPROVE  |  REVISION_REQUIRED  |  REJECT  |  ESCALATE_TO_SPECIALIST ]`
- **Clinical Summary Rationale:**  
  `[REVIEWER INPUT: Executive clinical assessment explaining the decision]`
- **Required Revisions (if applicable):**  
  `[REVIEWER INPUT: Specific, actionable line-by-line remediation required before re-review]`

---

## 11. Reviewer Credentials & Signoff Record

| Reviewer Credential Field | Value |
|---|---|
| **Full Professional Name** | `[REVIEWER INPUT]` |
| **Professional Degrees** | `[e.g., BDS, MDS, DDS, DMD, FDSRCS]` |
| **Dental License Registration Number** | `[REVIEWER INPUT]` |
| **Licensing Board / Authority** | `[State / National Dental Council]` |
| **Clinical Specialty / Scope of Practice** | `[e.g., OMFS, Periodontics, Prosthodontics, Sedation-Endorsed General Practice]` |
| **Specialist Board Certification / Subspecialty Registration** | `[Recognized Specialist / General with Endorsement / Subject to Jurisdiction Validation]` |
| **Language(s) Verified** | `[ English Only / Tamil Only / Both English & Tamil ]` |
| **Conflict of Interest Declaration** | `[ I declare no conflict of interest / Disclosed: ... ]` |
| **Date of Review** | `[YYYY-MM-DD]` |
| **Digital Signature / Verification** | `[REVIEWER INPUT]` |

---

*End of Reusable Clinical Review Dossier Template.*
