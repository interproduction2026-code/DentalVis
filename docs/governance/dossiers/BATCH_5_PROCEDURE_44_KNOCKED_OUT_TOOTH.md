# Clinical Review Dossier: Knocked-Out Permanent Tooth Emergency Management (EMRG-AVL-01)
## Priority Clinical Review Dossier — Tier 2 Governance

> **Dossier Identifier:** `DOSSIER-EMRG-AVL-01-REV-01`  
> **Status:** `PREPARED — AWAITING PROFESSIONAL REVIEW`  
> **Governance Classification:** **TIER_2 (Moderate Risk / Dental Trauma & Emergency Replantation)**  
> **Reviewer Qualification Requirements:** Licensed Dental Practitioner with verified expertise in Dental Traumatology, Endodontics, or Pediatric Dentistry (`REQUIRES JURISDICTION-SPECIFIC VALIDATION`).  
> **Clinical Notice:** *This dossier is an editorial review instrument compiling the exact clinical text and bibliography implemented in the DentalVis codebase for Procedure #44. It does NOT constitute professional approval or authorization for publication.*

---

## 1. Dossier Metadata & Snapshot Identity

| Metadata Field | Canonical Snapshot Value | Technical Implementation Status |
|---|---|:---:|
| **Procedure ID** | `33333333-3333-4333-a333-333333333344` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Canonical Code** | `EMRG-AVL-01` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Procedure Slug** | `knocked-out-tooth-avulsion` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Primary Clinical Department** | `Dental Trauma & Emergency Treatments (EMRG)` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Secondary Clinical Department(s)** | `Endodontics (ENDO)`, `Pediatric Dentistry (PEDO)` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Catalogue Batch** | Batch 5 (Position #44 / Slot #44) | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Governance Tier** | `TIER_2` | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Estimated Clinical Duration** | 60 Minutes | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Anesthesia Modality** | Local Infiltration / Regional Block | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Content Status in Code** | `DRAFT` (Strictly returns HTTP 404 in production) | `[VERIFIED — EXISTING IMPLEMENTATION]` |
| **Content Revision Hash** | `RFC8785-SHA256: 9cf698069b5ce5857c20a7fbf9bffa735c36f079-EMRG-AVL-01` | `[PROPOSED — FUTURE POLICY]` |
| **Dossier Preparation Date** | 2026-11-22 | `[VERIFIED — EXISTING IMPLEMENTATION]` |

---

## 2. Procedure Overview & Clinical Boundaries

- **Title (English):** Knocked-Out Tooth Emergency Management
- **Title (Tamil):** முழுமையாக விழுந்த பல் அவசர சிகிச்சை (Avulsed Permanent Tooth Management)
- **Primary Clinical Purpose:** To deliver time-critical emergency first-aid education for traumatic avulsion of permanent teeth, emphasizing immediate replantation, physiological storage media, flexible splinting, and prominent contraindication against replanting deciduous (primary) teeth.
- **Strict Safety Mandate (Primary Tooth Warning):** Primary (baby) teeth must **NEVER** be replanted. Replanting a primary tooth risks severe infection and permanent developmental injury to the underlying developing adult tooth germ.
- **Mandatory Patient Disclaimer:**  
  *"DentalVis provides visual educational content to help patients understand common dental procedures. It does not provide medical diagnosis, individual treatment planning, or clinical advice."*

---

## 3. Complete English Clinical Content

### 3.1 Patient-Facing Summary
> *"EMERGENCY: Primary (baby) teeth must NEVER be replanted. Time-critical physiological preservation, replantation, and flexible stabilization of displaced permanent teeth."*  
> *(Source: `packages/common/src/index.ts:1372-1373`)*

### 3.2 Clinical Overview (HTML)
```html
<p>Complete tooth avulsion (traumatic total displacement from the alveolar socket) represents an acute dental emergency where immediate action directly determines long-term tooth survival. In accordance with International Association of Dental Traumatology (IADT 2020) clinical practice guidelines, primary (baby) teeth must NEVER be replanted, as doing so poses severe risks of mechanical trauma and infectious injury to the underlying permanent tooth germ. For permanent teeth, prompt emergency intervention is paramount. If comfortable, the tooth should be gently reinserted into the socket immediately at the injury site after a brief cold saline or milk rinse, handling exclusively by the crown. When immediate replantation is impossible, the tooth must be kept in a physiological storage medium—ideally cold bovine milk, Hank's Balanced Salt Solution (HBSS), or saline—never allowed to dry or stored in plain tap water. At the dental clinic, the clinician gently clears the socket under local anesthesia, repositions the tooth, and places a passive flexible splint for approximately two weeks. Tetanus immunization status is evaluated, systemic antibiotics may be prescribed based on clinical presentation, and endodontic intervention is tailored to apical maturity: mature permanent teeth with closed apices generally require endodontic extirpation initiated within 7 to 14 days to prevent inflammatory root resorption, whereas immature open-apex teeth are monitored for spontaneous pulpal revascularization.</p>
```
*(Source: `packages/common/src/index.ts:1382`)*

### 3.3 Clinical Indications & Contraindications
- **Indications:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Traumatic avulsion of permanent incisors within critical extra-alveolar timeframe]`
- **Contraindications (Absolute & Relative):** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed based on source: Avulsion of primary (deciduous) teeth (ABSOLUTE CONTRAINDICATION), severe alveolar bone crush fractures, advanced periodontal disease with hopeless prognosis, prolonged dry time >60 min with necrotic PDL where delayed replantation has poor long-term prognosis]`

