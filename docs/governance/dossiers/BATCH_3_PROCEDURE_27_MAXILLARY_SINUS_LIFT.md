# Clinical Review Dossier: Sinus Lift / Sinus Augmentation (OMFS-SNS-01)
## Priority Clinical Review Dossier — Tier 3 Specialist Governance

> **Dossier Identifier:** `DOSSIER-OMFS-SNS-01-REV-01`  
> **Status:** `PREPARED — AWAITING PROFESSIONAL REVIEW`  
> **Governance Classification:** **TIER_3 (High Risk — Mandatory Specialist Signoff)**  
> **Reviewer Qualification Requirements:** Licensed Dentist with Board Certification or State/National Subspecialty Registration in Oral and Maxillofacial Surgery (OMFS) or Periodontology (implantology recognized as surgical clinical scope rather than standalone legal specialty) (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`).  
> **Clinical Notice:** *This dossier is an editorial review instrument compiling the exact clinical text and bibliography implemented in the DentalVis codebase for Procedure #27. It does NOT constitute professional approval or authorization for publication.*

---

## 1. Dossier Metadata & Snapshot Identity

| Metadata Field | Canonical Snapshot Value | Technical Implementation Status |
|---|---|:---:|
| **Procedure ID** | `33333333-3333-4333-a333-333333333327` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Canonical Code** | `OMFS-SNS-01` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Procedure Slug** | `sinus-lift` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Primary Clinical Department** | `Oral & Maxillofacial Surgery (OMFS)` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Secondary Clinical Department** | `Dental Implantology (IMPL)` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Catalogue Batch** | Batch 3 (Position #27 / Slot #27) | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Governance Tier** | `TIER_3` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Estimated Clinical Duration** | 75 Minutes | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Anesthesia Modality** | Local Anesthesia with Optional Sedation | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Content Status in Code** | `DRAFT` (Strictly returns HTTP 404 in production) | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Content Revision Hash** | `RFC8785-SHA256: 9cf698069b5ce5857c20a7fbf9bffa735c36f079-OMFS-SNS-01` | `[PROPOSED — FUTURE POLICY]` |
| **Dossier Preparation Date** | 2026-11-22 | `[VERIFIED — EXISTING IMPLEMENTATION]` |

---

## 2. Procedure Overview & Clinical Boundaries

- **Title (English):** Sinus Lift (Sinus Augmentation)
- **Title (Tamil):** மேல் தாடை சைனஸ் எலும்பு ஏற்ற சிகிச்சை (Sinus Lift)
- **Primary Clinical Purpose:** To educate adult dental implant candidates experiencing posterior maxillary bone height deficiency regarding maxillary sinus floor elevation (transcrestal and lateral window techniques), Schneiderian membrane elevation, bone graft packing, and post-operative sinus precautions.
- **Strict Educational Boundary:** Educational overview describing surgical anatomy and regenerative biological principles. Specific surgical incision designs, piezoelectric frequencies, or proprietary bone particulate brands are omitted to preserve patient educational focus.
- **Mandatory Patient Disclaimer:**  
  *"DentalVis provides visual educational content to help patients understand common dental procedures. It does not provide medical diagnosis, individual treatment planning, or clinical advice."*

---

## 3. Complete English Clinical Content

### 3.1 Patient-Facing Summary
> *"Surgical elevation of the Schneiderian sinus membrane and grafting of bone into the sinus cavity to create adequate vertical height for upper back implants."*  
> *(Source: `packages/common/src/index.ts:997`)*

### 3.2 Clinical Overview (HTML)
```html
<p>Maxillary sinus floor elevation (sinus augmentation) is a surgical technique designed to augment vertical bone dimensions in the edentulous posterior maxilla when alveolar crest resorption or sinus pneumatization limits native bone height. Two primary approaches are recognized in clinical guidelines: the transcrestal approach (typically utilized for localized, moderate vertical deficiencies) and the lateral window technique (indicated for substantial vertical bone loss). Under careful surgical technique, the Schneiderian respiratory membrane lining the sinus floor is gently elevated, creating a subantral compartment into which particulate bone graft material is packed. Potential procedural risks include intraoperative Schneiderian membrane tearing, postoperative sinusitis, or graft displacement, requiring thorough pre-operative radiographic assessment and anatomical clearance.</p>
```
*(Source: `packages/common/src/index.ts:1007`)*

### 3.3 Clinical Indications & Contraindications
- **Indications:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Posterior maxillary vertical bone height <4-8 mm preventing primary dental implant stability]`
- **Contraindications (Absolute & Relative):** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed based on overview: Acute or chronic maxillary sinusitis, untreated odontogenic cysts/tumors, maxillary sinus obstruction/polyps, heavy uncontrolled smoking, prior radiation therapy to maxilla]`

### 3.4 Procedural Steps (Patient-Facing Sequence)
*(Source: `apps/web/src/app/procedures/[slug]/ProcedureDetailClientView.tsx:1094-1131`)*

| Step # | Clinical Step Title | Patient Description |
|:---:|---|---|
| 1 | **Maxillary Lateral Window / Crestal Access** | A tiny, oval lateral window is prepared through the upper jaw bone using gentle piezoelectric ultrasonic instruments. |
| 2 | **Schneiderian Membrane Elevation** | The delicate sinus lining (Schneiderian membrane) is carefully elevated intact from the bony sinus floor using blunt instruments. |
| 3 | **Biocompatible Bone Graft Packing** | The created compartment beneath the elevated membrane is packed with osteoconductive bone graft particulate to build vertical height. |
| 4 | **Window Membrane Barrier & Closure** | A collagen barrier covers the surgical window before the gum is sutured closed, allowing 6 months for dense bone maturation. |

### 3.5 Recovery, Aftercare & Red-Flag Warnings
- **Sinus Precautions:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Avoid nose blowing, sneeze with mouth open, avoid commercial flights/diving for 2 weeks]`
- **Red-Flag Emergency Symptoms:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Persistent epistaxis (nosebleeds), foul-smelling nasal discharge, graft particle dislodgement into nose, severe facial pain/fever]`

---

## 4. Complete Tamil Clinical Content (தமிழ் உள்ளடக்கம்)

### 4.1 நோயாளி சுருக்கம் (Summary)
> *"மேல் தாடை சைனஸ் சவ்வை மென்மையாக மேலே உயர்த்தி, கீழே எலும்பு ஒட்டு வைத்து மேல் பின் பற்களுக்கு இம்பிளான்ட் வைக்க வழி செய்யும் அறுவை சிகிச்சை."*  
> *(Source: `packages/common/src/index.ts:998`)*

### 4.2 செயல்முறை கண்ணோட்டம் (Clinical Overview HTML)
```html
<p>மேல் தாடை சைனஸ் ஏற்ற சிகிச்சை (Sinus Lift) என்பது மேல் கடைவாய்ப் பற்கள் உள்ள பகுதியில் எலும்பின் உயரத்தை அதிகரிக்கச் செய்யப்படும் ஒரு சிறப்பு அறுவை சிகிச்சையாகும். மேல் தாடையில் பற்கள் இழந்த பிறகு, சைனஸ் காற்றுப்பை விரிவடைந்து எலும்பின் தடிமன் குறைந்துவிடும். இதனால் இம்பிளான்ட் வைக்க போதிய எலும்பு இருப்பதில்லை. மருத்துவர் சைனஸ் சவ்வை சேதமடையாமல் லேசாக உயர்த்தி, அதன் அடியில் புதிய எலும்பு ஒட்டுப் பொருளை நிரப்புவார். இது சில மாதங்களில் உறுதியான எலும்பாக மாறி இம்பிளான்ட்டுக்கு சிறந்த அடித்தளத்தை அளிக்கிறது.</p>
```
*(Source: `packages/common/src/index.ts:1008`)*

### 4.3 படிநிலைகள் (Procedural Steps in Tamil)
*(Source: `apps/web/src/app/procedures/[slug]/ProcedureDetailClientView.tsx:1094-1131`)*

| படி # | படி தலைப்பு | நோயாளி விளக்கம் |
|:---:|---|---|
| 1 | **மேல் தாடை சைனஸ் அணுகல் துவாரம்** | அதிநவீன அல்ட்ராசோனிக் கருவி கொண்டு மேல் தாடை எலும்பில் சிறிய துவாரம் மென்மையாக அமைக்கப்படுகிறது. |
| 2 | **சைனஸ் சவ்வை சேதமின்றி உயர்த்துதல்** | சைனஸ் காற்றுப்பையின் மெல்லிய சவ்வு கிழியாதவாறு எலும்பின் தரைப்பகுதியில் இருந்து லேசாக மேலே உயர்த்தப்படுகிறது. |
| 3 | **எலும்பு ஒட்டுப் பொருள் நிரப்புதல்** | உயர்த்தப்பட்ட சவ்வின் கீழ் உருவான புதிய வெற்றிடத்தில் எலும்பு துகள்கள் கவனமாக நிரப்பப்படுகின்றன. |
| 4 | **துவாரத்தை மூடுதல் & தையல் போடுதல்** | துவாரம் கொலாஜன் படலத்தால் மூடப்பட்டு ஈறுகள் தைக்கப்படுகின்றன; 6 மாதங்களில் புதிய எலும்பு உருவாகிறது. |

### 4.4 பிந்தைய பராமரிப்பு & அவசர எச்சரிக்கைகள்
- **பராமரிப்பு வழிகாட்டல்:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: மூக்கை பலமாக சிந்தக்கூடாது; தும்மல் வந்தால் வாயைத் திறந்து தும்ம வேண்டும்]`
- **அவசர எச்சரிக்கை:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: மூக்கில் இருந்து ரத்தம் அல்லது சீழ் வடிந்தால் உடனடி அறுவை சிகிச்சை நிபுணரை அணுகவும்]`

---

## 5. Clinical Evidence & Bibliography Register

| Ref ID | Supported Clinical Claim | Primary Source / Authors | Year | Journal / Publisher | DOI / URL | Level of Evidence | Verification Status |
|:---:|---|---|:---:|---|---|:---:|:---:|
| `REF-27-01` | Success of lateral window approach, implant survival, Schneiderian membrane perforation rates. | **Pjetursson BE, Tan WC, Zwahlen M, Lang NP** | 2008 | *J Clin Periodontol* 35(Suppl 8):216–240 | `10.1111/j.1600-051X.2008.01271.x` | Level 1 (Systematic Review & Meta-Analysis) | `VERIFIED IN PROJECT SOURCE (DOI CONFIRMED)` |
| `REF-27-02` | Success of transalveolar crestal approach, indications for localized vertical deficiencies. | **Tan WC, Lang NP, Zwahlen M, Pjetursson BE** | 2008 | *J Clin Periodontol* 35(Suppl 8):241–254 | `10.1111/j.1600-051X.2008.01272.x` | Level 1 (Systematic Review & Meta-Analysis) | `VERIFIED IN PROJECT SOURCE (DOI CONFIRMED)` |

---

## 6. Clinical Safety, Risk & Emergency Review

| Safety Dimension | Mandatory Clinical Invariant | Reviewer Findings / Notes |
|---|---|---|
| **Schneiderian Membrane Perforation** | Most frequent complication (~10–25%). Is patient guidance regarding sinus integrity clear and reassuring? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Maxillary Sinusitis Risk** | Postoperative bacterial infection or graft contamination. Are symptoms clearly explained? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Pressure Precautions (Nose-Blowing)** | Strict prohibition of forceful nose-blowing, deep diving, and air travel for 10–14 days. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Graft Maturation Timeframe** | 4 to 9 months healing required prior to implant placement or occlusal loading. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Piezoelectric Instrumentation** | Use of ultrasonic micro-vibrations to minimize soft-tissue Schneiderian tearing. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |

---

## 7. Visual & Educational Media Review

| Asset Identifier | Asset Type & Purpose | Reviewer Visual Accuracy Assessment |
|---|---|---|
| `/images/procedures/sinus-lift.svg` | Procedure Cover Illustration | `[VERIFIED IN SOURCE — Present in apps/web/public/images/procedures/]` |
| `apps/web/src/components/3d/procedure3DRegistry.ts` | 3D Configuration Slot (Slug: `sinus-lift`, Model State: `IN_DEVELOPMENT`, 2D Fallback Active) | `[VERIFIED IN SOURCE — 3D development currently paused]` |
| `YouTubeClickToLoadPlayer` | Educational Video Asset | `NOT AVAILABLE IN CURRENT SOURCE` |

---

## 8. Outstanding Clinical Questions Register

| Query ID | Clinical Question | Background & Risk Context | Required Specialty | Resolution Status |
|:---:|---|---|:---:|:---:|
| `Q-27-01` | Does the distinction between lateral window vs. transcrestal techniques require a more detailed comparative table for patients? | Clinical nuance: residual bone height $>5$ mm (crestal) vs. $<4$ mm (lateral window). | Maxillofacial Surgeon / Periodontist | **OPEN — REQUIRES PROFESSIONAL REVIEW** |
| `Q-27-02` | How explicitly should post-operative sinusitis symptoms vs. normal transient rhinitis be differentiated in the patient text? | Preventing patient panic over minor clear nasal dripping while ensuring acute sinusitis is recognized. | Specialist Reviewer / ENT Surgeon | **OPEN — REQUIRES PROFESSIONAL REVIEW** |
| `Q-27-03` | Is the Tamil term `சைனஸ் காற்றுப்பை` clinically accurate and reassuring for South Indian patient comprehension? | Ensuring anatomical understanding without linguistic distortion. | Bilingual Specialist Reviewer | **OPEN — REQUIRES PROFESSIONAL REVIEW** |

---

## 9. Standardized 18-Point Review Checklist

| # | Evaluation Criterion | Rating (`PASS` / `FAIL` / `NEEDS_CLARIFICATION`) | Written Clinical Notes (Mandatory for FAIL / Clarification) |
|:---:|---|:---:|---|
| 1 | Clinical Indication & Bone Height Criteria Accuracy | `[REVIEWER INPUT]` | |
| 2 | Systematic Review Evidence Quality (Pjetursson & Tan) | `[REVIEWER INPUT]` | |
| 3 | Schneiderian Membrane Complication Transparency | `[REVIEWER INPUT]` | |
| 4 | Surgical Sequence (Osteotomy, Elevation, Grafting) | `[REVIEWER INPUT]` | |
| 5 | Post-Operative Sinus Pressure Precautions (Nose-Blowing) | `[REVIEWER INPUT]` | |
| 6 | Bone Maturation Expectations (6–9 Months) | `[REVIEWER INPUT]` | |
| 7 | Emergency Escalation Guidance (Epistaxis, Sinusitis) | `[REVIEWER INPUT]` | |
| 8 | Lay Language Readability for Surgical Candidates | `[REVIEWER INPUT]` | |
| 9 | English Clinical Precision | `[REVIEWER INPUT]` | |
| 10 | Tamil Clinical Precision | `[REVIEWER INPUT]` | |
| 11 | Bilingual Clinical Equivalence | `[REVIEWER INPUT]` | |
| 12 | No Mixed-Language Leaks in Tamil View | `[REVIEWER INPUT]` | |
| 13 | Citation & DOI Accuracy | `[REVIEWER INPUT]` | |
| 14 | Visual Anatomical Accuracy (Schneiderian Elevation) | `[REVIEWER INPUT]` | |
| 15 | Piezoelectric / Surgical Tool Representation | `[REVIEWER INPUT]` | |
| 16 | Non-Diagnostic Educational Disclaimers | `[REVIEWER INPUT]` | |
| 17 | Omission of Prescriptive Medication Dosing | `[REVIEWER INPUT]` | |
| 18 | Clearance of Surgical Questions (Q-27-01/03) | `[REVIEWER INPUT]` | |

---

## 10. Specialist Review Decision & Instructions

- **Specialist Professional Decision:** `[ APPROVE  |  REVISION_REQUIRED  |  REJECT  |  ESCALATE_FURTHER ]`
- **Clinical Summary Rationale:** `[SPECIALIST REVIEWER INPUT]`
- **Required Revisions (if applicable):** `[SPECIALIST REVIEWER INPUT]`

---

## 11. Specialist Credentials & Signoff Record `[PROPOSED — FUTURE POLICY]`

| Reviewer Credential Field | Specialist Reviewer Input | Verification Requirement |
|---|---|---|
| **Full Professional Name** | `[SPECIALIST REVIEWER INPUT]` | Mandatory |
| **Professional Degrees** | `[e.g., BDS, MDS (OMFS/Perio), DDS, Board Certified]` | Mandatory |
| **Dental / Medical License Number** | `[SPECIALIST REVIEWER INPUT]` | Mandatory |
| **Licensing Board & Jurisdiction** | `[State / National Dental Council]` | `REQUIRES JURISDICTION-SPECIFIC VALIDATION` |
| **Clinical Specialty** | `[Oral & Maxillofacial Surgery / Periodontics]` | `REQUIRES SPECIALTY VALIDATION` |
| **Reviewed Language(s)** | `[ English Only / Tamil Only / Both Languages ]` | Mandatory |
| **Conflict of Interest Declaration** | `[ I declare no conflict of interest / Disclosed: ... ]` | Mandatory |
| **Date of Professional Signoff** | `[YYYY-MM-DD]` | Mandatory |
| **Formal Signature** | `[SPECIALIST REVIEWER INPUT]` | Mandatory |

---

*End of Clinical Review Dossier: Procedure #27 (Sinus Lift / Sinus Augmentation).*
