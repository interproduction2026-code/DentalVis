# DentalVis — Global Patient-Friendly Language Overhaul Report

## Overview

This milestone transforms the DentalVis bilingual education platform (English and Tamil) into a clear, plain-language learning experience designed for patients, families, caregivers, and students with no prior dental or medical training.

All canonical routes, procedure slugs, category associations, clinical safety notices, YouTube video links, and interactive 3D models (`GLB` assets and manifests) remain intact. All `48` 3D anatomical models continue to carry their unaltered clinical status (`clinicallyApproved: false`, `PENDING_CLINICAL_REVIEW`), and no `"2.0"` product branding was added to any user-facing surface.

---

## 1. Content Areas Audited & Simplified

| Area | Scope | Key Improvements |
|---|---|---|
| **Canonical Catalogue (`packages/common/src/index.ts`)** | `6` care categories, `15` dental areas/specialties, `48` procedures (`summaryEn/Ta`, `overviewHtmlEn/Ta`, `anesthesiaType`, `primaryDepartmentName`) | Rewrote textbook prose into conversational English and natural Tamil; placed everyday wording first with medical terms only in helpful secondary parentheses; removed pain-free guarantees and unverified numerical claims. |
| **10-Question Patient Guides (`apps/web/src/lib/patientGuides.ts` + `ProcedureDetailClientView.tsx`)** | All `48` procedures | Replaced generic placeholder bullets across Sections 1–5 with tailored bilingual answers covering: what it is, problem addressed, why needed, comfort/pain expectations (`varies by person`), typical visit duration, step-by-step visit breakdown, aftercare/recovery expectations, what to do, what to avoid, when to call a dentist, and tailored FAQs. Simplified `71` technical phrasing blocks inside step breakdowns. |
| **Everyday Bilingual Search (`apps/web/src/lib/procedureSearch.ts`)** | All `48` procedures (EN & Tamil) | Added everyday symptom aliases (`tooth pain`, `broken tooth`, `false teeth`, `wisdom tooth pain`, `bleeding gums`, `canker sore`, `laughing gas`, `பல் வலி`, `உடைந்த பல்`, `செயற்கை பல்`, `ஞானப்பல் வலி`, `ஈறு இரத்தம்`) and weighted scoring so searches match relevant procedures rather than unrelated entries sharing common substrings like `"tooth"`. |
| **3D Anatomy Labels (`apps/web/src/components/3d/patientAnatomyLabels.ts`, `manifestAdapter.ts`, `AnatomyControlsOverlay.tsx`, `ProcedureAnatomy3D.tsx`, `types.ts`)** | All `48` manifests (`174` total anatomical structures) | Added a patient-first mapping layer presenting plain-language titles and functional explanations (`"what it does"`) first, with optional smaller secondary `Clinical term:` / `மருத்துவப் பெயர்:` labels underneath and translated `jawScope` descriptions (`jawScopeTa`). Underlying `.manifest.json` and `.glb` files were not altered. |
| **Welcome & Dashboard (`apps/web/src/app/page.tsx`, `apps/web/src/app/home/page.tsx`, `WelcomePhotoGallery.tsx`)** | Home entry, quick-access portals, featured cards, specialty shortcuts | Updated headings, search placeholders, category labels, and subtitles into patient-friendly language while preserving existing layout and top navigation. |
| **Explore & Dental Trauma (`apps/web/src/app/explore/ExploreClientView.tsx`, `ExploreHeroShowcase.tsx`, `CategoryClientView.tsx`, `ProcedureCard.tsx`)** | Category browser, showcase carousel, category pages | Clarified category prompts, search examples, card alt text, and the dental injury first-aid section (holding a knocked-out adult tooth only by the white crown, keeping it moist in cold milk/saliva, acting within 30–60 minutes, and never pushing a knocked-out baby tooth back into the gums). |
| **Symptoms & Urgent Red Flags (`apps/web/src/app/symptoms/page.tsx`)** | Common symptoms grid, urgency tags, emergency box | Rewrote symptom causes in everyday terms, added direct `Next step:` guidance and urgency badges per card, and added a prominent emergency red-flag box clarifying when to seek immediate dental or hospital care without diagnosing conditions or implying replacement for a dentist. |
| **Shared Disclaimers & Localization (`packages/ui/src/index.tsx`, `apps/web/src/lib/localization.ts`, `apps/web/src/components/Footer.tsx`)** | Global footer, disclaimers, numbing labels | Updated `ClinicalDisclaimerBanner` and `ANESTHESIA_TYPE_TA_MAP` to plain English and natural Tamil noting individual variation. |

---

## 2. Plain-Language Terminology Mapping Examples

