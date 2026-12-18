'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Container, Badge, LiquidGlassSurface } from '@dentalvis/ui';
import { ArrowRight, HeartPulse, ShieldAlert, Video } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { YouTubeClickToLoadPlayer } from '@/components/YouTubeClickToLoadPlayer';

export default function SymptomsPage() {
  const { language } = useLanguage();
  const isTamil = language === 'ta';

  const commonSymptoms = [
    {
      titleEn: 'Sudden Sharp Pain When Biting or Chewing',
      titleTa: 'மெல்லும்போது ஏற்படும் தீவிர பல் வலி',
      categorySlug: 'pain-and-sensitivity',
      categoryNameEn: 'Pain & Sensitivity',
      categoryNameTa: 'பல் வலி & கூச்சம்',
      imageSrc: '/images/procedures/pulp-capping.jpg',
      descEn: 'This can happen if a tooth has a tiny crack, deep tooth decay reaching the sensitive inner nerve, or a filling that has become loose.',
      descTa: 'பல்லில் சிறிய விரிசல், உள்ளே இருக்கும் நரம்பை எட்டிய ஆழமான சொத்தை அல்லது பழைய அடைப்பு தளர்ந்ததால் ஏற்படலாம்.',
      nextStepEn: 'Next step: Avoid chewing hard foods on that side and book a dental checkup soon so the tooth can be checked.',
      nextStepTa: 'அடுத்த படி: அந்தப் பக்கத்தில் கடின உணவு கடிப்பதைத் தவிர்த்து, விரைவில் பல் மருத்துவரிடம் பரிசோதனை செய்யவும்.',
      urgencyEn: 'Book a visit soon (Same day if pain is severe)',
      urgencyTa: 'விரைவில் மருத்துவரைப் பார்க்கவும் (வலி அதிகமானால் உடனே)',
    },
    {
      titleEn: 'Lingering Sensitivity to Hot or Cold Drinks',
      titleTa: 'சூடு அல்லது குளிருக்கு நீடிக்கும் கூச்சம்',
      categorySlug: 'pain-and-sensitivity',
      categoryNameEn: 'Pain & Sensitivity',
      categoryNameTa: 'பல் வலி & கூச்சம்',
      imageSrc: '/images/categories/pain-and-sensitivity.jpg',
      descEn: 'When the hard outer coating (enamel) wears thin or gums pull back, temperature reaches the softer tooth layer underneath or irritates the nerve inside.',
      descTa: 'பல்லின் வெளிப்புறப் பாதுகாப்புப் படலம் தேய்ந்தாலோ ஈறு இறங்கினாலோ வெப்பம் உள்ளே சென்று நரம்பைத் தூண்டி கூச்சத்தை ஏற்படுத்தலாம்.',
      nextStepEn: 'Next step: Use a soft-bristled brush gently and ask a dentist whether a desensitizing paste, filling, or deeper care is needed.',
      nextStepTa: 'அடுத்த படி: மென்மையான பிரஷ் கொண்டு துலக்கி, கூச்சம் நீங்குவதற்கான சிகிச்சை தேவையா என மருத்துவரிடம் கேளுங்கள்.',
      urgencyEn: 'Plan a dental checkup',
      urgencyTa: 'சாதாரண பரிசோதனைக்கு நேரம் ஒதுக்கவும்',
    },
    {
      titleEn: 'Bleeding Gums When Brushing or Flossing',
      titleTa: 'பல் துலக்கும்போது ஈறுகளில் இரத்தம்',
      categorySlug: 'gums-and-bleeding',
      categoryNameEn: 'Gums & Bleeding',
      categoryNameTa: 'ஈறுகள் & இரத்தக் கசிவு',
      imageSrc: '/images/procedures/deep-cleaning-scaling.jpg',
      descEn: 'Often an early sign of swollen or irritated gums (gum disease) caused by soft plaque and hardened buildup (tartar) sitting along the gumline.',
      descTa: 'ஈறு விளிம்பில் படிந்துள்ள அழுக்கு மற்றும் கடினமான காரையால் ஏற்படும் ஆரம்பகட்ட ஈறு வீக்கத்தின் அறிகுறியாக இருக்கலாம்.',
      nextStepEn: 'Next step: Keep brushing gently twice a day rather than avoiding the area, and schedule a professional cleaning checkup.',
      nextStepTa: 'அடுத்த படி: இரத்தம் வருவதால் துலக்குவதை நிறுத்தாமல் மென்மையாகத் துலக்கி, பல் சுத்தம் செய்ய மருத்துவரைச் சந்திக்கவும்.',
      urgencyEn: 'Plan a dental cleaning visit',
      urgencyTa: 'பல் சுத்தம் செய்யும் பரிசோதனைக்குச் செல்லவும்',
    },
    {
      titleEn: 'Chipped Edge or Rough Broken Tooth',
      titleTa: 'பல்லில் தெரியும் உடைப்பு அல்லது கூர்மையான விளிம்பு',
      categorySlug: 'broken-or-chipped-teeth',
      categoryNameEn: 'Broken or Chipped Teeth',
      categoryNameTa: 'உடைந்த & விரிசல் பற்கள்',
      imageSrc: '/images/categories/broken-or-chipped-teeth.jpg',
      descEn: 'Small chips can often be smoothed or repaired with tooth-colored bonding, while larger breaks may need a protective cap (dental crown).',
      descTa: 'சிறிய உடைப்புகளைப் பல்லின் நிறத்திலான அடைப்பு மூலம் சரிசெய்யலாம்; பெரிய உடைப்புகளுக்குப் பல் தொப்பி (கிரவுன்) தேவைப்படலாம்.',
      nextStepEn: 'Next step: Save any broken tooth piece in clean water or milk if possible, cover sharp edges from rubbing your tongue, and call your dentist.',
      nextStepTa: 'அடுத்த படி: உடைந்த துண்டு இருந்தால் பாதுகாப்பாக எடுத்துக்கொண்டு, நாக்கை அறுக்காதவாறு பார்த்து விரைவில் மருத்துவரை அணுகவும்.',
      urgencyEn: 'Soon (Same-day if bleeding or nerve hurts)',
      urgencyTa: 'விரைவில் (இரத்தம் அல்லது கடுமையான வலி இருந்தால் உடனே)',
    },
    {
      titleEn: 'Spaces Where an Adult Tooth Is Missing',
      titleTa: 'பல் விழுந்ததால் அல்லது எடுத்ததால் ஏற்பட்ட இடைவெளி',
      categorySlug: 'missing-teeth',
      categoryNameEn: 'Missing Teeth',
      categoryNameTa: 'இழந்த பற்கள் & இம்ப்ளான்ட்',
      imageSrc: '/images/categories/missing-teeth.jpg',
      descEn: 'Leaving a gap open over time can let nearby teeth slowly tilt into the space. Replacement teeth—like implants, bridges, or dentures—help keep chewing comfortable.',
      descTa: 'இடைவெளியை நீண்ட காலம் நிரப்பாமல் விட்டால் அருகிலுள்ள பற்கள் சாயலாம். இம்ப்ளான்ட், பாலம் அல்லது செயற்கைப் பல் மூலம் மெல்லும் திறனைத் தக்கவைக்கலாம்.',
      nextStepEn: 'Next step: Ask your dentist which tooth-replacement option suits your jawbone, surrounding teeth, and everyday budget best.',
      nextStepTa: 'அடுத்த படி: உங்கள் தாடை எலும்பு மற்றும் தேவைக்கு ஏற்ற செயற்கைப் பல் அல்லது இம்ப்ளான்ட் முறை குறித்து மருத்துவரிடம் ஆலோசிக்கவும்.',
      urgencyEn: 'Routine dental consultation',
      urgencyTa: 'வழக்கமான பல் மருத்துவ ஆலோசனை',
    },
  ];

  return (
    <div className="py-10 space-y-16 relative overflow-hidden">
      {/* Background Optical Ambience in Powder Blue and Soft Mint */}
      <div className="absolute top-10 left-10 w-[38rem] h-[38rem] bg-gradient-to-br from-[#A4E6D5]/45 via-[#20B2AA]/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 -right-20 w-[32rem] h-[32rem] bg-gradient-to-bl from-[#DCEFF5]/80 via-[#20B2AA]/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <Container>
        {/* Page Header: Liquid Glass Introduction with Anatomical Visual */}
        <LiquidGlassSurface
          variant="primary"
          specular
          refractiveRim
          className="p-8 sm:p-10 mb-12 shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                <HeartPulse className="w-3.5 h-3.5 text-[#20B2AA]" />
                <span>{isTamil ? 'எளிய அறிகுறி வழிகாட்டி' : 'Plain-Language Symptom Guide'}</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl font-black text-[#164B50] tracking-tight">
                {isTamil ? 'பொதுவான பல் அறிகுறிகள் & அடுத்த படிகள்' : 'Common Mouth & Tooth Symptoms'}
              </h1>

              <p className="text-base sm:text-lg text-[#587477] leading-relaxed max-w-2xl">
                {isTamil
                  ? 'பல் வலி, கூச்சம் அல்லது ஈறு இரத்தக் கசிவு ஏன் ஏற்படுகிறது என்பதை எளிய தமிழில் அறிந்து, எப்போது பல் மருத்துவரைப் பார்க்க வேண்டும் என்ற தெளிவைப் பெறுங்கள்.'
                  : 'Understand everyday mouth discomforts in plain language, see what common issues might cause them, and learn clear next steps for getting checked by a dentist.'}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/90 shadow-md bg-[#164B50]">
                <Image
                  src="/images/dashboard/hero-dental-anatomy.jpg"
                  alt={isTamil ? 'பல் உடற்கூறியல் பரிசோதனை' : 'Dental anatomy diagnostic reference'}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </LiquidGlassSurface>

        {/* Video Feature Section: Recognizing Dental Emergencies vs. Routine Discomfort */}
        <div className="mb-12">
          <LiquidGlassSurface
            variant="primary"
            specular
            refractiveRim
            className="p-6 sm:p-8 rounded-3xl overflow-hidden shadow-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="mint" className="gap-1.5 text-xs font-semibold liquid-glass-lens">
                  <Video className="w-3.5 h-3.5 text-[#20B2AA]" />
                  <span>{isTamil ? 'எப்போது உடனடி உதவி தேவை?' : 'When to Seek Urgent Care'}</span>
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-black text-[#164B50] tracking-tight">
                  {isTamil ? 'பல் அவசரநிலையா அல்லது சாதாரண பிரச்சனையா?' : 'Recognizing Dental Emergencies vs. Routine Discomfort'}
                </h2>
                <p className="text-sm sm:text-base text-[#587477] leading-relaxed">
                  {isTamil
                    ? 'முக வீக்கம், காய்ச்சல், நிற்காத இரத்தம் அல்லது கழன்ற பல் போன்ற அவசர நிலைகளில் எப்போது உடனே மருத்துவ உதவி பெற வேண்டும் என்பதையும், வழக்கமான பல் வலியை எப்படி அணுகுவது என்பதையும் இந்த வீடியோ விளக்குகிறது.'
                    : 'Learn how to tell urgent dental warning signs—such as spreading facial swelling, fever, heavy bleeding, or a knocked-out tooth—apart from everyday tooth sensitivity that can wait for a scheduled dental visit.'}
                </p>
                <div className="p-3 rounded-xl liquid-glass-secondary text-xs text-[#164B50] flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-[#20B2AA] shrink-0" />
                  <span>
                    {isTamil
                      ? 'நோயாளிகளுக்கான எளிய அவசர வழிகாட்டுதல் வீடியோ'
                      : 'Patient-friendly emergency vs. routine dental guide'}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <YouTubeClickToLoadPlayer
                  videoId="gU8WbOqQf8Y"
                  title={
                    isTamil
                      ? 'பல் அவசரநிலைகள் மற்றும் பொதுவான அறிகுறிகள்'
                      : 'Recognizing Dental Emergencies vs. Routine Discomfort'
                  }
                  thumbnailUrl="/images/departments/dental-trauma-emergency.jpg"
                  durationText="06:33"
                  lang={language}
                />
              </div>
            </div>
          </LiquidGlassSurface>
        </div>

        {/* Symptoms Interactive Grid with Anatomically Matched Real Dental Imagery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {commonSymptoms.map((sym, idx) => (
            <LiquidGlassSurface
              key={idx}
              variant="secondary"
              specular
              refractiveRim
              className="hover:liquid-glass-interactive rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 isolate group"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/75 bg-[#EAF5F8]">
                    <Image
                      src={sym.imageSrc}
                      alt={isTamil ? sym.titleTa : sym.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <Badge variant="glass" className="text-[11px] font-bold liquid-glass-lens text-[#164B50]">
                        {isTamil ? sym.categoryNameTa : sym.categoryNameEn}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 pb-3 space-y-2.5">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF5F8] text-[#164B50] text-[11px] font-bold">
                      {isTamil ? sym.urgencyTa : sym.urgencyEn}
                    </div>
                    <h3 className="text-xl font-bold text-[#164B50] group-hover:text-[#247F83] transition-colors">
                      {isTamil ? sym.titleTa : sym.titleEn}
                    </h3>
                    <p className="text-sm text-[#587477] leading-relaxed">
                      {isTamil ? sym.descTa : sym.descEn}
                    </p>
                    <p className="text-xs font-semibold text-[#164B50] leading-relaxed pt-1">
                      {isTamil ? sym.nextStepTa : sym.nextStepEn}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3">
                  <Link
                    href={`/explore/${sym.categorySlug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#247F83] group-hover:translate-x-1 transition-transform"
                  >
                    <span>{isTamil ? 'தொடர்புடைய பிரிவைக் காண்க' : 'Explore Related Topic'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </LiquidGlassSurface>
          ))}
        </div>

        {/* Urgent Red Flags & Clear Educational Notice */}
        <LiquidGlassSurface
          variant="secondary"
          specular={false}
          refractiveRim
          className="p-6 rounded-2xl border border-amber-200/80 bg-amber-50/60 space-y-3"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-amber-950">
                {isTamil
                  ? 'எப்போது உடனடியாக அவசர மருத்துவ உதவி பெற வேண்டும்?'
                  : 'When to Get Urgent Dental or Emergency Medical Care Right Away'}
              </p>
              <p className="text-xs text-amber-950/85 leading-relaxed">
                {isTamil
                  ? 'முகம் அல்லது கழுத்தில் வீக்கம் பரவுதல், விழுங்க அல்லது சுவாசிக்கச் சிரமம், அதிக காய்ச்சல், 15 நிமிடங்களுக்கு மேலாக நிற்காத இரத்தப்போக்கு அல்லது நிரந்தரப் பல் கழன்று விழுதல் போன்ற நிலைகளில் தாமதிக்காமல் உடனடியாக அவசரப் பல் மருத்துவரை அல்லது மருத்துவமனையை அணுகவும்.'
                  : 'Go for urgent dental care or a medical emergency room immediately if you have spreading swelling in your face or neck, trouble breathing or swallowing, a fever, bleeding that does not stop with gentle pressure, or an adult tooth knocked out.'}
              </p>
              <p className="text-xs text-[#587477] leading-relaxed pt-1">
                {isTamil
                  ? 'முக்கிய குறிப்பு: இப்பக்கத்திலுள்ள தகவல்கள் பொதுவான கல்வி வழிகாட்டல் மட்டுமே — இது பல் மருத்துவரின் நேரடி பரிசோதனைக்கோ நோயறிதலுக்கோ மாற்றாகாது.'
                  : 'Important Notice: DentalVis explains common possibilities for learning only. It cannot diagnose what is causing your symptoms or replace an in-person exam by a qualified dentist.'}
              </p>
            </div>
          </div>
        </LiquidGlassSurface>
      </Container>
    </div>
  );
}
