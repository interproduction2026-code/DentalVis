// packages/common/src/index.ts
// DentalVis — Canonical Domain Types & Clinical Taxonomy (RFC 8785 Compatible)
// Architecture Baseline v1.9.1 — Phase 2.2 Canonical Procedures & Departments

export type ContentLanguage = 'en' | 'ta';

export type ContentStatus = 
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'PUBLISHED'
  | 'ARCHIVED';

export type ApprovalDecision = 'APPROVED' | 'REJECTED';

export type GovernanceTier = 'TIER_1' | 'TIER_2' | 'TIER_3';

// ----------------------------------------------------------------------
// CLINICAL REVIEW BOARD (CRB) GOVERNANCE TAXONOMY & TYPES (M6.1.2)
// ----------------------------------------------------------------------
export * from './governance';
export * from './editorial';
export * from './repository';

export interface ExploreCategory {
  id: string;
  slug: string;
  titleEn: string;
  titleTa: string;
  descriptionEn: string;
  descriptionTa: string;
  iconName: string;
  featuredProcedureSlugs: string[];
}

export interface DepartmentDto {
  id: string;
  code: string;
  slug: string;
  nameEn: string;
  nameTa: string;
  descriptionEn: string;
  descriptionTa: string;
}

export interface ProcedureSummary {
  id: string;
  slug: string;
  code: string;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  durationMinutes?: number;
  anesthesiaType?: string;
  primaryDepartmentName: string;
  primaryDepartmentCode?: string;
  secondaryDepartmentCodes?: string[];
  exploreCategorySlugs: string[];
  governanceTier?: GovernanceTier;
  contentStatus: ContentStatus;
}

export interface ProcedureDetail extends ProcedureSummary {
  overviewHtmlEn: string;
  overviewHtmlTa: string;
  coverImage?: {
    url: string;
    altEn: string;
    altTa: string;
    caption?: string;
  };
  has3DModel: boolean;
  model3DId?: string;
  interactiveStepsCount: number;
  videoId?: string;
  videoDurationText?: string;
}

// ----------------------------------------------------------------------
// IMMUTABLE REVISION SNAPSHOT SCHEMA (RFC 8785 TARGET)
// ----------------------------------------------------------------------

export interface ProcedureRevisionSnapshot {
  procedureId: string;
  language: ContentLanguage;
  revisionNumber: number;
  title: string;
  slug: string;
  summary: string;
  overviewHtml: string;
  sanitizerVersion: string;
  coverMedia?: {
    providerAssetId: string;
    contentHash: string;
    secureUrl: string;
  };
  model3DMedia?: {
    providerAssetId: string;
    contentHash: string;
    secureUrl: string;
  };
  interactiveSteps: Array<{
    stepNumber: number;
    titleEn: string;
    titleTa: string;
    instructionEn: string;
    instructionTa: string;
    cameraPosition?: [number, number, number];
    cameraTarget?: [number, number, number];
  }>;
  disclaimer: string;
}

// ----------------------------------------------------------------------
// TAXONOMY: 6 CANONICAL EXPLORE CATEGORIES (PATIENT-FACING)
// ----------------------------------------------------------------------

export const CANONICAL_EXPLORE_CATEGORIES: ExploreCategory[] = [
  {
    id: '11111111-1111-4111-a111-111111111101',
    slug: 'pain-and-sensitivity',
    titleEn: 'Pain & Sensitivity',
    titleTa: 'பல் வலி & கூச்சம்',
    descriptionEn: 'Understand sudden toothaches, discomfort with hot or cold foods, and deep tooth soreness.',
    descriptionTa: 'திடீர் பல் வலி, சூடான அல்லது குளிர்ந்த உணவுகளால் வரும் கூச்சம் மற்றும் ஆழமான பல் வலிக்கான காரணங்களை எளிதாக அறியலாம்.',
    iconName: 'AlertCircle',
    featuredProcedureSlugs: ['root-canal-treatment', 'composite-dental-fillings']
  },
  {
    id: '11111111-1111-4111-a111-111111111102',
    slug: 'broken-or-chipped-teeth',
    titleEn: 'Broken or Chipped Teeth',
    titleTa: 'உடைந்த அல்லது விரிசல் விழுந்த பற்கள்',
    descriptionEn: 'See how chipped tooth edges, cracks, and worn-down teeth can be repaired or covered.',
    descriptionTa: 'பல் விரிசல்கள், உடைந்த விளிம்புகள் மற்றும் தேய்ந்த பற்களை எவ்வாறு சரிசெய்து பாதுகாக்கிறார்கள் என்பதை அறியுங்கள்.',
    iconName: 'ShieldAlert',
    featuredProcedureSlugs: ['dental-crowns', 'composite-dental-fillings']
  },
  {
    id: '11111111-1111-4111-a111-111111111103',
    slug: 'gums-and-bleeding',
    titleEn: 'Gums & Bleeding',
    titleTa: 'ஈறுகள் & இரத்தக் கசிவு',
    descriptionEn: 'Learn why gums feel sore or bleed during brushing, and how gentle gum treatments help.',
    descriptionTa: 'பல் துலக்கும் போது ஈறு வீக்கம் அல்லது இரத்தக் கசிவு ஏன் ஏற்படுகிறது என்பதையும், ஈறுகளைப் பாதுகாக்கும் எளிய சிகிச்சைகளையும் அறியுங்கள்.',
    iconName: 'HeartPulse',
    featuredProcedureSlugs: ['deep-cleaning-scaling', 'routine-dental-cleaning-polishing']
  },
  {
    id: '11111111-1111-4111-a111-111111111104',
    slug: 'missing-teeth',
    titleEn: 'Missing Teeth',
    titleTa: 'இழந்த பற்கள்',
    descriptionEn: 'Compare everyday ways to replace missing teeth, including implants, bridges, and removable dentures.',
    descriptionTa: 'விழுந்த அல்லது எடுத்த பற்களுக்குப் பதிலாக இம்ப்ளான்ட், பல் பாலம் மற்றும் செயற்கைப் பற்கள் எவ்வாறு உதவுகின்றன என்பதை அறியுங்கள்.',
    iconName: 'Layers',
    featuredProcedureSlugs: ['single-dental-implant', 'routine-tooth-extraction']
  },
  {
    id: '11111111-1111-4111-a111-111111111105',
    slug: 'tooth-alignment',
    titleEn: 'Straightening Teeth & Bite',
    titleTa: 'பல் வரிசை & கடி அமைப்பு',
    descriptionEn: 'Simple guides to clear aligners, braces, and ways to guide crowded teeth into a healthier bite.',
    descriptionTa: 'கண்ணுக்குத் தெரியாத அலைனர்கள் மற்றும் பல் கிளிப்புகள் மூலம் நெருக்கமான பற்களை எவ்வாறு நேராக சீரமைக்கிறார்கள் என்பதைப் பாருங்கள்.',
    iconName: 'Compass',
    featuredProcedureSlugs: ['fixed-orthodontic-braces', 'wisdom-tooth-extraction']
  },
  {
    id: '11111111-1111-4111-a111-111111111106',
    slug: 'dental-appearance',
    titleEn: 'Smile Appearance & Cleaning',
    titleTa: 'பல் அழகு & சுத்தம்',
    descriptionEn: 'Dentist-guided options for lifting surface stains, brightening teeth, and evening out your smile.',
    descriptionTa: 'பற்களில் உள்ள கறைகளை நீக்குதல், பற்களை வெண்மையாக்குதல் மற்றும் புன்னகையை மேம்படுத்தும் பாதுகாப்பான வழிகளை அறியுங்கள்.',
    iconName: 'Sparkles',
    featuredProcedureSlugs: ['professional-teeth-whitening', 'routine-dental-cleaning-polishing']
  }
];

// ----------------------------------------------------------------------
// TAXONOMY: 15 APPROVED CLINICAL DEPARTMENTS (PHASE 2.2 EXPANSION)
// ----------------------------------------------------------------------

export const CANONICAL_DEPARTMENTS: DepartmentDto[] = [
  // 1. Preventive Dental Treatments (PREV)
  {
    id: '22222222-2222-4222-a222-222222222205',
    code: 'PREV',
    slug: 'preventive-dentistry',
    nameEn: 'Preventive Dental Care',
    nameTa: 'பல் பாதுகாப்பு & தடுப்பு பராமரிப்பு (Preventive)',
    descriptionEn: 'Focused on keeping teeth and gums healthy with routine cleanings, protective coatings, and fluoride care.',
    descriptionTa: 'பல் சொத்தை மற்றும் ஈறு பிரச்சனைகள் வராமல் தடுக்க உதவும் வழக்கமான பல் சுத்தம், பாதுகாப்புப் பூச்சு மற்றும் எளிய பராமரிப்பு முறைகள்.'
  },
  // 2. Restorative Dentistry (REST)
  {
    id: '22222222-2222-4222-a222-222222222206',
    code: 'REST',
    slug: 'restorative-dentistry',
    nameEn: 'Tooth Repair & Fillings (Restorative)',
    nameTa: 'பல் பழுது & அடைப்பு சிகிச்சைகள் (Restorative)',
    descriptionEn: 'Repairs decayed, chipped, or worn teeth using tooth-colored fillings and custom protective inlays.',
    descriptionTa: 'சொத்தை விழுந்த, உடைந்த அல்லது தேய்மானம் அடைந்த பற்களைப் பல் நிற அடைப்புகள் மூலம் சரிசெய்யும் பிரிவு.'
  },
  // 3. Endodontics – Root Canal Treatments (ENDO - Existing Canonical)
  {
    id: '22222222-2222-4222-a222-222222222201',
    code: 'ENDO',
    slug: 'endodontics',
    nameEn: 'Root Canal Care (Endodontics)',
    nameTa: 'வேர் மற்றும் பல் நரம்பு சிகிச்சை (Endodontics)',
    descriptionEn: 'Relieves deep toothache and clears infection inside the soft tooth nerve so you can keep your natural tooth.',
    descriptionTa: 'பல்லின் உள்ளே உள்ள மென்மையான நரம்பில் ஏற்படும் வலி மற்றும் தொற்றை நீக்கி, உங்கள் இயற்கை பல்லைப் பாதுகாக்க உதவும் பிரிவு.'
  },
  // 4. Periodontics – Gum Treatments & Surgeries (PERIO - Existing Canonical)
  {
    id: '22222222-2222-4222-a222-222222222203',
    code: 'PERIO',
    slug: 'periodontics',
    nameEn: 'Gum Care & Deep Cleaning (Periodontics)',
    nameTa: 'ஈறு பராமரிப்பு & ஆழமான சுத்தம் (Periodontics)',
    descriptionEn: 'Treats swollen or bleeding gums, removes buildup under the gumline, and protects the bone around your teeth.',
    descriptionTa: 'வீங்கிய அல்லது இரத்தம் வடியும் ஈறுகளை குணப்படுத்தி, ஈறுகளுக்கு அடியில் உள்ள கடினக் காரையை நீக்கி பற்களின் அடித்தளத்தைப் பாதுகாக்கும் பிரிவு.'
  },
  // 5. Oral & Maxillofacial Surgery (OMFS - New Independent Department)
  {
    id: '22222222-2222-4222-a222-222222222207',
    code: 'OMFS',
    slug: 'oral-maxillofacial-surgery',
    nameEn: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    nameTa: 'பல் எடுத்தல் & தாடை அறுவை சிகிச்சை (Oral Surgery)',
    descriptionEn: 'Covers gentle tooth extractions, wisdom tooth removal, swelling drainage, and jawbone rebuilding.',
    descriptionTa: 'பாதிக்கப்பட்ட பல்லை எடுத்தல், ஞானப்பல் அகற்றுதல், சீழ் வீக்கத்தை வடிதல் மற்றும் தாடை எலும்பை வலுப்படுத்தும் சிகிச்சைகள்.'
  },
  // 6. Dental Implantology (IMPL - Option A In-Place Narrowing of Existing Record)
  {
    id: '22222222-2222-4222-a222-222222222204',
    code: 'IMPL',
    slug: 'dental-implantology',
    nameEn: 'Dental Implants (Replacement Tooth Roots)',
    nameTa: 'பல் இம்ப்ளான்ட் & நிலையான மாற்றுப் பற்கள் (Implantology)',
    descriptionEn: 'Replaces one or more lost teeth with tiny titanium posts placed in the jawbone to hold natural-looking teeth.',
    descriptionTa: 'இழந்த பற்களுக்குப் பதிலாக தாடை எலும்பில் உறுதியான சிறிய டைட்டானியம் அடித்தளம் வைத்து இயற்கை போன்ற செயற்கை பற்களைப் பொருத்தும் பிரிவு.'
  },
  // 7. Prosthodontics – Crowns, Bridges & Dentures (PROS - Existing Canonical)
  {
    id: '22222222-2222-4222-a222-222222222202',
    code: 'PROS',
    slug: 'prosthodontics',
    nameEn: 'Crowns, Bridges & Dentures (Prosthodontics)',
    nameTa: 'பல் தொப்பி, பாலம் & செயற்கைப் பற்கள் (Prosthodontics)',
    descriptionEn: 'Rebuilds weak teeth with fitted caps (crowns) and replaces missing teeth with bridges or removable dentures.',
    descriptionTa: 'பலவீனமான பற்களை பல் தொப்பி மூலம் பாதுகாத்து, இழந்த பற்களுக்குப் பதிலாக பல் பாலம் மற்றும் செயற்கைப் பல் வரிசை அமைக்கும் பிரிவு.'
  },
  // 8. Orthodontics – Braces & Teeth Alignment (ORTH)
  {
    id: '22222222-2222-4222-a222-222222222208',
    code: 'ORTH',
    slug: 'orthodontics',
    nameEn: 'Braces & Clear Aligners (Orthodontics)',
    nameTa: 'பல் கிளிப் & பல் வரிசை சீரமைப்பு (Orthodontics)',
    descriptionEn: 'Gently moves crowded, crooked, or spaced teeth into a healthier bite using braces, clear trays, and retainers.',
    descriptionTa: 'நெருக்கமான, கோணலான அல்லது இடைவெளியுள்ள பற்களை கிளிப்புகள் மற்றும் கண்ணுக்குத் தெரியாத அலைனர்கள் மூலம் நேராக சீரமைக்கும் பிரிவு.'
  },
  // 9. Pediatric Dentistry – Children\'s Dental Care (PEDO)
  {
    id: '22222222-2222-4222-a222-222222222209',
    code: 'PEDO',
    slug: 'pediatric-dentistry',
    nameEn: 'Children\'s Dental Care (Pediatric Dentistry)',
    nameTa: 'குழந்தைகள் பல் மருத்துவம் (Pediatric Dentistry)',
    descriptionEn: 'Gentle care tailored for growing smiles, protecting baby teeth and guiding healthy adult teeth into place.',
    descriptionTa: 'குழந்தைகளின் பால் பற்களைப் பாதுகாத்து, நிரந்தரப் பற்கள் சரியான இடத்தில் சீராக வளர உதவும் மென்மையான பல் சிகிச்சைகள்.'
  },
  // 10. Cosmetic Dentistry – Smile Enhancement (COSM)
  {
    id: '22222222-2222-4222-a222-222222222210',
    code: 'COSM',
    slug: 'cosmetic-dentistry',
    nameEn: 'Smile Care & Whitening (Cosmetic Dentistry)',
    nameTa: 'புன்னகை அழகு & பல் வெளுப்பாக்குதல் (Cosmetic)',
    descriptionEn: 'Improves tooth brightness, shape, and uneven gum outlines with whitening, thin shells (veneers), and gentle shaping.',
    descriptionTa: 'பற்களின் நிறத்தை மேம்படுத்தி, மெல்லிய பீங்கான் தகடுகள் (வெனீர்கள்) மற்றும் மென்மையான ஈறு சீரமைப்பு மூலம் புன்னகையை அழகாக்கும் பிரிவு.'
  },
  // 11. Dental Trauma & Emergency Treatments (EMRG)
  {
    id: '22222222-2222-4222-a222-222222222211',
    code: 'EMRG',
    slug: 'dental-trauma-emergency',
    nameEn: 'Dental Injuries & Urgent Care (Emergency)',
    nameTa: 'பல் காயங்கள் & அவசர பல் பராமரிப்பு (Emergency)',
    descriptionEn: 'Step-by-step guidance for knocked-out teeth, sudden fractures, and loose crowns that need prompt attention.',
    descriptionTa: 'திடீரென பல் உடைந்தால், விழுந்துவிட்டால் அல்லது தொப்பி கழன்றால் உடனடியாகச் செய்ய வேண்டிய அவசர பராமரிப்பு வழிகாட்டிகள்.'
  },
  // 12. Sedation & Dental Anesthesia (SEDA)
  {
    id: '22222222-2222-4222-a222-222222222212',
    code: 'SEDA',
    slug: 'sedation-anesthesia',
    nameEn: 'Comfort & Relaxation Care (Dental Sedation)',
    nameTa: 'அச்சம் நீக்கும் அமைதிப்படுத்தும் முறைகள் (Sedation)',
    descriptionEn: 'Helps anxious patients feel calm during dental visits using breathing gas, relaxation tablets, or IV medicine.',
    descriptionTa: 'பல் மருத்துவ அச்சம் உள்ளவர்கள் பதற்றமின்றி அமைதியாக சிகிச்சை பெற உதவும் சிரிப்பு வாயு, மாத்திரை மற்றும் நரம்பு வழி அமைதியூட்டல் முறைகள்.'
  },
  // 13. Oral Medicine – Therapeutic Treatments (ORAL)
  {
    id: '22222222-2222-4222-a222-222222222213',
    code: 'ORAL',
    slug: 'oral-medicine',
    nameEn: 'Mouth Sores & Soft Tissue Care (Oral Medicine)',
    nameTa: 'வாய் புண்கள் & உள் திசு பராமரிப்பு (Oral Medicine)',
    descriptionEn: 'Non-surgical soothing care and checkups for recurring mouth ulcers, tender spots inside the mouth, and dryness.',
    descriptionTa: 'அடிக்கடி வரும் வாய் புண்கள், வாய் உள்சவ்வு எரிச்சல் மற்றும் வாய் வறட்சியைக் கண்டறிந்து ஆற்றும் அறுவையற்ற மருத்துவப் பிரிவு.'
  },
  // 14. TMJ & Orofacial Pain Treatments (TMJD)
  {
    id: '22222222-2222-4222-a222-222222222214',
    code: 'TMJD',
    slug: 'tmj-orofacial-pain',
    nameEn: 'Jaw Joint & Clenching Care (TMJ Care)',
    nameTa: 'தாடை மூட்டு வலி & பற்கடிப்பு பராமரிப்பு (TMJ Care)',
    descriptionEn: 'Eases jaw stiffness, clicking joints, and nighttime teeth grinding or clenching using custom protective trays.',
    descriptionTa: 'தாடை மூட்டு சத்தம், விறைப்பு மற்றும் இரவில் பற்களைக் கடிக்கும் பழக்கத்தால் வரும் வலியைக் குறைக்கும் சிறப்புப் பாதுகாப்புப் பிரிவு.'
  },
  // 15. Sleep & Airway Dental Treatments (SLPA)
  {
    id: '22222222-2222-4222-a222-222222222215',
    code: 'SLPA',
    slug: 'sleep-airway-dentistry',
    nameEn: 'Snoring & Sleep Breathing Care (Sleep Dentistry)',
    nameTa: 'குறட்டை & தூக்க சுவாச பராமரிப்பு (Sleep Dentistry)',
    descriptionEn: 'Custom bedtime mouthpieces that gently keep the airway open during sleep to reduce snoring and mild sleep apnea.',
    descriptionTa: 'தூக்கத்தின் போது சுவாசப் பாதையைத் திறந்து வைத்து குறட்டை மற்றும் லேசான தூக்க மூச்சுத்திணறலைக் குறைக்க உதவும் வாய் உபகரணங்கள்.'
  }
];

// ----------------------------------------------------------------------
// CANONICAL PROCEDURES: 20 PROCEDURES (4 EXISTING + 6 BATCH 1 + 10 BATCH 2 NEW)
// ----------------------------------------------------------------------