| Former Technical Term | Patient-Friendly Wording Shown First | Secondary Clinical Reference (Where Helpful) |
|---|---|---|
| Dental caries | Tooth decay / Cavity | `(Dental caries)` in secondary notes when helpful |
| Gingivitis / Periodontal disease | Swollen or irritated gums / Gum disease | `Gum Disease Care` / `(Periodontics)` |
| Gingiva / Gingival tissue | Gums | `Clinical term: Gingiva` in 3D card |
| Pulp / Dental pulp | Soft inner tooth nerve | `Clinical term: Dental Pulp` |
| Enamel | Hard outer tooth layer | `Clinical term: Enamel` |
| Dentin | Softer layer under the outer tooth shell | `Clinical term: Dentin` |
| Alveolar bone / Mandible / Maxilla | Bone holding teeth / Lower jawbone / Upper jawbone | Shown as secondary `Clinical term:` inside 3D structure card |
| Osseointegration | Time for jawbone to bond around the post | `Natural bonding with jawbone` |
| Tooth avulsion | Knocked-out adult tooth | Everyday trauma instructions first |
| Prosthesis / Edentulous ridge | Replacement tooth / Empty gum space | Everyday explanation |
| Bioceramic obturation / Retrograde | Sealing the cleaned root channels / Cleaning the root tip area | — |
| Anxiolysis | Calming medicine to help you relax | — |

---

## 3. Clinical Integrity & Safety Posture

- **Clinical approval untouched**: All `48` 3D manifests retain `clinicallyApproved: false` and `clinicalApprovalStatus: "PENDING_CLINICAL_REVIEW"`.
- **No fabricated claims**: Removed phrasing promising `"pain-free"` treatment or unverified outcomes/recovery guarantees; added notes that comfort and healing vary by person.
- **Educational scope**: `Symptoms` and procedure disclaimers state clearly that DentalVis supports learning and dentist conversations rather than diagnosing conditions or replacing an in-person exam.

---

## 4. Build, Automated Test & Verification Summary

- **Packages & Production Build** (run after final edits):
  - `pnpm --filter @dentalvis/common build` (`tsc --noEmit`): Passed
  - `pnpm --filter @dentalvis/ui build` (`tsc --noEmit`): Passed
  - `pnpm --filter web typecheck` (`tsc --noEmit`): Passed
  - `pnpm --filter web build` (`next build`): Passed (`60/60` static and `48` SSG `/procedures/[slug]` pages)
- **Vitest Automated Suite (`packages/database`)**:
  - `24` non-PostgreSQL unit & integration test files (`318` tests) passed (`seedPlanner`, `procedureVisualizationInventory`, `visualizationCoverage`, `procedureContentQuality`, `systemIntegration`, `catalogueIntegrity`, `searchAndDiscovery`, `exploreIntegration`, `procedureDetailIntegration`, etc.).
  - `4` live PostgreSQL governance test suites (`auditLogImmutability`, `governanceApiPipeline`, `governancePersistenceIntegration`, `sessionRevocationIntegration`) require a running `localhost:5432` PostgreSQL instance and were excluded from the offline run.
- **Everyday Search, Guide & Manifest Check (`verify_search_and_manifests.ts` against `next start -p 3100`)**:
  - Tested everyday EN & Tamil queries (`"tooth pain"`, `"broken tooth"`, `"false teeth"`, `"wisdom tooth pain"`, `"bleeding gums"`, `"canker sore"`, `"laughing gas"`, `"பல் வலி"`, `"உடைந்த பல்"`, `"செயற்கை பல்"`, `"ஞானப்பல் வலி"`, `"ஈறு இரத்தம்"`) — all returned relevant targeted procedures.
  - Verified `48/48` `patientGuides.ts` entries complete and `48/48` 3D manifests (`174` structures, `82` secondary clinical labels, `0` incomplete structures, `48` `PENDING_CLINICAL_REVIEW`).
  - Verified `73/73` HTTP routes (`/`, `/home`, `/explore`, `/symptoms`, `15` specialty routes, `6` care-topic routes, `48` procedure detail routes) returned HTTP `200`.
- **Browser QA (`http://localhost:3100`, `1440×900` desktop & `390×844` mobile)**:
  - Verified Welcome (`/`), Dashboard (`/home`) live search dropdown (`"tooth pain"` and `"false teeth"`), Explore (`/explore`, `/explore/dental-trauma-emergency`), Symptoms (`/symptoms`), and Root Canal (`/procedures/root-canal-treatment`) including interactive 3D structure selection and EN/Tamil switching prior to the final 2-file copy/wrapping tweak (after which `tsc`, `next build`, and `24/24` Vitest suites were re-run cleanly).
