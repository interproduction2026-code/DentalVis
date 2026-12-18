// Patient-friendly anatomical translator & functional explanations for all 48 3D models.
// Displays everyday wording first, optional clinical term in smaller secondary text,
// and explains what each structure does without altering underlying GLB node IDs or clinical status flags.

export interface PatientAnatomyCopy {
  labelEn: string;
  labelTa: string;
  secondaryLabelEn?: string;
  secondaryLabelTa?: string;
  descriptionEn: string;
  descriptionTa: string;
}

interface PatternRule {
  test: (rawLower: string) => boolean;
  copy: (rawEn: string, rawTa: string) => PatientAnatomyCopy;
}

const EXACT_MAP: Record<string, PatientAnatomyCopy> = {
  'Crown Enamel Cutaway': {
    labelEn: 'Hard Outer Covering (Enamel Cutaway)',
    labelTa: 'பல்லின் கடினமான வெளிப்புற அடுக்கு (எனாமல்)',
    secondaryLabelEn: 'Tooth Enamel',
    secondaryLabelTa: 'எனாமல் அடுக்கு',
    descriptionEn:
      'The strong, protective outer shell of the tooth that shields softer inner layers during biting and chewing. Part of it is shown opened here to view inside.',
    descriptionTa:
      'பல்லின் உள்ளே உள்ள மென்மையான அடுக்குகளைக் கடிக்கும் அழுத்தத்திலிருந்து பாதுகாக்கும் கடினமான வெளிப்புறக் கவசம்.',
  },
  'Internal Dentin': {
    labelEn: 'Middle Tooth Layer (Dentin)',
    labelTa: 'எனாமலுக்குக் கீழே உள்ள நடு அடுக்கு (டென்டின்)',
    secondaryLabelEn: 'Dentin',
    secondaryLabelTa: 'டென்டின்',
    descriptionEn:
      'The supportive layer right underneath enamel. Because it has tiny pathways leading to the nerve, exposure can trigger sensitivity to hot or cold.',
    descriptionTa:
      'எனாமலுக்குக் கீழே உள்ள இந்த அடுக்கு பல்லின் உட்புற நரம்பைச் சுற்றித் தாங்கிப் பிடிக்கிறது; இது வெளிப்பட்டால் கூச்சம் ஏற்படலாம்.',
  },
  'Infected Pulp Chamber': {
    labelEn: 'Infected Soft Inner Tissue (Tooth Nerve)',
    labelTa: 'பாதிக்கப்பட்ட மென்மையான உள் திசு (பல் நரம்பு)',
    secondaryLabelEn: 'Dental Pulp',
    secondaryLabelTa: 'பல் கூழ்',
    descriptionEn:
      'The soft living nerve and blood vessels deep inside the center of the tooth. When germs from deep decay reach this space, root canal care cleans it out.',
    descriptionTa:
      'பல்லின் மையத்தில் உள்ள மென்மையான நரம்பு மற்றும் இரத்த நாளங்கள். ஆழமான சொத்தை இதைப் பாதிக்கும்போது வேர் சிகிச்சை மூலம் சுத்தம் செய்யப்படும்.',
  },
  'Vital Pulp Chamber': {
    labelEn: 'Healthy Soft Inner Tissue (Living Nerve)',
    labelTa: 'ஆரோக்கியமான மென்மையான உள் திசு (பல் நரம்பு)',
    secondaryLabelEn: 'Dental Pulp',
    secondaryLabelTa: 'பல் கூழ்',
    descriptionEn:
      'The living nerve center inside the tooth that keeps it nourished and able to sense temperature and pressure.',
    descriptionTa:
      'பல்லிற்கு உயிரோட்டமும் உணர்ச்சியும் தரும் உள்ளே உள்ள மென்மையான நரம்புப் பகுதி.',
  },
  'Healthy Radicular Pulp Stumps': {
    labelEn: 'Healthy Nerve Inside the Tooth Roots',
    labelTa: 'வேர்களுக்குள் உள்ள ஆரோக்கியமான நரம்பு',
    secondaryLabelEn: 'Root Pulp',
    secondaryLabelTa: 'வேர் நரம்பு',
    descriptionEn:
      'The healthy lower nerve tissue inside the roots of a baby tooth that stays safe after only the top chamber is cleaned.',
    descriptionTa:
      'பால் பல்லின் மேல் பகுதி நரம்பு மட்டும் சுத்தம் செய்யப்பட்ட பிறகு, வேருக்குள் பாதுகாக்கப்படும் ஆரோக்கியமான நரம்பு.',
  },
  'NiTi Rotary File': {
    labelEn: 'Flexible Cleaning Instrument',
    labelTa: 'கால்வாய் சுத்தம் செய்யும் நெகிழ்வான கருவி',
    secondaryLabelEn: 'Nickel-Titanium Endodontic File',
    secondaryLabelTa: 'சுழல் கருவி',
    descriptionEn:
      'A tiny, bendable shaping tool used gently inside curved root canals to clear out infected tissue and smooth the canal walls.',
    descriptionTa:
      'வளைந்த பல் வேர் பாதைகளுக்குள் எளிதாகச் சென்று தொற்றுத் திசுக்களைச் சுத்தம் செய்ய உதவும் மிக மெல்லிய நெகிழ்வான கருவி.',
  },
  'Retreatment Rotary File': {
    labelEn: 'Flexible Cleaning Tool (Retreatment)',
    labelTa: 'பழைய நிரப்புதலை நீக்கும் சுத்தம் கருவி',
    secondaryLabelEn: 'Endodontic File',
    secondaryLabelTa: 'சுழல் கருவி',
    descriptionEn:
      'A fine flexible instrument used to gently remove old root canal sealing material so the inside of the tooth can be cleaned thoroughly again.',
    descriptionTa:
      'முன்பு வைக்கப்பட்ட பழைய வேர் நிரப்புதலைக் கவனமாக நீக்கி, பல்லை மீண்டும் சுத்தம் செய்ய உதவும் நுண்ணிய கருவி.',
  },
  'Gutta-Percha Root Filling': {
    labelEn: 'Safe Rubber-Like Canal Sealing Material',
    labelTa: 'வேர் பாதையை மூடும் பாதுகாப்பான மருத்துவப் பொருள்',
    secondaryLabelEn: 'Gutta-Percha',
    secondaryLabelTa: 'கட்டா-பெர்ச்சா',
    descriptionEn:
      'A soft, medical-grade rubbery filling placed cleanly inside the cleaned root canals to seal out germs and prevent re-infection.',
    descriptionTa:
      'சுத்தம் செய்யப்பட்ட வேர் கால்வாய்களில் மீண்டும் கிருமிகள் நுழையாமல் இறுக்கமாக மூடும் பாதுகாப்பான மருத்துவ ரப்பர் பொருள்.',
  },
  'Root Canal Filling': {
    labelEn: 'Sealed Root Canal Filling',
    labelTa: 'சீல் செய்யப்பட்ட வேர் கால்வாய்',
    secondaryLabelEn: 'Gutta-Percha Seal',
    secondaryLabelTa: 'வேர் அடைப்பு',
    descriptionEn:
      'The protective sealing material inside the tooth root that keeps bacteria out.',
    descriptionTa:
      'பல்லின் வேர் பகுதியைத் தொற்றிலிருந்து பாதுகாக்க உள்ளே வைக்கப்பட்டுள்ள சீல் பொருள்.',
  },
  'Periapical Lesion': {
    labelEn: 'Infection Pocket at Root Tip',
    labelTa: 'பல் வேர் நுனியில் ஏற்பட்ட தொற்று வீக்கம்',
    secondaryLabelEn: 'Periapical Lesion',
    secondaryLabelTa: 'வேர் முனை அழற்சி',
    descriptionEn:
      'An irritated area in the jawbone right around the tip of the root caused when infection travels down an untreated tooth nerve.',
    descriptionTa:
      'சிகிச்சை பெறாத பல் நரம்புத் தொற்று வேர் நுனி வரை பரவும்போது எலும்பில் ஏற்படும் வீக்கப் பகுதி.',
  },
  'Cortical Jawbone': {
    labelEn: 'Strong Outer Jawbone Shell',
    labelTa: 'தாடை எலும்பின் உறுதியான வெளி அடுக்கு',
    secondaryLabelEn: 'Cortical Bone',
    secondaryLabelTa: 'புற எலும்புத் தட்டு',
    descriptionEn:
      'The dense outer bone wall of the jaw that supports your tooth roots and protects deeper nerves.',
    descriptionTa:
      'பற்களின் வேர்களையும் உட்புற நரம்புகளையும் தாங்கிப் பாதுகாக்கும் உறுதியான வெளிப்புறத் தாடை எலும்பு.',
  },
  'Alveolar Jawbone': {
    labelEn: 'Bone That Supports Your Teeth',
    labelTa: 'பற்களைத் தாங்கிப் பிடிக்கும் தாடை எலும்பு',
    secondaryLabelEn: 'Alveolar Bone',
    secondaryLabelTa: 'ஆல்வியோலர் எலும்பு',
    descriptionEn:
      'The specialized ridge of jawbone that surrounds each tooth root and anchors dental implants safely.',
    descriptionTa:
      'ஒவ்வொரு பல்லின் வேரையும் சுற்றி இறுக்கமாகப் பிடித்துக்கொள்ளும் முக்கியமான தாடை எலும்புப் பகுதி.',
  },
  'Supporting Jawbone': {
    labelEn: 'Bone Supporting the Teeth',
    labelTa: 'பற்களைத் தாங்கும் எலும்பு',
    secondaryLabelEn: 'Alveolar Bone',
    secondaryLabelTa: 'தாங்கும் எலும்பு',
    descriptionEn:
      'The natural jawbone cradling tooth roots so teeth feel steady when you bite.',
    descriptionTa:
      'கடிக்கும்போதும் மெல்லும்போதும் பற்கள் ஆடாமல் உறுதியாக இருக்க உதவும் தாடை எலும்பு.',
  },
  'Inferior Alveolar Nerve': {
    labelEn: 'Main Lower Jaw Nerve',
    labelTa: 'கீழ்த்தாடையின் முக்கிய உணர்வு நரம்பு',
    secondaryLabelEn: 'Inferior Alveolar Nerve',
    secondaryLabelTa: 'கீழ்த்தாடை நரம்பு',
    descriptionEn:
      'The key nerve channel running inside the lower jawbone that gives feeling to your lower teeth, lip, and chin. Dentists check its exact path on scans before surgery.',
    descriptionTa:
      'கீழ் பற்கள், உதடு மற்றும் நாடிக்கு உணர்ச்சி தரும் முக்கிய நரம்புப் பாதை; அறுவை சிகிச்சைக்கு முன் இதன் இடம் கவனமாகப் பார்க்கப்படும்.',
  },
  Tongue: {
    labelEn: 'Tongue',
    labelTa: 'நாக்கு',
    descriptionEn:
      'The muscular organ that helps with speaking, tasting, and moving food while chewing.',
    descriptionTa: 'பேசுவதற்கும் சுவைப்பதற்கும் உணவு மெல்லுவதற்கும் உதவும் தசை உறுப்பு.',
  },
  'Empty Alveolar Socket': {
    labelEn: 'Empty Tooth Socket in the Bone',
    labelTa: 'பல் விழுந்த இடத்தில் உள்ள எலும்புக் குழி',
    secondaryLabelEn: 'Alveolar Socket',
    secondaryLabelTa: 'பல் குழி',
    descriptionEn:
      'The natural pocket in your jawbone and gums where a tooth root sits before it is gently guided back in or heals.',
    descriptionTa:
      'பல்லின் வேர் இயல்பாகப் பொருந்தியிருக்கும் தாடை எலும்பு மற்றும் ஈறுக் குழி.',
  },
};