export const CANONICAL_PROCEDURES: ProcedureDetail[] = [
  // --------------------------------------------------------------------
  // 1. EXISTING CANONICAL: Root Canal Treatment (ENDO)
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333301',
    slug: 'root-canal-treatment',
    code: 'ENDO-RCT-01',
    titleEn: 'Root Canal Treatment',
    titleTa: 'வேர் கால்வாய் சிகிச்சை (Root Canal)',
    summaryEn: 'A treatment that removes infected soft tissue from inside a tooth and seals it to ease pain and help save your natural tooth.',
    summaryTa: 'பல்லின் உள்ளே உள்ள தொற்று அடைந்த மென்மையான நரம்பை அகற்றி, உங்கள் இயற்கை பல்லைப் பிடுங்காமல் காப்பாற்றும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine around the tooth',
    primaryDepartmentName: 'Root Canal Care (Endodontics)',
    primaryDepartmentCode: 'ENDO',
    secondaryDepartmentCodes: ["REST"],
    exploreCategorySlugs: ['pain-and-sensitivity'],
    governanceTier: 'TIER_2',
    contentStatus: 'PUBLISHED',
    overviewHtmlEn: '<p>Root canal treatment (sometimes called endodontic treatment) removes infected or irritated soft tissue (pulp) from inside a tooth. When deep tooth decay, a crack, or an injury reaches the tooth nerve, it can cause lingering toothache or swelling.</p><p>Before starting, your dentist numbs the area with local numbing medicine so you feel pressure rather than sharp pain. They make a small opening on top of the tooth, clear out the infected nerve tissue, wash the narrow root space clean, and fill it with a safe rubber-like sealing material.</p><p>After the inside of the tooth settles, many back teeth need a protective tooth cap (crown) on top so they stay strong when you chew. Healing times and follow-up needs vary from person to person.</p>',
    overviewHtmlTa: '<p>வேர் கால்வாய் சிகிச்சை (Root Canal Treatment) என்பது ஆழமான பல் சொத்தை, விரிசல் அல்லது அடிபடுதல் காரணமாக பல்லின் உள்ளே இருக்கும் மென்மையான நரம்புப் பகுதி (பல்ப்) பாதிக்கப்படும்போது செய்யப்படுகிறது. இயற்கை பல்லைப் பிடுங்காமல் பாதுகாப்பதே இதன் முக்கிய நோக்கமாகும்.</p><p>சிகிச்சையின்போது வலி தெரியாமல் இருக்க பல்லின் சுற்றிலும் மயக்க மருந்து போடப்படும். பின்னர் பல்லின் மேல் பகுதியில் சிறிய துவாரம் வழியாகத் தொற்று அடைந்த நரம்புத் திசுக்கள் மென்மையாக அகற்றப்பட்டு, உள்ளே கிருமிநாசினி கொண்டு சுத்தம் செய்யப்படுகிறது. தொடர்ந்து அந்த இடத்தில் பாதுகாப்பான மருத்துவ ரப்பர் பொருள் கொண்டு இறுக்கமாக மூடப்படும்.</p><p>சிகிச்சை முடிந்த பிறகு, மெல்லும் பற்கள் உடைந்து போகாமல் பாதுகாக்க அதன் மீது ஒரு பல் தொப்பி (Crown) போடுவது பொதுவாகப் பரிந்துரைக்கப்படுகிறது. நபருக்கு நபர் சிகிச்சை நேரமும் குணமாகும் காலமும் மாறுபடலாம்.</p>',
    has3DModel: true,
    model3DId: 'model-molar-cross-section',
    interactiveStepsCount: 4,
    videoId: 'HzD_5vXf7dQ',
    videoDurationText: '02:54',
  },

  // --------------------------------------------------------------------
  // 2. EXISTING CANONICAL: Dental Crowns (PROS)
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333302',
    slug: 'dental-crowns',
    code: 'PROS-CRW-01',
    titleEn: 'Dental Crowns',
    titleTa: 'பல் தொப்பி (Dental Crown)',
    summaryEn: 'A custom-fitted tooth cap placed over a weak, cracked, or heavily filled tooth to help protect it and make chewing comfortable again.',
    summaryTa: 'உடைந்த, வலுவிழந்த அல்லது பெரிய அடைப்பு உள்ள பல்லின் மீது பாதுகாப்புக்காகவும், வசதியாக மெல்லுவதற்காகவும் பொருத்தப்படும் தனிப்பயன் பல் தொப்பி.',
    durationMinutes: 45,
    anesthesiaType: 'Local numbing medicine as needed',
    primaryDepartmentName: 'Crowns, Bridges & Dentures (Prosthodontics)',
    primaryDepartmentCode: 'PROS',
    secondaryDepartmentCodes: ["REST"],
    exploreCategorySlugs: ['broken-or-chipped-teeth'],
    governanceTier: 'TIER_2',
    contentStatus: 'PUBLISHED',
    overviewHtmlEn: '<p>A dental crown is a sturdy tooth-shaped cap that fits snugly over a damaged tooth above the gumline. Dentists often suggest a crown when a tooth has a large filling, a crack, heavy wear, or after a root canal treatment has left the tooth weaker.</p><p>First, the dentist numbs the tooth if needed and gently trims a thin outer layer so the cap fits neatly beside neighboring teeth. A quick digital scan or soft mold is taken so a dental lab can craft your custom crown out of natural-looking ceramic, zirconia, or metal-backed porcelain.</p><p>A temporary cap protects your tooth for a short period until your permanent crown is ready. Once your bite feels balanced, the dentist cements the final crown securely in place. How long a crown lasts depends on brushing habits, diet, and grinding.</p>',
    overviewHtmlTa: '<p>பல் தொப்பி (Dental Crown) என்பது பெரிய பல் சொத்தை, விரிசல், அதிக தேய்மானம் அல்லது வேர் கால்வாய் சிகிச்சைக்குப் பிறகு வலுவிழந்த பல்லை முழுமையாக மூடிப் பாதுகாக்கும் ஒரு செயற்கை உறையாகும்.</p><p>சிகிச்சையின்போது தேவைப்பட்டால் பல்லை மரத்துப்போகச் செய்து, தொப்பி சரியாகப் பொருந்தும் வகையில் பல்லின் வெளிப்புறத்தை மெல்லியதாகச் சீராக்குவார்கள். பின்னர் டிஜிட்டல் ஸ்கேனர் அல்லது பல் அச்சு மூலம் அளவு எடுக்கப்பட்டு, உங்கள் பல்லின் நிறத்திற்கேற்ற செராமிக் அல்லது சிர்கோனியா தொப்பி தயாரிக்கப்படும்.</p><p>நிரந்தரத் தொப்பி வரும் வரை தற்காலிகத் தொப்பி பல்லைப் பாதுகாக்கும். இறுதித் தொப்பி பொருத்தப்படும்போது கடிக்கும் வசதி சரியாக உள்ளதா எனச் சோதித்து உறுதியாக ஒட்டப்படும்.</p>',
    has3DModel: true,
    model3DId: 'model-dental-crown',
    interactiveStepsCount: 3,
    videoId: 'N7Yt2SEhGy0',
    videoDurationText: '04:53',
  },

  // --------------------------------------------------------------------
  // 3. EXISTING CANONICAL: Deep Cleaning & Scaling (PERIO)
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333303',
    slug: 'deep-cleaning-scaling',
    code: 'PERIO-SCL-01',
    titleEn: 'Deep Cleaning & Scaling',
    titleTa: 'ஆழமான பல் மற்றும் ஈறு தூய்மைப்படுத்தல்',
    summaryEn: 'A careful cleaning underneath the gums that removes hardened plaque buildup (tartar) so swollen, bleeding gums can heal.',
    summaryTa: 'ஈறுகளுக்கு அடியில் படிந்துள்ள கடினமான காரையை மென்மையாக நீக்கி, வீங்கிய மற்றும் இரத்தம் வடியும் ஈறுகளைக் குணப்படுத்தும் ஆழமான சுத்தம்.',
    durationMinutes: 45,
    anesthesiaType: 'Numbing gel or local numbing medicine',
    primaryDepartmentName: 'Gum Care & Deep Cleaning (Periodontics)',
    primaryDepartmentCode: 'PERIO',
    secondaryDepartmentCodes: ["PREV"],
    exploreCategorySlugs: ['gums-and-bleeding'],
    governanceTier: 'TIER_2',
    contentStatus: 'PUBLISHED',
    overviewHtmlEn: '<p>Deep cleaning — medically called scaling and root planing — goes further than a routine checkup cleaning to treat early or moderate gum disease. When soft plaque sits on teeth, it hardens into rough tartar beneath the gums, making them red, puffy, or quick to bleed when you brush.</p><p>Using numbing gel or local numbing medicine for comfort, your dentist or hygienist uses a gentle vibrating water tool and slim hand instruments to lift away hardened buildup from deep along the tooth roots. They then smooth the root surface so gums can hug the tooth closely again.</p><p>Depending on how much buildup there is, deep cleaning may be done in one or two visits. Gums can feel a little tender for a couple of days afterward, and daily gentle brushing and flossing help keep the infection from returning.</p>',
    overviewHtmlTa: '<p>ஆழமான பல் சுத்தம் (Scaling and Root Planing) என்பது ஈறு நோய்க்குச் செய்யப்படும் ஒரு முக்கியச் சிகிச்சையாகும். ஈறுகளுக்கு அடியில் அழுக்குகள் தங்கி கடினமான காரையாக (Tartar) மாறும்போது ஈறுகள் வீங்கி, பல் துலக்கும்போது இரத்தம் கசியத் தொடங்கும்.</p><p>ஈறுகளில் வலியோ கூச்சமோ தெரியாமல் இருக்க மரத்துப்போகும் ஜெல் அல்லது மயக்க மருந்து பயன்படுத்தப்படுகிறது. பிறகு நீர் தெளிக்கும் அல்ட்ராசோனிக் கருவி மூலம் ஈறுகளுக்கு அடியில் உள்ள காரையை உடைத்து நீக்குவார்கள். தொடர்ந்து வேர்ப்பகுதி மென்மையாகச் சீராக்கப்படுவதால் ஈறுகள் மீண்டும் பல்லோடு நன்றாக ஒட்டிக்கொள்ளும்.</p><p>தேவையைப் பொறுத்து இது ஒன்று அல்லது இரண்டு அமர்வுகளில் செய்யப்படலாம். சிகிச்சைக்குப் பின் ஓரிரு நாட்கள் லேசான கூச்சம் இருப்பது இயல்பு; தினசரி சரியான பல் சுத்தம் ஈறு ஆரோக்கியத்தைக் காக்கும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'S7j4L7R4xWQ',
    videoDurationText: '03:50',
  },

  // --------------------------------------------------------------------
  // 4. EXISTING CANONICAL: Single Dental Implant (IMPL)
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333304',
    slug: 'single-dental-implant',
    code: 'IMPL-SNGL-01',
    titleEn: 'Single Dental Implant',
    titleTa: 'தனிப்பல் இம்ப்ளான்ட் (Dental Implant)',
    summaryEn: 'A tiny titanium post placed gently into the jawbone to act like a new tooth root, topped with a custom tooth.',
    summaryTa: 'இழந்த பல்லுக்குப் பதிலாக தாடை எலும்பில் பொருத்தப்படும் சிறிய டைட்டானியம் அடித்தளம் மற்றும் அதன் மீது வைக்கப்படும் இயற்கை போன்ற செயற்கைப் பல்.',
    durationMinutes: 75,
    anesthesiaType: 'Local numbing medicine (relaxation options available)',
    primaryDepartmentName: 'Dental Implants (Replacement Tooth Roots)',
    primaryDepartmentCode: 'IMPL',
    secondaryDepartmentCodes: ["PROS","OMFS"],
    exploreCategorySlugs: ['missing-teeth'],
    governanceTier: 'TIER_2',
    contentStatus: 'PUBLISHED',
    overviewHtmlEn: '<p>A single dental implant replaces one missing tooth from root to crown without grinding down the healthy teeth next door. It has three parts: a small medical-grade titanium post placed in the jawbone, a small connector piece, and a custom tooth-colored crown on top.</p><p>After numbing the area thoroughly (with optional calming medication if you feel nervous), the dentist makes a small opening in the gum and places the post into the jawbone. Over the following weeks to a few months, your natural bone gradually grows snug around the post to hold it steady.</p><p>Once the jawbone has healed and firmed up around the post, your dentist attaches the final custom tooth matched to your smile. Healing timelines and bone support vary from person to person.</p>',
    overviewHtmlTa: '<p>தனிப்பல் இம்ப்ளான்ட் (Single Dental Implant) என்பது விழுந்த அல்லது எடுத்த ஒரு பல்லுக்குப் பதிலாக, அருகிலுள்ள நல்ல பற்களைச் செதுக்காமல் செய்யப்படும் நவீன மாற்றுத் தீர்வாகும். இதில் தாடை எலும்பில் வைக்கப்படும் சிறிய டைட்டானியம் திருகு, இணைப்புப் பகுதி மற்றும் மேல் தொப்பி ஆகியவை இருக்கும்.</p><p>அந்தப் பகுதியை முழுமையாக மரத்துப்போகச் செய்த பின் (பயமுள்ளவர்களுக்கு அமைதிப்படுத்தும் வசதியுடன்), ஈறு வழியாக தாடை எலும்பில் சிறிய டைட்டானியம் அடித்தளம் வைக்கப்படும். அடுத்த சில வாரங்கள் முதல் மாதங்களில் இயற்கை எலும்பு அதனுடன் உறுதியாக இணைந்துவிடும்.</p><p>எலும்பு நன்றாகக் கூடிய பிறகு, உங்கள் மற்ற பற்களின் நிறம் மற்றும் வடிவத்திற்குப் பொருத்தமான செயற்கைப் பல் அதன் மீது பொருத்தப்படும். குணமாகும் காலம் நபருக்கு நபர் மாறுபடலாம்.</p>',
    has3DModel: true,
    model3DId: 'model-dental-implant',
    interactiveStepsCount: 5,
    videoId: 'FohHQ_uVpXQ',
    videoDurationText: '03:18',
  },

  // --------------------------------------------------------------------
  // 5. BATCH 1 NEW: Composite Dental Fillings (REST) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333305',
    slug: 'composite-dental-fillings',
    code: 'REST-FIL-01',
    titleEn: 'Composite Dental Fillings',
    titleTa: 'பல் நிற காம்போசிட் அடைப்பு (Dental Fillings)',
    summaryEn: 'A natural tooth-colored filling placed in soft layers to repair cavities or small chips and protect the tooth.',
    summaryTa: 'பல் சொத்தை அல்லது சிறிய விரிசல்களைப் பல்லின் இயற்கை நிறத்திலேயே அடுக்கடுக்காக நிரப்பி சரிசெய்யும் சிகிச்சை.',
    durationMinutes: 30,
    anesthesiaType: 'Local numbing medicine when needed',
    primaryDepartmentName: 'Tooth Repair & Fillings (Restorative)',
    primaryDepartmentCode: 'REST',
    secondaryDepartmentCodes: ["PREV"],
    exploreCategorySlugs: ['pain-and-sensitivity', 'broken-or-chipped-teeth'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A composite filling uses strong, tooth-colored resin material to fix small or medium cavities (tooth decay) or repair minor chips. Because the shade is matched to your tooth, it blends in naturally when you smile or speak.</p><p>For deeper cavities, the dentist numbs the tooth first so you stay comfortable. They gently clear away only the decayed area, clean the space, and place the soft resin in thin layers. A bright blue curing light hardens each layer within seconds.</p><p>Finally, the dentist shapes and polishes the filling so it feels smooth against your tongue and matches your normal bite. Once any numbness fades, you can usually chew normally while following your dentist’s advice.</p>',
    overviewHtmlTa: '<p>காம்போசிட் பல் அடைப்பு (Composite Filling) என்பது பல் சொத்தை அல்லது சிறிய உடைப்புகளைப் பல்லின் இயற்கை நிறத்திலுள்ள வலுவான பிசின் (Resin) கொண்டு சரிசெய்யும் எளிய முறையாகும். இது சிரிக்கும்போதோ பேசும்போதோ தனித்துத் தெரியாமல் இயற்கையாக இருக்கும்.</p><p>ஆழமான சொத்தை என்றால் வலி தெரியாமல் இருக்க முதலில் மயக்க மருந்து தரப்படும். சொத்தை பகுதி மட்டும் கவனமாக அகற்றப்பட்டு சுத்தம் செய்யப்பட்ட பின், மென்மையான பல் நிறப் பொருள் அடுக்கடுக்காக வைக்கப்பட்டு நீல ஒளி மூலம் உடனடியாகக் கெட்டியாக்கப்படுகிறது.</p><p>பின்னர் உங்கள் கடிக்கும் அமைப்பிற்கு ஏற்ப மெருகூட்டிச் சீராக்கப்படும். மரமரப்பு குறைந்த பிறகு வழக்கம்போல உணவு உண்ணலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '7sj24pLgMJY',
    videoDurationText: '01:45',
  },

  // --------------------------------------------------------------------
  // 6. BATCH 1 NEW: Routine Dental Cleaning & Polishing (PREV) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333306',
    slug: 'routine-dental-cleaning-polishing',
    code: 'PREV-CLN-01',
    titleEn: 'Routine Dental Cleaning & Polishing',
    titleTa: 'வழக்கமான பல் சுத்தம் மற்றும் மெருகூட்டல் (Prophylaxis)',
    summaryEn: 'A gentle checkup cleaning and polish that clears away everyday plaque, surface stains, and early tartar buildup.',
    summaryTa: 'தினசரிப் படலம், உணவு கறைகள் மற்றும் ஆரம்பகட்ட காரையை நீக்கி பற்களையும் ஈறுகளையும் ஆரோக்கியமாக வைத்திருக்கும் வழக்கமான சுத்தம்.',
    durationMinutes: 35,
    anesthesiaType: 'No numbing usually needed',
    primaryDepartmentName: 'Preventive Dental Care',
    primaryDepartmentCode: 'PREV',
    secondaryDepartmentCodes: ["PERIO"],
    exploreCategorySlugs: ['gums-and-bleeding', 'dental-appearance'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Routine teeth cleaning and polishing (sometimes called prophylaxis) is a preventive visit for people with generally healthy gums. Even careful brushing and flossing at home leaves tiny spots of plaque that harden into tartar over time.</p><p>No numbing injections are normally needed. Your dentist or hygienist uses a fine water-mist vibrating tip and gentle hand tools to lift away tartar along the gumline, then polishes the teeth with a soft rotating rubber cup and mild polishing paste to remove coffee, tea, or food stains.</p><p>Your teeth are rinsed and checked before you head home feeling fresh and smooth. Most people schedule routine cleanings every six months, depending on what their dentist recommends.</p>',
    overviewHtmlTa: '<p>வழக்கமான பல் சுத்தம் மற்றும் பாலிஷ் (Routine Cleaning) என்பது பற்களையும் ஈறுகளையும் ஆரோக்கியமாக வைத்திருக்கச் செய்யப்படும் எளிய தடுப்புப் பராமரிப்பாகும். வீட்டில் தினமும் பல் துலக்கினாலும் சில இடங்களில் கறை மற்றும் கடினமான காரை சேர்வது இயல்பு.</p><p>இதற்கு வழக்கமாக ஊசி அல்லது மயக்க மருந்து தேவைப்படுவதில்லை. மென்மையான நீர் தெளிக்கும் கருவி மூலம் பற்களின் மேற்பரப்பில் உள்ள காரை நீக்கப்பட்டு, சிறிய ரப்பர் கோப்பை மற்றும் பாலிஷ் பேஸ்ட் மூலம் டீ, காபி கறைகள் சுத்தம் செய்யப்படும்.</p><p>பற்கள் பளபளப்பாகவும் சுத்தமாகவும் மாறியதும், பல் மருத்துவர் உங்கள் ஈறுகளைச் சரிபார்ப்பார். உங்கள் பல் ஆரோக்கியத்தைப் பொறுத்து மருத்துவர் கூறும் இடைவெளியில் இதைத் தொடர்ந்து செய்து கொள்ளலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'wrdEE8Br7Zk',
    videoDurationText: '04:18',
  },

  // --------------------------------------------------------------------
  // 7. BATCH 1 NEW: Routine Tooth Extraction (OMFS) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333307',
    slug: 'routine-tooth-extraction',
    code: 'OMFS-EXT-01',
    titleEn: 'Routine Tooth Extraction',
    titleTa: 'வழக்கமான பல் எடுத்தல் (Tooth Extraction)',
    summaryEn: 'Careful removal of a damaged or loose tooth that cannot be saved, using numbing medicine to keep you comfortable.',
    summaryTa: 'சரிசெய்ய முடியாத அளவிற்குப் பாதிக்கப்பட்ட அல்லது ஆடும் பல்லை மயக்க மருந்தின் உதவியுடன் பாதுகாப்பாக எடுக்கும் சிகிச்சை.',
    durationMinutes: 40,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: ["REST"],
    exploreCategorySlugs: ['missing-teeth'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A routine tooth extraction is the removal of a visible tooth that is too decayed, cracked, or loose from gum disease to repair safely, or a tooth that needs room for orthodontic braces. Protecting neighboring teeth and preventing spreading infection is the main goal.</p><p>Your dentist numbs the tooth, gums, and surrounding bone thoroughly so you should feel firm pushing and movement rather than sharp pain. They gently loosen the tooth from its elastic ligament fibers and lift it out smoothly.</p><p>Biting softly on clean damp gauze helps a protective blood clot form in the socket. Resting, eating cool soft foods, and avoiding drinking through straws or spitting hard for the first couple of days helps keep the clot safely in place while the gum closes.</p>',
    overviewHtmlTa: '<p>வழக்கமான பல் எடுத்தல் (Tooth Extraction) என்பது அடைப்பு அல்லது வேர் சிகிச்சை மூலம் காப்பாற்ற முடியாத அளவிற்குச் சொத்தையான, உடைந்த அல்லது அதிக ஆட்டம் உள்ள பல்லை அகற்றும் முறையாகும்.</p><p>பல்லும் சுற்றியுள்ள ஈறும் முழுமையாக மரத்துப்போகும்படி மயக்க மருந்து தரப்படும். சிகிச்சை நேரத்தில் வலி இல்லாமல் லேசான அழுத்தம் மட்டுமே உணரப்படும்; மருத்துவர் பல்லை மெதுவாகத் தளர்த்தி பாதுகாப்பாக எடுத்துவிடுவார்.</p><p>பல் எடுத்த இடத்தில் பஞ்சை அரை மணி நேரம் கடித்துக் கொள்ள வேண்டும். முதல் இரண்டு நாட்களுக்குச் சூடான உணவு, உறிஞ்சு குழல் (Straw) மற்றும் துப்புவதைத் தவிர்த்து குளிர்ந்த மென்மையான உணவுகளை உண்ணுவது விரைவில் குணமாக உதவும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'tG4EMO6yGKA',
    videoDurationText: '35:55',
  },

  // --------------------------------------------------------------------
  // 8. BATCH 1 NEW: Surgical Wisdom Tooth Extraction (OMFS) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333308',
    slug: 'wisdom-tooth-extraction',
    code: 'OMFS-WIS-01',
    titleEn: 'Surgical Wisdom Tooth Extraction',
    titleTa: 'ஞானப்பல் அறுவை சிகிச்சை (Wisdom Tooth Surgery)',
    summaryEn: 'Gentle removal of back wisdom teeth trapped under the gums or jawbone to stop pain, swelling, and crowding.',
    summaryTa: 'ஈறு அல்லது தாடை எலும்புக்குள் சிக்கியுள்ள பின் கடைசி ஞானப்பல்லை, வலி மற்றும் வீக்கத்தை நீக்கப் பாதுகாப்பாக அகற்றும் சிகிச்சை.',
    durationMinutes: 50,
    anesthesiaType: 'Local numbing medicine (calming options available)',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['tooth-alignment'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Wisdom teeth are the very last molars at the back of your mouth, usually appearing in late teens or early twenties. When there is not enough jaw space, a wisdom tooth can get trapped (impacted) sideways or partly under the gum, leading to swollen gums, trapped food, jaw stiffness, or decay on the tooth next to it.</p><p>After thorough numbing medicine—and optional calming medicine if you wish—the dentist opens a tiny window in the gum, gently frees the tooth (sometimes dividing it into smaller pieces so less bone is disturbed), rinses the socket clean, and places small stitches.</p><p>Cheek puffiness and soreness for three to five days are common and vary by person. Using a cold pack on the outside cheek on day one, eating soft foods, and avoiding straws or smoking helps recovery go smoothly.</p>',
    overviewHtmlTa: '<p>ஞானப்பல் அறுவை சிகிச்சை (Wisdom Tooth Removal) என்பது வாயின் கடைசியில் வளரும் ஞானப்பல் இடமின்றி ஈறு அல்லது எலும்புக்குள் சிக்கிக்கொண்டு (Impacted) வலி, வீக்கம் அல்லது பக்கத்துப் பல்லில் சொத்தை ஏற்படுத்தும்போது செய்யப்படுகிறது.</p><p>பகுதியை முழுமையாக மரத்துப்போகச் செய்து (தேவைப்பட்டால் அமைதிப்படுத்தும் வசதியுடன்), ஈற்றைச் சிறிது திறந்து ஞானப்பல் கவனமாக அகற்றப்படும். தேவைப்பட்டால் பல்லைச் சிறிய பகுதிகளாகப் பிரித்து எடுப்பதால் எலும்புக்கு அதிக அழுத்தம் இராது; பின்னர் சுத்தம் செய்து தையல் போடப்படும்.</p><p>முதல் சில நாட்கள் கன்னத்தில் லேசான வீக்கம் இருப்பது இயல்பு. முதல் நாளில் ஐஸ் ஒத்தடம், மென்மையான உணவு மற்றும் மருத்துவர் தரும் மருந்துகள் மூலம் எளிதில் குணமடையலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '9KtA83_tUFQ',
    videoDurationText: '01:44',
  },

  // --------------------------------------------------------------------
  // 9. BATCH 1 ENRICHED: Fixed Metal & Ceramic Braces (ORTH) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333309',
    slug: 'fixed-orthodontic-braces',
    code: 'ORTH-BRC-01',
    titleEn: 'Fixed Metal & Ceramic Braces',
    titleTa: 'பல் கிளிப் சிகிச்சை (Fixed Braces)',
    summaryEn: 'Small brackets and gentle flexible wires attached to teeth to steadily guide crooked, crowded, or spaced teeth into straighter alignment.',
    summaryTa: 'கோணலான, நெருக்கமான அல்லது இடைவெளியுள்ள பற்களைச் சிறிய கிளிப்புகள் மற்றும் மென்மையான கம்பிகள் மூலம் படிப்படியாக நேராக்கும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'No numbing needed for putting brackets on',
    primaryDepartmentName: 'Braces & Clear Aligners (Orthodontics)',
    primaryDepartmentCode: 'ORTH',
    secondaryDepartmentCodes: ["PEDO"],
    exploreCategorySlugs: ['tooth-alignment'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Fixed braces use small metal or tooth-colored ceramic brackets glued gently onto the front of teeth, connected by a slim flexible wire. Over time, mild steady pressure from the wire coaxes teeth and their surrounding bone to shift slowly into healthier, straighter spots.</p><p>Putting braces on takes about an hour with no numbing shots. It is normal for teeth to feel tender or tight for a few days right after braces go on or after monthly wire checks as teeth start moving.</p><p>Brushing carefully around brackets and avoiding sticky candies or hard crunchy foods (which can snap a bracket off) keeps treatment on track. Once braces come off, retainers are worn to hold the new smile steady.</p>',
    overviewHtmlTa: '<p>பல் கிளிப் சிகிச்சை (Fixed Braces) என்பது வரிசை தவறிய, நெருக்கமான அல்லது இடைவெளியுள்ள பற்களைச் சீராக நேராக்கப் பயன்படுத்தப்படும் நம்பகமான முறையாகும். இதில் உலோக அல்லது பல் நிற செராமிக் பிராக்கெட்டுகள் பற்களின் மேல் ஒட்டப்பட்டு மெல்லிய கம்பியால் இணைக்கப்படும்.</p><p>பிராக்கெட்டுகள் ஒட்டுவதற்கு எந்த ஊசியோ வலியோ இருக்காது. கிளிப் போட்ட முதல் சில நாட்களும், 4-6 வாரங்களுக்கு ஒருமுறை கம்பியைச் சரிசெய்யும்போதும் பற்களில் லேசான இறுக்கம் அல்லது வலி இருப்பது இயல்பு.</p><p>கிளிப்பைச் சுற்றி நன்கு சுத்தம் செய்வதும், கடினமான அல்லது ஒட்டும் உணவுகளைத் தவிர்ப்பதும் முக்கியம். சிகிச்சை முடிந்த பின் பற்கள் மீண்டும் நகராமல் இருக்க ரீடெய்னர் அணிய வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '7K5cHkHJ9Xg',
    videoDurationText: '02:10',
  },

  // --------------------------------------------------------------------
  // 10. BATCH 1 NEW: Professional Teeth Whitening (COSM) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333310',
    slug: 'professional-teeth-whitening',
    code: 'COSM-WHT-01',
    titleEn: 'Professional Teeth Whitening',
    titleTa: 'பல் வெளுப்பாக்குதல் (Professional Teeth Whitening)',
    summaryEn: 'A dentist-monitored whitening treatment using a protective gum shield and safe bleaching gel to lift deep stains and brighten natural teeth.',
    summaryTa: 'ஈறுகளைப் பாதுகாக்கும் தடுப்புடன் மருத்துவ மேற்பார்வையில் பற்களில் உள்ள ஆழமான கறைகளை நீக்கி இயற்கை பற்களைப் பிரகாசமாக்கும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'No numbing needed (protective gum barrier applied)',
    primaryDepartmentName: 'Smile Care & Whitening (Cosmetic Dentistry)',
    primaryDepartmentCode: 'COSM',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['dental-appearance'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Professional in-office teeth whitening safely lightens yellow or brown stains built up inside tooth enamel from coffee, tea, spices, or aging. Having a dentist supervise the visit protects your gums and checks for cavities beforehand so whitening gel does not irritate sore spots.</p><p>Before applying the whitening gel, your dentist places a soft protective barrier along your gums and lips. The gel works in short timed rounds—sometimes paired with a gentle light—over about an hour without any shots.</p><p>Temporary cold sensitivity for a day or two can happen and usually settles quickly. Keep in mind that whitening gel only lightens natural teeth—existing fillings, crowns, or veneers will keep their original shade.</p>',
    overviewHtmlTa: '<p>தொழில்முறை பல் வெளுப்பாக்குதல் (Teeth Whitening) என்பது காபி, டீ, உணவுக் கறைகள் அல்லது வயதினால் மஞ்சளாக மாறிய இயற்கைப் பற்களை மருத்துவ மேற்பார்வையில் பிரகாசமாக்கும் முறையாகும்.</p><p>சிகிச்சைக்கு முன் ஈறுகளில் எரிச்சல் வராமல் இருக்கப் பாதுகாப்பு ஜெல் தடுப்பு போடப்படும். அதன்பின் வெண்மையாக்கும் ஜெல் பற்களில் தடவப்பட்டு ஒரு மணி நேரத்திற்குள் பாதுகாப்பான முறையில் நிறம் மேம்படுத்தப்படும்.</p><p>சிலருக்கு ஓரிரு நாட்கள் லேசான கூச்சம் வரலாம்; அது தானாகச் சரியாகிவிடும். ஏற்கனவே உள்ள செயற்கைப் பற்கள் அல்லது அடைப்புகளின் நிறம் இதன் மூலம் மாறாது.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'Cl5FEoiPWbM',
    videoDurationText: '01:53',
  },

  // --------------------------------------------------------------------
  // 11. BATCH 2 NEW: Dental Sealants (PREV) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333311',
    slug: 'dental-sealants',
    code: 'PREV-SLT-01',
    titleEn: 'Dental Sealants',
    titleTa: 'பல் சீலண்ட் பாதுகாப்பு பூச்சு (Dental Sealants)',
    summaryEn: 'A thin, clear protective coating painted onto the bumpy chewing surfaces of back teeth to help block out cavities.',
    summaryTa: 'கடைவாய்ப் பற்களின் ஆழமான பள்ளங்களில் உணவு மற்றும் கிருமிகள் சிக்கி சொத்தை வராமல் தடுக்கும் மெல்லிய பாதுகாப்புப் பூச்சு.',
    durationMinutes: 25,
    anesthesiaType: 'No numbing needed (surface coating)',
    primaryDepartmentName: 'Preventive Dental Care',
    primaryDepartmentCode: 'PREV',
    secondaryDepartmentCodes: ["PEDO"],
    exploreCategorySlugs: ["pain-and-sensitivity"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Dental sealants are thin, plastic-like protective coatings painted onto the deep pits and grooves of back chewing teeth (molars and premolars). Toothbrush bristles often cannot reach the bottom of these narrow grooves, especially in children and teens.</p><p>The process needs no drilling or numbing medicine. Your dentist cleans and dries the tooth, applies a mild conditioning gel for a few seconds, rinses it away, and brushes on the liquid sealant. A blue curing light hardens it into a smooth shield in seconds.</p><p>Sealants act like a raincoat over back teeth so food and germs slide off more easily. Your dentist checks them during routine checkups and can touch them up if they ever wear down over the years.</p>',
    overviewHtmlTa: '<p>பல் சீலண்ட் பூச்சு (Dental Sealants) என்பது பின் பற்களின் (கடைவாய்ப் பற்கள்) மேற்பரப்பில் உள்ள ஆழமான பள்ளங்களை மூடும் ஒரு மெல்லிய பாதுகாப்பு உறையாகும். பிரஷ் குச்சிகள் எட்டாத இந்தச் சிறிய பள்ளங்களில் உணவு தங்கி சொத்தை உருவாவதை இது தடுக்கிறது.</p><p>இந்த சிகிச்சையில் பல்லைத் துளையிடவோ ஊசி போடவோ தேவையில்லை. முதலில் பல் சுத்தம் செய்யப்பட்டு உலர்த்தப்பட்ட பின், திரவ வடிவிலான பாதுகாப்புப் பூச்சு தடவப்பட்டு நீல ஒளியால் சில நொடிகளில் கெட்டியாக்கப்படுகிறது.</p><p>இது பல்லின் மீது ஒரு பாதுகாப்பு கவசம் போலச் செயல்பட்டு, குழந்தைகள் மற்றும் இளைஞர்களின் பற்களில் சொத்தை வராமல் பாதுகாக்க உதவுகிறது.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'VARG0tEULvY',
    videoDurationText: '00:58',
  },

  // --------------------------------------------------------------------
  // 12. BATCH 2 NEW: Topical Fluoride Treatment (PREV) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333312',
    slug: 'topical-fluoride-treatment',
    code: 'PREV-FLU-01',
    titleEn: 'Topical Fluoride Treatment',
    titleTa: 'மேற்பரப்பு ஃப்ளூரைடு சிகிச்சை (Topical Fluoride)',
    summaryEn: 'A quick mineral coating brushed onto teeth to strengthen the hard outer enamel and help lower sensitivity and decay risk.',
    summaryTa: 'பற்களின் வெளிப்புற எனாமலை வலுப்படுத்தி, கூச்சம் மற்றும் சொத்தை அபாயத்தைக் குறைக்க உதவும் விரைவான தாதுப் பூச்சு.',
    durationMinutes: 20,
    anesthesiaType: 'No numbing needed (quick painted gel or varnish)',
    primaryDepartmentName: 'Preventive Dental Care',
    primaryDepartmentCode: 'PREV',
    secondaryDepartmentCodes: ["PEDO"],
    exploreCategorySlugs: ["pain-and-sensitivity"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Topical fluoride treatment is a concentrated mineral gel, foam, or varnish brushed gently onto the teeth in just a few minutes. Fluoride helps rebuild early weak spots in the tooth’s hard outer shell (enamel) before a full cavity forms, and it can calm mild cold sensitivity.</p><p>No needles or drilling are involved. After cleaning and drying the teeth with air or cotton, the dentist or hygienist paints a thin coat onto the tooth surfaces using a tiny soft brush. It sets quickly when touched by saliva.</p><p>Your dental team will usually ask you to avoid very hot drinks, crunchy foods, or brushing your teeth for a few hours afterward so the mineral coating stays on the enamel long enough to absorb well.</p>',
    overviewHtmlTa: '<p>மேற்பரப்பு ஃப்ளூரைடு சிகிச்சை (Fluoride Treatment) என்பது பல்லின் வெளிப்புறக் கவசமான எனாமலை வலுப்படுத்தச் செய்யப்படும் எளிய கனிமப் பூச்சாகும். ஆரம்ப நிலையில் உள்ள சொத்தை அதிகரிக்காமல் தடுக்கவும், பல் கூச்சத்தைக் குறைக்கவும் இது உதவுகிறது.</p><p>இதற்கு எந்த ஊசியோ கருவிகளோ தேவையில்லை. பற்களை உலர்த்திய பிறகு சிறிய மென்மையான பிரஷ் மூலம் ஜெல் அல்லது வார்னிஷ் போன்ற பூச்சு விரைவாகப் பூசப்படும்.</p><p>பூசப்பட்ட மருந்து பற்களில் நன்றாகப் படியும் வகையில், சில மணி நேரத்திற்குச் சூடான பானங்கள், கடின உணவுகள் மற்றும் பல் துலக்குவதைத் தவிர்க்க மருத்துவர் அறிவுறுத்துவார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'bBs1C3u4lzI',
    videoDurationText: '12:43',
  },

  // --------------------------------------------------------------------
  // 13. BATCH 2 NEW: Custom Night Guard for Bruxism (PREV) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333313',
    slug: 'custom-night-guard-bruxism',
    code: 'PREV-BRX-01',
    titleEn: 'Custom Night Guard for Bruxism',
    titleTa: 'இரவு நேர பல் பாதுகாப்பு அட்டை (Night Guard)',
    summaryEn: 'A clear, custom-fitted tray worn while sleeping to cushion your teeth against nighttime grinding and ease jaw strain.',
    summaryTa: 'தூங்கும்போது பற்களைக் கடிக்கும் பழக்கத்தால் ஏற்படும் பல் தேய்மானம் மற்றும் தாடை அழுத்தத்தைக் குறைக்க அணியும் தனிப்பயன் தட்டு.',
    durationMinutes: 30,
    anesthesiaType: 'No numbing needed (custom mold or scan)',
    primaryDepartmentName: 'Preventive Dental Care',
    primaryDepartmentCode: 'PREV',
    secondaryDepartmentCodes: ["TMJD","REST","SLPA"],
    exploreCategorySlugs: ["broken-or-chipped-teeth","pain-and-sensitivity"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A custom night guard (also called a nighttime splint) is a clear protective mouthpiece worn over your upper or lower teeth while you sleep. Many people grind or clench their teeth during sleep without noticing, which can wear teeth flat, chip fillings, and leave jaw muscles stiff in the morning.</p><p>Making a night guard does not require shots or tooth trimming. Your dentist takes a comfortable 3D digital scan or soft mold of your teeth, and a lab shapes a slim, smooth guard tailored specifically to your bite.</p><p>At a short follow-up visit, the dentist checks the fit so it feels snug without pinching your gums. Rinsing it each morning and brushing it gently keeps it clean and clear.</p>',
    overviewHtmlTa: '<p>இரவு நேரப் பல் பாதுகாப்பு அட்டை (Night Guard) என்பது தூங்கும்போது அணிந்துகொள்ளும் தனிப்பயன் பாதுகாப்பு உறையாகும். பலருக்குத் தெரியாமலேயே தூக்கத்தில் பற்களை நறநறவெனக் கடிக்கும் பழக்கம் இருக்கும்; இதனால் பற்கள் தேய்ந்து காலையில் தாடை வலி ஏற்படலாம்.</p><p>இதற்குப் பல்லைக் குடையவோ ஊசி போடவோ தேவையில்லை. பற்களின் டிஜிட்டல் அளவு அல்லது அச்சு எடுக்கப்பட்டு, உங்கள் பற்களுக்குக் கச்சிதமாகப் பொருந்தும் வகையில் மென்மையான அல்லது உறுதியான அட்டை தயாரிக்கப்படும்.</p><p>மருத்துவர் அதன் பொருத்தத்தைச் சரிபார்த்த பின் தினமும் இரவு அணிந்து கொள்ளலாம். இது பற்களுக்கு இடையே ஒரு மெத்தை போலச் செயல்பட்டு தேய்மானத்தைத் தடுக்கிறது.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'UxW63zu0FEY',
    videoDurationText: '28:22',
  },

  // --------------------------------------------------------------------
  // 14. BATCH 2 NEW: Custom Sports Mouthguard (PREV) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333314',
    slug: 'sports-mouthguard-trauma-prevention',
    code: 'PREV-SPT-01',
    titleEn: 'Custom Sports Mouthguard',
    titleTa: 'விளையாட்டு வீரர்களுக்கான பல் பாதுகாப்பு கவசம் (Sports Mouthguard)',
    summaryEn: 'A cushioned athletic mouthpiece shaped to fit your teeth closely, helping protect teeth, lips, and gums during sports.',
    summaryTa: 'விளையாடும்போது எதிர்பாராமல் அடிபட்டால் பற்கள், உதடுகள் மற்றும் ஈறுகள் சேதமடையாமல் பாதுகாக்கும் உறுதியான தடுப்புக் கவசம்.',
    durationMinutes: 30,
    anesthesiaType: 'No numbing needed (simple dental scan or mold)',
    primaryDepartmentName: 'Preventive Dental Care',
    primaryDepartmentCode: 'PREV',
    secondaryDepartmentCodes: ["EMRG","PEDO"],
    exploreCategorySlugs: ["broken-or-chipped-teeth"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A custom sports mouthguard is a thick, flexible athletic shield worn during contact sports such as football, basketball, martial arts, hockey, or cycling. Compared with loose store-bought boil-and-bite guards, a dentist-made guard stays securely in place so you can breathe and speak more easily.</p><p>Your dentist simply takes a quick digital scan or mold of your teeth—no needles or discomfort involved. A dental lab forms layered shock-absorbing material to match your upper teeth and gums.</p><p>Before you take it home, your dentist checks that it fits smoothly and does not rub. Rinse it with cool water after games and store it in a ventilated case away from hot sun.</p>',
    overviewHtmlTa: '<p>விளையாட்டு பல் பாதுகாப்பு கவசம் (Sports Mouthguard) என்பது கால்பந்து, கூடைப்பந்து, குத்துச்சண்டை போன்ற விளையாட்டுகளின்போது பற்களுக்கு அடிபடாமல் பாதுகாக்கும் ஒரு நெகிழ்வான கவசமாகும். கடைகளில் கிடைக்கும் சாதாரண கவசங்களை விட, உங்கள் பற்களின் அளவிற்கு ஏற்பச் செய்யப்படும் கவசம் மூச்சு விடுவதற்கும் பேசுவதற்கும் மிகவும் சௌகரியமாக இருக்கும்.</p><p>இதைத் தயாரிக்க எந்த வலியுமின்றி உங்கள் மேல் தாடை பற்களின் அளவு மட்டும் எடுக்கப்படும். அதிர்ச்சியைத் தாங்கும் மெல்லிய அடுக்குகள் கொண்ட பொருளால் இது உருவாக்கப்படும்.</p><p>விளையாடிய பிறகு சுத்தமான நீரில் கழுவி காற்றோட்டமான பெட்டியில் வைத்துப் பாதுகாத்தால் நீண்ட நாட்களுக்குப் பயன்படுத்தலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'ndtBPvgartU',
    videoDurationText: '05:44',
  },

  // --------------------------------------------------------------------
  // 15. BATCH 2 NEW: Inlays & Onlays (REST) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333315',
    slug: 'inlays-and-onlays',
    code: 'REST-INO-01',
    titleEn: 'Inlays & Onlays',
    titleTa: 'பீங்கான் இன்லே மற்றும் ஆன்லே அடைப்புகள் (Inlays & Onlays)',
    summaryEn: 'Custom tooth-colored ceramic pieces crafted to rebuild larger cavities or worn biting surfaces without needing a full cap.',
    summaryTa: 'பல்லின் பெரிய சொத்தை அல்லது சேதமடைந்த மேற்பகுதியை முழுத் தொப்பி போடாமல், இயற்கைப் பல்லைப் பாதுகாத்து சரிசெய்யும் உறுதியான செராமிக் அடைப்பு.',
    durationMinutes: 45,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Tooth Repair & Fillings (Restorative)',
    primaryDepartmentCode: 'REST',
    secondaryDepartmentCodes: ["PROS"],
    exploreCategorySlugs: ["broken-or-chipped-teeth","pain-and-sensitivity"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>An inlay or onlay is a custom-made ceramic or sturdy composite puzzle piece used when a back tooth has too much damage for an ordinary filling, yet still has enough healthy walls to avoid a full tooth cap (crown). An inlay fits inside the center grooves, while an onlay also covers one or more outer corners of the tooth.</p><p>After numbing the tooth for comfort, the dentist clears out decay or old broken fillings and takes a precise 3D scan or mold. You wear a temporary cover while a dental lab crafts the matching piece.</p><p>At the second visit, your dentist bonds the custom piece tightly into place and checks your bite. With steady brushing and flossing, inlays and onlays reinforce weak teeth for many years.</p>',
    overviewHtmlTa: '<p>இன்லே மற்றும் ஆன்லே (Inlays & Onlays) என்பவை சாதாரண அடைப்பை விடப் பெரியதாகவும், ஆனால் முழுப் பல் தொப்பியை விடக் குறைவான அளவிலும் செய்யப்படும் உறுதியான பீங்கான் (Ceramic) அடைப்புகளாகும். பல்லின் நல்ல பகுதிகளை வெட்டாமல் பாதுகாக்க இவை உதவுகின்றன.</p><p>முதலில் பல்லை மரத்துப்போகச் செய்து பழைய அடைப்பு அல்லது சொத்தை நீக்கப்பட்டு, டிஜிட்டல் அளவு எடுக்கப்படும். நிரந்தரப் பகுதி ஆய்வகத்தில் தயாராகும் வரை தற்காலிக அடைப்பு வைக்கப்படும்.</p><p>இரண்டாவது அமர்வில் உங்கள் பல்லோடு துல்லியமாகப் பொருந்தும் பீங்கான் பகுதி உறுதியாக ஒட்டப்பட்டு கடிக்கும் சமநிலை சரிபார்க்கப்படும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'EYo_bHgNDt8',
    videoDurationText: '1:04:29',
  },

  // --------------------------------------------------------------------
  // 16. BATCH 2 NEW: Direct Composite Bonding (REST) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333316',
    slug: 'direct-composite-bonding',
    code: 'REST-BND-01',
    titleEn: 'Direct Composite Bonding',
    titleTa: 'பல் நிற காம்போசிட் பிணைப்பு சீரமைப்பு (Composite Bonding)',
    summaryEn: 'Careful shaping of tooth-colored resin right onto a chipped corner, small gap, or uneven edge in a single visit.',
    summaryTa: 'உடைந்த முனை, சிறிய பல் இடைவெளி அல்லது நிற மாற்றத்தை ஒரே வருகையில் பல்லின் நிறத்திலேயே செதுக்கி அழகுபடுத்தும் சிகிச்சை.',
    durationMinutes: 45,
    anesthesiaType: 'Often no numbing needed',
    primaryDepartmentName: 'Tooth Repair & Fillings (Restorative)',
    primaryDepartmentCode: 'REST',
    secondaryDepartmentCodes: ["COSM"],
    exploreCategorySlugs: ["broken-or-chipped-teeth","dental-appearance"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Direct composite bonding adds tooth-colored resin directly onto the front or edge of a tooth—usually without removing much, if any, healthy enamel. People often choose bonding to smooth a chipped front edge, close a small space between teeth, or cover a stubborn surface stain.</p><p>Because little or no tooth trimming is needed, numbing shots are rarely required unless a cavity is nearby. Your dentist gently prepares the tooth surface, places soft putty-like resin matched to your tooth color, and sculpts it smoothly by hand.</p><p>A quick flash of curing light hardens the resin, and the dentist polishes it to a natural shine. Remember that bonding material can pick up coffee or tea stains over time and may chip if you bite hard objects like ice or fingernails.</p>',
    overviewHtmlTa: '<p>காம்போசிட் பிணைப்பு (Composite Bonding) என்பது முன் பற்களில் உள்ள சிறிய உடைப்புகள், இடைவெளிகள் அல்லது கறைகளைப் பல்லை அதிகம் செதுக்காமலேயே ஒரே நாளில் சரிசெய்யும் எளிய அழகியல் முறையாகும்.</p><p>பெரும்பாலும் பல்லை ஆழமாகத் தேய்க்கத் தேவையில்லாததால் ஊசி போட வேண்டிய அவசியம் இருக்காது. பல்லின் நிறத்திற்குப் பொருத்தமான மென்மையான ரெசின் பொருளை மருத்துவர் அழகாக வடிவமைத்து ஒட்டி, நீல ஒளியால் கெட்டியாக்குவார்.</p><p>இறுதியில் இயற்கைப் பல் போலப் பளபளப்பாக பாலிஷ் செய்யப்படும். இந்தப் பொருள் நிறம் மாறாமலும் உடையாமலும் இருக்க கடினமான பொருட்களைக் கடிப்பதைத் தவிர்க்க வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'Wifvpndm2u8',
    videoDurationText: '05:19',
  },

  // --------------------------------------------------------------------
  // 17. BATCH 2 NEW: Direct & Indirect Pulp Capping (REST) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333317',
    slug: 'pulp-capping',
    code: 'REST-PCP-01',
    titleEn: 'Direct & Indirect Pulp Capping',
    titleTa: 'நரம்பு பாதுகாப்பு சிகிச்சை (Direct & Indirect Pulp Capping)',
    summaryEn: 'A soothing protective dressing placed over a very deep cavity near the tooth nerve to help calm the nerve and avoid a root canal.',
    summaryTa: 'ஆழமான சொத்தையால் பாதிக்கப்படாமல் இருக்க பல்லின் நரம்பிற்கு அருகில் வைக்கப்படும் ஆற்றும் பாதுகாப்பு மருந்துப் பூச்சு.',
    durationMinutes: 40,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Tooth Repair & Fillings (Restorative)',
    primaryDepartmentCode: 'REST',
    secondaryDepartmentCodes: ["ENDO"],
    exploreCategorySlugs: ["pain-and-sensitivity"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Pulp capping is a tooth-saving step used when a deep cavity gets very close to—or barely touches—the living nerve tissue inside the tooth (the pulp), yet the nerve is still healthy enough to recover.</p><p>After giving local numbing medicine so you feel comfortable, the dentist carefully removes the decayed part of the tooth. They then place a gentle, healing mineral liner (such as calcium hydroxide or MTA) over the thin dentin or pinpoint nerve spot to encourage the tooth to build a natural protective wall underneath.</p><p>A sealed tooth-colored filling covers the top right away. Your dentist will check the tooth at follow-up visits because deep cavities can sometimes still need root canal treatment later if symptoms return.</p>',
    overviewHtmlTa: '<p>நரம்பு பாதுகாப்பு சிகிச்சை (Pulp Capping) என்பது ஆழமான சொத்தை பல்லின் உள் நரம்பிற்கு மிக அருகில் சென்றுவிட்ட நிலையில், நரம்பு இன்னும் உயிரோடு நலமாக இருந்தால் வேர் சிகிச்சையைத் தவிர்க்கச் செய்யப்படும் பாதுகாப்பான முறையாகும்.</p><p>மயக்க மருந்து இட்டுச் சொத்தை பகுதி கவனமாக அகற்றப்பட்ட பின், நரம்பை ஆற்றிப் புதிய பாதுகாப்பு அடுக்கை உருவாக்க உதவும் சிறப்பு மருத்துவ மருந்து (Liner) உள்ளே வைக்கப்படுகிறது. அதன் மேல் இறுக்கமான நிரப்புதல் மூலம் மூடப்படும்.</p><p>சிகிச்சைக்குப் பிறகு பல்லின் நிலையை மருத்துவர் தொடர்ந்து கண்காணிப்பார்; சில நேரங்களில் பின்னர் வேர் கால்வாய் சிகிச்சை தேவைப்படலாம் என்பதும் கவனத்தில் கொள்ளப்படும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'IZRu_TZzx4o',
    videoDurationText: '05:33',
  },

  // --------------------------------------------------------------------
  // 18. BATCH 2 NEW: Endodontic Retreatment (ENDO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333318',
    slug: 'endodontic-retreatment',
    code: 'ENDO-RET-01',
    titleEn: 'Endodontic Retreatment',
    titleTa: 'மறு வேர் கால்வாய் சிகிச்சை (Root Canal Retreatment)',
    summaryEn: 'Carefully redoing a previous root canal treatment by clearing out old filling material, cleaning missed spots, and resealing the tooth.',
    summaryTa: 'முன்பு செய்த வேர் சிகிச்சையில் மீண்டும் வலி அல்லது தொற்று ஏற்பட்டால், பழைய நிரப்புதலை அகற்றி நன்கு சுத்தம் செய்து மீண்டும் சீல் செய்யும் சிகிச்சை.',
    durationMinutes: 75,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Root Canal Care (Endodontics)',
    primaryDepartmentCode: 'ENDO',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ["pain-and-sensitivity"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Sometimes a tooth that had a root canal months or years ago can become sore or infected again—for example, due to new tooth decay, a loose crown, or tiny hidden root branches that could not be seen the first time. Retreatment gives the tooth another chance to stay in your mouth instead of being removed.</p><p>After numbing the area with local numbing medicine, the dentist removes the crown or filling to reach the roots, gently clears out the older sealing material, and uses magnification to search for any missed canals. The inside is thoroughly washed clean, sealed again, and protected with a new filling or crown.</p><p>Some mild soreness for a few days afterward is common. Because teeth needing retreatment can be more delicate, your dentist will explain what healing looks like for your tooth.</p>',
    overviewHtmlTa: '<p>மறு வேர் கால்வாய் சிகிச்சை (Root Canal Retreatment) என்பது ஏற்கனவே வேர் சிகிச்சை செய்யப்பட்ட பல்லில் புதிய சொத்தை, தொப்பி இளக்கம் அல்லது உள்ளே இருந்த நுண்ணிய கிளைக் கால்வாய் காரணமாக மீண்டும் தொற்று ஏற்படும்போது செய்யப்படுகிறது.</p><p>பல்லை மரத்துப்போகச் செய்த பிறகு, பழைய நிரப்புதல் மற்றும் கிரவுன் கவனமாக நீக்கப்பட்டு வேரின் உள்பகுதி உருப்பெருக்கி மூலம் ஆராயப்படும். விடுபட்ட கால்வாய்கள் மற்றும் கிருமிகள் முழுமையாகச் சுத்தம் செய்யப்பட்டு மீண்டும் பாதுகாப்பாக சீல் செய்யப்படும்.</p><p>பல்லைப் பிடுங்காமல் காப்பாற்ற இது ஒரு சிறந்த வாய்ப்பாகும்; சிகிச்சைக்குப் பிறகு சில நாட்கள் லேசான மென்மை உணர்வு இருக்கலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'KAiWRIRA7Wo',
    videoDurationText: '04:24',
  },

  // --------------------------------------------------------------------
  // 19. BATCH 2 NEW: Apicoectomy (Root-End Microsurgery) (ENDO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333319',
    slug: 'apicoectomy',
    code: 'ENDO-API-01',
    titleEn: 'Apicoectomy (Root-End Microsurgery)',
    titleTa: 'வேர் முனை நுண் அறுவை சிகிச்சை (Apicoectomy)',
    summaryEn: 'A focused minor gum procedure to clean away stubborn infection right at the very tip of a tooth root and seal it.',
    summaryTa: 'வழக்கமான வேர் சிகிச்சைக்குப் பின்னும் வேர் நுனியில் தொற்று நீடித்தால், ஈறு வழியாக அந்தச் சிறிய வேர் நுனியை மட்டும் சுத்தம் செய்து மூடும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine around the gum and root',
    primaryDepartmentName: 'Root Canal Care (Endodontics)',
    primaryDepartmentCode: 'ENDO',
    secondaryDepartmentCodes: ["OMFS"],
    exploreCategorySlugs: ["pain-and-sensitivity"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>An apicoectomy (also called root-end surgery) may be suggested when a stubborn infection stays around the tip of a tooth root even after a standard root canal and retreatment. Rather than opening the crown on top again, the dentist reaches the tiny root tip directly through the gum.</p><p>Once the area is completely numb with local numbing medicine, the specialist makes a small opening in the gum beside the root, clears away the irritated tissue and the very last couple of millimeters of the root tip, seals the tip cleanly with a tiny biocompatible filling, and places a few small stitches.</p><p>Mild puffiness and soreness for a few days are normal and vary between patients. Your dentist will give clear home care steps and check healing after about a week.</p>',
    overviewHtmlTa: '<p>வேர் முனை நுண் அறுவை சிகிச்சை (Apicoectomy) என்பது வேர் சிகிச்சை செய்த பின்னரும் பல்லின் வேர் நுனியில் கட்டி அல்லது தொற்று ஆறாமல் இருந்தால், பல்லைப் பிடுங்காமல் காப்பாற்றச் செய்யப்படும் சிறிய சிகிச்சையாகும்.</p><p>மயக்க மருந்து இட்டு வலி தெரியாமல் செய்த பின், ஈற்றின் பக்கவாட்டில் சிறிய திறப்பு மூலம் வேரின் நுனிப்பகுதி அணுகப்படும். அங்கிருக்கும் அழற்சித் திசு மற்றும் மிகச் சிறிய வேர் முனை மட்டும் நீக்கப்பட்டு, மருத்துவப் பொருளால் நுனி மூடப்பட்டுத் தையல் போடப்படும்.</p><p>சிகிச்சைக்குப் பிறகு சில நாட்களுக்கு லேசான வீக்கம் அல்லது அசௌகரியம் ஏற்படலாம்; மருத்துவர் கூறும் பராமரிப்பு முறைகள் விரைவில் குணமாக உதவும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'OXtAju-bC-g',
    videoDurationText: '03:21',
  },

  // --------------------------------------------------------------------
  // 20. BATCH 2 NEW: Internal Tooth Bleaching (ENDO) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333320',
    slug: 'internal-tooth-bleaching',
    code: 'ENDO-IBL-01',
    titleEn: 'Internal Tooth Bleaching',
    titleTa: 'உட்புற பல் வெளுப்பாக்குதல் (Internal Bleaching)',
    summaryEn: 'Gently brightening a single darkened tooth from the inside after a root canal or past bump has changed its color.',
    summaryTa: 'வேர் சிகிச்சைக்குப் பிறகு அல்லது பழைய அடி காரணமாகக் கருமையடைந்த ஒரு குறிப்பிட்ட பல்லை உட்புறமாக வெண்மையாக்கும் சிகிச்சை.',
    durationMinutes: 30,
    anesthesiaType: 'Often no numbing needed (tooth already has a root canal)',
    primaryDepartmentName: 'Root Canal Care (Endodontics)',
    primaryDepartmentCode: 'ENDO',
    secondaryDepartmentCodes: ["COSM"],
    exploreCategorySlugs: ["dental-appearance"],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>After an old bump or a root canal treatment, a single front tooth can slowly turn grey, brown, or dark from the inside out—meaning regular outside whitening gels cannot reach the stain. Internal bleaching lightens that darkened tooth from within.</p><p>Because the tooth no longer has a living nerve, numbing shots are usually not needed. Your dentist opens the back of the tooth, places a protective barrier seal over the root filling, inserts a gentle whitening paste inside the upper chamber, and seals it with a temporary filling for several days.</p><p>Once the tooth matches its neighbors closely, the dentist removes the paste and seals the tooth with a durable tooth-colored filling. Multiple short visits are sometimes needed depending on how dark the tooth began.</p>',
    overviewHtmlTa: '<p>உட்புற பல் வெளுப்பாக்குதல் (Internal Tooth Bleaching) என்பது பழைய அடி அல்லது வேர் கால்வாய் சிகிச்சைக்குப் பிறகு உள்ளிருந்து நிறம் மாறி கருமையாகத் தெரியும் ஒரு பல்லை மட்டும் பிரகாசமாக்கச் செய்யப்படுகிறது.</p><p>அந்தப் பல்லில் உயிருள்ள நரம்பு ஏற்கனவே இல்லாததால் வழக்கமாக ஊசி தேவையில்லை. பல்லின் பின்பக்கத்தில் உள்ள பழைய அடைப்பைத் திறந்து, வேரைப் பாதுகாக்கும் தடுப்பு வைத்த பின் உள்ளே வெண்மையாக்கும் மருந்து வைக்கப்பட்டுத் தற்காலிகமாக மூடப்படும்.</p><p>சில நாட்களில் பல் மற்ற பற்களின் நிறத்திற்கு ஈடாக மாறியதும், மருந்து அகற்றப்பட்டு நிரந்தரப் பல் நிற அடைப்பு மூலம் சீல் செய்யப்படும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'jij3shbqrIo',
    videoDurationText: '04:06',
  }
