import { ProcedureDetail } from '@dentalvis/common';

export interface BilingualItem {
  en: string;
  ta: string;
}

export interface PatientProcedureGuide {
  problemAddressed: BilingualItem;
  whyRecommended: BilingualItem[];
  comfortAndTiming: BilingualItem;
  afterTreatmentExpect: BilingualItem;
  doDuringRecovery: BilingualItem[];
  avoidDoing: BilingualItem[];
  whenToContactDentist: BilingualItem[];
  faqRecoveryAnswer: BilingualItem;
  faqPrepAnswer: BilingualItem;
}

type GuideProfile =
  | 'root-nerve'
  | 'crown-repair'
  | 'gum-care'
  | 'extraction-surgery'
  | 'implant-bone'
  | 'removable-denture'
  | 'orthodontic'
  | 'preventive-kids'
  | 'smile-whitening'
  | 'emergency-trauma'
  | 'sedation-care'
  | 'ulcer-care';

const PROFILE_CONTENT: Record<GuideProfile, PatientProcedureGuide> = {
  'root-nerve': {
    problemAddressed: {
      en: 'Deep tooth decay, cracks, or old leaks that reach the soft living nerve inside a tooth and cause pain or infection.',
      ta: 'ஆழமான பல் சொத்தை, விரிசல் அல்லது பழைய அடைப்பின் கசிவு காரணமாக பல்லின் உள்ளே உள்ள மென்மையான நரம்பில் ஏற்படும் வலி மற்றும் தொற்று.',
    },
    whyRecommended: [
      {
        en: 'Lingering ache or sharp discomfort when drinking hot tea or biting down on a tooth.',
        ta: 'சூடான உணவு உண்ணும்போது அல்லது கடிக்கும்போது நீண்ட நேரம் நீடிக்கும் பல் வலி.',
      },
      {
        en: 'A deep cavity, crack, or bump has reached the inner nerve space inside the tooth.',
        ta: 'ஆழமான சொத்தை அல்லது விரிசல் பல்லின் உட்புற நரம்புப் பகுதியை எட்டிய நிலை.',
      },
      {
        en: 'Swelling near the tooth root or a desire to save your natural tooth rather than pull it.',
        ta: 'வேர் அருகே வீக்கம் இருந்தால், இயற்கைப் பல்லைப் பிடுங்காமல் காப்பாற்றுவதற்காக.',
      },
    ],
    comfortAndTiming: {
      en: 'Dentists use local numbing medicine so you typically feel only gentle pushing rather than sharp pain, though comfort varies by person. Visits often last around 45 to 90 minutes depending on the tooth.',
      ta: 'சிகிச்சையின்போது வலி தெரியாமல் இருக்க உள்ளூர் மயக்க மருந்து இடப்படும்; அதனால் லேசான அழுத்தம் மட்டுமே உணரப்படும் (நபருக்கு நபர் மாறுபடும்). பல்லைப் பொறுத்து 45 முதல் 90 நிமிடங்கள் வரை ஆகலாம்.',
    },
    afterTreatmentExpect: {
      en: 'The area may stay numb for a couple of hours, and mild chewing tenderness is common for a few days while the tooth settles. Many back teeth need a tooth cap (crown) afterward so they do not crack.',
      ta: 'சிகிச்சைக்குப் பின் சில மணி நேரம் மரமரப்பாகவும், ஓரிரு நாட்கள் மெல்லும்போது லேசான மென்மையாகவும் இருக்கலாம். பின் பற்கள் உடையாமல் இருக்கப் பல் தொப்பி தேவைப்படலாம்.',
    },
    doDuringRecovery: [
      {
        en: 'Wait until all lip and tongue numbness completely wears off before eating or drinking hot liquids.',
        ta: 'உதடு மற்றும் நாக்கின் மரமரப்பு முழுமையாகக் குறையும் வரை சாப்பிடுவதையோ சூடான பானம் குடிப்பதையோ தவிர்க்கவும்.',
      },
      {
        en: 'Chew gently on the opposite side until your final tooth cap or permanent filling is placed.',
        ta: 'நிரந்தரப் பல் தொப்பி அல்லது அடைப்பு போடும் வரை மறுபக்கத்தில் மென்மையாக மெல்லவும்.',
      },
      {
        en: 'Keep brushing and flossing gently around neighboring teeth to keep the area clean.',
        ta: 'சுற்றியுள்ள பற்களை மென்மையாகத் துலக்கி வாயைச் சுத்தமாக வைத்திருங்கள்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Do not crunch hard nuts, ice, or sticky candy on the treated tooth before its final restoration is complete.',
        ta: 'நிரந்தரப் பாதுகாப்பு போடும் முன் கடினமான கொட்டைகள், ஐஸ் அல்லது ஒட்டும் உணவுகளை அந்தப் பல்லால் கடிக்க வேண்டாம்.',
      },
      {
        en: 'Do not skip follow-up visits if a temporary filling was placed—temporary seals wear down over time.',
        ta: 'தற்காலிக அடைப்பு வைக்கப்பட்டிருந்தால் அடுத்த வருகையைத் தவறவிடாதீர்கள்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Pain or swelling gets worse after 2 to 3 days instead of slowly improving.',
        ta: '2 முதல் 3 நாட்களுக்குப் பின்பும் வலி அல்லது வீக்கம் குறையாமல் அதிகரித்தால்.',
      },
      {
        en: 'You notice a fever, new gum bump, or the temporary filling comes loose.',
        ta: 'காய்ச்சல், ஈறு வீக்கம் அல்லது தற்காலிக அடைப்பு கழன்று வந்தால்.',
      },
      {
        en: 'Your bite feels uneven or hits that tooth too hard once numbness fades.',
        ta: 'மரமரப்பு குறைந்த பின் கடிக்கும்போது அந்தப் பல் மட்டும் அதிகமாக இடிப்பது போலத் தெரிந்தால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Most people return to everyday routines the same or next day, with mild tooth tenderness easing over a few days. Healing pace varies from person to person.',
      ta: 'பெரும்பாலானோர் மறுநாளே வழக்கமான பணிகளுக்குத் திரும்புவார்கள்; லேசான மென்மை உணர்வு சில நாட்களில் குறையும் (நபருக்கு நபர் மாறுபடும்).',
    },
    faqPrepAnswer: {
      en: 'Eat a light meal beforehand unless told otherwise, brush your teeth normally, take your regular prescribed medicines unless advised differently, and share any tooth sensitivities with your dentist.',
      ta: 'வேறு அறிவுறுத்தல் இல்லாவிட்டால் லேசான உணவு உட்கொண்டு, வழக்கம்போலப் பல் துலக்கிச் செல்லுங்கள். உங்கள் சந்தேகங்களை மருத்துவரிடம் கேளுங்கள்.',
    },
  },
  'crown-repair': {
    problemAddressed: {
      en: 'Tooth decay (cavities), small chips, cracked tooth corners, worn biting surfaces, or large older fillings that weaken a tooth.',
      ta: 'பல் சொத்தை, சிறிய உடைப்புகள், விரிசல்கள், தேய்மானம் மற்றும் வலுவிழந்த பழைய அடைப்புகள்.',
    },
    whyRecommended: [
      {
        en: 'Fixing a cavity early before decay spreads deeper toward the nerve.',
        ta: 'சொத்தை நரம்பு வரை பரவுவதற்கு முன்பே ஆரம்ப நிலையில் சரிசெய்ய.',
      },
      {
        en: 'Strengthening a cracked, broken, or root-canal-treated tooth so it can handle everyday chewing.',
        ta: 'விரிசல் விழுந்த அல்லது வேர் சிகிச்சை செய்த பல் மீண்டும் உறுதியாக மெல்ல உதவ.',
      },
      {
        en: 'Smoothing rough chipped edges or matching the shade and shape of nearby teeth.',
        ta: 'உடைந்த கூர்மையான விளிம்புகளைச் சீராக்கிப் பற்களின் இயற்கை வடிவத்தை மீட்டெடுக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Small surface repairs sometimes need no numbing medicine, while deeper cavities or crown shaping use local numbing medicine to help keep you comfortable. Timing depends on the size of the repair and whether a lab visit is needed.',
      ta: 'மேற்பரப்புப் பழுதுகளுக்குச் சில சமயம் ஊசி தேவையில்லை; ஆழமான சொத்தை அல்லது பல் தொப்பிக்கு மயக்க மருந்து தரப்படும். சிகிச்சையின் அளவைப் பொறுத்து நேரம் மாறுபடும்.',
    },
    afterTreatmentExpect: {
      en: 'Once numbing wears off, the tooth may feel mildly sensitive to cold air or biting for a few days while it adjusts. If you have a temporary cap, treat it gently until the permanent one is placed.',
      ta: 'மரமரப்பு குறைந்த பின் சில நாட்களுக்குக் குளிர்ச்சிக்கு லேசான கூச்சம் தெரியலாம். தற்காலிகத் தொப்பி போட்டிருந்தால் நிரந்தரத் தொப்பி வரும் வரை கவனமாக இருக்கவும்.',
    },
    doDuringRecovery: [
      {
        en: 'Wait for numbing medicine to wear off completely before chewing solid foods.',
        ta: 'மயக்க மருந்து முழுமையாகக் குறையும் வரை திட உணவுகளை மெல்லுவதைத் தவிர்க்கவும்.',
      },
      {
        en: 'Brush twice daily and floss carefully—slide floss out sideways if you have a temporary cap.',
        ta: 'தினமும் இருமுறை பல் துலக்கி, கவனமாக ஃப்ளாஸ் செய்யவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Avoid chewing ice, hard boiled sweets, or biting fingernails with repaired front edges.',
        ta: 'ஐஸ், கடினமான மிட்டாய்கள் அல்லது நகங்களைப் பற்களால் கடிப்பதைத் தவிர்க்கவும்.',
      },
      {
        en: 'Avoid sticky chewing gum or caramel on temporary crowns.',
        ta: 'தற்காலிகப் பல் தொப்பி உள்ள இடத்தில் ஒட்டும் மிட்டாய்களை மெல்ல வேண்டாம்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Your bite still feels high or sore when tapping your teeth together after numbness fades.',
        ta: 'கடிக்கும்போது அந்தப் பல் மட்டும் உயரமாக இடிப்பது போல இருந்தால்.',
      },
      {
        en: 'Cold or chewing sensitivity keeps getting stronger instead of calming down after a week.',
        ta: 'ஒரு வாரத்திற்குப் பின்னரும் கூச்சம் அல்லது வலி குறையாமல் அதிகரித்தால்.',
      },
      {
        en: 'A temporary cap or filling chips, feels loose, or falls off.',
        ta: 'தற்காலிகத் தொப்பி அல்லது அடைப்பு ஆடினாலோ கழன்று விழுந்தாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Most people return to normal meals once numbing fades (within a few hours), though biting feel and mild sensitivity can take a few days to settle.',
      ta: 'மரமரப்பு குறைந்த சில மணி நேரங்களிலேயே வழக்கமான உணவுகளை உண்ணலாம்; லேசான கூச்சம் ஓரிரு நாட்களில் சரியாகும்.',
    },
    faqPrepAnswer: {
      en: 'Brush normally before coming in, eat a light snack if numbing will be used, and tell your dentist if a specific tooth feels sensitive to cold or sweets.',
      ta: 'வழக்கம்போலப் பல் துலக்கி, லேசான உணவு சாப்பிட்டு வாருங்கள். எந்தப் பல்லில் கூச்சம் உள்ளது என்பதை மருத்துவரிடம் கூறுங்கள்.',
    },
  },
  'gum-care': {
    problemAddressed: {
      en: 'Swollen, red, or bleeding gums, hardened plaque buildup (tartar) below the gumline, receding gums exposing tooth roots, or deep gum pockets.',
      ta: 'வீங்கிய அல்லது இரத்தம் வடியும் ஈறுகள், ஈறுக்கு அடியில் படிந்த கடினக் காரை மற்றும் ஈறு இறங்குவதால் ஏற்படும் வேர் வெளிப்பாடு.',
    },
    whyRecommended: [
      {
        en: 'Gums bleed when brushing, look puffy, or feel tender around the base of teeth.',
        ta: 'பல் துலக்கும்போது ஈறுகளில் இரத்தம் வருதல் அல்லது ஈறுகள் வீங்கி சிவந்திருத்தல்.',
      },
      {
        en: 'Hardened tartar has built up below the gumline where a normal toothbrush cannot reach.',
        ta: 'சாதாரண பிரஷ் எட்டாத ஈறுகளுக்கு அடியில் கடினமான காரை படிந்துள்ள நிலை.',
      },
      {
        en: 'Receding gums have uncovered tooth roots, causing cold sensitivity or uneven gum edges.',
        ta: 'ஈறு இறங்கியதால் பல் வேர் வெளிப்பட்டுக் குளிர் கூச்சம் ஏற்படுதல்.',
      },
    ],
    comfortAndTiming: {
      en: 'Dentists use numbing gel or local numbing medicine so your gums stay comfortable during deep cleanings or gum reshaping. Appointment length varies by how many areas of the mouth need care.',
      ta: 'ஈறுகளுக்கு உறுத்தல் இல்லாமல் இருக்க மரத்துப்போகும் ஜெல் அல்லது மயக்க மருந்து பயன்படுத்தப்படும். சிகிச்சை பெறும் பகுதிகளின் எண்ணிக்கைக்கு ஏற்ப நேரம் மாறுபடும்.',
    },
    afterTreatmentExpect: {
      en: 'Gums can feel slightly sore, tender, or mildly puffy for a few days, and teeth may briefly notice cold drinks while gums tighten and heal around the roots.',
      ta: 'சிகிச்சைக்குப் பின் சில நாட்களுக்கு ஈறுகளில் லேசான மென்மையும் குளிர்ந்த நீருக்குக் கூச்சமும் இருக்கலாம்; ஈறுகள் ஆறும்போது இவை குறையும்.',
    },
    doDuringRecovery: [
      {
        en: 'Use warm salt-water rinses or any gentle mouth rinse recommended by your dentist.',
        ta: 'மருத்துவர் பரிந்துரைத்தால் வெதுவெதுப்பான உப்பு நீரில் மென்மையாக வாய் கொப்பளிக்கவும்.',
      },
      {
        en: 'Switch temporarily to soft foods and use an extra-soft toothbrush as advised.',
        ta: 'சில நாட்கள் மென்மையான உணவுகளையும் மிகவும் மென்மையான பிரஷையும் பயன்படுத்தவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Avoid spicy, very crunchy foods, or scrubbing healing gum grafts/stitches directly with a stiff brush.',
        ta: 'காரமான, கடினமான உணவுகளையும் தையல் போட்ட ஈறு மீது கடினமாகத் தேய்ப்பதையும் தவிர்க்கவும்.',
      },
      {
        en: 'Avoid smoking or tobacco, which slows down gum healing significantly.',
        ta: 'புகைபிடித்தலைத் தவிர்ப்பது ஈறுகள் விரைவாகக் குணமாக உதவும்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Bleeding continues heavily after applying gentle clean gauze pressure.',
        ta: 'சுத்தமான பஞ்சு வைத்து அழுத்திய பின்னும் இரத்தக் கசிவு நிற்காமல் தொடர்ந்தால்.',
      },
      {
        en: 'Swelling worsens after day three or you notice fever or bad-tasting drainage.',
        ta: 'மூன்றாம் நாளுக்குப் பிறகும் வீக்கம் அதிகரித்தாலோ காய்ச்சல் ஏற்பட்டாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Deep cleanings typically settle within a few days, while surgical gum grafts or flap healing take one to two weeks of gentle eating. Exact timelines vary between individuals.',
      ta: 'ஆழமான சுத்தம் ஓரிரு நாட்களில் சரியாகும்; ஈறு ஒட்டு அல்லது மடல் சிகிச்சைக்கு 1–2 வாரங்கள் மென்மையான பராமரிப்பு தேவைப்படலாம்.',
    },
    faqPrepAnswer: {
      en: 'Share any blood-thinning medications or medical conditions (such as diabetes) with your dental team before the visit so they can plan safe gum care.',
      ta: 'ரத்தத்தை மெலிதாக்கும் மருந்துகள் அல்லது சர்க்கரை நோய் இருந்தால் சிகிச்சைக்கு முன்பே மருத்துவரிடம் தெரிவிக்கவும்.',
    },
  },
  'extraction-surgery': {
    problemAddressed: {
      en: 'Severely broken, deeply infected, or trapped wisdom teeth, painful gum infections with pus, or areas needing bone protection after a tooth comes out.',
      ta: 'காப்பாற்ற முடியாத சொத்தைப் பற்கள், சிக்கிய ஞானப்பற்கள், சீழ் கட்டித் தொற்று மற்றும் பல் எடுத்த பின் எலும்புப் பாதுகாப்பு.',
    },
    whyRecommended: [
      {
        en: 'Removing a tooth that is too broken or decayed to rebuild safely, or trapped under the gums.',
        ta: 'பழுது பார்க்க முடியாத பல்லையோ ஈறுக்குள் சிக்கிய ஞானப்பல்லையோ பாதுகாப்பாக அகற்ற.',
      },
      {
        en: 'Draining trapped infection swelling quickly before it spreads further.',
        ta: 'சீழ் மற்றும் வீக்கம் முகத்திற்குள் பரவுவதற்கு முன்பே விரைவாக வெளியேற்ற.',
      },
      {
        en: 'Preserving jawbone height right after tooth removal if you may want an implant later.',
        ta: 'எதிர்கால இம்ப்ளான்ட் சிகிச்சைக்காகப் பல் எடுத்த இடத்தில் எலும்பைப் பாதுகாக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Local numbing medicine (plus optional calming sedation for surgical visits) keeps the area numb so you feel firm pressure rather than sharp pain. Experiences and surgery times vary by tooth shape and position.',
      ta: 'முழுமையான உள்ளூர் மயக்க மருந்து (மற்றும் தேவைப்பட்டால் அமைதியூட்டல்) தரப்படுவதால் வலி தெரியாது; லேசான அழுத்தம் மட்டுமே உணரப்படும். பல்லின் அமைப்பைப் பொறுத்து நேரம் மாறுபடும்.',
    },
    afterTreatmentExpect: {
      en: 'Biting gently on clean gauze helps stop oozing and forms a natural protective blood clot inside the socket. Mild cheek swelling and jaw stiffness often peak around days 2 to 3 before fading.',
      ta: 'பல் எடுத்த இடத்தில் பஞ்சை கடித்துக் கொள்வது இரத்த உறைவு ஏற்பட உதவும். கன்னத்தில் லேசான வீக்கம் 2–3 நாட்களில் அதிகமாக இருந்து பின்னர் தானாகக் குறையும்.',
    },
    doDuringRecovery: [
      {
        en: 'Rest with your head slightly propped up on the first day and use a wrapped cold pack on your cheek in short intervals.',
        ta: 'முதல் நாள் தலையைச் சற்று உயர்த்தி ஓய்வெடுத்து, வெளிப்புற கன்னத்தில் ஐஸ் ஒத்தடம் கொடுக்கவும்.',
      },
      {
        en: 'Eat cool, soft foods like yogurt, mashed vegetables, curd rice, or lukewarm soup.',
        ta: 'தயிர், கூழ், மசித்த காய்கறிகள் போன்ற குளிர்ந்த மற்றும் மென்மையான உணவுகளை உண்ணவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Do NOT drink through straws, spit forcefully, or rinse hard for the first 24–48 hours—suction can pull out the healing blood clot (dry socket).',
        ta: 'முதல் 24–48 மணி நேரத்தில் உறிஞ்சு குழல் (Straw) பயன்படுத்தவோ, வேகமாகத் துப்பவோ கூடாது—இது ஆறும் இரத்த உறைவை நீக்கி வலியை உண்டாக்கும்.',
      },
      {
        en: 'Avoid hot drinks, alcohol, smoking, or strenuous heavy exercise for the first few days.',
        ta: 'சூடான பானங்கள், புகைபிடித்தல் மற்றும் கடினமான உடற்பயிற்சிகளைச் சில நாட்கள் தவிர்க்கவும்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Throbbing pain suddenly worsens 3 to 5 days after the extraction (possible dry socket).',
        ta: 'பல் எடுத்த 3–5 நாட்களுக்குப் பின் திடீரெனக் கடுமையான வலி மீண்டும் வந்தால்.',
      },
      {
        en: 'Heavy bright-red bleeding keeps soaking through gauze after pressing firmly for 30 minutes.',
        ta: 'அரை மணி நேரம் பஞ்சு கடித்த பின்னரும் அதிக இரத்தக் கசிவு நிற்காவிட்டால்.',
      },
      {
        en: 'You develop a high fever, worsening cheek swelling, or trouble opening your jaw or swallowing.',
        ta: 'அதிக காய்ச்சல், குறையாத முக வீக்கம் அல்லது வாய் திறக்க/விழுங்கச் சிரமம் இருந்தால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Most people feel noticeably better within 3 to 7 days as gum tissue closes, though deeper bone healing continues quietly over weeks and varies per person.',
      ta: 'பெரும்பாலானோர் 3 முதல் 7 நாட்களில் நன்றாகத் தேறிவிடுவார்கள்; உட்புற எலும்பு முழுமையாக ஆறச் சில வாரங்கள் ஆகலாம்.',
    },
    faqPrepAnswer: {
      en: 'Tell your dentist all medicines you take (especially blood thinners) and allergies beforehand, wear comfortable clothing, and arrange a ride home if receiving calming sedation.',
      ta: 'நீங்கள் எடுக்கும் மருந்துகள் (குறிப்பாக ரத்த மெலிப்பு மாத்திரைகள்) மற்றும் அலர்ஜிகளை முன்பே தெரிவிக்கவும்; அமைதியூட்டல் எடுத்தால் துணைக்கு ஒருவரை அழைத்து வாருங்கள்.',
    },
  },
  'implant-bone': {
    problemAddressed: {
      en: 'One or more lost teeth, shrunken jawbone ridges, or shallow upper jawbone below the sinus that needs support before placing dental implants.',
      ta: 'இழந்த ஒன்று அல்லது பல பற்கள், சுருங்கிய தாடை எலும்பு மற்றும் இம்ப்ளான்ட் வைக்கப் போதிய எலும்பு உயரமின்மை.',
    },
    whyRecommended: [
      {
        en: 'Replacing lost teeth firmly in the jawbone so adjacent healthy teeth do not need to be filed down.',
        ta: 'அருகிலுள்ள நல்ல பற்களைத் தேய்க்காமல், இழந்த பல்லிற்கு உறுதியான நிரந்தர மாற்றுப் பல் அமைக்க.',
      },
      {
        en: 'Replacing slipping full dentures with stable fixed teeth anchored onto implants.',
        ta: 'நழுவும் பற்செட்டிற்குப் பதிலாக நிலையாகப் பொருந்தும் இம்ப்ளான்ட் பற்களைப் பெற.',
      },
      {
        en: 'Adding bone support where the jawbone thinned after past extractions or sinus expansion.',
        ta: 'பல் இழந்ததால் மெலிந்த தாடை எலும்பை வலுப்படுத்தி இம்ப்ளான்ட்டிற்குத் தயார் செய்ய.',
      },
    ],
    comfortAndTiming: {
      en: 'Placing implants or bone grafts uses thorough local numbing medicine (with calming options if desired) so you should feel gentle vibration or pressure rather than sharp pain. Final teeth are attached only after bone joins steadily over several months.',
      ta: 'மயக்க மருந்து மற்றும் தேவைக்கேற்ப அமைதியூட்டல் மூலம் வலி தெரியாதபடி இம்ப்ளான்ட் வைக்கப்படும். எலும்பு அதனுடன் நன்றாக இணையச் சில மாதங்கள் ஆன பிறகே நிரந்தரப் பல் பொருத்தப்படும்.',
    },
    afterTreatmentExpect: {
      en: 'Mild gum soreness, bruising, or swelling for several days is normal while stitches settle. Your dentist tracks bone healing carefully with checkups or X-rays before attaching final teeth.',
      ta: 'சில நாட்களுக்கு ஈறு மென்மையாகவோ லேசான வீக்கமாகவோ இருக்கலாம். எலும்பு நன்றாகக் கூடியதை மருத்துவர் பரிசோதித்த பின் நிரந்தரப் பற்கள் பொருத்தப்படும்.',
    },
    doDuringRecovery: [
      {
        en: 'Stick to soft foods and chew away from the surgical area while gums and stitches heal.',
        ta: 'தையல் மற்றும் ஈறு ஆறும் வரை மென்மையான உணவுகளை மட்டுமே உண்ணவும்.',
      },
      {
        en: 'If you had a sinus lift, sneeze with your mouth open and follow all prescribed nasal care instructions.',
        ta: 'சைனஸ் எலும்பு ஏற்றம் செய்திருந்தால் வாயை மூடாமல் தும்மவும்; மருத்துவர் தரும் மூக்குப் பராமரிப்பு முறைகளைப் பின்பற்றவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Do NOT blow your nose forcefully after a sinus lift or smoke/vape—smoking reduces bone healing and implant success.',
        ta: 'சைனஸ் சிகிச்சைக்குப் பின் வேகமாக மூக்கு சிந்தாதீர்கள்; புகைபிடித்தல் எலும்பு இணைப்பைப் பாதிக்கும் என்பதால் தவிர்க்கவும்.',
      },
      {
        en: 'Avoid biting hard crunchy foods on temporary teeth or healing implant caps.',
        ta: 'தற்காலிகப் பற்கள் மீது கடினமான உணவுகளைக் கடிக்க வேண்டாம்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'An implant post, healing cap, or temporary bridge feels wiggly or loose.',
        ta: 'இம்ப்ளான்ட் திருகு அல்லது தற்காலிகப் பல் ஆடுவது போலத் தெரிந்தால்.',
      },
      {
        en: 'Swelling, sinus pressure, numbness, or pain worsens several days after surgery.',
        ta: 'சில நாட்களுக்குப் பின் வீக்கம், வலி அல்லது மரமரப்பு அதிகரித்தால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Gum comfort typically settles in a week or two, while full bone bonding around an implant takes a few months before placing final chewing teeth. Exact healing varies between patients.',
      ta: 'ஈறுகள் 1–2 வாரங்களில் ஆறிவிடும்; ஆனால் இம்ப்ளான்ட் எலும்போடு முழுமையாக இணையச் சில மாதங்கள் ஆகலாம்.',
    },
    faqPrepAnswer: {
      en: 'Share your health history, diabetes control, medications, and smoking status—your dentist often takes a 3D X-ray scan to measure exact bone width and safe nerve paths.',
      ta: 'உங்கள் மருத்துவ வரலாறு மற்றும் மருந்து விவரங்களைப் பகிரவும்; பாதுகாப்பான இடத்தை அளவிட 3D ஸ்கேன் தேவைப்படலாம்.',
    },
  },
  'removable-denture': {
    problemAddressed: {
      en: 'Missing multiple teeth, a full arch of missing teeth, or heavily worn-down biting teeth across both jaws making chewing and speaking hard.',
      ta: 'பல பற்கள் அல்லது அனைத்துப் பற்களும் இல்லாத நிலை, மற்றும் அதிக தேய்மானத்தால் உணவை மெல்லுவதில் சிரமம்.',
    },
    whyRecommended: [
      {
        en: 'Replacing missing teeth gently without surgery when implants are not preferred or suitable.',
        ta: 'அறுவை சிகிச்சை இன்றி இழந்த பற்களுக்குப் பதிலாகச் செயற்கைப் பல் வரிசை அமைக்க.',
      },
      {
        en: 'Supporting cheek fullness, clear pronunciation, and comfortable everyday chewing.',
        ta: 'கன்னத்தின் வடிவத்தைப் பாதுகாத்துத் தெளிவாகப் பேசவும் நன்றாக மெல்லவும் உதவ.',
      },
      {
        en: 'Rebuilding worn biting height evenly across upper and lower teeth.',
        ta: 'தேய்ந்த பற்களின் உயரத்தைச் சீராக்கித் தாடை வலியைக் குறைக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Taking molds for removable dentures needs no injections at all. New dentures often require 1 or 2 short adjustment visits so tiny pressure spots on gums are smoothed comfortably.',
      ta: 'பற்செட்டு அளவெடுப்பதற்கு ஊசி எதுவும் தேவையில்லை. புதிய பற்செட்டு ஈறுகளில் எங்காவது அழுத்தினால் 1–2 சிறிய சரிசெய்தல் வருகைகளில் எளிதாகச் சீராக்கப்படும்.',
    },
    afterTreatmentExpect: {
      en: 'New appliances feel full in your mouth at first, and speaking clearly or chewing both sides at once takes a week or two of practice.',
      ta: 'புதிய பற்செட்டு ஆரம்பத்தில் வாயில் பெரிதாகத் தோன்றலாம்; பேசவும் சாப்பிடவும் பழக ஓரிரு வாரங்கள் ஆகும்.',
    },
    doDuringRecovery: [
      {
        en: 'Start with small bites of soft food and chew slowly on both sides equally to keep dentures balanced.',
        ta: 'சிறிய துண்டுகளாக மென்மையான உணவுகளை இரு பக்கமும் சமமாக வைத்து மெல்லப் பழகுங்கள்.',
      },
      {
        en: 'Take removable dentures out before sleeping, brush them gently with mild soap/cleanser, and soak overnight.',
        ta: 'இரவு தூங்குவதற்கு முன் பற்செட்டைக் கழற்றிச் சுத்தம் செய்து நீரில் ஊறவைத்து ஈறுகளுக்கு ஓய்வு தாருங்கள்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Do NOT bend clasps or file sore denture spots yourself at home—always let your dentist polish tight areas.',
        ta: 'பற்செட்டு அழுத்தினால் வீட்டிலேயே தேய்க்கவோ வளைக்கவோ வேண்டாம்; மருத்துவரிடம் காட்டிச் சரிசெய்யவும்.',
      },
      {
        en: 'Never soak dentures in boiling or hot water, which warps their custom fit.',
        ta: 'கொதிக்கும் அல்லது சூடான நீரில் பற்செட்டை ஊறவைக்காதீர்கள்; அது வடிவத்தை மாற்றிவிடும்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'A denture creates a sharp sore spot or mouth ulcer on your gums that does not settle.',
        ta: 'பற்செட்டு உராய்வால் ஈறுகளில் புண் அல்லது தொடர்ந்து வலி ஏற்பட்டால்.',
      },
      {
        en: 'Your denture feels loose, rocks while chewing, or cracks.',
        ta: 'பற்செட்டு மிகவும் தளர்ந்து ஆடினாலோ விரிசல் ஏற்பட்டாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Adjusting to removable dentures usually takes 2 to 4 weeks as your cheeks and tongue learn to steady them naturally.',
      ta: 'உதடு, கன்னம் மற்றும் நாக்குப் பழகிச் சௌகரியமாக உணர 2 முதல் 4 வாரங்கள் ஆகலாம்.',
    },
    faqPrepAnswer: {
      en: 'Bring any older dentures you have used in the past and tell your dentist what felt comfortable or tricky about them.',
      ta: 'பழைய பற்செட்டு ஏதேனும் இருந்தால் அதைக் கொண்டு வந்து, அதில் இருந்த சௌகரியம் அல்லது சிரமங்களைத் தெரிவிக்கவும்.',
    },
  },
  orthodontic: {
    problemAddressed: {
      en: 'Crowded, overlapping, crooked, or spaced teeth, uneven bites (overbite/underbite/crossbite), or narrow upper jaws in growing children.',
      ta: 'வரிசை தவறிய, நெருக்கமான அல்லது இடைவெளியுள்ள பற்கள், தவறான கடி அமைப்பு மற்றும் குறுகிய மேல் தாடை.',
    },
    whyRecommended: [
      {
        en: 'Straightening crowded teeth so they are much easier to brush and floss cleanly.',
        ta: 'நெருக்கமான பற்களை நேராக்கிச் சுத்தம் செய்வதை எளிதாக்க.',
      },
      {
        en: 'Guiding how upper and lower teeth meet comfortably when chewing and smiling.',
        ta: 'மேல் மற்றும் கீழ் பற்கள் சமமாகக் கடிக்கும்படி அமைப்பைச் சீராக்க.',
      },
      {
        en: 'Keeping teeth neatly aligned long-term after braces or aligners finish.',
        ta: 'சிகிச்சை முடிந்த பின் பற்கள் மீண்டும் நகராமல் நிலையாகப் பாதுகாக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Placing braces, clear aligners, or retainers does not need numbing shots. Mild tightness or tooth tenderness for 2 to 4 days after starting or switching trays/wires is normal as teeth gently move. Total treatment months vary per smile.',
      ta: 'கிளிப், அலைனர் அல்லது ரீடெய்னர் போடுவதற்கு ஊசி தேவையில்லை. கம்பி மாற்றும்போது அல்லது புதிய தட்டு அணியும்போது 2–4 நாட்களுக்குப் பற்களில் லேசான இறுக்கம் இருப்பது இயல்பு.',
    },
    afterTreatmentExpect: {
      en: 'Inside of lips or cheeks may rub slightly for the first week—orthodontic soft wax helps cushion brackets while your mouth adapts.',
      ta: 'முதல் ஒரு வாரம் உதட்டின் உள்புறம் லேசாக உராயலாம்; இதற்கு மருத்துவர் தரும் மென்மையான மெழுகு (Wax) உதவும்.',
    },
    doDuringRecovery: [
      {
        en: 'Brush carefully around every bracket or clean clear trays daily with cool water and a soft brush.',
        ta: 'பிராக்கெட்டுகளைச் சுற்றிச் சுத்தமாகப் பல் துலக்குங்கள்; அலைனர்களைக் குளிர்ந்த நீரில் சுத்தம் செய்யுங்கள்.',
      },
      {
        en: 'Wear clear aligners, elastics, or retainers strictly for the hours your dentist recommends.',
        ta: 'அலைனர்கள் மற்றும் ரீடெய்னர்களை மருத்துவர் கூறிய நேர அளவிற்குத் தவறாமல் அணியுங்கள்.',
      },
    ],
    avoidDoing: [
      {
        en: 'With fixed braces, avoid hard nuts, popcorn kernels, ice, whole crisp apples, and sticky caramel that break brackets.',
        ta: 'கிளிப் போட்டிருக்கும்போது கடினமான கொட்டைகள், பாப்கார்ன், ஐஸ் மற்றும் ஒட்டும் மிட்டாய்களைத் தவிர்க்கவும்.',
      },
      {
        en: 'Never drink hot beverages with clear plastic aligners or retainers in your mouth.',
        ta: 'அலைனர் அல்லது ரீடெய்னர் அணிந்திருக்கும்போது சூடான பானங்கள் குடிக்க வேண்டாம்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'A wire pokes your cheek painfully, a bracket comes loose, or an aligner/retainer cracks or gets lost.',
        ta: 'கம்பி கன்னத்தில் குத்தினாலோ, பிராக்கெட் கழன்றாலோ அல்லது தட்டு உடைந்தாலோ.',
      },
      {
        en: 'Mouth sores fail to heal or swelling develops around the gums.',
        ta: 'வாய் புண் ஆறாமல் நீடித்தாலோ ஈறுகளில் வீக்கம் ஏற்பட்டாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Tenderness after adjustments normally eases within 2 to 4 days; orthodontic alignment happens gradually over months, and retainers maintain the result.',
      ta: 'சரிசெய்தலுக்குப் பின் ஏற்படும் லேசான இறுக்கம் 2–4 நாட்களில் சரியாகிவிடும்; பற்கள் படிப்படியாகச் சீரமையும்.',
    },
    faqPrepAnswer: {
      en: 'Have a clean checkup beforehand so cavities and gum inflammation are settled before teeth begin moving.',
      ta: 'பற்களை நகர்த்தத் தொடங்கும் முன்பு சொத்தை மற்றும் ஈறுப் பிரச்சனைகள் ஏதேனும் இருந்தால் சரிசெய்து கொள்ள வேண்டும்.',
    },
  },
  'preventive-kids': {
    problemAddressed: {
      en: 'Preventing cavities, calming mild sensitivity, shielding baby teeth from deep decay, and holding space cleanly for incoming adult teeth.',
      ta: 'பல் சொத்தையைத் தடுத்தல், பல் கூச்சத்தைக் குறைத்தல் மற்றும் குழந்தைகளின் பால் பற்களைப் பாதுகாத்து நிரந்தரப் பல்லிற்கு வழி அமைத்தல்.',
    },
    whyRecommended: [
      {
        en: 'Keeping healthy teeth cavity-free with smooth protective shields and mineral treatments.',
        ta: 'பாதுகாப்புப் பூச்சு மற்றும் ஃப்ளூரைடு மூலம் பற்களில் சொத்தை வராமல் தடுக்க.',
      },
      {
        en: 'Relieving sleep-disrupting jaw clenching or protecting teeth during contact sports.',
        ta: 'இரவுப் பற்கடிப்பு அல்லது விளையாட்டுக் காயங்களிலிருந்து பற்களைக் காக்க.',
      },
      {
        en: 'Saving baby teeth or preserving empty spots cleanly so adult teeth grow in straight.',
        ta: 'பால் பற்களைப் பாதுகாத்து நிரந்தரப் பற்கள் சரியான வரிசையில் முளைக்க உதவ.',
      },
    ],
    comfortAndTiming: {
      en: 'Most preventive visits and child spacers use zero needles. When treating deep decay in a baby tooth, child-friendly numbing gel and gentle local numbing keep your child comfortable.',
      ta: 'பெரும்பாலான தடுப்புப் பராமரிப்புகளுக்கு ஊசி தேவையில்லை. ஆழமான சொத்தைக்குக் குழந்தைகளுக்கு ஏற்ற மென்மையான ஜெல் மற்றும் மயக்க மருந்து தரப்படும்.',
    },
    afterTreatmentExpect: {
      en: 'After sealants or fluoride varnish, teeth may feel slightly waxy or slippery for a few hours; after baby-tooth caps, the bite adjusts quickly within a day or two.',
      ta: 'பூச்சிற்குப் பிறகு பற்கள் சில மணி நேரம் வழுவழுப்பாகத் தெரியலாம்; குழந்தைத் தொப்பி ஓரிரு நாட்களில் பழகிவிடும்.',
    },
    doDuringRecovery: [
      {
        en: 'Follow any short eating or brushing pause requested after fluoride varnish (often avoiding hot/crunchy foods for a few hours).',
        ta: 'ஃப்ளூரைடு பூசிய பிறகு மருத்துவர் கூறும் சில மணி நேரத்திற்குச் சூடான/கடின உணவுகளைத் தவிர்க்கவும்.',
      },
      {
        en: 'Help young children brush cleanly around spacers or stainless steel caps twice a day.',
        ta: 'குழந்தைகள் சாதனம் அல்லது தொப்பியைச் சுற்றித் தினமும் இருமுறை சுத்தமாகப் பல் துலக்க உதவுங்கள்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Avoid sticky toffee, gummy candies, or chewing pens on pediatric caps, sealants, or space maintainers.',
        ta: 'ஒட்டும் சாக்லேட் மற்றும் கடினப் பொருட்களைக் கடிப்பதைத் தவிர்க்கவும்.',
      },
      {
        en: 'Avoid letting kids chew their lip or cheek while numbness wears off after a cavity or pulpotomy visit.',
        ta: 'மயக்க மருந்து குறையும் வரை குழந்தைகள் உதடு அல்லது கன்னத்தைக் கடிக்காமல் பார்த்துக் கொள்ளுங்கள்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'A child’s space maintainer bends, comes loose, or the adult tooth starts erupting underneath it.',
        ta: 'இடைவெளி சாதனம் தளர்ந்தாலோ அல்லது கீழே இருந்து நிரந்தரப் பல் தெரிய ஆரம்பித்தாலோ.',
      },
      {
        en: 'Night guards or sports guards rub gums painfully or stop fitting cleanly.',
        ta: 'பல் பாதுகாப்பு அட்டை ஈறுகளில் உராய்ந்து வலியை ஏற்படுத்தினால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Preventive treatments let kids and adults get straight back to school or work right away; deeper baby-tooth nerve visits usually settle in 1 to 2 days.',
      ta: 'தடுப்புச் சிகிச்சைக்குப் பின் உடனடியாகப் பள்ளி அல்லது வேலைக்குச் செல்லலாம்; பால் பல் நரம்பு சிகிச்சை ஓரிரு நாட்களில் ஆறும்.',
    },
    faqPrepAnswer: {
      en: 'Speak calmly and positively before a child’s visit so they know the dentist will count, clean, and protect their teeth gently.',
      ta: 'பல் மருத்துவரிடம் செல்லும் முன் குழந்தைகளுக்குப் பயமின்றி நேர்மறையாக எடுத்துரைத்து அழைத்துச் செல்லுங்கள்.',
    },
  },
  'smile-whitening': {
    problemAddressed: {
      en: 'Surface or inner tooth discoloration, small gaps, worn or uneven tooth edges, and uneven gum framing across front teeth.',
      ta: 'பற்களின் நிற மாற்றம், மஞ்சள் கறை, சிறிய இடைவெளிகள் மற்றும் சிரிக்கும்போது சமமற்ற ஈறுத் தோற்றம்.',
    },
    whyRecommended: [
      {
        en: 'Lightening stained enamel or a single darkened root-canal tooth safely under dental care.',
        ta: 'பற்களின் கறை அல்லது கருமையடைந்த பல்லை மருத்துவப் பாதுகாப்புடன் வெண்மையாக்க.',
      },
      {
        en: 'Closing small gaps or smoothing chipped front edges with thin veneers or bonding.',
        ta: 'வெனீர்கள் அல்லது பிணைப்பு மூலம் முன் பற்களின் இடைவெளி மற்றும் வடிவத்தைச் சீராக்க.',
      },
      {
        en: 'Creating a balanced, gentle gum curve across front teeth.',
        ta: 'முன் பற்களைச் சுற்றிச் சமச்சீரான ஈறு வளைவை உருவாக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Outside and inside whitening rarely need shots, while thin veneers or laser gum shaping use local numbing gel or numbing medicine if needed. Mild temporary cold sensitivity after whitening is common.',
      ta: 'பல் வெளுப்பாக்குதலுக்குப் பொதுவாக ஊசி தேவையில்லை; வெனீர் அல்லது ஈறு சீரமைப்பிற்குத் தேவைக்கேற்ப மயக்க ஜெல் அல்லது மருந்து இடப்படும். வெளுப்பாக்குதலுக்குப் பின் லேசான கூச்சம் வரலாம்.',
    },
    afterTreatmentExpect: {
      en: 'Any mild sensitivity after bleaching fades within 1 to 3 days. Remember that whitening changes natural enamel shade—it does not lighten existing fillings or crowns.',
      ta: 'வெளுப்பாக்குதலுக்குப் பின் வரும் லேசான கூச்சம் 1–3 நாட்களில் குறையும்; ஏற்கனவே உள்ள அடைப்புகளின் நிறம் மாறாது.',
    },
    doDuringRecovery: [
      {
        en: 'Favor lighter-colored foods and water for 48 hours after whitening while enamel pores settle.',
        ta: 'வெளுப்பாக்குதலுக்குப் பின் 48 மணி நேரத்திற்குத் தண்ணீர் மற்றும் வெளிர் நிற உணவுகளை உண்ணுங்கள்.',
      },
      {
        en: 'Use sensitivity toothpaste if recommended and keep gentle daily brushing and flossing habits.',
        ta: 'கூச்சம் இருந்தால் மருத்துவர் கூறும் சென்சிடிவ் பற்பசையைப் பயன்படுத்தலாம்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Avoid coffee, black tea, red sauces, turmeric-heavy stains, and smoking during the first 48 hours after whitening.',
        ta: 'முதல் 48 மணி நேரத்திற்கு காபி, டீ, மஞ்சள்/காரக் கறை தரும் உணவுகள் மற்றும் புகையைத் தவிர்க்கவும்.',
      },
      {
        en: 'Do not use front veneers or bonding to tear bags, bite nails, or chew hard bones/ice.',
        ta: 'வெனீர் போட்ட முன் பற்களால் கடினப் பொருட்களைக் கடிப்பதோ பாக்கெட்டுகளைக் கிழிப்பதோ கூடாது.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Sharp gum burning or persistent tooth throbbing lingers beyond a few days.',
        ta: 'ஈறுகளில் எரிச்சல் அல்லது பல் வலி சில நாட்களுக்கு மேலும் நீடித்தால்.',
      },
      {
        en: 'A veneer feels loose, chipped, or uneven when you close your teeth together.',
        ta: 'வெனீர் உடைந்தாலோ, தளர்ந்தாலோ அல்லது கடிக்கும்போது தடையாக இருந்தாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Most people resume regular routines right away, with any mild whitening zingers or gum tenderness calming over 1 to 3 days.',
      ta: 'உடனடியாக அன்றாடப் பணிகளைச் செய்யலாம்; லேசான கூச்சம் ஓரிரு நாட்களில் மறைந்துவிடும்.',
    },
    faqPrepAnswer: {
      en: 'Get cavities and tartar cleaned first so whitening gel only reaches healthy tooth surfaces—and discuss any existing front fillings or crowns beforehand.',
      ta: 'சிகிச்சைக்கு முன் சொத்தை மற்றும் காரையைச் சுத்தம் செய்வதுடன், முன் பற்களில் ஏற்கனவே அடைப்பு இருந்தால் மருத்துவரிடம் கூறுங்கள்.',
    },
  },
  'emergency-trauma': {
    problemAddressed: {
      en: 'Knocked-out teeth, sudden broken or fractured teeth from falls or sports, and loose or detached tooth caps/bridges.',
      ta: 'திடீரென விழுந்த பற்கள், விபத்தில் உடைந்த பற்கள் மற்றும் கழன்று விழுந்த பல் தொப்பி அல்லது பாலம்.',
    },
    whyRecommended: [
      {
        en: 'Getting urgent care quickly after an accident gives a knocked-out adult tooth its best chance of staying saved.',
        ta: 'விபத்திற்குப் பின் விரைந்து சிகிச்சை பெறுவது கழன்ற நிரந்தரப் பல்லை மீண்டும் காப்பாற்ற உதவும்.',
      },
      {
        en: 'Shielding exposed inner tooth layers after a sudden break before germs enter.',
        ta: 'உடைந்த பல்லின் உள் அடுக்குக்குள் கிருமிகள் நுழையாமல் உடனடியாகப் பாதுகாக்க.',
      },
      {
        en: 'Protecting an exposed tooth smoothly by checking and safely re-gluing a loose crown.',
        ta: 'கழன்ற தொப்பியைச் சரிபார்த்துப் பாதுகாப்பாக மீண்டும் ஒட்டிப் பல்லைப் பாதுகாக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Urgent dentists check your X-ray quickly and use local numbing medicine whenever the tooth or gum is tender. Never force a baby tooth back in—and never glue a crown back with household glue.',
      ta: 'அவசர சிகிச்சையின்போது தேவைக்கேற்ப எக்ஸ்ரே எடுத்து உள்ளூர் மயக்க மருந்து தரப்படும். குழந்தைகளின் விழுந்த பால் பல்லைத் திரும்பப் பொருத்தவோ, வீட்டுப் பசையால் தொப்பியை ஒட்டவோ கூடாது.',
    },
    afterTreatmentExpect: {
      en: 'Splinted or emergency-repaired teeth often need soft foods and gentle monitoring for weeks to ensure the tooth nerve stays settled.',
      ta: 'கம்பித் தாங்கி போடப்பட்ட பல்லிற்குச் சில வாரங்களுக்கு மென்மையான உணவும் தொடர் கண்காணிப்பும் தேவைப்படலாம்.',
    },
    doDuringRecovery: [
      {
        en: 'If an adult tooth was knocked out, keep it wet in cold milk and reach a dentist within 30–60 minutes without touching the root.',
        ta: 'நிரந்தரப் பல் விழுந்தால் வேரைத் தொடாமல் குளிர்ந்த பாலில் வைத்து 30–60 நிமிடத்திற்குள் மருத்துவரிடம் செல்லவும்.',
      },
      {
        en: 'Eat cool, soft foods and keep any wire splint spotless with a gentle soft brush as instructed.',
        ta: 'மென்மையான உணவு உண்டு, கம்பித் தாங்கி உள்ள பகுதியை மருத்துவர் கூறுவது போலச் சுத்தமாகப் பராமரிக்கவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'NEVER replant a baby tooth, scrub an avulsed root, wrap a knocked-out tooth in dry tissue, or use household superglue on crowns.',
        ta: 'பால் பல்லைத் திரும்ப வைக்காதீர்கள், வேரைத் தேய்க்காதீர்கள், காய்ந்த துணியில் சுற்றாதீர்கள், வீட்டுப் பசை பயன்படுத்தாதீர்கள்.',
      },
      {
        en: 'Avoid biting directly onto repaired front fractures or splinted teeth during healing.',
        ta: 'குணமாகும் காலத்தில் சரிசெய்யப்பட்ட முன் பல்லால் நேரடியாகக் கடிக்காதீர்கள்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Urgent red flags after trauma: heavy bleeding, dizziness/head injury, jaw cannot close properly, or worsening facial swelling/fever (seek emergency hospital care if head/jaw injury is severe).',
        ta: 'அதிக இரத்தக் கசிவு, தலைச்சுற்றல், தாடை மூட முடியாமை, காய்ச்சல் அல்லது முக வீக்கம் ஏற்பட்டால் உடனே மருத்துவமனைக்குச் செல்லவும்.',
      },
      {
        en: 'A splinted tooth changes color, develops a gum bump, or feels loose again.',
        ta: 'தாங்கி போடப்பட்ட பல் நிறம் மாறினாலோ மீண்டும் ஆடினாலோ.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Minor chip repairs recover the same day; teeth re-implanted after knocking out are held with a temporary splint for a couple of weeks and monitored closely afterward.',
      ta: 'சிறிய உடைப்பு சரிசெய்தல் உடனே ஆறும்; விழுந்த பல்லைப் பொருத்தினால் சில வாரங்களுக்குத் தாங்கி வைத்துக் கண்காணிக்கப்படும்.',
    },
    faqPrepAnswer: {
      en: 'Call ahead while on your way so the dental team prepares immediately—bring the saved tooth in cold milk (or broken fragment / loose crown cleanly packed).',
      ta: 'வரும் வழியிலேயே மருத்துவமனைக்குத் தகவல் கூறுங்கள்; விழுந்த பல்லைக் குளிர்ந்த பாலில் வைத்து எடுத்து வாருங்கள்.',
    },
  },
  'sedation-care': {
    problemAddressed: {
      en: 'Strong dental fear or nervousness, sensitive gag reflexes, trouble sitting still for longer procedures, or difficulty getting deeply relaxed.',
      ta: 'பல் மருத்துவ அச்சம், குமட்டல் உணர்வு, நீண்ட நேரம் அமரச் சிரமம் மற்றும் பதற்றமின்றிச் சிகிச்சை பெறத் தேவைப்படும் அமைதி நிலை.',
    },
    whyRecommended: [
      {
        en: 'Helping anxious patients feel calm and in control so important dental care is not delayed.',
        ta: 'பயத்தால் சிகிச்சையைத் தள்ளிப்போடாமல் அமைதியாகச் சிகிச்சை பெற உதவ.',
      },
      {
        en: 'Making longer surgical or multi-step visits feel shorter and much more comfortable.',
        ta: 'நீண்ட அறுவை சிகிச்சைகள் எளிமையாகவும் பதற்றமின்றியும் நடக்க.',
      },
      {
        en: 'Supporting patients with strong gag reflexes or needle anxiety.',
        ta: 'அதிகக் குமட்டல் அல்லது ஊசி பயம் உள்ளவர்களுக்கு வசதியாக இருக்க.',
      },
    ],
    comfortAndTiming: {
      en: 'Laughing gas wears off within minutes of breathing pure oxygen, whereas oral calming tablets and IV relaxation create deeper drowsiness lasting hours. Local numbing medicine is still paired so teeth stay numb.',
      ta: 'சிரிப்பு வாயு சில நிமிடங்களில் நீங்கிவிடும்; ஆனால் மாத்திரை மற்றும் நரம்பு வழி அமைதியூட்டல் சில மணி நேரம் மயக்கமாக இருக்கும். தேவைக்கேற்ப உள்ளூர் மயக்க மருந்தும் சேர்த்துத் தரப்படும்.',
    },
    afterTreatmentExpect: {
      en: 'With oral or IV sedation, you may feel sleepy, relaxed, and remember very little of the appointment—rest quietly at home for the rest of the day.',
      ta: 'மாத்திரை அல்லது நரம்பு வழி அமைதியூட்டலுக்குப் பிறகு அன்றைய நாள் முழுவதும் தூக்கக் கலக்கமும் ஓய்வும் தேவைப்படலாம்.',
    },
    doDuringRecovery: [
      {
        en: 'For oral or IV sedation, have a trusted adult stay with you, sip water slowly when alert, and rest cleanly at home.',
        ta: 'மாத்திரை/நரம்பு வழி மயக்கத்திற்குப் பின் துணைக்கு ஒரு பெரியவர் உடன் இருக்க வேண்டும்; வீட்டில் நன்கு ஓய்வெடுக்கவும்.',
      },
      {
        en: 'Follow all clinic instructions on restarting light meals once numbness and drowsiness pass.',
        ta: 'மயக்கமும் மரமரப்பும் குறைந்த பின் மருத்துவர் கூறும் இலகுவான உணவை எடுக்கவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'After oral or IV sedation, do NOT drive a car/two-wheeler, operate machinery, sign legal papers, or drink alcohol for at least 24 hours.',
        ta: 'மயக்க மாத்திரை அல்லது நரம்பு வழி அமைதியூட்டலுக்குப் பின் 24 மணி நேரத்திற்கு வாகனம் ஓட்டவோ, கடினப் பணிகள் செய்யவோ கூடாது.',
      },
      {
        en: 'Never eat or drink inside the fasting cutoff window instructed before IV sedation.',
        ta: 'நரம்பு வழி மயக்கத்திற்கு முன் மருத்துவர் கூறிய நேரத்திற்குப் பிறகு உணவு/நீர் அருந்த வேண்டாம்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'Severe nausea, breathing trouble, dizziness that worsens hours later, or allergic skin hives appear.',
        ta: 'அதிக வாந்தி, மூச்சுத்திணறல், தலைச்சுற்றல் அல்லது தோல் தடிப்பு ஏற்பட்டால்.',
      },
      {
        en: 'You notice unusual redness or swelling around an IV arm site.',
        ta: 'கையில் ஊசி போட்ட இடத்தில் அதிக சிவப்பு அல்லது வீக்கம் ஏற்பட்டால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Laughing gas clears rapidly so most adults drive themselves home cleanly; oral tablets and IV relaxation require rest until the next morning.',
      ta: 'சிரிப்பு வாயு சில நிமிடங்களிலேயே சரியாகிவிடும்; மாத்திரை மற்றும் நரம்பு வழி முறைக்கு மறுநாள் வரை ஓய்வு அவசியம்.',
    },
    faqPrepAnswer: {
      en: 'Give a complete list of medicines, asthma/sleep apnea history, and follow exact food/water rules provided by your clinic prior to your visit.',
      ta: 'உங்கள் மருந்து விவரங்கள், ஆஸ்துமா அல்லது தூக்கப் பிரச்சனைகள் இருப்பின் முன்பே கூறி உணவு நேர விதிகளைப் பின்பற்றவும்.',
    },
  },
  'ulcer-care': {
    problemAddressed: {
      en: 'Painful round mouth sores (canker sores) inside the lips, cheeks, or under the tongue that sting when eating or speaking.',
      ta: 'உதடு உள்புறம், கன்னம் அல்லது நாக்கின் அடியில் தோன்றி உணவு உண்ணும்போது எரிச்சல் தரும் வாய் புண்கள்.',
    },
    whyRecommended: [
      {
        en: 'Ruling out rough tooth edges, braces rubbing, or underlying triggers when sores keep coming back.',
        ta: 'அடிக்கடி புண் வருவதற்குக் கூர்மையான பல் அல்லது மற்ற காரணங்கள் உள்ளதா எனச் சோதிக்க.',
      },
      {
        en: 'Soothing sharp stinging pain with protective gels or mouth pastes so eating is easier.',
        ta: 'வலியையும் எரிச்சலையும் குறைக்கும் பாதுகாப்புப் பூச்சு மற்றும் மருந்துகளைப் பெற.',
      },
    ],
    comfortAndTiming: {
      en: 'Checking a mouth ulcer and applying protective gel involves no injections or drilling and takes a short checkup visit. Canker sores are not contagious.',
      ta: 'வாய் புண்ணைப் பரிசோதித்துப் பூச்சு தருவதற்கு எந்த ஊசியோ வலியோ இருக்காது. இது பிறருக்குப் பரவும் தொற்றல்ல.',
    },
    afterTreatmentExpect: {
      en: 'Soothing gels and paste shields coat the sore briefly before meals, and most ordinary sores heal steadily within 7 to 14 days.',
      ta: 'பாதுகாப்புப் பூச்சு உணவின்போது எரிச்சலைத் தடுக்கும்; சாதாரண வாய் புண்கள் 7–14 நாட்களில் ஆறிவிடும்.',
    },
    doDuringRecovery: [
      {
        en: 'Apply protective paste or numbing gel cleanly with a cotton swab before meals as directed.',
        ta: 'உணவிற்கு முன் மருத்துவர் கூறியபடி காட்டன் பட்ஸ் கொண்டு பாதுகாப்பு பேஸ்ட்டை மென்மையாகத் தடவவும்.',
      },
      {
        en: 'Eat cool, bland soft foods and use a mild, alcohol-free toothpaste or rinse.',
        ta: 'காரமில்லாத குளிர்ந்த உணவுகளையும் மென்மையான ஆல்கஹால் இல்லாத வாய் கொப்பளிப்பானையும் பயன்படுத்தவும்.',
      },
    ],
    avoidDoing: [
      {
        en: 'Avoid spicy chillies, sour citrus juices, salty chips, and crunchy toast while the sore heals.',
        ta: 'மிளகாய் காரம், எலுமிச்சை புளிப்பு, உப்பு சிப்ஸ் மற்றும் கரகரப்பான உணவுகளைத் தவிர்க்கவும்.',
      },
      {
        en: 'Avoid toothpastes containing harsh foaming agents (SLS) if they irritate your sores.',
        ta: 'வாய் புண்ணை எரிச்சலூட்டும் கடுமையான நுரை தரும் பற்பசைகளைத் தவிர்க்கவும்.',
      },
    ],
    whenToContactDentist: [
      {
        en: 'A mouth sore fails to heal completely after 14 days (2 weeks), grows noticeably larger, or bleeds easily.',
        ta: 'வாய் புண் 14 நாட்களுக்கு (2 வாரங்கள்) மேலும் ஆறாவிட்டாலோ பெரிதானாலோ.',
      },
      {
        en: 'You run a high fever, feel very unwell, or have sores so painful you cannot drink enough fluids.',
        ta: 'அதிக காய்ச்சல் அல்லது தண்ணீர் கூடக் குடிக்க முடியாத அளவு வலி இருந்தால்.',
      },
    ],
    faqRecoveryAnswer: {
      en: 'Most minor canker sores heal within 1 to 2 weeks without scarring, though healing speed depends on your overall health and avoiding irritation.',
      ta: 'சிறிய வாய் புண்கள் 1–2 வாரங்களில் தழும்பின்றி ஆறிவிடும்; காரம் தவிர்ப்பது விரைவில் குணமாக உதவும்.',
    },
    faqPrepAnswer: {
      en: 'Note when the sore appeared, how often sores return, and any new toothpaste, foods, or braces spots that might be rubbing the cheek.',
      ta: 'புண் எப்போது தொடங்கியது, எவ்வளவு அடிக்கடி வருகிறது மற்றும் எந்தப் பல் உராய்கிறது என்பதை மருத்துவரிடம் கூறுங்கள்.',
    },
  },
};

const SLUG_TO_PROFILE: Record<string, GuideProfile> = {
  'root-canal-treatment': 'root-nerve',
  'pulp-capping': 'root-nerve',
  'endodontic-retreatment': 'root-nerve',
  'apicoectomy': 'root-nerve',
  'dental-crowns': 'crown-repair',
  'composite-dental-fillings': 'crown-repair',
  'inlays-and-onlays': 'crown-repair',
  'direct-composite-bonding': 'crown-repair',
  'deep-cleaning-scaling': 'gum-care',
  'gingival-flap-surgery': 'gum-care',
  'gum-grafting': 'gum-care',
  'crown-lengthening': 'gum-care',
  'frenectomy': 'gum-care',
  'routine-tooth-extraction': 'extraction-surgery',
  'wisdom-tooth-extraction': 'extraction-surgery',
  'socket-preservation-bone-graft': 'extraction-surgery',
  'dental-abscess-management': 'extraction-surgery',
  'single-dental-implant': 'implant-bone',
  'alveolar-ridge-augmentation': 'implant-bone',
  'sinus-lift': 'implant-bone',
  'implant-supported-bridge': 'implant-bone',
  'full-arch-implant-restoration': 'implant-bone',
  'complete-removable-dentures': 'removable-denture',
  'removable-partial-dentures': 'removable-denture',
  'full-mouth-rehabilitation': 'removable-denture',
  'fixed-orthodontic-braces': 'orthodontic',
  'clear-aligners': 'orthodontic',
  'palatal-expander': 'orthodontic',
  'orthodontic-retainers': 'orthodontic',
  'routine-dental-cleaning-polishing': 'preventive-kids',
  'dental-sealants': 'preventive-kids',
  'topical-fluoride-treatment': 'preventive-kids',
  'custom-night-guard-bruxism': 'preventive-kids',
  'sports-mouthguard-trauma-prevention': 'preventive-kids',
  'pediatric-pulpotomy': 'preventive-kids',
  'pediatric-stainless-steel-crowns': 'preventive-kids',
  'pediatric-space-maintainers': 'preventive-kids',
  'professional-teeth-whitening': 'smile-whitening',
  'internal-tooth-bleaching': 'smile-whitening',
  'porcelain-veneers': 'smile-whitening',
  'gingival-recontouring': 'smile-whitening',
  'knocked-out-tooth-avulsion': 'emergency-trauma',
  'emergency-broken-tooth-repair': 'emergency-trauma',
  'recement-dislodged-crown-bridge': 'emergency-trauma',
  'nitrous-oxide-inhalation-sedation': 'sedation-care',
  'oral-sedation': 'sedation-care',
  'intravenous-dental-sedation': 'sedation-care',
  'recurrent-aphthous-ulcer-care': 'ulcer-care',
};

export function getPatientGuideForProcedure(procedure: ProcedureDetail): PatientProcedureGuide {
  const profile = SLUG_TO_PROFILE[procedure.slug] || 'crown-repair';
  return PROFILE_CONTENT[profile];
}