### 3.4 Procedural Steps (Patient-Facing Sequence)
*(Source: `apps/web/src/app/procedures/[slug]/ProcedureDetailClientView.tsx:1290-1327`)*

| Step # | Clinical Step Title | Patient Description |
|:---:|---|---|
| 1 | **Permanent Tooth First Aid (Never Replant Baby Teeth)** | Deciduous teeth must NEVER be replanted. Permanent teeth are handled solely by the crown, rinsed briefly in cold saline if soiled, and kept in cold milk or HBSS. |
| 2 | **Socket Inspection, Gentle Debridement & Replantation** | Under local anesthesia, the alveolar socket is gently cleared of blood clots and the tooth is repositioned into its anatomical position without force. |
| 3 | **Flexible Splinting & Occlusal Verification** | A passive, flexible splint is bonded to adjacent teeth to stabilize the replanted tooth while allowing physiological micromovement for PDL healing. |
| 4 | **Tetanus Review & Tailored Endodontic Management** | Tetanus status is assessed; mature teeth with closed apices generally require endodontics within 7–14 days, while immature open-apex teeth are monitored for revascularization. |

### 3.5 Recovery, Aftercare & Red-Flag Warnings
- **Soft Diet & Hygiene Guidance:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Soft diet for 2 weeks, gentle chlorhexidine rinsing, avoidance of biting on splinted tooth]`
- **Red-Flag Emergency Symptoms:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: Spreading facial swelling, fever, splint detachment, severe throbbing pain]`

---

## 4. Complete Tamil Clinical Content (தமிழ் உள்ளடக்கம்)

### 4.1 நோயாளி சுருக்கம் (Summary)
> *"அவசர எச்சரிக்கை: பால் பற்களை ஒருபோதும் மீண்டும் பொருத்தக் கூடாது! விபத்தினால் விழுந்த நிரந்தரப் பல்லை அவசரமாகப் பாதுகாத்து மீண்டும் பொருத்தும் சிகிச்சை."*  
> *(Source: `packages/common/src/index.ts:1373`)*

