import { ProcedureDetail } from '@dentalvis/common';

// Bilingual everyday patient keywords, symptoms, common names, and Tamil terms for all 48 procedures
const PROCEDURE_KEYWORDS: Record<string, string[]> = {
  'root-canal-treatment': [
    'rct',
    'root canal',
    'tooth pain',
    'toothache',
    'throbbing tooth',
    'nerve pain',
    'infected tooth',
    'tooth nerve',
    'pulp',
    'endodontic',
    'deep cavity',
    'வேர் சிகிச்சை',
    'பல் வலி',
    'நரம்பு வலி',
    'சொத்தை',
  ],
  'dental-crowns': [
    'crown',
    'cap',
    'tooth cap',
    'broken tooth',
    'cracked tooth',
    'chipped tooth',
    'weak tooth',
    'ceramic cap',
    'zirconia',
    'பல் தொப்பி',
    'உடைந்த பல்',
    'விரிசல் பல்',
  ],
  'deep-cleaning-scaling': [
    'deep cleaning',
    'bleeding gums',
    'swollen gums',
    'sore gums',
    'red gums',
    'gum disease',
    'bad breath',
    'tartar',
    'calculus',
    'plaque',
    'scaling',
    'root planing',
    'periodontitis',
    'gingivitis',
    'ஈறு இரத்தம்',
    'ஈறு வீக்கம்',
    'ஈறு நோய்',
    'காரை',
  ],
  'single-dental-implant': [
    'implant',
    'missing tooth',
    'lost tooth',
    'false teeth',
    'false tooth',
    'replacement tooth',
    'titanium post',
    'permanent tooth',
    'இம்ப்ளான்ட்',
    'இழந்த பல்',
    'செயற்கை பல்',
  ],
  'composite-dental-fillings': [
    'filling',
    'cavity',
    'cavities',
    'tooth decay',
    'hole in tooth',
    'black spot tooth',
    'tooth pain',
    'cold sensitivity',
    'chipped tooth',
    'tooth colored filling',
    'caries',
    'சொத்தை',
    'பல் ஓட்டை',
    'பல் அடைப்பு',
    'பல் கூச்சம்',
  ],
  'routine-dental-cleaning-polishing': [
    'cleaning',
    'polishing',
    'checkup',
    'bleeding gums',
    'tea stains',
    'coffee stains',
    'yellow stains',
    'tartar',
    'plaque',
    'bad breath',
    'hygiene',
    'prophylaxis',
    'பல் சுத்தம்',
    'கறை நீக்கம்',
    'ஈறு',
  ],
  'routine-tooth-extraction': [
    'pull tooth',
    'remove tooth',
    'tooth removal',
    'extraction',
    'loose tooth',
    'broken tooth',
    'tooth pain',
    'பல் எடுத்தல்',
    'பல் பிடுங்குதல்',
    'ஆடும் பல்',
  ],
  'wisdom-tooth-extraction': [
    'wisdom tooth',
    'wisdom tooth pain',
    'back tooth pain',
    'jaw pain',
    'swollen back gum',
    'impacted tooth',
    'third molar',
    'trapped molar',
    'ஞானப்பல்',
    'ஞானப்பல் வலி',
    'கடைசி பல் வலி',
  ],
  'fixed-orthodontic-braces': [
    'braces',
    'crooked teeth',
    'crowded teeth',
    'gaps between teeth',
    'overbite',
    'underbite',
    'clip',
    'wires',
    'brackets',
    'orthodontic',
    'கம்பி',
    'கிளிப்',
    'பல் சீரமைப்பு',
    'கோணல் பல்',
  ],
  'professional-teeth-whitening': [
    'whitening',
    'bleaching',
    'yellow teeth',
    'stained teeth',
    'bright smile',
    'white teeth',
    'பல் வெளுப்பாக்குதல்',
    'மஞ்சள் பல்',
    'கறை',
  ],
  'dental-sealants': [
    'sealant',
    'cavity prevention',
    'protect back teeth',
    'kids molars',
    'grooves',
    'பல் பாதுகாப்பு',
    'குழந்தை பல்',
  ],
  'topical-fluoride-treatment': [
    'fluoride',
    'varnish',
    'strengthen enamel',
    'tooth sensitivity',
    'kids cavity prevention',
    'ஃப்ளூரைடு',
    'பல் கூச்சம்',
  ],
  'custom-night-guard-bruxism': [
    'night guard',
    'teeth grinding',
    'jaw clenching',
    'jaw pain',
    'morning headache',
    'tmj',
    'worn teeth',
    'bruxism',
    'splint',
    'பல் கடிப்பு',
    'தாடை வலி',
  ],
  'sports-mouthguard-trauma-prevention': [
    'sports guard',
    'mouthguard',
    'protect teeth sports',
    'athletic shield',
    'விளையாட்டு கவசம்',
  ],
  'inlays-and-onlays': [
    'inlay',
    'onlay',
    'large filling',
    'broken tooth',
    'ceramic repair',
    'cracked molar',
    'பீங்கான் அடைப்பு',
  ],
  'direct-composite-bonding': [
    'bonding',
    'chipped front tooth',
    'broken tooth',
    'close gap',
    'cosmetic repair',
    'ஒட்டுதல்',
    'உடைந்த முன் பல்',
  ],
  'pulp-capping': [
    'pulp capping',
    'deep cavity',
    'tooth pain',
    'avoid root canal',
    'nerve protection',
    'நரம்பு பாதுகாப்பு',
    'ஆழமான சொத்தை',
  ],
  'endodontic-retreatment': [
    'redo root canal',
    'failed root canal',
    'root canal pain again',
    'tooth pain',
    'மறு வேர் சிகிச்சை',
    'பழைய வேர் வலி',
  ],
  'apicoectomy': [
    'apicoectomy',
    'root tip surgery',
    'root infection',
    'tooth pain',
    'swelling on gum',
    'வேர் முனை சிகிச்சை',
  ],
  'internal-tooth-bleaching': [
    'dark tooth',
    'black tooth',
    'gray tooth',
    'discolored single tooth',
    'உட்புற வெளுப்பாக்குதல்',
    'கருத்த பல்',
  ],
  'gingival-flap-surgery': [
    'gum surgery',
    'deep gum pockets',
    'bleeding gums',
    'severe gum disease',
    'loose teeth gums',
    'ஈறு அறுவை',
    'ஆழமான ஈறு நோய்',
  ],
  'gum-grafting': [
    'receding gums',
    'shrinking gums',
    'exposed root',
    'cold sensitivity',
    'long teeth',
    'ஈறு இறக்கம்',
    'ஈறு ஒட்டு',
  ],
  'crown-lengthening': [
    'gummy smile',
    'short teeth',
    'gum reshape crown',
    'பல் நீட்டிப்பு',
    'அதிக ஈறு',
  ],
  'frenectomy': [
    'tongue tie',
    'lip tie',
    'gap front teeth',
    'tight lip band',
    'நாக்கு தசைநார்',
    'உதடு இணைப்பு',
  ],
  'socket-preservation-bone-graft': [
    'bone graft extraction',
    'save jawbone',
    'prepare for implant',
    'எலும்பு ஒட்டு',
  ],
  'alveolar-ridge-augmentation': [
    'rebuild jawbone',
    'thin jawbone',
    'bone loss',
    'தாடை எலும்பு',
  ],
  'sinus-lift': [
    'sinus lift',
    'upper jaw bone graft',
    'upper implant bone',
    'சைனஸ் எலும்பு',
  ],
  'dental-abscess-management': [
    'abscess',
    'tooth infection',
    'pus',
    'gum boil',
    'pimple on gum',
    'swollen cheek',
    'tooth pain',
    'emergency swelling',
    'சீழ் கட்டி',
    'முக வீக்கம்',
    'தொற்று',
  ],
  'implant-supported-bridge': [
    'implant bridge',
    'false teeth',
    'missing teeth',
    'multiple lost teeth',
    'இம்ப்ளான்ட் பாலம்',
    'செயற்கை பல்',
  ],
  'full-arch-implant-restoration': [
    'all on 4',
    'all-on-4',
    'fixed dentures',
    'false teeth',
    'full mouth implants',
    'no teeth',
    'முழு தாடை இம்ப்ளான்ட்',
    'செயற்கை பல்',
  ],
  'complete-removable-dentures': [
    'false teeth',
    'full dentures',
    'dentures',
    'set teeth',
    'no teeth',
    'missing all teeth',
    'செயற்கை பல்',
    'பற்செட்டு',
    'செட் பல்',
  ],
  'removable-partial-dentures': [
    'false teeth',
    'partial denture',
    'removable plate',
    'missing teeth',
    'பகுதி பற்செட்டு',
    'செயற்கை பல்',
  ],
  'full-mouth-rehabilitation': [
    'worn down teeth',
    'rebuild all teeth',
    'collapsed bite',
    'bite pain',
    'முழு வாய் சீரமைப்பு',
  ],
  'clear-aligners': [
    'clear aligners',
    'invisible braces',
    'invisalign',
    'clear trays',
    'crooked teeth',
    'gaps',
    'அலைனர்',
    'கண்ணுக்குத் தெரியாத கிளிப்',
  ],
  'palatal-expander': [
    'narrow upper jaw',
    'crossbite kids',
    'palate expander',
    'மேல்தாடை விரிவாக்கம்',
  ],
  'orthodontic-retainers': [
    'retainer',
    'after braces',
    'keep teeth straight',
    'பல் தக்கவைப்பு',
    'ரீடெய்னர்',
  ],
  'pediatric-pulpotomy': [
    'kids toothache',
    'child tooth pain',
    'baby tooth nerve',
    'milk tooth',
    'குழந்தை பல் வலி',
    'பால் பல்',
  ],
  'pediatric-stainless-steel-crowns': [
    'kids silver cap',
    'baby tooth cap',
    'silver crown child',
    'குழந்தை எஃகு தொப்பி',
  ],
  'pediatric-space-maintainers': [
    'early baby tooth loss',
    'kids spacer',
    'hold space adult tooth',
    'குழந்தை இடைவெளி சாதனம்',
  ],
  'porcelain-veneers': [
    'veneers',
    'laminates',
    'broken tooth',
    'chipped front teeth',
    'gaps smile',
    'stained teeth',
    'வெனீர்',
    'புன்னகை அழகு',
  ],
  'gingival-recontouring': [
    'gummy smile',
    'uneven gums',
    'laser gum shaping',
    'ஈறு சீரமைப்பு',
  ],
  'knocked-out-tooth-avulsion': [
    'knocked out tooth',
    'tooth fell out',
    'broken tooth',
    'emergency tooth',
    'sports injury',
    'milk',
    'அடிபட்ட பல்',
    'விழுந்த பல்',
  ],
  'emergency-broken-tooth-repair': [
    'broken tooth',
    'chipped tooth',
    'cracked tooth',
    'fractured tooth',
    'tooth pain',
    'emergency',
    'உடைந்த பல்',
    'பல் விரிசல்',
  ],
  'recement-dislodged-crown-bridge': [
    'crown fell off',
    'cap came off',
    'loose crown',
    'bridge fell off',
    'கழன்ற தொப்பி',
  ],
  'nitrous-oxide-inhalation-sedation': [
    'laughing gas',
    'afraid of dentist',
    'dental anxiety',
    'relaxation gas',
    'சிரிப்பு வாயு',
    'பயமின்றி சிகிச்சை',
  ],
  'oral-sedation': [
    'sedation pill',
    'calming tablet',
    'afraid of dentist',
    'dental fear',
    'மயக்க மாத்திரை',
  ],
  'intravenous-dental-sedation': [
    'iv sedation',
    'deep relaxation',
    'sleep dentistry',
    'severe dental fear',
    'நரம்பு வழி மயக்கம்',
  ],
  'recurrent-aphthous-ulcer-care': [
    'canker sore',
    'mouth ulcer',
    'mouth sore',
    'painful spot inside cheek',
    'வாய் புண்',
  ],
};

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function normalizeSearchQuery(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Scores a procedure against a normalized user query so exact titles,
 * everyday symptoms/aliases ("tooth pain", "broken tooth", "false teeth",
 * "bleeding gums", "wisdom tooth pain"), and Tamil terms rank cleanly without
 * unrelated false positives.
 */
export function scoreProcedureMatch(procedure: ProcedureDetail, rawQuery: string): number {
  const normalizedQuery = normalizeSearchQuery(rawQuery);
  if (!normalizedQuery) return 1;

  const titleEn = procedure.titleEn.toLowerCase();
  const titleTa = procedure.titleTa.toLowerCase();
  const summaryEn = procedure.summaryEn.toLowerCase();
  const summaryTa = procedure.summaryTa.toLowerCase();
  const overviewText = `${stripHtml(procedure.overviewHtmlEn || '')} ${stripHtml(
    procedure.overviewHtmlTa || ''
  )}`.toLowerCase();
  const keywords = (PROCEDURE_KEYWORDS[procedure.slug] || []).map((k) => k.toLowerCase());
  const metaText = `${procedure.primaryDepartmentName} ${procedure.primaryDepartmentCode || ''} ${(
    procedure.secondaryDepartmentCodes || []
  ).join(' ')} ${procedure.slug.replace(/-/g, ' ')} ${procedure.code} ${(
    procedure.exploreCategorySlugs || []
  )
    .map((s) => s.replace(/-/g, ' '))
    .join(' ')}`.toLowerCase();

  let score = 0;

  // High-signal phrase matches
  if (titleEn.includes(normalizedQuery) || titleTa.includes(normalizedQuery)) {
    score += 100;
  }
  if (keywords.some((kw) => kw === normalizedQuery)) {
    score += 90;
  } else if (keywords.some((kw) => kw.includes(normalizedQuery) || (normalizedQuery.length >= 4 && normalizedQuery.includes(kw)))) {
    score += 60;
  }
  if (summaryEn.includes(normalizedQuery) || summaryTa.includes(normalizedQuery)) {
    score += 40;
  }
  if (metaText.includes(normalizedQuery)) {
    score += 30;
  }
  if (overviewText.includes(normalizedQuery)) {
    score += 18;
  }

  // Multi-word fallback: require every token in keywords/title/summary/meta (prevents unrelated matches just sharing "tooth")
  if (score === 0) {
    const tokens = normalizedQuery.split(' ').filter(Boolean);
    if (tokens.length > 1) {
      const focusedHaystack = `${titleEn} ${titleTa} ${summaryEn} ${summaryTa} ${keywords.join(' ')} ${metaText}`;
      if (tokens.every((t) => focusedHaystack.includes(t))) {
        score += 22;
      }
    }
  }

  return score;
}

export function matchesProcedureQuery(procedure: ProcedureDetail, rawQuery: string): boolean {
  return scoreProcedureMatch(procedure, rawQuery) > 0;
}

export function searchProcedures(procedures: ProcedureDetail[], rawQuery: string): ProcedureDetail[] {
  const normalized = normalizeSearchQuery(rawQuery);
  if (!normalized) return procedures;

  return procedures
    .map((proc) => ({ proc, score: scoreProcedureMatch(proc, normalized) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.proc);
}
