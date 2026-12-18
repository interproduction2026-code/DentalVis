import { CANONICAL_DEPARTMENTS } from '@dentalvis/common';

/**
 * Strips trailing parenthetical English annotations such as " (Endodontics)"
 * or " (Oral Surgery)" from bilingual Tamil display strings when Tamil-only
 * UI purity is active, without mutating canonical data definitions.
 */
export function formatTamilDisplayText(text: string): string {
  if (!text) return text;
  return text.replace(/\s*\([A-Za-z0-9\s,&/+.-]+\)\s*$/u, '').trim();
}

const DEPARTMENT_NAME_TA_BY_CODE: Record<string, string> = Object.fromEntries(
  CANONICAL_DEPARTMENTS.flatMap((d) => [
    [d.id, formatTamilDisplayText(d.nameTa)],
    [d.code.toLowerCase(), formatTamilDisplayText(d.nameTa)],
    [d.slug.toLowerCase(), formatTamilDisplayText(d.nameTa)],
  ])
);

const DEPARTMENT_NAME_TA_BY_EN: Record<string, string> = Object.fromEntries(
  CANONICAL_DEPARTMENTS.map((d) => [d.nameEn.toLowerCase(), formatTamilDisplayText(d.nameTa)])
);

/**
 * Resolves localized department / specialty display name without altering canonical data.
 */
export function getLocalizedDepartmentName(
  departmentKeyOrNameEn: string | null | undefined,
  isTamil: boolean,
  fallbackEn?: string | null
): string {
  if (!isTamil) {
    return fallbackEn || departmentKeyOrNameEn || '';
  }
  if (departmentKeyOrNameEn) {
    const byKey =
      DEPARTMENT_NAME_TA_BY_CODE[departmentKeyOrNameEn.toLowerCase()] ??
      DEPARTMENT_NAME_TA_BY_CODE[departmentKeyOrNameEn];
    if (byKey) return byKey;

    const byEn = DEPARTMENT_NAME_TA_BY_EN[departmentKeyOrNameEn.toLowerCase()];
    if (byEn) return byEn;
  }

  if (fallbackEn) {
    const byFallbackEn = DEPARTMENT_NAME_TA_BY_EN[fallbackEn.toLowerCase()];
    if (byFallbackEn) return byFallbackEn;
  }

  return departmentKeyOrNameEn || fallbackEn || '';
}

const ANESTHESIA_TYPE_TA_MAP: Record<string, string> = {
  'Local numbing medicine around the tooth': 'பல்லின் சுற்றிலும் உள்ளூர் மயக்க மருந்து',
  'Local numbing medicine as needed': 'தேவைக்கேற்ப உள்ளூர் மயக்க மருந்து',
  'Numbing gel or local numbing medicine': 'மரத்துப்போகும் ஜெல் அல்லது உள்ளூர் மயக்க மருந்து',
  'Local numbing medicine (relaxation options available)': 'உள்ளூர் மயக்க மருந்து (அமைதியூட்டும் வசதியுடன்)',
  'Local numbing medicine when needed': 'தேவைப்படும்போது உள்ளூர் மயக்க மருந்து',
  'No numbing usually needed': 'வழக்கமாக மயக்க மருந்து தேவையில்லை',
  'No numbing needed (surface coating)': 'மயக்க மருந்து தேவையில்லை (மேற்பரப்பு பூச்சு)',
  'No numbing needed (quick painted gel or varnish)': 'மயக்க மருந்து தேவையில்லை (விரைவு கனிமப் பூச்சு)',
  'No numbing needed (custom mold or scan)': 'மயக்க மருந்து தேவையில்லை (அளவீடு மட்டும்)',
  'No numbing needed (simple dental scan or mold)': 'மயக்க மருந்து தேவையில்லை (எளிய அளவீடு)',
  'Local numbing medicine': 'உள்ளூர் மயக்க மருந்து',
  'Often no numbing needed': 'பெரும்பாலும் மயக்க மருந்து தேவையில்லை',
  'Often no numbing needed (tooth already has a root canal)': 'பெரும்பாலும் தேவையில்லை (நரம்பு ஏற்கனவே இல்லாததால்)',
  'Local numbing medicine around the gum and root': 'ஈறு மற்றும் வேரைச் சுற்றி உள்ளூர் மயக்க மருந்து',
  'Local numbing medicine (calming options available)': 'உள்ளூர் மயக்க மருந்து (அமைதிப்படுத்தும் வசதியுடன்)',
  'Targeted local numbing medicine': 'பாதிக்கப்பட்ட பகுதிக்கு உள்ளூர் மயக்க மருந்து',
  'Local numbing medicine (finishing fit needs little to no numbing)': 'உள்ளூர் மயக்க மருந்து (இறுதிப் பொருத்தத்திற்குத் தேவையில்லை)',
  'Local numbing medicine with calming sedation options': 'உள்ளூர் மயக்க மருந்து மற்றும் அமைதியூட்டல்',
  'No numbing needed (comfortable molds and try-ins)': 'மயக்க மருந்து தேவையில்லை (பல் அச்சு மட்டும்)',
  'Local numbing medicine during repair steps': 'சீரமைப்புப் படிகளில் உள்ளூர் மயக்க மருந்து',
  'No numbing needed for putting brackets on': 'கிளிப் ஒட்டுவதற்கு மயக்க மருந்து தேவையில்லை',
  'No numbing needed (digital 3D scan)': 'மயக்க மருந்து தேவையில்லை (டிஜிட்டல் ஸ்கேன்)',
  'No numbing needed': 'மயக்க மருந்து தேவையில்லை',
  'Gentle numbing gel and local numbing medicine': 'மென்மையான ஜெல் மற்றும் உள்ளூர் மயக்க மருந்து',
  'Local numbing medicine when fixing decay': 'சொத்தை சுத்தம் செய்யும்போது உள்ளூர் மயக்க மருந்து',
  'No numbing needed (protective gum barrier applied)': 'மயக்க மருந்து தேவையில்லை (ஈறு பாதுகாப்பு தடுப்புடன்)',
  'Often no numbing needed (local numbing if tooth is sensitive)': 'வழக்கமாகத் தேவையில்லை (கூச்சம் இருந்தால் உள்ளூர் மயக்க மருந்து)',
  'Light laughing gas (nitrous oxide and oxygen) through a soft nose mask': 'மூக்கு முகமூடி வழியே சிரிப்பு வாயு (நைட்ரஸ் ஆக்சைடு & ஆக்சிஜன்)',
  'Calming tablet taken by mouth plus local numbing medicine': 'அமைதியூட்டும் மாத்திரை மற்றும் உள்ளூர் மயக்க மருந்து',
  'Calming medicine through a tiny arm vein plus local numbing medicine': 'நரம்பு வழி அமைதியூட்டல் மற்றும் உள்ளூர் மயக்க மருந்து',
  'Soothing numbing gel or protective mouth paste': 'ஆற்றும் ஜெல் அல்லது பாதுகாப்பு மருந்து பேஸ்ட்',
};

/**
 * Returns strict English or Tamil comfort / numbing label without clinical jargon.
 */
export function getLocalizedAnesthesiaType(
  anesthesiaType: string | null | undefined,
  isTamil: boolean
): string {
  const value = anesthesiaType || 'Comfort care tailored to your tooth';
  if (!isTamil) return value;
  return ANESTHESIA_TYPE_TA_MAP[value] ?? 'தேவைக்கேற்ப உள்ளூர் மயக்க மருந்து / வசதி';
}