### 4.2 செயல்முறை கண்ணோட்டம் (Clinical Overview HTML)
```html
<p>அடிபடுதல் அல்லது விபத்து காரணமாக பல் வேருடன் முழுமையாக வெளியே விழுந்துவிடுவது (Tooth Avulsion) ஒரு தீவிர அவசர நிலையாகும். சர்வதேச பல் மருத்துவ வழிகாட்டுதல்களின்படி (IADT Guidelines), குழந்தைகளின் பால் பற்களை எக்காரணம் கொண்டும் மீண்டும் பொருத்த முயற்சிக்கக் கூடாது. அவ்வாறு செய்தால் ஈறுகளுக்கு அடியில் வளரும் நிரந்தர பல் மொட்டு கடுமையான தொற்றுக்கு ஆளாகி நிரந்தரமாகப் பாதிக்கப்படலாம். விழுந்தது நிரந்தரப் பல்லாக இருந்தால், காலம் தாழ்த்தாமல் உடனடியாகச் செயல்படுவது மிக அவசியம். பல்லின் வேர்ப் பகுதியைத் தொடாமல், மேல் மகுடப் பகுதியை மட்டுமே பிடித்து, அழுக்குகள் இருந்தால் குளிர்ந்த பாலில் லேசாகக் கழுவி உடனடியாக மீண்டும் அந்த இடத்திலேயே பொருத்த முயற்சிக்கலாம். உடனடியாகப் பொருத்த முடியாத சூழலில், பல்லை ஒருபோதும் உலர விடாமல் குளிர்ந்த பால் அல்லது ஹாங்க்ஸ் உப்பு கரைசலில் (HBSS) போட்டு அவசரமாக பல் மருத்துவரிடம் கொண்டு செல்ல வேண்டும் (சாதாரண தண்ணீரில் வைக்கக் கூடாது). மருத்துவர் அப்பகுதியை மென்மையாக மரத்துப்போகச் செய்து, ரத்தக்கட்டுகளை அகற்றி, பல்லை அதன் சரியான இடத்தில் பொருத்தி, பக்கத்து பற்களோடு மெல்லிய நெகிழ்வான கம்பி (Flexible Splint) மூலம் 2 வாரங்களுக்கு அசையாமல் கட்டி வைப்பார். வேர் முழுமையாக மூடிய பெரியவர்களின் பற்களுக்கு 7 முதல் 14 நாட்களுக்குள் வேர்க்கால் சிகிச்சை தொடங்குவது எலும்பு உறிஞ்சுதலைத் தடுக்க அவசியமாகும்; வேர் முனையளவு திறந்திருக்கும் இளம் பற்களுக்கு நரம்பு மீட்சி தொடர்ந்து கண்காணிக்கப்படும்.</p>
```
*(Source: `packages/common/src/index.ts:1383`)*

### 4.3 படிநிலைகள் (Procedural Steps in Tamil)
*(Source: `apps/web/src/app/procedures/[slug]/ProcedureDetailClientView.tsx:1290-1327`)*

| படி # | படி தலைப்பு | நோயாளி விளக்கம் |
|:---:|---|---|
| 1 | **நிரந்தரப் பல் முதலுதவி (பால் பற்களை மீண்டும் பொருத்தக் கூடாது)** | பால் பற்களை ஒருபோதும் மீண்டும் பொருத்தக் கூடாது! நிரந்தரப் பல்லின் மகுடத்தை மட்டுமே தொட்டு, குளிர்ந்த பால் அல்லது ஹாங்க்ஸ் கரைசலில் வைத்து அவசரமாகக் கொண்டுவர வேண்டும். |
| 2 | **எலும்புக்குழி பரிசோதனை & பல்லை மீண்டும் பொருத்துதல்** | மயக்க மருந்து வழங்கப்பட்டு, எலும்புக்குழி மென்மையாகச் சுத்தம் செய்யப்பட்டு, பல் மீண்டும் அதன் சரியான இடத்தில் மென்மையாகப் பொருத்தப்படுகிறது. |
| 3 | **நெகிழ்வான கம்பி மூலம் கட்டுதல் & கடி அமைப்பு ஆய்வு** | பக்கத்து பற்களுடன் சேர்த்து மெல்லிய நெகிழ்வான கம்பி (Flexible Splint) ஒட்டப்பட்டு பல் அசையாமல் நிலைநிறுத்தப்படுகிறது. |
| 4 | **தடுப்பூசி ஆய்வு & தனிப்பயனாக்கப்பட்ட வேர்க்கால் சிகிச்சை** | டெட்டனஸ் தடுப்பூசி சரிபார்க்கப்படுகிறது; வேர் மூடிய முதிர்ந்த பற்களுக்கு 7-14 நாட்களுக்குள் வேர்க்கால் சிகிச்சையும், இளம் பற்களுக்கு நரம்பு மீட்சி கண்காணிப்பும் மேற்கொள்ளப்படுகிறது. |