,
  // --------------------------------------------------------------------
  // 21. BATCH 3 NEW: Gingival Flap Surgery (PERIO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333321',
    slug: 'gingival-flap-surgery',
    code: 'PERIO-FLP-01',
    titleEn: 'Gingival Flap Surgery',
    titleTa: 'ஈறு மடல் அறுவை சிகிச்சை (Flap Surgery)',
    summaryEn: 'Gently lifting the gum back so the dentist can clean deep hidden buildup around tooth roots and help gums heal tight again.',
    summaryTa: 'ஆழமான ஈறு நோய் உள்ள இடங்களில் ஈறை லேசாக விலக்கி, வேரில் படிந்துள்ள அழுக்கை முழுமையாகச் சுத்தம் செய்து மீண்டும் ஒட்ட வைக்கும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Gum Care & Deep Cleaning (Periodontics)',
    primaryDepartmentCode: 'PERIO',
    secondaryDepartmentCodes: ["REST"],
    exploreCategorySlugs: ["gums-and-bleeding","pain-and-sensitivity"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Gingival flap surgery (sometimes called pocket reduction surgery) is used when advanced gum disease has left deep spaces between your teeth and gums where normal brushing or routine deep cleanings cannot reach.</p><p>After carefully numbing the gums, the gum specialist gently folds back a small section of gum tissue to see the tooth roots and supporting bone clearly. They remove stubborn deep tartar and smooth rough bone edges before placing the gums neatly back with small stitches so the pocket shrinks and stays easier to clean.</p><p>Tenderness and slight swelling for several days afterward are common, and following gentle rinsing instructions plus regular dental cleanings helps protect your teeth long-term.</p>',
    overviewHtmlTa: '<p>ஈறு மடல் சிகிச்சை (Gingival Flap Surgery) என்பது சாதாரண சுத்தம் எட்டாத ஆழமான ஈறு பைகளில் அழுக்கு மற்றும் தொற்று தங்கியிருக்கும்போது செய்யப்படும் சிறப்பு ஈறுப் பராமரிப்பாகும்.</p><p>ஈறுகளை முழுமையாக மரத்துப்போகச் செய்த பின், ஈறுத் திசுவை மென்மையாக விலக்கி பல்லின் வேர்கள் மற்றும் எலும்புப் பகுதி நேரடியாகச் சுத்தம் செய்யப்படும். கடினக் காரை அகற்றப்பட்டு, எலும்பு விளிம்பு சீராக்கப்பட்ட பின் ஈறு மீண்டும் பழைய நிலையில் தையல் போட்டு மூடப்படும்.</p><p>இதன் மூலம் ஆழமான இடைவெளிகள் குறைந்து பற்கள் உறுதியாக இருக்கும். குணமாகும் காலத்தில் மென்மையான உணவு மற்றும் மருத்துவர் கூறும் வாய் கொப்பளிக்கும் முறைகளைப் பின்பற்ற வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '1PtD1rNp-10',
    videoDurationText: '00:40',
  },

  // --------------------------------------------------------------------
  // 22. BATCH 3 NEW: Gum Grafting (PERIO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333322',
    slug: 'gum-grafting',
    code: 'PERIO-GFT-01',
    titleEn: 'Gum Grafting (Soft Tissue Augmentation)',
    titleTa: 'ஈறு ஒட்டு சிகிச்சை (Gum Grafting)',
    summaryEn: 'Adding healthy gum tissue over bare tooth roots when gums have pulled back, helping calm cold sensitivity and shield the root.',
    summaryTa: 'ஈறுகள் கீழே இறங்கி பல் வேர் வெளியில் தெரியும்போது, அந்த இடத்தில் ஆரோக்கியமான ஈறு திசுவைப் பொருத்தி கூச்சத்தைக் குறைக்கும் சிகிச்சை.',
    durationMinutes: 75,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Gum Care & Deep Cleaning (Periodontics)',
    primaryDepartmentCode: 'PERIO',
    secondaryDepartmentCodes: ["COSM"],
    exploreCategorySlugs: ["gums-and-bleeding","pain-and-sensitivity","dental-appearance"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Gum grafting repairs areas where gums have pulled back (receded), leaving the yellowish root surface exposed. Bare tooth roots are softer than tooth crown enamel, so they often feel sharp cold sensitivity and can wear down more easily.</p><p>After thoroughly numbing both areas, the dentist gently places a small piece of healthy gum tissue—often taken from the roof of your mouth or a safe donor material—over the exposed root and secures it with fine stitches.</p><p>Over the next few weeks, the new tissue blends smoothly with your existing gums to cover and protect the root. Soft foods and avoiding brushing directly over the healing spot help the graft settle well.</p>',
    overviewHtmlTa: '<p>ஈறு ஒட்டு சிகிச்சை (Gum Grafting) என்பது ஈறுகள் பின்வாங்கி (இறங்கி) பல்லின் வேர்ப்பகுதி வெளியே தெரியும்போது செய்யப்படும் பாதுகாப்புச் சிகிச்சையாகும். வேர்ப்பகுதி வெளிப்படும்போது குளிர்ந்த உணவுகளுக்கு அதிகக் கூச்சம் ஏற்படலாம்.</p><p>சிகிச்சை பெறும் பகுதியை மரத்துப்போகச் செய்த பின், வாயின் மேல் அண்ணத்திலிருந்து எடுக்கப்பட்ட சிறிய மென் திசு அல்லது பாதுகாப்பான மாற்று திசு வெளிப்பட்ட வேரின் மீது பொருத்தி நுண்ணிய தையல் போடப்படும்.</p><p>சில வாரங்களில் புதிய திசு சுற்றியுள்ள ஈறுடன் இயற்கையாக இணைந்து வேரைப் பாதுகாக்கும். குணமாகும் வரை அந்த இடத்தில் பிரஷ் படாமல் கவனமாகவும் மென்மையான உணவுகளுடனும் இருக்க வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'kWdcR-_YHZk',
    videoDurationText: '00:34',
  },

  // --------------------------------------------------------------------
  // 23. BATCH 3 NEW: Crown Lengthening (PERIO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333323',
    slug: 'crown-lengthening',
    code: 'PERIO-CRW-01',
    titleEn: 'Crown Lengthening',
    titleTa: 'பல் நீட்டிப்பு சிகிச்சை (Crown Lengthening)',
    summaryEn: 'Gently reshaping extra gum tissue (and sometimes a small amount of bone) so more natural tooth shows for a crown or balanced smile.',
    summaryTa: 'அதிகப்படியான ஈறைச் சிறிது சீரமைத்து, பல் தொப்பி பொருத்தத் தேவையான அளவு பல்லை வெளிப்படுத்த அல்லது அழகான புன்னகையைத் தரச் செய்யும் சிகிச்சை.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Gum Care & Deep Cleaning (Periodontics)',
    primaryDepartmentCode: 'PERIO',
    secondaryDepartmentCodes: ["PROS","REST"],
    exploreCategorySlugs: ["broken-or-chipped-teeth","dental-appearance"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Crown lengthening gently adjusts the gumline—and occasionally a small edge of supporting bone—so more of the natural tooth sits cleanly above the gums. Dentists recommend this either when a tooth breaks close to the gumline and needs enough sturdy surface to hold a cap (crown), or when excess gum covers front teeth making them look short.</p><p>The area is numbed first with local numbing medicine so you feel comfortable while the dentist shapes the gum contour evenly and rinses the spot clean. Small stitches hold the sculpted gum margin in place while it heals.</p><p>Gums typically settle over a few weeks before any final tooth cap is fitted. Keeping the area clean with gentle prescribed rinses helps healing stay smooth.</p>',
    overviewHtmlTa: '<p>பல் நீட்டிப்பு சிகிச்சை (Crown Lengthening) என்பது ஈறுக்கு மிக அருகில் பல் உடைந்தால் தொப்பி போடுவதற்குப் போதுமான இடத்தை உருவாக்கவோ, அல்லது சிரிக்கும்போது ஈறுகள் அதிகம் தெரிவதைச் சீராக்கவோ செய்யப்படுகிறது.</p><p>மயக்க மருந்து மூலம் பகுதியை மரத்துப்போகச் செய்த பிறகு, அதிகப்படியான ஈறு மெல்லியதாக வடிவமைக்கப்பட்டுத் தேவைப்பட்டால் சுற்றியுள்ள எலும்பும் சிறிது சீராக்கப்படும். பின்னர் ஈறு விளிம்பு சமமாக இருக்கும்படி தையல் போடப்படும்.</p><p>ஈறு முழுமையாகக் குணமாகச் சில வாரங்கள் ஆகும்; அதன் பின்னரே நிரந்தரப் பல் தொப்பி பொருத்தப்படும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'fLtDCYUc2TI',
    videoDurationText: '02:42',
  },

  // --------------------------------------------------------------------
  // 24. BATCH 3 NEW: Frenectomy (PERIO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333324',
    slug: 'frenectomy',
    code: 'PERIO-FRN-01',
    titleEn: 'Frenectomy (Labial & Lingual)',
    titleTa: 'ஃபிரனெக்டமி (ஈறு/நாக்கு இணைப்பு திசு நீக்கம்)',
    summaryEn: 'A quick procedure to loosen a tight band of tissue under the tongue or inside the upper lip when it restricts movement or pulls gums.',
    summaryTa: 'நாக்கு அல்லது மேல் உதட்டை இறுக்கமாகப் பிடித்திருக்கும் சவ்வுப் பட்டையை மென்மையாகத் தளர்த்தி பேச்சு, உணவு மற்றும் ஈறு ஆரோக்கியத்திற்கு உதவும் சிகிச்சை.',
    durationMinutes: 30,
    anesthesiaType: 'Numbing gel or local numbing medicine',
    primaryDepartmentName: 'Gum Care & Deep Cleaning (Periodontics)',
    primaryDepartmentCode: 'PERIO',
    secondaryDepartmentCodes: ["PEDO","ORTH"],
    exploreCategorySlugs: ["tooth-alignment","gums-and-bleeding"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A frenectomy gently releases a tight fold of tissue (called a frenum) under the tongue or inside the center of the upper or lower lip. Following pediatric dental guidelines, dentists recommend releasing it only when it truly causes trouble—such as feeding difficulty in babies, verified speech limitation, or pulling on the gums—not purely for looks. Front-tooth gaps in young children often close on their own as adult eye teeth come in.</p><p>With numbing gel or local numbing medicine, the dentist uses a tiny soft-tissue laser or sterile instrument to free the tight fold cleanly in just a few minutes, with minimal bleeding.</p><p>Light soreness typically fades within days, and simple gentle stretching exercises or soft foods may be suggested as the spot heals.</p>',
    overviewHtmlTa: '<p>ஃபிரனெக்டமி (Frenectomy) என்பது நாக்கின் அடியிலோ உதட்டின் உட்புறமோ உள்ள இறுக்கமான தசைப் பட்டையை (Frenum) தளர்த்தும் எளிய சிகிச்சையாகும். மருத்துவ வழிகாட்டுதலின்படி, குழந்தைகளுக்குப் பால் குடிப்பதில் சிக்கல், பேச்சுத் தடை அல்லது ஈறுகளை இழுத்துப் பாதிக்கும் நிலை இருந்தால் மட்டுமே இது பரிந்துரைக்கப்படுகிறது; குழந்தைகளின் முன் பல் இடைவெளி வளர்ச்சியில் இயல்பாகவே மூடக்கூடும்.</p><p>மரத்துப்போகும் ஜெல் அல்லது மயக்க மருந்து இடப்பட்ட பிறகு, லேசர் அல்லது நுண்ணிய கருவி மூலம் சில நிமிடங்களில் அந்த இறுக்கமான திசு தளர்த்தப்படும்.</p><p>ஓரிரு நாட்களில் லேசான எரிச்சல் குணமாகிவிடும்; மருத்துவர் கூறினால் எளிய நாக்கு/உதடு பயிற்சிகளைச் செய்யலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'W_f0etZ510M',
    videoDurationText: '01:55',
  },

  // --------------------------------------------------------------------
  // 25. BATCH 3 NEW: Socket Preservation & Bone Grafting (OMFS) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333325',
    slug: 'socket-preservation-bone-graft',
    code: 'OMFS-SCK-01',
    titleEn: 'Socket Preservation & Bone Grafting',
    titleTa: 'பல் எடுத்த பின் எலும்பு பாதுகாப்பு ஒட்டு (Socket Preservation)',
    summaryEn: 'Placing safe bone-building granules into an empty tooth socket right after an extraction to keep the jawbone full and sturdy.',
    summaryTa: 'பல் எடுத்த உடனே அந்தக் குழியில் பாதுகாப்பான எலும்புத் துகள்களை நிரப்பி, எதிர்கால இம்ப்ளான்ட்டிற்காகத் தாடை எலும்பு சுருங்காமல் பாதுகாக்கும் முறை.',
    durationMinutes: 45,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: ["IMPL","PERIO"],
    exploreCategorySlugs: ["missing-teeth"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Once a tooth is removed, the jawbone around the empty hole naturally starts to shrink over time. Socket preservation protects that jawbone height and width right at the time of tooth extraction, especially if you plan to get a dental implant or bridge later.</p><p>Immediately after removing the tooth under local numbing medicine, the dentist cleans the empty socket gently, fills it with sterile medical bone mineral granules, covers it with a soft protective collagen sheet, and closes it with a few small stitches.</p><p>As your body heals over the next few months, your natural bone gradually replaces the granules with strong new bone. Care after the visit is much like recovering from a routine tooth extraction.</p>',
    overviewHtmlTa: '<p>பல் குழி எலும்புப் பாதுகாப்பு ஒட்டு (Socket Preservation) என்பது பல் பிடுங்கப்பட்ட பிறகு தாடை எலும்பு வேகமாகக் கரைந்து சுருங்கிப் போவதைத் தடுக்கச் செய்யப்படும் முறையாகும். பின்னாளில் பல் இம்ப்ளான்ட் வைக்கத் திட்டமிட்டால் இது மிகவும் உதவும்.</p><p>மயக்க மருந்தின் கீழ் பல் எடுக்கப்பட்ட உடனே, காலி குழி சுத்தம் செய்யப்பட்டு பாதுகாப்பான எலும்பு ஒட்டுத் துகள்களால் நிரப்பப்படும். அதன் மீது ஒரு மெல்லிய பாதுகாப்புச் சவ்வு வைக்கப்பட்டுத் தையல் போடப்படும்.</p><p>அடுத்த சில மாதங்களில் உங்கள் உடலின் இயற்கை எலும்பு அதனுடன் வளர்ந்து வலுவான அடித்தளத்தை உருவாக்கும். சாதாரண பல் எடுத்தலுக்குப் பின் உள்ள பராமரிப்பையே இதற்கும் பின்பற்றலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'sX61EED_D6g',
    videoDurationText: '01:08',
  },

  // --------------------------------------------------------------------
  // 26. BATCH 3 NEW: Alveolar Ridge Augmentation (OMFS) - Tier 3
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333326',
    slug: 'alveolar-ridge-augmentation',
    code: 'OMFS-RDG-01',
    titleEn: 'Alveolar Ridge Augmentation',
    titleTa: 'தாடை எலும்பு கட்டமைப்பு மறுசீரமைப்பு (Ridge Augmentation)',
    summaryEn: 'Rebuilding areas where jawbone has thinned over time so the jaw has enough sturdy support for a dental implant or denture.',
    summaryTa: 'பல் இழந்து பல காலமானதால் மெலிந்த தாடை எலும்பை மீண்டும் வலுப்படுத்தி, பல் இம்ப்ளான்ட் அல்லது செயற்கைப் பல் உறுதியாகப் பொருந்த உதவும் சிகிச்சை.',
    durationMinutes: 90,
    anesthesiaType: 'Local numbing medicine (calming options available)',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: ["IMPL"],
    exploreCategorySlugs: ["missing-teeth"],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>When teeth have been missing for months or years, the jawbone ridge that once held them often narrows or flattens. Alveolar ridge augmentation rebuilds that bone volume so a future dental implant can be anchored safely or a denture can rest comfortably.</p><p>With thorough local numbing medicine and optional calming medicine, the dentist gently opens the gum, places supportive bone grafting material over the thin ridge, secures a protective barrier sheet over it, and closes the gum smoothly with stitches.</p><p>Because bone builds slowly, healing usually takes several months before placing an implant, and your dentist will check X-rays or scans along the way. Swelling during the first few days is normal and varies from person to person.</p>',
    overviewHtmlTa: '<p>தாடை எலும்பு கட்டமைப்பு (Ridge Augmentation) என்பது பல் இழந்து நீண்ட நாட்கள் ஆனதால் தேய்ந்து மெலிந்து போன தாடை எலும்பை மீண்டும் தடிமனாக்கி வலுப்படுத்தும் சிகிச்சையாகும்.</p><p>முழுமையான மயக்க மருந்து மற்றும் தேவைக்கேற்ப அமைதியூட்டலுடன், ஈற்றைத் திறந்து குறைபாடுள்ள இடத்தில் எலும்பு ஒட்டுப் பொருளும் பாதுகாப்பு சவ்வும் வைத்துத் தையல் போடப்படும்.</p><p>புதிய எலும்பு உறுதியாக வளரச் சில மாதங்கள் ஆகும்; அதன் பின்னரே இம்ப்ளான்ட் வைப்பது பற்றி மருத்துவர் எக்ஸ்ரே மூலம் உறுதி செய்வார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '8SPe6PPG4_Y',
    videoDurationText: '01:35',
  },

  // --------------------------------------------------------------------
  // 27. BATCH 3 NEW: Sinus Lift (OMFS) - Tier 3
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333327',
    slug: 'sinus-lift',
    code: 'OMFS-SNS-01',
    titleEn: 'Sinus Lift (Sinus Augmentation)',
    titleTa: 'மேல் தாடை சைனஸ் எலும்பு ஏற்ற சிகிச்சை (Sinus Lift)',
    summaryEn: 'Gently lifting the sinus floor above upper back teeth and adding bone support so upper dental implants have enough room.',
    summaryTa: 'மேல் தாடை பின் பற்கள் பகுதியில் எலும்பு உயரம் குறைவாக இருக்கும்போது, சைனஸ் சவ்வை மென்மையாக உயர்த்தி இம்ப்ளான்ட்டிற்கு எலும்பு உருவாக்கும் சிகிச்சை.',
    durationMinutes: 75,
    anesthesiaType: 'Local numbing medicine (calming options available)',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: ["IMPL"],
    exploreCategorySlugs: ["missing-teeth"],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Right above your upper back teeth sits an empty air space behind your cheekbones called the sinus. When upper molars have been missing for a while, the bone underneath that sinus is often too thin to hold a dental implant securely.</p><p>Under local numbing medicine and optional calming medicine, the dentist creates a tiny opening in the bone above the missing tooth, gently nudges the thin sinus lining upward like lifting a tent ceiling, and fills the space beneath it with sterile bone-building granules before closing the gum with stitches.</p><p>For about two weeks afterward, patients are advised not to blow their nose hard or sneeze with a closed mouth so pressure stays gentle while the sinus heals. Your dentist will tell you when the new bone is strong enough for an implant.</p>',
    overviewHtmlTa: '<p>மேல் தாடை சைனஸ் எலும்பு ஏற்றம் (Sinus Lift) என்பது மேல் தாடையின் பின்புறப் பற்கள் பகுதியில் இம்ப்ளான்ட் வைக்கப் போதுமான எலும்பு ஆழம் இல்லாதபோது செய்யப்படுகிறது. அந்தப் பற்களின் மேலே உள்ள காற்றுப் பையான சைனஸ் சவ்வு சற்றுக் கீழே இறங்கியிருக்கும்.</p><p>மயக்க மருந்தின் கீழ், ஈற்றின் வழியாகச் சிறிய திறப்பு செய்து அந்த மெல்லிய சைனஸ் சவ்வை சேதமின்றி மெதுவாக மேலே உயர்த்துவார்கள். கீழே உருவான இடத்தில் எலும்பு ஒட்டுத் துகள்கள் நிரப்பப்பட்டுத் தையல் போடப்படும்.</p><p>சிகிச்சைக்குப் பின் இரண்டு வாரங்களுக்கு வேகமாக மூக்கு சிந்துவதையோ வாயை மூடிக்கொண்டு தும்முவதையோ தவிர்க்க மருத்துவர் அறிவுறுத்துவார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'i-D7EjfTME4',
    videoDurationText: '02:15',
  },

  // --------------------------------------------------------------------
  // 28. BATCH 3 NEW: Dental Abscess Management (OMFS) - Tier 3
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333328',
    slug: 'dental-abscess-management',
    code: 'OMFS-ABS-01',
    titleEn: 'Dental Abscess Management',
    titleTa: 'பல் சீழ்கட்டி மற்றும் அவசர தொற்று சிகிச்சை (Abscess Management)',
    summaryEn: 'Prompt care to drain painful pus swelling around an infected tooth or gum, calm the infection, and protect your overall health.',
    summaryTa: 'பல் அல்லது ஈறுகளில் தொற்றினால் ஏற்பட்ட வலிமிகுந்த சீழ் வீக்கத்தை வடிந்து, தொற்று பரவாமல் தடுக்கும் உடனடி சிகிச்சை.',
    durationMinutes: 45,
    anesthesiaType: 'Targeted local numbing medicine',
    primaryDepartmentName: 'Tooth Removal & Jaw Surgery (Oral Surgery)',
    primaryDepartmentCode: 'OMFS',
    secondaryDepartmentCodes: ["EMRG","ENDO"],
    exploreCategorySlugs: ["pain-and-sensitivity","gums-and-bleeding"],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A dental abscess is a pocket of pus caused by a bacterial infection at the root tip of a tooth or inside deep gums. Left untreated, swelling and throbbing pain can worsen quickly and spread into the cheek or neck—making urgent dental care very important.</p><p>Your dentist gently numbs the swollen area, makes a small opening to let trapped pressure and pus drain out right away, and rinses the space clean with sterile fluid. Depending on the tooth, antibiotics or follow-up treatment such as a root canal or tooth removal may be needed to clear the source of infection.</p><p>Contact a dentist or urgent medical care right away if swelling spreads to your eye or neck, or if you ever have fever or trouble swallowing or breathing.</p>',
    overviewHtmlTa: '<p>பல் சீழ்கட்டி சிகிச்சை (Abscess Management) என்பது பல்லின் வேர் நுனி அல்லது ஈறுகளில் பாக்டீரியா தொற்றினால் சீழ் சேர்ந்து கடும் வலி மற்றும் வீக்கம் ஏற்படும்போது செய்யப்படும் அவசர சிகிச்சையாகும். இதைத் தாமதிக்காமல் கவனிப்பது மிகவும் அவசியம்.</p><p>சுற்றியுள்ள பகுதியை மயக்க மருந்தால் மரத்துப்போகச் செய்த பின், சிறிய திறப்பு வழியாக உள்ளே அழுத்தத்தைக் கொடுக்கும் சீழ் வெளியேற்றப்பட்டு சுத்தம் செய்யப்படும். நோய்த்தொற்றின் மூலத்தை நீக்க வேர் சிகிச்சை அல்லது பல் எடுத்தல் போன்ற அடுத்தகட்ட சிகிச்சை தேவைப்படலாம்.</p><p>காய்ச்சல், விழுங்குவதில் சிரமம் அல்லது கண்/கழுத்துப் பக்கம் வீக்கம் பரவுவது போலத் தெரிந்தால் உடனடியாக மருத்துவரை அணுக வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'Bv2S5sRPlZ0',
    videoDurationText: '01:31',
  },

  // --------------------------------------------------------------------
  // 29. BATCH 3 NEW: Implant-Supported Bridge (IMPL) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333329',
    slug: 'implant-supported-bridge',
    code: 'IMPL-BRG-01',
    titleEn: 'Implant-Supported Bridge',
    titleTa: 'இம்பிளான்ட் தாங்கும் பல் பாலம் (Implant Bridge)',
    summaryEn: 'Replacing three or more missing teeth in a row using strong custom teeth anchored onto dental implants rather than natural teeth.',
    summaryTa: 'தொடர்ச்சியாக இழந்த பல பற்களுக்குப் பதிலாக, பக்கத்து இயற்கைப் பற்களைச் செதுக்காமல் இரண்டு அல்லது அதற்கு மேற்பட்ட இம்ப்ளான்ட்களில் பொருத்தப்படும் பல் பாலம்.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine (finishing fit needs little to no numbing)',
    primaryDepartmentName: 'Dental Implants (Replacement Tooth Roots)',
    primaryDepartmentCode: 'IMPL',
    secondaryDepartmentCodes: ["PROS"],
    exploreCategorySlugs: ["missing-teeth"],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>When you are missing three or more teeth next to each other, an implant-supported bridge replaces the whole gap without placing an implant for every single missing tooth—and without trimming down healthy neighboring teeth.</p><p>First, the dentist places two or more small titanium implant posts into the jawbone under numbing medicine. Once the bone heals firmly around those posts over the following months, a connected row of custom tooth-colored crowns (a bridge) is secured firmly on top.</p><p>Your dentist shows you how to use special floss threaders or small water/interdental brushes under the bridge so gums stay healthy. Recovery depends on the number of implants placed and your bone healing.</p>',
    overviewHtmlTa: '<p>இம்ப்ளான்ட் தாங்கும் பல் பாலம் (Implant-Supported Bridge) என்பது அடுத்தடுத்து மூன்று அல்லது அதற்கு மேற்பட்ட பற்கள் இல்லாத இடத்தை நிரப்ப உதவுகிறது. இதற்காக அருகிலுள்ள நல்ல பற்களைத் தேய்க்க வேண்டியதில்லை.</p><p>முதலில் மயக்க மருந்து இட்டுத் தாடை எலும்பில் இரண்டு அல்லது அதற்கு மேற்பட்ட டைட்டானியம் அடித்தளங்கள் பொருத்தப்படும். எலும்பு நன்றாகக் கூடிய பிறகு, இழந்த பற்களின் எண்ணிக்கைக்கு ஏற்ப இணைக்கப்பட்ட செயற்கைப் பல் பாலம் அதன் மீது உறுதியாகப் பொருத்தப்படும்.</p><p>பாலத்தின் அடியில் உணவு தங்காமல் சுத்தம் செய்ய மென்மையான சிறிய பிரஷ்கள் அல்லது ஃப்ளாஸ் கருவிகளைப் பயன்படுத்த மருத்துவர் கற்றுத் தருவார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'AlhKvh2_3Wk',
    videoDurationText: '01:44',
  },

  // --------------------------------------------------------------------
  // 30. BATCH 3 NEW: Full-Arch Implant Restoration (IMPL) - Tier 3
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333330',
    slug: 'full-arch-implant-restoration',
    code: 'IMPL-FLA-01',
    titleEn: 'Full-Arch Implant Restoration (Fixed All-on-X)',
    titleTa: 'முழு தாடை இம்பிளான்ட் பல் சீரமைப்பு (Full-Arch All-on-4/6)',
    summaryEn: 'Securing a full upper or lower set of fixed replacement teeth onto four to six dental implants so they do not slip like loose dentures.',
    summaryTa: 'மேல் அல்லது கீழ் தாடையில் உள்ள அனைத்துப் பற்களும் இல்லாதபோது, 4 முதல் 6 இம்ப்ளான்ட்கள் மீது நிலையாகப் பொருத்தப்படும் முழுப் பல் வரிசை.',
    durationMinutes: 120,
    anesthesiaType: 'Local numbing medicine with calming sedation options',
    primaryDepartmentName: 'Dental Implants (Replacement Tooth Roots)',
    primaryDepartmentCode: 'IMPL',
    secondaryDepartmentCodes: ["PROS","OMFS"],
    exploreCategorySlugs: ["missing-teeth"],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Full-arch implant restoration (often known as All-on-4 or fixed implant teeth) replaces an entire upper or lower row of missing or failing teeth using four to six implants placed thoughtfully along the jawbone. Unlike removable dentures, the replacement arch stays fixed in place and does not cover the roof of your mouth.</p><p>With thorough numbing medicine and optional calming sedation, the dentist removes any hopeless teeth if present and places the implants into sturdy bone. Often a lightweight temporary arch can be attached soon after, followed months later by the durable final ceramic or zirconia arch once healing is complete.</p><p>Eating soft foods while the implants heal and keeping up with cleanings underneath the bridge help protect your investment for years to come.</p>',
    overviewHtmlTa: '<p>முழுத் தாடை இம்ப்ளான்ட் சீரமைப்பு (All-on-4 / Full-Arch Implants) என்பது ஒரு தாடையில் அனைத்துப் பற்களும் இல்லாதபோது அல்லது சேதமடைந்தபோது, 4 முதல் 6 இம்ப்ளான்ட்கள் உதவியுடன் பொருத்தப்படும் நிலையான செயற்கைப் பல் வரிசையாகும். கழற்றி மாட்டும் பற்செட்டு போல இது நகராது.</p><p>மயக்க மருந்து மற்றும் அமைதியூட்டும் சிகிச்சையுடன் தாடை எலும்பில் உறுதியாக இம்ப்ளான்ட்கள் வைக்கப்படும். குணமாகும் காலத்திற்குத் தற்காலிகப் பல் வரிசையும், எலும்பு நன்கு கூடிய பின்னர் வலிமையான நிரந்தரப் பல் வரிசையும் பொருத்தப்படும்.</p><p>குணமாகும் சில வாரங்களுக்கு மென்மையான உணவுகளை உண்பதும், பல் வரிசைக்கு அடியைச் சுத்தமாகப் பராமரிப்பதும் மிக முக்கியமாகும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'uDmwvJwY4nA',
    videoDurationText: '23:59',
  },

  // --------------------------------------------------------------------
  // 31. BATCH 4 NEW: Complete Removable Dentures (PROS) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333331',
    slug: 'complete-removable-dentures',
    code: 'PROS-CRD-01',
    titleEn: 'Complete Removable Dentures',
    titleTa: 'முழுமையான செயற்கைப் பல் வரிசை (Complete Dentures)',
    summaryEn: 'A custom removable set of upper or lower replacement teeth shaped to support your cheeks, help speaking, and restore eating comfort.',
    summaryTa: 'பற்கள் அனைத்தையும் இழந்தவர்களுக்குப் பேசவும், சாப்பிடவும், முக அமைப்பை மீட்டெடுக்கவும் உதவும் கழற்றி மாட்டும் முழுச் செயற்கைப் பல் வரிசை.',
    durationMinutes: 45,
    anesthesiaType: 'No numbing needed (comfortable molds and try-ins)',
    primaryDepartmentName: 'Crowns, Bridges & Dentures (Prosthodontics)',
    primaryDepartmentCode: 'PROS',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['missing-teeth'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Complete dentures are custom removable sets of teeth made when all upper teeth, all lower teeth, or both arches are missing. They sit snugly over your gums to restore a natural smile, support your lips and cheeks, and help with chewing and speaking.</p><p>No injections are needed to make dentures. Over a series of relaxed appointments, your dentist takes careful impressions and jaw measurements, checks tooth shape and color with a wax try-in so you can approve how your smile looks, and then fits the finished acrylic denture.</p><p>New dentures often feel bulky for the first few weeks and may rub a little spot on the gums—short adjustment visits easily smooth those sore areas. Take dentures out each night to soak and let your gums rest.</p>',
    overviewHtmlTa: '<p>முழுமையான செயற்கைப் பல் வரிசை (Complete Dentures) என்பது மேல் அல்லது கீழ் தாடையில் அனைத்துப் பற்களும் இல்லாதவர்களுக்குத் தனிப்பயனாகத் தயாரிக்கப்படும் கழற்றி மாட்டும் பற்செட்டு ஆகும்.</p><p>இதைச் செய்ய ஊசி எதுவும் தேவையில்லை. சில எளிய அமர்வுகளில் உங்கள் ஈறுகளின் அளவு மற்றும் கடிக்கும் உயரம் பதிவு செய்யப்பட்டு, மெழுகு மாதிரியில் உங்கள் சிரிப்பு சோதிக்கப்பட்ட பின் இறுதி அக்ரிலிக் பற்செட்டு வழங்கப்படும்.</p><p>புதிய பற்செட்டு பழகச் சில வாரங்கள் ஆகலாம்; ஈறுகளில் எங்காவது அழுத்தினால் மருத்துவர் அதை எளிதாகச் சரி செய்து தருவார். தினமும் இரவு பற்செட்டைக் கழற்றி நீரில் ஊறவைத்து ஈறுகளுக்கு ஓய்வு கொடுக்க வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'mt3z0MXjSMY',
    videoDurationText: '02:52',
  },

  // --------------------------------------------------------------------
  // 32. BATCH 4 NEW: Removable Partial Dentures (PROS) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333332',
    slug: 'removable-partial-dentures',
    code: 'PROS-RPD-01',
    titleEn: 'Removable Partial Dentures',
    titleTa: 'பகுதி செயற்கைப் பல் வரிசை (Removable Partial Dentures)',
    summaryEn: 'A custom removable appliance with clasps that clips comfortably beside remaining natural teeth to fill in one or several gaps.',
    summaryTa: 'உள்ள இயற்கைப் பற்களின் உதவியுடன் பிடித்துக்கொண்டு, இழந்த ஒன்று அல்லது சில பற்களின் இடைவெளியை நிரப்பும் கழற்றி மாட்டும் பகுதி பற்செட்டு.',
    durationMinutes: 45,
    anesthesiaType: 'No numbing usually needed',
    primaryDepartmentName: 'Crowns, Bridges & Dentures (Prosthodontics)',
    primaryDepartmentCode: 'PROS',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['missing-teeth'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A removable partial denture fills gaps when some natural teeth are missing while other strong natural teeth remain. It holds replacement teeth on a gum-colored base connected to a slim metal or flexible frame that rests gently on nearby teeth.</p><p>Your dentist may smooth tiny shallow notches on neighboring teeth so the clasps sit flat without getting in the way when you bite, usually without needing any numbing. Impressions or digital scans go to a lab where the custom partial is made.</p><p>Taking the partial out after meals to rinse, brushing your remaining teeth thoroughly, and keeping it out overnight helps prevent cavities on the supporting teeth and keeps gums healthy.</p>',
    overviewHtmlTa: '<p>பகுதி செயற்கைப் பல் வரிசை (Removable Partial Dentures) என்பது வாயில் சில இயற்கைப் பற்கள் இருக்கும்போது, விடுபட்ட இடைவெளிகளை மட்டும் நிரப்ப உதவும் கழற்றி மாட்டும் சாதனமாகும்.</p><p>இதற்குப் பொதுவாக ஊசி தேவையில்லை. உலோகச் சட்டகம் அல்லது நெகிழ்வான அடித்தளத்தில் செயற்கைப் பற்கள் பொருத்தப்பட்டு, அருகிலுள்ள இயற்கைப் பற்களில் சிறிய கொக்கிகள் மூலம் பாதுகாப்பாகப் பிடிக்கும்படி செய்யப்படும்.</p><p>உணவிற்குப் பிறகு இதை எடுத்துக் கழுவுவதும், இரவு நேரத்தில் கழற்றி வைப்பதும் இயற்கைப் பற்களையும் ஈறுகளையும் பாதுகாக்கும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'S5CCX9ntf70',
    videoDurationText: '01:49',
  },

  // --------------------------------------------------------------------
  // 33. BATCH 4 NEW: Full-Mouth Rehabilitation (PROS) - Tier 3
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333333',
    slug: 'full-mouth-rehabilitation',
    code: 'PROS-FMR-01',
    titleEn: 'Full-Mouth Rehabilitation',
    titleTa: 'முழு வாய் மறுசீரமைப்பு (Full-Mouth Rehabilitation)',
    summaryEn: 'A step-by-step plan combining cleanings, fillings, crowns, or implants to rebuild heavily worn, broken, or missing teeth across both jaws.',
    summaryTa: 'அதிகமாகத் தேய்ந்த, உடைந்த அல்லது பல பற்கள் இழந்த நிலையில், முழு வாயின் பற்களையும் படிப்படியாகச் சீரமைத்து மெல்லும் திறனை மீட்டெடுக்கும் முழுத் திட்டம்.',
    durationMinutes: 120,
    anesthesiaType: 'Local numbing medicine during repair steps',
    primaryDepartmentName: 'Crowns, Bridges & Dentures (Prosthodontics)',
    primaryDepartmentCode: 'PROS',
    secondaryDepartmentCodes: ["TMJD","IMPL"],
    exploreCategorySlugs: ['missing-teeth', 'dental-appearance'],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Full-mouth rehabilitation is a personalized, step-by-step care plan for people whose teeth across both jaws are severely worn down, broken, or missing—often causing jaw ache, difficulty chewing, or a collapsed bite.</p><p>Because every person’s mouth is different, treatment happens in clear stages rather than all at once. First, your dentist treats any pain, decay, or gum inflammation and studies how your upper and lower teeth meet when you chew. Next, they may use crowns, fillings, veneers, bridges, or implants to rebuild lost tooth height cleanly.</p><p>Depending on the plan, care may take several visits over weeks or months. Routine checkups and sometimes a night guard protect the rebuilt teeth afterward.</p>',
    overviewHtmlTa: '<p>முழு வாய் மறுசீரமைப்பு (Full-Mouth Rehabilitation) என்பது மேல் மற்றும் கீழ் தாடையில் உள்ள பெரும்பாலான பற்கள் அதிகத் தேய்மானம், விரிசல் அல்லது இழப்பினால் பாதிக்கப்பட்டவர்களுக்குத் திட்டமிட்டுச் செய்யப்படும் முழுமையான சிகிச்சையாகும்.</p><p>முதலில் வலி, சொத்தை மற்றும் ஈறு பிரச்சனைகள் குணப்படுத்தப்பட்டு, உங்கள் கடி அமைப்பு ஆய்வு செய்யப்படும். அதன்பின் தேவைக்கேற்ப பல் தொப்பிகள், அடைப்புகள், பாலம் அல்லது இம்ப்ளான்ட்கள் படிப்படியாகப் பொருத்தப்பட்டு இயற்கையான கடிக்கும் உயரம் மீட்டெடுக்கப்படும்.</p><p>சிகிச்சையின் அளவைப் பொறுத்துப் பல வாரங்கள் அல்லது மாதங்கள் ஆகலாம்; அதன் பிறகு வழக்கமான பரிசோதனையும் பராமரிப்பும் அவசியமாகும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 5,
    videoId: 'cEx8tq1epoQ',
    videoDurationText: '07:57',
  },

  // --------------------------------------------------------------------
  // 34. BATCH 4 NEW: Clear Aligners (ORTH) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333334',
    slug: 'clear-aligners',
    code: 'ORTH-ALN-01',
    titleEn: 'Clear Aligners',
    titleTa: 'கண்ணுக்குத் தெரியாத பல் கிளிப்புகள் (Clear Aligners)',
    summaryEn: 'Clear, removable plastic trays custom-molded to fit over teeth and gently move them step-by-step without metal brackets.',
    summaryTa: 'உலோகக் கம்பிகள் இன்றி, தேவைப்படும்போது கழற்றி மாற்றக்கூடிய கண்ணுக்குத் தெரியாத தெளிவான தட்டுகள் மூலம் பற்களை நேராக்கும் முறை.',
    durationMinutes: 30,
    anesthesiaType: 'No numbing needed (digital 3D scan)',
    primaryDepartmentName: 'Braces & Clear Aligners (Orthodontics)',
    primaryDepartmentCode: 'ORTH',
    secondaryDepartmentCodes: ["COSM"],
    exploreCategorySlugs: ['tooth-alignment', 'dental-appearance'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Clear aligners are smooth, transparent plastic trays custom-made from a 3D digital scan of your smile. You wear each set of trays for one to two weeks before switching to the next tray, gently guiding crooked or spaced teeth toward better alignment without metal wires.</p><p>Getting started requires no needles or putty impressions. Your dentist checks small tooth-colored grip bumps (attachments) if needed so the trays move teeth accurately. Switching to a new tray often causes mild tightness for a day or two—a sign the tray is working.</p><p>Aligners must be worn about 20 to 22 hours each day and taken out only for meals, hot drinks, and brushing. Regular follow-up checks and wearing a retainer afterward keep your teeth in their new position.</p>',
    overviewHtmlTa: '<p>கிளியர் அலைனர்கள் (Clear Aligners) என்பது உலோகக் கம்பிகள் இல்லாமல் பற்களைச் சீரமைக்கும் மெல்லிய, கண்ணுக்குத் தெரியாத பிளாஸ்டிக் தட்டுகளாகும். உங்கள் பற்களின் 3D டிஜிட்டல் அளவைக் கொண்டு இவை தயாரிக்கப்படுகின்றன.</p><p>ஒவ்வொரு தட்டும் ஒன்று முதல் இரண்டு வாரங்களுக்கு அணியப்பட்டு, பிறகு அடுத்த தட்டிற்கு மாற்றப்படும். புதிய தட்டு மாற்றிய முதல் ஓரிரு நாட்களுக்குப் பற்களில் லேசான இறுக்கம் தெரிவது இயல்பு.</p><p>நல்ல பலன் கிடைக்கத் தினமும் 20 முதல் 22 மணி நேரம் வரை அணிய வேண்டும்; சாப்பிடும்போதும் பல் துலக்கும்போதும் மட்டும் கழற்றி வைக்கலாம். சிகிச்சை முடிந்த பிறகு ரீடெய்னர் அணிய வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'BjgKXRWbQN8',
    videoDurationText: '01:35',
  },

  // --------------------------------------------------------------------
  // 35. BATCH 4 NEW: Palatal Expander (ORTH) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333335',
    slug: 'palatal-expander',
    code: 'ORTH-EXP-01',
    titleEn: 'Rapid Palatal Expander',
    titleTa: 'மேல்தாடை விரிவாக்கும் சாதனம் (Palatal Expander)',
    summaryEn: 'A small custom appliance placed in the roof of the mouth for growing kids or teens to widen a narrow upper jaw.',
    summaryTa: 'வளரும் குழந்தைகளின் குறுகிய மேல் தாடையை மெதுவாக விரிவாக்கி, நிரந்தரப் பற்கள் சரியாக வளரவும் கடி அமைப்பு சீராகவும் உதவும் சாதனம்.',
    durationMinutes: 45,
    anesthesiaType: 'No numbing needed',
    primaryDepartmentName: 'Braces & Clear Aligners (Orthodontics)',
    primaryDepartmentCode: 'ORTH',
    secondaryDepartmentCodes: ["PEDO"],
    exploreCategorySlugs: ['tooth-alignment'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A rapid palatal expander is a small orthodontic device fitted onto the upper back molars in children and young teens whose upper jaw is still growing and too narrow for their lower teeth or crowded adult teeth.</p><p>No surgery or numbing is required for standard expanders. The dentist glues slim rings around the back teeth connected by a tiny center screw. Using a special small key at home according to the orthodontist’s schedule gently widens the upper jaw seam millimeter by millimeter.</p><p>Kids often notice a slight feeling of pressure across the nose or palate for a few minutes after turning the key, and a temporary gap may appear between the front teeth as the jaw widens cleanly. Once widened, the expander stays in briefly so new bone fills in solidly.</p>',
    overviewHtmlTa: '<p>மேல்தாடை விரிவாக்கும் சாதனம் (Palatal Expander) என்பது வளரும் குழந்தைகளின் மேல் தாடை குறுகலாக இருக்கும்போது, பின் பற்களில் பொருத்தி மேல் தாடையை அகலமாக்கும் கருவியாகும்.</p><p>இதற்கு எந்த அறுவை சிகிச்சையோ ஊசியோ தேவையில்லை. மருத்துவர் கூறும் நாட்களில் வீட்டிலேயே சிறிய சாவி கொண்டு திருகுவதால் மேல் அண்ணம் மெதுவாக விரிவடையும்.</p><p>திருப்பிய சிறிது நேரம் மூக்கின் கீழ் லேசான அழுத்த உணர்வு தெரியலாம்; தாடை விரியும்போது முன் பற்களுக்கு நடுவே தற்காலிக இடைவெளி தோன்றிப் பின் இயல்பாக மூடிவிடும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'vgNKo7ZY4cs',
    videoDurationText: '00:42',
  },

  // --------------------------------------------------------------------
  // 36. BATCH 4 NEW: Orthodontic Retainers (ORTH) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333336',
    slug: 'orthodontic-retainers',
    code: 'ORTH-RET-01',
    titleEn: 'Orthodontic Retainers',
    titleTa: 'பல் சீரமைப்பு தக்கவைக்கும் சாதனம் (Orthodontic Retainers)',
    summaryEn: 'Custom clear trays, wire plates, or thin behind-the-tooth wires worn after braces or aligners to prevent teeth from drifting back.',
    summaryTa: 'கிளிப் அல்லது அலைனர் சிகிச்சை முடிந்த பிறகு, பற்கள் மீண்டும் பழைய கோணலான இடத்திற்கு நகராமல் தக்கவைத்துப் பாதுகாக்கும் சாதனம்.',
    durationMinutes: 30,
    anesthesiaType: 'No numbing needed',
    primaryDepartmentName: 'Braces & Clear Aligners (Orthodontics)',
    primaryDepartmentCode: 'ORTH',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['tooth-alignment'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Teeth naturally remember where they used to sit and try to drift slightly throughout life—especially in the months right after braces or clear aligners come off. Retainers hold your teeth steady while the gums and jawbone settle tightly around their new positions.</p><p>Getting fitted takes just a quick scan or mold with zero discomfort. Depending on your needs, your dentist may recommend clear removable plastic retainers, durable wire-and-acrylic plates, or a slim wire glued neatly behind your front teeth where no one can see it.</p><p>Most dentists recommend wearing retainers full-time at first and then nightly long-term so your straight smile stays stable. Rinse removable retainers daily in cool water (never hot water, which warps plastic).</p>',
    overviewHtmlTa: '<p>பல் தக்கவைக்கும் சாதனம் (Orthodontic Retainers) என்பது பல் கிளிப் அல்லது அலைனர் சிகிச்சை முடிந்தவுடன், நேராக்கப்பட்ட பற்கள் மீண்டும் நகராமல் பாதுகாக்க அணியப்படுகிறது.</p><p>இதை அளவெடுத்துப் பொருத்துவதற்கு எந்த வலியும் இல்லை. கழற்றி அணியும் தெளிவான தட்டுகள், கம்பி இணைந்த தட்டுகள் அல்லது முன் பற்களின் உள்புறத்தில் ஒட்டப்படும் மெல்லிய கம்பி எனத் தேவைக்கேற்ப இது வழங்கப்படும்.</p><p>முதலில் மருத்துவர் கூறும் முழு நேரமும், பின்னர் நீண்ட காலத்திற்கு இரவு நேரத்திலும் அணிந்து வருவது உங்கள் சிரிப்பை நிலையாக வைத்திருக்கும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'sz2Y_f3pxok',
    videoDurationText: '02:27',
  },

  // --------------------------------------------------------------------
  // 37. BATCH 4 NEW: Pediatric Pulpotomy (PEDO) - Tier 2
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333337',
    slug: 'pediatric-pulpotomy',
    code: 'PEDO-PUL-01',
    titleEn: 'Pediatric Pulpotomy',
    titleTa: 'குழந்தைகளுக்கான பால் பல் நரம்பு சிகிச்சை (Pediatric Pulpotomy)',
    summaryEn: 'Removing only the irritated upper nerve in a child’s deep-decayed baby tooth so the tooth stays healthy until the adult tooth arrives.',
    summaryTa: 'குழந்தைகளின் பால் பல்லில் ஆழமான சொத்தை ஏற்பட்டால், மேல் நரம்பை மட்டும் சுத்தம் செய்து அந்தப் பால் பல்லைக் காப்பாற்றும் சிகிச்சை.',
    durationMinutes: 45,
    anesthesiaType: 'Gentle numbing gel and local numbing medicine',
    primaryDepartmentName: 'Children\'s Dental Care (Pediatric Dentistry)',
    primaryDepartmentCode: 'PEDO',
    secondaryDepartmentCodes: ["ENDO"],
    exploreCategorySlugs: ['pain-and-sensitivity'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>A baby tooth (primary tooth) holds important chewing room for the permanent adult tooth growing right underneath it. When deep tooth decay reaches the upper part of a baby tooth’s nerve, a pediatric pulpotomy clears away only the sore upper nerve inside the tooth crown while leaving the healthy root nerve intact.</p><p>Your pediatric dentist starts gently with numbing gel on the gum followed by local numbing medicine so your child stays relaxed. After cleaning away the decay and upper nerve tissue, they place a soothing protective medicine inside and seal the tooth—often with a strong stainless steel crown for full protection.</p><p>Keeping the baby tooth comfortably in place until it falls out naturally helps prevent crowding and guides the adult tooth cleanly into the smile.</p>',
    overviewHtmlTa: '<p>குழந்தைகள் பால் பல் நரம்பு சிகிச்சை (Pediatric Pulpotomy) என்பது குழந்தைகளின் பால் பல்லில் ஆழமான சொத்தை மேல் நரம்பைத் தொடும்போது, அந்தப் பல்லைப் பிடுங்காமல் நிரந்தரப் பல் வரும் வரை காப்பாற்றச் செய்யப்படுகிறது.</p><p>முதலில் ஈற்றில் மரத்துப்போகும் ஜெல் மற்றும் மென்மையான மயக்க மருந்து தரப்படுவதால் குழந்தை பதற்றமின்றி இருக்கும். சொத்தையும் பாதிக்கப்பட்ட மேல் பகுதி நரம்பும் மட்டும் நீக்கப்பட்டு, வேர் நரம்பு ஆரோக்கியமாகப் பாதுகாக்கப்பட்டுச் சிறப்பு மருந்து வைக்கப்படும்.</p><p>பின்னர் பால் பல் உடையாமல் இருக்க எஃகு மகுடம் (Stainless Steel Crown) போடப்படும். இது நிரந்தரப் பல் சரியான இடத்தில் வளர மிகவும் உதவுகிறது.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'PqsBOVoEdZY',
    videoDurationText: '04:56',
  },

  // --------------------------------------------------------------------
  // 38. BATCH 4 NEW: Pediatric Stainless Steel Crowns (PEDO) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333338',
    slug: 'pediatric-stainless-steel-crowns',
    code: 'PEDO-SSC-01',
    titleEn: 'Pediatric Stainless Steel Crowns',
    titleTa: 'குழந்தைகளுக்கான எஃகு மகுடம் (Stainless Steel Crowns)',
    summaryEn: 'Smooth, ready-sized silver-colored caps fitted onto heavily decayed or nerve-treated baby back teeth until they fall out naturally.',
    summaryTa: 'அதிக சொத்தை அல்லது நரம்பு சிகிச்சை செய்த குழந்தைகளின் பால் கடைவாய்ப் பற்களை இயல்பாக விழும் வரை பாதுகாக்கும் உறுதியான எஃகுத் தொப்பி.',
    durationMinutes: 40,
    anesthesiaType: 'Local numbing medicine when fixing decay',
    primaryDepartmentName: 'Children\'s Dental Care (Pediatric Dentistry)',
    primaryDepartmentCode: 'PEDO',
    secondaryDepartmentCodes: ["REST"],
    exploreCategorySlugs: ['broken-or-chipped-teeth'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Pediatric stainless steel crowns are strong, smooth silver caps designed specifically for children’s back baby molars when a large cavity—or a baby-tooth nerve treatment—leaves too little tooth wall for an ordinary filling to stay in place.</p><p>After numbing the area and cleaning away any decay, the dentist shapes the tooth slightly, picks the closest matching cap size, checks that the child’s bite feels even, and glues it securely in place during a single visit.</p><p>Because baby teeth naturally fall out as adult teeth push up underneath them, the crown falls out right along with the baby tooth when the time comes. Avoid very sticky taffy or caramel candies that can tug at caps.</p>',
    overviewHtmlTa: '<p>குழந்தைகளுக்கான எஃகு மகுடம் (Stainless Steel Crowns) என்பது பெரிய சொத்தை அல்லது நரம்பு சிகிச்சை செய்யப்பட்ட குழந்தைகளின் பால் கடைவாய்ப் பற்களுக்கு 360 டிகிரி பாதுகாப்பைத் தரும் உறுதியான வெள்ளிக் கலர் தொப்பியாகும்.</p><p>சொத்தை சுத்தம் செய்யப்பட்டு பல் சிறிது வடிவமைக்கப்பட்ட பின், அளவான தொப்பி தேர்ந்தெடுக்கப்பட்டு ஒரே வருகையில் உறுதியாக ஒட்டப்படும்.</p><p>குழந்தையின் நிரந்தரப் பல் கீழே இருந்து வளர்ந்து வரும்போது, பால் பல்லோடு சேர்ந்து இந்தத் தொப்பியும் இயல்பாக விழுந்துவிடும். ஒட்டும் மிட்டாய்கள் தருவதைத் தவிர்க்க வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'kBUurhL65f0',
    videoDurationText: '06:30',
  },

  // --------------------------------------------------------------------
  // 39. BATCH 4 NEW: Pediatric Space Maintainers (PEDO) - Tier 1
  // --------------------------------------------------------------------
  {
    id: '33333333-3333-4333-a333-333333333339',
    slug: 'pediatric-space-maintainers',
    code: 'PEDO-SPM-01',
    titleEn: 'Pediatric Space Maintainers',
    titleTa: 'இடைவெளி பாதுகாக்கும் சாதனம் (Pediatric Space Maintainers)',
    summaryEn: 'A small custom band-and-loop spacer that holds open an empty baby-tooth spot so nearby teeth do not tilt and block the adult tooth.',
    summaryTa: 'பால் பல் முன்கூட்டியே விழுந்தால் அருகிலுள்ள பற்கள் சாய்ந்து இடத்தை அடைக்காமல், நிரந்தரப் பல் வளர வழி காக்கும் சிறிய சாதனம்.',
    durationMinutes: 35,
    anesthesiaType: 'No numbing needed',
    primaryDepartmentName: 'Children\'s Dental Care (Pediatric Dentistry)',
    primaryDepartmentCode: 'PEDO',
    secondaryDepartmentCodes: ["ORTH"],
    exploreCategorySlugs: ['tooth-alignment'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>If a child loses a baby molar early because of deep decay or an accident, neighboring teeth can slowly tip sideways into that empty gap—blocking the permanent tooth waiting below from coming through straight.</p><p>Fitting a space maintainer is completely gentle and needs no injections. The dentist takes a simple scan or mold of the child’s teeth, and a slim metal loop attached to a band on the next tooth is cemented smoothly in place—or made as a removable spacer depending on the child’s age.</p><p>Your dentist checks the spacer at routine checkups and removes it easily once the permanent tooth begins peeking through the gums.</p>',
    overviewHtmlTa: '<p>இடைவெளி காக்கும் சாதனம் (Pediatric Space Maintainers) என்பது குழந்தையின் பால் கடைவாய்ப் பல் நேரத்திற்கு முன்பே எடுக்கப்பட்டால், பக்கத்துப் பற்கள் அந்தக் காலியான இடத்திற்கு நகர்ந்துவிடாமல் தடுக்கப் பொருத்தப்படுகிறது.</p><p>இதற்கு எந்த ஊசியோ வலியோ கிடையாது. அருகிலுள்ள பல்லில் மெல்லிய வளையமும் கம்பி இணைப்பும் பொருத்தப்பட்டு அந்த இடைவெளி திறந்தே வைக்கப்படும்.</p><p>கீழே இருந்து நிரந்தரப் பல் முளைக்கத் தொடங்கியதும் மருத்துவர் இந்தச் சாதனத்தை எளிதாக அகற்றிவிடுவார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'uP9WlOYZ44s',
    videoDurationText: '06:40',
  },

  // ------------------------------
  // 42. Custom Porcelain Veneers (COSM-VEN-01) - Canonical Position #42
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333342',
    slug: 'porcelain-veneers',
    code: 'COSM-VEN-01',
    titleEn: 'Custom Porcelain Veneers',
    titleTa: 'பீங்கான் வெனியர்கள் (Custom Porcelain Veneers)',
    summaryEn: 'Ultra-thin, custom-crafted porcelain shells bonded onto the front of teeth to smooth chips, close gaps, or brighten smiles.',
    summaryTa: 'முன் பற்களின் உடைப்பு, இடைவெளி அல்லது நிற மாற்றத்தை மறைத்துச் சீரான புன்னகையைத் தரும் மிக மெல்லிய பீங்கான் உறைகள்.',
    durationMinutes: 75,
    anesthesiaType: 'Local numbing medicine when needed',
    primaryDepartmentName: 'Smile Care & Whitening (Cosmetic Dentistry)',
    primaryDepartmentCode: 'COSM',
    secondaryDepartmentCodes: ["PROS"],
    exploreCategorySlugs: ['dental-appearance'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Porcelain veneers are wafer-thin, custom-made ceramic shells bonded onto the visible front surfaces of front teeth. They are used to improve worn edges, uneven shapes, small gaps, or deep stains that whitening cannot lift.</p><p>After planning your preferred tooth shape together, the dentist numbs the teeth if needed and gently trims a whisper-thin layer from the front enamel—often less than half a millimeter—so the veneers sit flush rather than bulky. You wear thin temporary covers while a lab crafts the custom porcelain shells.</p><p>At the final visit, each veneer is checked for natural color and bite fit before being bonded securely in place. Avoid biting hard ice or opening packages with front teeth to keep veneers chip-free.</p>',
    overviewHtmlTa: '<p>போர்சிலின் வெனீர்கள் (Porcelain Veneers) என்பது முன் பற்களின் முன்புறத்தில் ஒட்டப்படும் மிக மெல்லிய, இயற்கை நிறம் கொண்ட பீங்கான் தகடுகளாகும். பல் இடைவெளி, வடிவக் குறைபாடு அல்லது நிரந்தரக் கறைகளைச் சரிசெய்ய இவை பயன்படுகின்றன.</p><p>தேவைப்பட்டால் மயக்க மருந்து இட்டு, வெனீர் துருத்திக் கொண்டு தெரியாதபடி பல்லின் முன்பக்கம் மிக மெல்லியதாக (அரை மில்லிமீட்டருக்கும் குறைவாக) தயார் செய்யப்படும். ஆய்வகத்தில் தயாரான வெனீர்கள் பின்னர் உறுதியாக ஒட்டப்படும்.</p><p>இவை நீண்ட காலம் உடையாமல் இருக்க, முன் பற்களால் கடினமான பொருட்களைக் கடிப்பதைத் தவிர்ப்பது நல்லது.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '2fwS1HPTI7E',
    videoDurationText: '06:28',
  },

  // ------------------------------
  // 43. Aesthetic Gingival Recontouring (COSM-GNG-01) - Canonical Position #43
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333343',
    slug: 'gingival-recontouring',
    code: 'COSM-GNG-01',
    titleEn: 'Aesthetic Gingival Recontouring',
    titleTa: 'ஈறு சீரமைப்பு அறுவை சிகிச்சை (Aesthetic Gingival Recontouring)',
    summaryEn: 'Gently evening out extra or uneven gum edges along front teeth so your teeth look balanced when you smile.',
    summaryTa: 'சிரிக்கும்போது ஈறுகள் அதிகம் தெரிவது அல்லது மேடு பள்ளமாக இருப்பதை லேசாகச் சீராக்கிச் சமச்சீரான புன்னகையைத் தரும் சிகிச்சை.',
    durationMinutes: 45,
    anesthesiaType: 'Numbing gel or local numbing medicine',
    primaryDepartmentName: 'Smile Care & Whitening (Cosmetic Dentistry)',
    primaryDepartmentCode: 'COSM',
    secondaryDepartmentCodes: ["PERIO"],
    exploreCategorySlugs: ['dental-appearance', 'gums-and-bleeding'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Aesthetic gingival recontouring (sometimes called gum sculpting) gently trims and shapes uneven or extra gum tissue sitting low over front teeth. It is often helpful for people who feel their teeth look too short or show an uneven gumline when smiling.</p><p>Your dentist starts by checking that only excess gum—not underlying bone—needs trimming. After applying strong numbing gel or local numbing medicine, they use a precise soft-tissue laser or fine sculpting tool to trace an even, symmetrical curve along the upper teeth.</p><p>Because the laser seals tiny surface vessels gently, recovery is usually quick with mild soreness for a few days. Soft, cool foods and gentle brushing help the new gumline heal cleanly.</p>',
    overviewHtmlTa: '<p>ஈறு சீரமைப்பு அறுவை சிகிச்சை (Gingival Recontouring) என்பது சிரிக்கும்போது முன் பற்களை அதிகமாக மூடியிருக்கும் அல்லது சமமற்ற நிலையில் உள்ள ஈறு விளிம்பை மென்மையாகச் சீராக்கும் முறையாகும்.</p><p>மரத்துப்போகும் ஜெல் அல்லது மயக்க மருந்து இட்ட பின், லேசர் அல்லது நுண்ணிய கருவி மூலம் அதிகப்படியான ஈறு நேர்த்தியான வளைவாக வடிவமைக்கப்படும்.</p><p>ரத்தக் கசிவு மிகக் குறைவாக இருப்பதால் சில நாட்களிலேயே ஈறு ஆறிவிடும்; மென்மையான உணவுகள் உண்பது சிறந்தது.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'pypKSixRPjk',
    videoDurationText: '01:29',
  },

  // ------------------------------
  // 44. Knocked-Out Permanent Tooth Emergency Management (EMRG-AVL-01) - Canonical Position #44
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333344',
    slug: 'knocked-out-tooth-avulsion',
    code: 'EMRG-AVL-01',
    titleEn: 'Knocked-Out Tooth Emergency Management',
    titleTa: 'முழுமையாக விழுந்த பல் அவசர சிகிச்சை (Avulsed Permanent Tooth Management)',
    summaryEn: 'URGENT CARE: Hold a knocked-out adult tooth by the white top only, keep it wet in milk, and see a dentist immediately. Never put a baby tooth back in.',
    summaryTa: 'அவசர சிகிச்சை: விழுந்த நிரந்தரப் பல்லின் வெள்ளைப் பகுதியை மட்டும் பிடித்து பாலில் வைத்து உடனே மருத்துவரிடம் செல்லுங்கள். பால் பல்லைத் திரும்பப் பொருத்தக் கூடாது.',
    durationMinutes: 60,
    anesthesiaType: 'Local numbing medicine',
    primaryDepartmentName: 'Dental Injuries & Urgent Care (Emergency)',
    primaryDepartmentCode: 'EMRG',
    secondaryDepartmentCodes: ["ENDO","PEDO"],
    exploreCategorySlugs: ['missing-teeth', 'pain-and-sensitivity'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p><strong>Important Safety Note: Never push a knocked-out baby (primary) tooth back into the socket—doing so can harm the permanent tooth growing underneath.</strong> For a permanent adult tooth, getting to a dentist within 30 to 60 minutes gives the tooth the best chance of reattaching.</p><p>Pick up the adult tooth strictly by its white chewing top—never touch or scrub the root. If it has dirt on it, rinse it very gently for a few seconds in clean cool milk or sterile saline (avoid scrubbing with soap or wrapping in dry tissue). If possible, slide it gently back into the socket and bite on soft cloth, or keep it completely submerged in a small cup of cold milk on your way to the dentist.</p><p>At the clinic, the dentist numbs the area, cleans the socket, gently places the tooth back in, and stabilizes it temporarily to neighboring teeth with a thin flexible wire splint. A root canal treatment may be planned later as part of follow-up care.</p>',
    overviewHtmlTa: '<p><strong>முக்கிய எச்சரிக்கை: குழந்தைகளின் விழுந்த பால் பல்லை (Baby Tooth) ஒருபோதும் திரும்ப ஈற்றுக்குள் பொருத்தக் கூடாது—அது கீழே வளரும் நிரந்தரப் பல்லுக்குப் பாதிப்பை ஏற்படுத்தும்.</strong> பெரியவர்களின் நிரந்தரப் பல் முழுமையாகக் கழன்று விழுந்தால், 30 முதல் 60 நிமிடங்களுக்குள் மருத்துவரிடம் செல்வது பல்லை மீண்டும் காப்பாற்ற உதவும்.</p><p>விழுந்த பல்லின் வெள்ளையான மேல் பகுதியை மட்டுமே பிடிக்கவும்; வேரைத் தொடவோ தேய்க்கவோ கூடாது. அழுக்கு இருந்தால் குளிர்ந்த பாலில் மெதுவாக அலசிவிட்டு, அதே குளிர்ந்த பாலிலோ அல்லது வாயின் எச்சிலிலோ நனைத்தபடி (காய்ந்த துணியில் சுற்றாமல்) உடனடியாக பல் மருத்துவமனைக்குக் கொண்டு செல்லவும்.</p><p>மருத்துவர் மயக்க மருந்து இட்டுப் பல்லை மீண்டும் அதன் இடத்தில் பொருத்தி, பக்கத்துப் பற்களோடு மெல்லிய கம்பித் தாங்கி (Splint) மூலம் சில வாரங்களுக்குப் பிடித்து வைப்பார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: '1d-Wj9p9fIw',
    videoDurationText: '06:59',
  },

  // ------------------------------
  // 45. Emergency Broken or Chipped Tooth Repair (EMRG-BRK-01) - Canonical Position #45
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333345',
    slug: 'emergency-broken-tooth-repair',
    code: 'EMRG-BRK-01',
    titleEn: 'Emergency Broken Tooth Repair',
    titleTa: 'உடைந்த பல் அவசர சிகிச்சை (Emergency Broken Tooth Repair)',
    summaryEn: 'Prompt checkup and protective repair when a tooth suddenly chips, cracks, or breaks so sharp edges and nerve exposure are stabilized.',
    summaryTa: 'விபத்து அல்லது கடிக்கும்போது திடீரெனப் பல் உடைந்தால், கூர்மையான விளிம்புகளைச் சீராக்கி உள் நரம்பைப் பாதுகாக்கும் அவசர சிகிச்சை.',
    durationMinutes: 45,
    anesthesiaType: 'Local numbing medicine when needed',
    primaryDepartmentName: 'Dental Injuries & Urgent Care (Emergency)',
    primaryDepartmentCode: 'EMRG',
    secondaryDepartmentCodes: ["REST","ENDO"],
    exploreCategorySlugs: ['broken-or-chipped-teeth', 'pain-and-sensitivity'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>If you chip or break a tooth, sharp edges can cut your tongue or cheek, and deep breaks can leave the sensitive middle layer or tooth nerve exposed to hot, cold, and air. Seeking prompt dental care helps calm discomfort and save as much natural tooth as possible.</p><p>If you find the broken piece, keep it moist in clean water or milk and bring it along. Your dentist examines the tooth and takes an X-ray to see how close the break is to the nerve. Small chips may simply be smoothed or repaired right away with tooth-colored bonding, while deeper breaks near the nerve receive a protective soothing dressing and temporary cap.</p><p>Severe fractures that reach deep below the gums or expose the pulp may require a crown or root canal treatment in follow-up visits.</p>',
    overviewHtmlTa: '<p>திடீரெனப் பல் உடைந்தால் அதன் கூர்மையான முனைகள் நாக்கு அல்லது கன்னத்தை அறுக்கலாம்; ஆழமான உடைப்பு எனில் உள்ளே உள்ள நரம்புக்குக் கூச்சமும் வலியும் ஏற்படலாம்.</p><p>உடைந்த பல் துண்டு கிடைத்தால் அதைச் சுத்தமான தண்ணீர் அல்லது பாலில் வைத்து எடுத்துச் செல்லலாம். மருத்துவர் எக்ஸ்ரே மூலம் உடைப்பின் ஆழத்தைச் சரிபார்ப்பார். சிறிய விரிசல் எனில் உடனடியாகப் பல் நிற அடைப்பு மூலம் சரிசெய்யப்படும்; ஆழமான உடைப்பு எனில் நரம்பைப் பாதுகாக்கும் மருந்து வைத்து தற்காலிக மூடி போடப்படும்.</p><p>பாதிப்பின் அளவைப் பொறுத்துப் பின்னர் நிரந்தரப் பல் தொப்பி அல்லது வேர் சிகிச்சை தேவைப்படலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'Pz89JoSOFOk',
    videoDurationText: '07:33',
  },

  // ------------------------------
  // 46. Recementation of Dislodged Crown or Bridge (EMRG-RCM-01) - Canonical Position #46
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333346',
    slug: 'recement-dislodged-crown-bridge',
    code: 'EMRG-RCM-01',
    titleEn: 'Recementation of Dislodged Crown or Bridge',
    titleTa: 'கழன்ற பற்காப்பு மூடியை மீண்டும் பொருத்துதல் (Crown or Bridge Recementation)',
    summaryEn: 'Checking the underlying tooth and safely gluing a loose or fallen dental crown or bridge back into place.',
    summaryTa: 'திடீரெனக் கழன்று விழுந்த பல் தொப்பி அல்லது பாலத்தைச் சரிபார்த்து, பல்லைச் சுத்தம் செய்து மீண்டும் உறுதியாக ஒட்டும் சிகிச்சை.',
    durationMinutes: 30,
    anesthesiaType: 'Often no numbing needed (local numbing if tooth is sensitive)',
    primaryDepartmentName: 'Dental Injuries & Urgent Care (Emergency)',
    primaryDepartmentCode: 'EMRG',
    secondaryDepartmentCodes: ["PROS"],
    exploreCategorySlugs: ['broken-or-chipped-teeth'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Crowns and bridges can occasionally loosen if the underlying cement washes out over the years or when biting sticky or hard foods. Do not use household superglue or craft glue—those chemicals harm the tooth and irritate gums.</p><p>Save the crown cleanly in a small container and bring it to your dentist promptly so nearby teeth do not shift. Your dentist checks the tooth inside for hidden cavities, cleans off old cement from both the tooth and the inside of the cap, and checks the bite carefully.</p><p>If the tooth underneath is healthy and the cap still fits tightly, the dentist glues it securely back on with medical dental cement. If new decay or damage caused the crown to loosen, they will explain whether a repair or new crown is needed.</p>',
    overviewHtmlTa: '<p>பழைய சிமெண்ட் தளர்ந்து போனாலோ அல்லது ஒட்டும் உணவுகளைக் கடித்தாலோ பல் தொப்பி (Crown) அல்லது பாலம் (Bridge) கழன்று வரலாம். கழன்ற தொப்பியை வீட்டுப் பசை (Superglue) கொண்டு ஒட்ட முயற்சிக்கக் கூடாது.</p><p>தொப்பியைச் சுத்தமான பெட்டியில் வைத்து விரைவில் மருத்துவரிடம் கொண்டு செல்லுங்கள். மருத்துவர் உள்ளே உள்ள இயற்கைப் பல்லில் சொத்தை உள்ளதா எனச் சோதித்து, பழைய சிமெண்டை நீக்கிச் சுத்தம் செய்வார்.</p><p>பல் ஆரோக்கியமாக இருந்து தொப்பி சரியாகப் பொருந்தினால், மருத்துவ சிமெண்ட் மூலம் மீண்டும் உறுதியாக ஒட்டித் தருவார்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: '50DCSU_kfQo',
    videoDurationText: '05:23',
  },

  // ------------------------------
  // 47. Nitrous Oxide Inhalation Sedation (SEDA-N2O-01) - Canonical Position #47
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333347',
    slug: 'nitrous-oxide-inhalation-sedation',
    code: 'SEDA-N2O-01',
    titleEn: 'Nitrous Oxide Inhalation Sedation',
    titleTa: 'நைட்ரஸ் ஆக்சைடு உள்ளிழுக்கும் மயக்க நிலை (Nitrous Oxide Inhalation Sedation)',
    summaryEn: 'A mild calming gas breathed through a small nose mask that eases dental anxiety during treatment and wears off within minutes afterward.',
    summaryTa: 'பல் சிகிச்சையின்போது உள்ள பயம் மற்றும் பதற்றத்தைக் குறைக்க, சிறிய மூக்கு முகமூடி வழியாகச் சுவாசிக்கும் பாதுகாப்பான சிரிப்பு வாயு முறை.',
    durationMinutes: 45,
    anesthesiaType: 'Light laughing gas (nitrous oxide and oxygen) through a soft nose mask',
    primaryDepartmentName: 'Comfort & Relaxation Care (Dental Sedation)',
    primaryDepartmentCode: 'SEDA',
    secondaryDepartmentCodes: ["PEDO"],
    exploreCategorySlugs: ['pain-and-sensitivity'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Nitrous oxide—commonly called laughing gas—is a gentle, safe calming gas blended with oxygen to help anxious children and adults feel relaxed in the dental chair. You stay wide awake, able to hear your dentist, and able to answer questions comfortably.</p><p>A small, soft mask rests comfortably over your nose while you breathe normally. Within a few minutes you feel calm, warm, and less bothered by sounds or a sensitive gag reflex. Local numbing medicine is still given whenever the tooth itself needs numbing.</p><p>Once the treatment finishes, you breathe pure oxygen for a few minutes and the gas leaves your body rapidly—allowing most adults to drive home safely afterward.</p>',
    overviewHtmlTa: '<p>நைட்ரஸ் ஆக்சைடு (Laughing Gas) என்பது பல் மருத்துவமனைக்கு வரும் பயம் உள்ள குழந்தைகள் மற்றும் பெரியவர்கள் அமைதியாகச் சிகிச்சை பெற உதவும் மென்மையான சுவாச வாயு முறையாகும். நீங்கள் முழு விழிப்புணர்வுடனே இருப்பீர்கள்.</p><p>மூக்கின் மீது வைக்கப்படும் சிறிய மென்மையான முகமூடி வழியாக ஆக்சிஜனுடன் கலந்த வாயு கொடுக்கப்படும். சில நிமிடங்களில் பதற்றம் குறைந்து இலகுவான மனநிலை உருவாகும்; தேவைப்பட்டால் பல்லுக்குத் தனி மயக்க மருந்தும் தரப்படும்.</p><p>சிகிச்சை முடிந்தவுடன் சில நிமிடங்கள் சுத்தமான ஆக்சிஜன் சுவாசித்ததும் வாயு உடலிலிருந்து விரைவில் வெளியேறிவிடும்; எனவே பெரியவர்கள் வழக்கம்போலத் திரும்பச் செல்லலாம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'NkOUD2UBmJA',
    videoDurationText: '06:59',
  },

  // ------------------------------
  // 48. Moderate Oral Conscious Sedation (SEDA-ORL-01) - Canonical Position #48
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333348',
    slug: 'oral-sedation',
    code: 'SEDA-ORL-01',
    titleEn: 'Moderate Oral Conscious Sedation',
    titleTa: 'வாய்வழி மயக்க மாத்திரை சிகிச்சை (Moderate Oral Conscious Sedation)',
    summaryEn: 'A prescribed calming pill taken before treatment to help anxious patients feel deeply relaxed while staying awake and monitored.',
    summaryTa: 'பல் சிகிச்சைக்கு முன் வழங்கப்படும் அமைதிப்படுத்தும் மாத்திரை; இது நோயாளியைத் தூங்க வைக்காமல் ஆழ்ந்த நிம்மதியுடன் சிகிச்சை பெற உதவுகிறது.',
    durationMinutes: 90,
    anesthesiaType: 'Calming tablet taken by mouth plus local numbing medicine',
    primaryDepartmentName: 'Comfort & Relaxation Care (Dental Sedation)',
    primaryDepartmentCode: 'SEDA',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['pain-and-sensitivity'],
    governanceTier: 'TIER_2',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Oral conscious sedation uses a dentist-prescribed calming tablet taken by mouth shortly before your dental appointment. It works well for patients with moderate dental fear, sensitive gag reflexes, or longer procedures when laughing gas alone does not feel like enough.</p><p>You become pleasantly drowsy and worry less about the visit, though you remain awake enough to respond calmly to your dentist. The dental team monitors your pulse and oxygen levels continuously with a finger sensor and still uses local numbing medicine so the tooth stays comfortable.</p><p>Because drowsiness lingers for several hours, you must arrange for a trusted adult to drive you to and from the appointment and stay with you while the medicine wears off.</p>',
    overviewHtmlTa: '<p>வாய்வழி மயக்க மாத்திரை சிகிச்சை (Oral Sedation) என்பது பல் சிகிச்சையைக் கண்டு அதிகப் பயம் உள்ளவர்கள், சிகிச்சைக்குச் சிறிது நேரத்திற்கு முன்பு மாத்திரை உட்கொண்டு அமைதியாக இருக்க உதவுகிறது.</p><p>இதன் மூலம் தூக்கம் கலந்த நிம்மதியான மனநிலை ஏற்பட்டாலும், மருத்துவர் பேசுவதற்கு உங்களால் பதில் அளிக்க முடியும். சிகிச்சை முழுவதும் உங்கள் நாடித்துடிப்பு மற்றும் ஆக்சிஜன் அளவு தொடர்ந்து கண்காணிக்கப்படும்.</p><p>மயக்க உணர்வு சில மணி நேரத்திற்கு நீடிப்பதால், உங்களை வீட்டிற்கு அழைத்துச் செல்லத் துணைக்கு ஒரு பெரியவர் உடன் வருவது அவசியம்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'Cs6p1_kNsxA',
    videoDurationText: '01:08',
  },

  // ------------------------------
  // 49. Deep Intravenous Dental Sedation (SEDA-IVS-01) - Canonical Position #49
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333349',
    slug: 'intravenous-dental-sedation',
    code: 'SEDA-IVS-01',
    titleEn: 'Deep Intravenous Dental Sedation',
    titleTa: 'நரம்பு வழி மயக்க சிகிச்சை (Deep Intravenous Dental Sedation)',
    summaryEn: 'Deep relaxation medicine given gently through a tiny arm vein and continuously monitored by trained specialists for complex visits.',
    summaryTa: 'அதிக பயம் உள்ளவர்கள் அல்லது நீண்ட அறுவை சிகிச்சைகளுக்குக் கையின் நரம்பு வழியே கொடுக்கப்படும் ஆழ்ந்த அமைதியூட்டும் சிறப்பு சிகிச்சை.',
    durationMinutes: 120,
    anesthesiaType: 'Calming medicine through a tiny arm vein plus local numbing medicine',
    primaryDepartmentName: 'Comfort & Relaxation Care (Dental Sedation)',
    primaryDepartmentCode: 'SEDA',
    secondaryDepartmentCodes: ["OMFS"],
    exploreCategorySlugs: ['pain-and-sensitivity'],
    governanceTier: 'TIER_3',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Intravenous (IV) dental sedation delivers tailored calming medicine directly into a tiny tube placed gently in an arm or hand vein. Because the medicine works within seconds, a trained clinician can adjust the exact level of deep relaxation smoothly throughout longer surgical visits or for people with severe dental anxiety.</p><p>While deeply relaxed—and often remembering very little of the visit afterward—you breathe on your own while continuous monitors track your blood pressure, heart rhythm, and oxygen levels. You will receive exact fasting rules beforehand regarding when to stop eating or drinking.</p><p>A responsible adult must accompany you home and look after you for the rest of the day while you rest cleanly.</p>',
    overviewHtmlTa: '<p>நரம்பு வழி மயக்க சிகிச்சை (IV Sedation) என்பது கடினமான பல் அறுவை சிகிச்சைகள் அல்லது மிக அதிகப் பயம் உள்ளவர்களுக்கு நரம்பு வழியே மருந்து கொடுத்து ஆழ்ந்த ஓய்வு நிலைக்குக் கொண்டு செல்லும் முறையாகும்.</p><p>இதைப் பயிற்சி பெற்ற நிபுணர் தொடர்ந்து உங்கள் இதயத்துடிப்பு, இரத்த அழுத்தம் மற்றும் சுவாசத்தைக் கண்காணித்தபடி வழங்குவார். சிகிச்சை முடிந்ததும் பலருக்குச் சிகிச்சை நடந்த நேரம் கூடப் பெரிதாக நினைவில் இராது.</p><p>சிகிச்சைக்கு முன் வெறும் வயிற்றில் வர வேண்டிய நேர விதிகள் குறித்து மருத்துவர் கூறுவார்; முடிந்த பின் வீட்டிற்கு அழைத்துச் செல்லப் பொறுப்பான நபர் உடன் இருக்க வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 4,
    videoId: 'VbWSqBIOp3U',
    videoDurationText: '02:49',
  },

  // ------------------------------
  // 50. Recurrent Aphthous Stomatitis Management (ORAL-APU-01) - Canonical Position #50
  // ------------------------------
  {
    id: '33333333-3333-4333-a333-333333333350',
    slug: 'recurrent-aphthous-ulcer-care',
    code: 'ORAL-APU-01',
    titleEn: 'Recurrent Aphthous Stomatitis Management',
    titleTa: 'தொடர் வாய் புண் சிகிச்சை (Recurrent Aphthous Stomatitis Management)',
    summaryEn: 'Gentle diagnosis and soothing gels or protective pastes to ease pain and help recurring canker sores inside the mouth heal.',
    summaryTa: 'வாயின் உள்பகுதியில் அடிக்கடி தோன்றும் வலிமிகுந்த வாய் புண்களுக்கான காரணத்தைக் கண்டறிந்து, எரிச்சலைக் குறைத்து விரைவில் ஆற்றும் பராமரிப்பு.',
    durationMinutes: 30,
    anesthesiaType: 'Soothing numbing gel or protective mouth paste',
    primaryDepartmentName: 'Mouth Sores & Soft Tissue Care (Oral Medicine)',
    primaryDepartmentCode: 'ORAL',
    secondaryDepartmentCodes: [],
    exploreCategorySlugs: ['gums-and-bleeding', 'pain-and-sensitivity'],
    governanceTier: 'TIER_1',
    contentStatus: 'DRAFT',
    overviewHtmlEn: '<p>Canker sores (called recurrent aphthous ulcers) are small, shallow round sores with a pale center and red border inside the lips, cheeks, or under the tongue. Unlike cold sores outside the lips, canker sores are not contagious, though eating spicy, salty, or acidic foods can sting sharply.</p><p>No invasive steps are needed. Your dentist examines the sore to rule out sharp tooth edges, braces rubbing, or vitamin or health triggers, and may recommend soothing numbing gel, protective barrier paste that coats the sore like a bandage, or gentle antimicrobial rinses.</p><p>Most ordinary canker sores heal on their own within one to two weeks. Always book a checkup if a mouth sore lasts longer than two weeks, keeps growing, or comes with high fever.</p>',
    overviewHtmlTa: '<p>தொடர் வாய் புண் சிகிச்சை (Canker Sore Care) என்பது உதட்டின் உள்புறம், கன்னம் அல்லது நாக்கின் அடியில் அடிக்கடி தோன்றும் சிறிய, வட்ட வடிவ வாய் புண்களை ஆற்ற உதவுகிறது. இவை பிறருக்குத் தொற்றும் நோயல்ல; ஆனால் காரம் மற்றும் உப்பு உணவுகள் படும்போது அதிக எரிச்சலைத் தரும்.</p><p>மருத்துவர் கூர்மையான பல் முனை உராய்கிறதா அல்லது வைட்டமின் குறைபாடு உள்ளதா எனச் சோதித்து, எரிச்சலைக் குறைக்கும் பூச்சு ஜெல் மற்றும் புண்ணின் மீது ஒரு பாதுகாப்புப் படலமாகப் படியும் மருந்து பேஸ்ட்டைப் பரிந்துரைப்பார்.</p><p>சாதாரண வாய் புண்கள் ஒன்று முதல் இரண்டு வாரங்களில் தானாக ஆறிவிடும். இரண்டு வாரங்களுக்கு மேலும் புண் ஆறாமல் இருந்தாலோ காய்ச்சல் இருந்தாலோ உடனடியாக மருத்துவரை அணுக வேண்டும்.</p>',
    has3DModel: false,
    interactiveStepsCount: 3,
    videoId: 'ZPZuI83zCXU',
    videoDurationText: '08:48',
  }
];