function sanitizeTitlePrefix(rawEn: string): string {
  return rawEn
    .replace(/\(#\d+[^)]*\)/g, '')
    .replace(/\bmandibular\b/gi, 'lower jaw')
    .replace(/\bmaxillary\b/gi, 'upper jaw')
    .replace(/\bgingival\b/gi, 'gum')
    .replace(/\bgingiva\b/gi, 'gums')
    .replace(/\balveolar\b/gi, 'tooth-supporting')
    .replace(/\bedentulous\b/gi, 'toothless')
    .replace(/\bocclusal\b/gi, 'biting')
    .replace(/\bperiapical\b|\bapical\b/gi, 'root-tip')
    .replace(/\blabial\b/gi, 'lip-side')
    .replace(/\blingual\b/gi, 'tongue-side')
    .replace(/\bbuccal\b|\bvestibular\b/gi, 'cheek-side')
    .replace(/\bprosthetic\b|\bprosthesis\b/gi, 'replacement tooth')
    .replace(/\bpulp\b/gi, 'inner tooth nerve')
    .replace(/\bperiodontal\b/gi, 'gum and support')
    .replace(/\bcalculus\b/gi, 'hardened tartar')
    .replace(/\belevated\b/gi, 'gently lifted')
    .replace(/\bavulsed\b/gi, 'knocked-out')
    .replace(/\baberrant\b/gi, 'tight')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .replace(/\b([a-z])/g, (_m, c, idx) => (idx === 0 ? c.toUpperCase() : c));
}

const PATTERN_RULES: PatternRule[] = [
  {
    test: (l) => l.includes('gingiv') || l.includes('gum') || l.includes('mucosa') || l.includes('vestibule') || l.includes('papilla') || l.includes('operculum'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn).replace(/Gingiva/gi, 'Gums'),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : 'Gum Tissue (Gingiva)',
      secondaryLabelTa: 'ஈறு / உள் சவ்வு திசு',
      descriptionEn:
        'Soft pink gum or inner mouth tissue that protects underlying bone, hugs around the teeth, and seals out bacteria.',
      descriptionTa:
        'பற்களையும் தாடை எலும்பையும் சுற்றிப் பாதுகாக்கும் மென்மையான இளஞ்சிவப்பு ஈறு மற்றும் வாய் உள்சவ்வு திசு.',
    }),
  },
  {
    test: (l) => l.includes('maxilla') || l.includes('palate') || l.includes('sinus'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn,
      secondaryLabelTa: rawTa,
      descriptionEn:
        'Part of the upper jaw, roof of the mouth, or air space above upper molars that supports upper teeth and implants.',
      descriptionTa:
        'மேல் தாடை, மேல் அண்ணம் அல்லது மேல் பற்களுக்கு மேலே உள்ள தாங்கும் அமைப்பு.',
    }),
  },
  {
    test: (l) => l.includes('mandib') || l.includes('jawbone') || l.includes('ridge') || l.includes('bone') || l.includes('socket') || l.includes('osteotomy') || l.includes('ostectomy'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn,
      secondaryLabelTa: rawTa,
      descriptionEn:
        'The supportive jawbone that holds tooth roots and dental implants firmly in place when you chew.',
      descriptionTa:
        'பல்லின் வேர்கள் மற்றும் இம்ப்ளான்ட்களை உறுதியாகத் தாங்கிப் பிடிக்கும் தாடை எலும்புப் பகுதி.',
    }),
  },
  {
    test: (l) => l.includes('implant') || l.includes('abutment') || l.includes('titanium'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'A replacement-tooth component anchored smoothly into bone or connecting the implant root cleanly to the custom crown.',
      descriptionTa:
        'இழந்த பல்லிற்குப் பதிலாகத் தாடை எலும்பில் உறுதியாகப் பொருத்தப்படும் செயற்கை அடித்தளம் அல்லது இணைப்புப் பகுதி.',
    }),
  },
  {
    test: (l) => l.includes('crown') || l.includes('veneer') || l.includes('onlay') || l.includes('filling') || l.includes('bonding') || l.includes('composite') || l.includes('denture') || l.includes('pontic') || l.includes('cement') || l.includes('sealant'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'A tooth-repairing cap, filling, shell, or replacement tooth crafted to shield natural tooth walls and restore comfortable chewing.',
      descriptionTa:
        'பல்லைப் பாதுகாக்கவும், இழந்த பல்லை நிரப்பவும், எளிதாக மெல்லவும் பயன்படும் சீரமைப்பு அல்லது செயற்கைப் பல் பகுதி.',
    }),
  },
  {
    test: (l) => l.includes('aligner') || l.includes('bracket') || l.includes('wire') || l.includes('retainer') || l.includes('expander') || l.includes('band') || l.includes('guard') || l.includes('splint') || l.includes('hyrax'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'A custom orthodontic or protective appliance designed to guide teeth gently, cushion biting forces, or hold healed teeth steady.',
      descriptionTa:
        'பற்களைச் சீராக நகர்த்தவோ, கடிக்கும் அழுத்தத்திலிருந்து பாதுகாக்கவோ அல்லது நேராக்கப்பட்ட பற்களைத் தக்கவைக்கவோ உதவும் சாதனம்.',
    }),
  },
  {
    test: (l) => l.includes('ulcer') || l.includes('lesion') || l.includes('abscess') || l.includes('tartar') || l.includes('plaque') || l.includes('calculus') || l.includes('decay') || l.includes('fractur') || l.includes('halo') || l.includes('swelling'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'The irritated spot, buildup, infection, or damaged area that this dental treatment gently cleans, soothes, or repairs.',
      descriptionTa:
        'இந்தச் சிகிச்சையின் மூலம் சுத்தம் செய்யப்படும், ஆற்றப்படும் அல்லது சரிசெய்யப்படும் பாதிப்புப் பகுதி.',
    }),
  },
  {
    test: (l) => l.includes('airway') || l.includes('mask') || l.includes('sedat') || l.includes('vein') || l.includes('catheter') || l.includes('spo2') || l.includes('cannula') || l.includes('nasal'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'Part of your comfort and safety setup, helping keep your breathing easy and calm while monitors track your vital signs.',
      descriptionTa:
        'சிகிச்சையின்போது உங்கள் சுவாசம் சீராகவும் உடல்நிலை பாதுகாப்பாகவும் இருப்பதை உறுதிசெய்யும் வசதி மற்றும் கண்காணிப்பு அமைப்பு.',
    }),
  },
  {
    test: (l) => l.includes('molar') || l.includes('incisor') || l.includes('tooth') || l.includes('teeth') || l.includes('enamel') || l.includes('dentin') || l.includes('cusp') || l.includes('bud'),
    copy: (rawEn, rawTa) => ({
      labelEn: sanitizeTitlePrefix(rawEn),
      labelTa: rawTa,
      secondaryLabelEn: rawEn !== sanitizeTitlePrefix(rawEn) ? rawEn : undefined,
      descriptionEn:
        'Natural tooth anatomy shown here to help you see where the tooth sits next to neighboring teeth and gums.',
      descriptionTa:
        'பற்கள் மற்றும் ஈறுகளுக்கு நடுவே இந்த அமைப்பு எங்குள்ளது என்பதைப் புரிந்துகொள்ள உதவும் இயற்கைப் பல் பகுதி.',
    }),
  },
];