### 4.4 பிந்தைய பராமரிப்பு & அவசர எச்சரிக்கைகள்
- **பராமரிப்பு வழிகாட்டல்:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: 2 வாரங்களுக்கு மென்மையான உணவு உட்கொள்ள வேண்டும்]`
- **அவசர எச்சரிக்கை:** `[NOT AVAILABLE IN CURRENT SOURCE — Proposed: கம்பி கழன்றுவிட்டாலோ அல்லது தாங்க முடியாத வலி ஏற்பட்டாலோ உடனடியாக மருத்துவரை அணுகவும்]`

---

## 5. Clinical Evidence & Bibliography Register

| Ref ID | Supported Clinical Claim | Primary Source / Authors | Year | Journal / Publisher | DOI / URL | Level of Evidence | Verification Status |
|:---:|---|---|:---:|---|---|:---:|:---:|
| `REF-44-01` | IADT guidelines for trauma first aid, replantation, storage media, flexible splinting, and endodontics. | **Fouad AF, Abbott PV, Tsilingaridis G, et al.** | 2020 | *Dental Traumatology* 36(4):331–342 | `10.1111/edt.12573` | Level 1 (International Association Practice Guideline) | `VERIFIED IN PROJECT SOURCE (DOI CONFIRMED)` |

---

## 6. Clinical Safety, Risk & Emergency Review

| Safety Dimension | Mandatory Clinical Invariant | Reviewer Findings / Notes |
|---|---|---|
| **Primary Tooth Prohibition** | Absolute prohibition against replanting deciduous teeth to protect succedaneous germ. Is warning prominent? | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **PDL Cell Viability** | Critical handling rule: touch crown only, never scrape root, physiological storage media only (milk, HBSS). | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Splinting Flexibility** | Passive/flexible splint for ~2 weeks (not rigid fixation) to promote physiological PDL remodeling and avoid ankylosis. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Endodontic Timing Nuance** | Closed apices require endodontics at 7–14 days (before splint removal); open apices monitored for revascularization. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |
| **Tetanus Prophylaxis** | Recommendation to review tetanus booster status if avulsion occurred outdoors or in soil/dirty environment. | `[REVIEWER INPUT: Adequate / Inadequate / Notes]` |

---

## 7. Visual & Educational Media Review

| Asset Identifier | Asset Type & Purpose | Reviewer Visual Accuracy Assessment |
|---|---|---|
| `/images/procedures/knocked-out-tooth-avulsion.svg` | Procedure Cover Illustration | `[VERIFIED IN SOURCE — Present in apps/web/public/images/procedures/]` |
| `apps/web/src/components/3d/procedure3DRegistry.ts` | 3D Configuration Slot (Slug: `knocked-out-tooth-avulsion`, Model State: `IN_DEVELOPMENT`, 2D Fallback Active) | `[VERIFIED IN SOURCE — 3D development currently paused]` |
| `YouTubeClickToLoadPlayer` | Educational Video Asset | `NOT AVAILABLE IN CURRENT SOURCE` |

---

## 8. Outstanding Clinical Questions Register

| Query ID | Clinical Question | Background & Risk Context | Required Specialty | Resolution Status |
|:---:|---|---|:---:|:---:|
| `Q-44-01` | Should the patient guide explicitly mention antibiotic prophylaxis options (e.g. doxycycline vs. amoxicillin) or keep antibiotic advice strictly general? | Risk of prescribing self-medication vs. reassuring patients about potential clinical systemic coverage. | Dental Traumatologist / Endodontist | **OPEN — REQUIRES PROFESSIONAL REVIEW** |
| `Q-44-02` | Does the distinction between mature closed apices and immature open apices require additional lay-friendly anatomical illustration in the visual guide? | Ensuring parents of traumatized children understand why a baby tooth is not replanted while an immature permanent tooth is monitored. | Pediatric Dentist / Specialist Reviewer | **OPEN — REQUIRES PROFESSIONAL REVIEW** |
| `Q-44-03` | Is the Tamil phrasing `பால் பற்களை ஒருபோதும் மீண்டும் பொருத்தக் கூடாது` sufficiently prominent to prevent well-intentioned parents from replanting toddler teeth? | Emergency life-safety warning clarity in Tamil patient populations. | Bilingual Pediatric Dentist | **OPEN — REQUIRES PROFESSIONAL REVIEW** |

---

## 9. Standardized 18-Point Review Checklist

| # | Evaluation Criterion | Rating (`PASS` / `FAIL` / `NEEDS_CLARIFICATION`) | Written Clinical Notes (Mandatory for FAIL / Clarification) |
|:---:|---|:---:|---|
| 1 | Primary Tooth Non-Replantation Warning Prominence | `[REVIEWER INPUT]` | |
| 2 | IADT 2020 Guideline Concordance | `[REVIEWER INPUT]` | |
| 3 | Physiological Storage Media Accuracy (Milk, HBSS, Saline) | `[REVIEWER INPUT]` | |
| 4 | First-Aid Handling Instructions (Crown-only, no scraping) | `[REVIEWER INPUT]` | |
| 5 | Socket Preparation & Gentle Replantation Description | `[REVIEWER INPUT]` | |
| 6 | Flexible Splinting Rationale vs. Rigid Fixation | `[REVIEWER INPUT]` | |
| 7 | Endodontic Timing (7–14 Days Closed Apex vs. Open Apex) | `[REVIEWER INPUT]` | |
| 8 | Tetanus & Infection Risk Communication | `[REVIEWER INPUT]` | |
| 9 | Lay Language Readability under Acute Stress | `[REVIEWER INPUT]` | |
| 10 | English Clinical Precision | `[REVIEWER INPUT]` | |
| 11 | Tamil Clinical Precision | `[REVIEWER INPUT]` | |
| 12 | Bilingual Clinical Urgency Equivalence | `[REVIEWER INPUT]` | |
| 13 | No Mixed-Language Leaks in Tamil View | `[REVIEWER INPUT]` | |
| 14 | IADT DOI Citation Validity | `[REVIEWER INPUT]` | |
| 15 | Visual Anatomical / Clinical Tool Accuracy | `[REVIEWER INPUT]` | |
| 16 | Non-Diagnostic Educational Disclaimers | `[REVIEWER INPUT]` | |
| 17 | Omission of Prescriptive Drug Dosing | `[REVIEWER INPUT]` | |
| 18 | Clearance of Trauma Nuances (Q-44-01/03) | `[REVIEWER INPUT]` | |

---

## 10. Reviewer Decision & Remediation Instructions

- **Professional Decision:** `[ APPROVE  |  REVISION_REQUIRED  |  REJECT  |  ESCALATE_TO_SPECIALIST ]`
- **Clinical Summary Rationale:** `[REVIEWER INPUT]`
- **Required Revisions (if applicable):** `[REVIEWER INPUT]`

---

## 11. Reviewer Credentials & Signoff Record `[PROPOSED — FUTURE POLICY]`

| Reviewer Credential Field | Reviewer Input | Verification Requirement |
|---|---|---|
| **Full Professional Name** | `[REVIEWER INPUT]` | Mandatory |
| **Professional Degrees** | `[e.g., BDS, MDS, DDS, Trauma Credential]` | Mandatory |
| **Dental License Number** | `[REVIEWER INPUT]` | Mandatory |
| **Licensing Board & Jurisdiction** | `[State / National Dental Council]` | `REQUIRES JURISDICTION-SPECIFIC VALIDATION` |
| **Clinical Specialty** | `[Pediatric Dentistry / Endodontics / OMFS / General]`| `REQUIRES VALIDATION` |
| **Reviewed Language(s)** | `[ English Only / Tamil Only / Both Languages ]` | Mandatory |
| **Conflict of Interest Declaration** | `[ I declare no conflict of interest / Disclosed: ... ]` | Mandatory |
| **Date of Professional Signoff** | `[YYYY-MM-DD]` | Mandatory |
| **Formal Signature** | `[REVIEWER INPUT]` | Mandatory |

---

*End of Clinical Review Dossier: Procedure #44 (Knocked-Out Permanent Tooth Emergency Management).*