export const CLINICAL_DISCLAIMER_EN = 
  "Educational Visual Guide Only: The information provided on DentalVis is designed to facilitate informed discussions between patients and certified dental professionals. It does not constitute medical diagnosis, clinical treatment advice, or formal care recommendations.";

export const CLINICAL_DISCLAIMER_TA = 
  "கல்வி வழிகாட்டி மட்டுமே: டென்டல்விஸ் தளத்தில் உள்ள தகவல்கள் நோயாளிகளுக்கும் பல் மருத்துவ நிபுணர்களுக்கும் இடையேயான கலந்துரையாடலை எளிதாக்குவதற்காக மட்டுமே உருவாக்கப்பட்டுள்ளது. இது மருத்துவப் பரிசோதனை அல்லது சிகிச்சை பரிந்துரை அல்ல.";

// ----------------------------------------------------------------------
// PUBLICATION & EDUCATIONAL ACCESS POLICY UTILITIES
// ----------------------------------------------------------------------

/**
 * Reusable publication and educational access policy predicate (M7.2).
 *
 * In DentalVis, we strictly distinguish between:
 * 1. Educational Catalogue Content Availability:
 *    All 48 canonical dental educational procedure guides are accessible to the public,
 *    enabling patient education across all 15 clinical dental specialties and 6 explore categories.
 * 2. Formal Clinical Approval and Governance State:
 *    Clinical approval (CRB review quorum, COI disclosure, deterministic RFC 8785 hash verification)
 *    is an authoritative governance state. The 4 reference procedures (Root Canal, Crowns, Scaling,
 *    Implant) possess formal clinical approval, while remaining procedures are designated as
 *    educational reference guides ('Not Clinically Reviewed · Educational Reference Only').
 *
 * - Archived, rejected, or invalid procedures remain strictly invisible (fail-closed).
 * - All valid educational canonical procedures ('PUBLISHED', 'DRAFT', 'PENDING_APPROVAL') are
 *   publicly accessible for patient education without fabricating fake clinical approvals.
 */