export function localizePatientAnatomyStructure(
  rawLabelEn: string,
  rawLabelTa: string,
  _procedureTitleEn: string,
  _procedureTitleTa: string
): PatientAnatomyCopy {
  const exact = EXACT_MAP[rawLabelEn];
  if (exact) return exact;

  const lower = rawLabelEn.toLowerCase();
  for (const rule of PATTERN_RULES) {
    if (rule.test(lower)) {
      return rule.copy(rawLabelEn, rawLabelTa);
    }
  }

  const cleanedEn = sanitizeTitlePrefix(rawLabelEn);
  return {
    labelEn: cleanedEn,
    labelTa: rawLabelTa,
    secondaryLabelEn: cleanedEn !== rawLabelEn ? rawLabelEn : undefined,
    descriptionEn: `Shows the ${cleanedEn.toLowerCase()} in plain view so you can see how this area fits into your treatment.`,
    descriptionTa: `${rawLabelTa} — சிகிச்சையின்போது இப்பகுதி எவ்வாறு செயல்படுகிறது என்பதை எளிமையாகப் பார்க்க உதவும் பகுதி.`,
  };
}

export function getPatientFriendlyJawScope(rawScope: string | undefined, isTamil: boolean): string | null {
  if (!rawScope) return null;
  const s = rawScope.toLowerCase();

  if (s.includes('dual dental arches') || s.includes('upper & lower') || s.includes('maxillary & mandibular')) {
    return isTamil
      ? 'மேல் மற்றும் கீழ் தாடை பற்களின் முழுப் பார்வை'
      : 'Upper and lower jaw view showing how your teeth fit together';
  }
  if (s.includes('pediatric')) {
    return isTamil
      ? 'குழந்தையின் பால் பற்கள் மற்றும் வளரும் நிரந்தரப் பற்களின் பகுதி'
      : 'View of a child’s baby teeth and developing adult teeth beneath';
  }
  if (s.includes('airway') || s.includes('venous') || s.includes('operatory')) {
    return isTamil
      ? 'சிகிச்சையின்போது பாதுகாப்பான சுவாசம் மற்றும் வசதி அமைப்புப் பார்வை'
      : 'Calm treatment view showing breathing comfort and safety setup';
  }
  if (s.includes('sinus')) {
    return isTamil
      ? 'மேல் தாடை பின் பற்கள் மற்றும் மேலே உள்ள சைனஸ் பகுதிப் பார்வை'
      : 'Upper back jaw view showing the empty sinus space above the teeth';
  }
  if (s.includes('soft tissue') || s.includes('vestibule')) {
    return isTamil
      ? 'உதடு, ஈறு மற்றும் வாய் உள் சவ்வுப் பகுதியின் பார்வை'
      : 'Close-up view of the gums, inner lip lining, and front teeth';
  }
  if (s.includes('edentulous')) {
    return isTamil
      ? 'பற்கள் இல்லாத தாடை ஈறு மற்றும் எலும்பு அடித்தளப் பார்வை'
      : 'View of the toothless jaw ridge where replacement teeth sit';
  }
  if (s.includes('maxillary')) {
    return isTamil
      ? 'மேல் தாடை மற்றும் மேல் பற்களின் பகுதிப் பார்வை'
      : 'Upper jaw and upper teeth view';
  }
  if (s.includes('mandibular') || s.includes('posterior') || s.includes('anterior')) {
    return isTamil
      ? 'கீழ் தாடை பற்கள், ஈறு மற்றும் எலும்புப் பகுதிப் பார்வை'
      : 'Section of the jaw showing natural teeth, gums, and supporting bone';
  }

  return isTamil
    ? 'சிகிச்சை தொடர்புடைய பற்கள் மற்றும் ஈறுகளின் 3D பார்வை'
    : 'Interactive view showing the teeth, gums, and supporting jaw area';
}