declare const process: { env?: Record<string, string | undefined> } | undefined;

export function isProcedureVisibleInEnvironment(
  proc: ProcedureSummary,
  env: { nodeEnv?: string; previewMode?: string; strictClinicalOnly?: boolean } = {}
): boolean {
  if (!proc || !proc.contentStatus) {
    return false;
  }

  // Never expose ARCHIVED or explicitly REJECTED content
  if (proc.contentStatus === 'ARCHIVED') {
    return false;
  }

  // If caller explicitly requests strict clinical quorum approval only (e.g., governance verification tests):
  if (env.strictClinicalOnly) {
    return proc.contentStatus === 'PUBLISHED';
  }

  // All 48 canonical educational procedures are accessible for patient visual education.
  return (
    proc.contentStatus === 'PUBLISHED' ||
    proc.contentStatus === 'DRAFT' ||
    proc.contentStatus === 'PENDING_APPROVAL'
  );
}

/**
 * Returns canonical procedures filtered by the active environment's publication policy.
 */
export function getVisibleProcedures(
  env: { nodeEnv?: string; previewMode?: string; strictClinicalOnly?: boolean } = {}
): ProcedureDetail[] {
  return CANONICAL_PROCEDURES.filter((proc) => isProcedureVisibleInEnvironment(proc, env));
}

/**
 * Returns a specific canonical procedure by slug only if visible under the current publication policy.
 */
export function getVisibleProcedureBySlug(
  slug: string,
  env: { nodeEnv?: string; previewMode?: string; strictClinicalOnly?: boolean } = {}
): ProcedureDetail | undefined {
  const proc = CANONICAL_PROCEDURES.find((p) => p.slug === slug);
  if (!proc) {
    return undefined;
  }
  return isProcedureVisibleInEnvironment(proc, env) ? proc : undefined;
}

/**
 * Returns canonical department by slug or code.
 */
export function getDepartmentBySlugOrCode(slugOrCode: string): DepartmentDto | undefined {
  return CANONICAL_DEPARTMENTS.find(
    (dept) => dept.slug === slugOrCode || dept.code.toLowerCase() === slugOrCode.toLowerCase()
  );
}

/**
 * Returns visible procedures belonging to a department by its code or slug.
 */
export function getVisibleProceduresByDepartment(
  deptSlugOrCode: string,
  env: { nodeEnv?: string; previewMode?: string } = {}
): ProcedureDetail[] {
  const dept = getDepartmentBySlugOrCode(deptSlugOrCode);
  if (!dept) {
    return [];
  }
  return getVisibleProcedures(env).filter((proc) => {
    const isPrimary = proc.primaryDepartmentCode
      ? proc.primaryDepartmentCode === dept.code
      : (proc.primaryDepartmentName.toLowerCase().includes(`(${dept.code.toLowerCase()})`) ||
         proc.primaryDepartmentName.toLowerCase() === dept.nameEn.toLowerCase());

    const isSecondary = proc.secondaryDepartmentCodes
      ? proc.secondaryDepartmentCodes.includes(dept.code)
      : false;

    return isPrimary || isSecondary;
  });
}



