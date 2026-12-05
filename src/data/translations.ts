import type { Language } from '../types/claim'

export interface CopyBundle {
  langName: string
  nav: {
    brand: string
    story: string
    flow: string
    portals: string
    trust: string
    startCta: string
    voiceOn: string
    voiceOff: string
  }
  hero: {
    badge: string
    titleLine1: string
    titleLine2: string
    subtitle: string
    quote: string
    primaryCta: string
    secondaryCta: string
    passbookTag: string
    passbookLabel: string
    passbookStatus: string
    refundGapTitle: string
    movedAmount: string
    refundedAmount: string
    arithmeticNote: string
  }
  crisis: {
    eyebrow: string
    heading: string
    sub: string
    timelineHeading: string
    timelineSub: string
    sources: string
  }
  wizard: {
    eyebrow: string
    heading: string
    sub: string
    steps: [
      { num: string; code: string; label: string; desc: string },
      { num: string; code: string; label: string; desc: string },
      { num: string; code: string; label: string; desc: string },
      { num: string; code: string; label: string; desc: string },
    ]
    step1Title: string
    step1Prompt: string
    relationLabel: string
    deceasedNameLabel: string
    deceasedNamePlaceholder: string
    claimantNameLabel: string
    claimantNamePlaceholder: string
    cityLabel: string
    cityPlaceholder: string
    yearsLabel: string
    nomineeLabel: string
    assetsLabel: string
    voiceBtn: string
    voiceListening: string
    demoPillsLabel: string
    nextBtn: string
    backBtn: string
    step2Title: string
    step2Desc: string
    uploadPrompt: string
    uploadSub: string
    samplesLabel: string
    localOnlyBadge: string
    step3Title: string
    variantsTitle: string
    variantsSub: string
    portalsTitle: string
    checklistTitle: string
    step4Title: string
    step4Desc: string
    copyBtn: string
    copiedBtn: string
    downloadBtn: string
    printBtn: string
    speakSummaryBtn: string
  }
  compare: {
    eyebrow: string
    heading: string
    beforeTitle: string
    beforeItems: string[]
    afterTitle: string
    afterItems: string[]
    targetNote: string
    trustBannerTitle: string
    trustItems: string[]
    closingQuote: string
  }
  footer: {
    credit: string
    disclaimer: string
  }
}

export const TRANSLATIONS: Record<Language, CopyBundle> = {
  en: {
    langName: 'English',
    nav: {
      brand: 'Haq Ka Paisa',
      story: 'The Problem & Cost',
      flow: 'Guided Claim',
      portals: 'Bank Merger Lookup',
      trust: 'Safe by Design',
      startCta: 'Start Claim Guide',
      voiceOn: 'Stop Voice',
      voiceOff: 'Listen',
    },
    hero: {
      badge: 'Voice-first: Kannada, Hindi, English • Free for families',
      titleLine1: 'When someone dies,',
      titleLine2: 'their money gets stuck.',
      subtitle:
        'Govt. built the map. We walk the family there — turning faded passbooks and 5 confusing portals into one clear checklist and ready claim letter.',
      quote: '“Dadaji had an old account somewhere… nobody knows which bank.”',
      primaryCta: 'Walk the 4-Step Flow',
      secondaryCta: 'See the ₹3.5L Cr Crisis',
      passbookTag: 'PASSBOOK • illustrative',
      passbookLabel: 'A/C HOLDER: UNKNOWN BANK / MERGED BRANCH?',
      passbookStatus: 'FROZEN • BELONGS TO FAMILY',
      refundGapTitle: '5-year RBI DEAF movement vs refunds',
      movedAmount: 'Rs 1.44 lakh crore moved in 5 yrs',
      refundedAmount: 'Rs 5,729 crore refunded (~4%)',
      arithmeticNote: '4% is our arithmetic. Source: Moneylife, RBI',
    },
    crisis: {
      eyebrow: 'THE COST — NOT BURNED. FROZEN. STILL BELONGS TO FAMILIES.',
      heading: 'The map now exists. The walk doesn’t.',
      sub: 'Policy reforms opened the door, yet 96% of moved savings remain unclaimed while families wrestle with legacy bank mergers, spelling mismatches, and middlemen.',
      timelineHeading: '2025 → 2026 Policy Momentum',
      timelineSub: 'New RBI rules simplify nominee claims and remove unnecessary succession hurdles.',
      sources:
        'Sources: Upstox, Business Today, Outlook Business, Business Standard, Greater Kashmir, Moneylife, RBI',
    },
    wizard: {
      eyebrow: 'MEET HAQ KA PAISA • INTERACTIVE WORKSPACE',
      heading: 'From a faded passbook to a ready claim letter in ~15 min*',
      sub: 'Everything runs locally in your browser. Zero OTP, zero Aadhaar/PAN entry, zero fees.',
      steps: [
        { num: '01', code: '● TAP', label: 'Who passed away?', desc: 'Relationship & context' },
        { num: '02', code: '▣ CAPTURE', label: 'Old documents', desc: 'Photo or sample scan' },
        { num: '03', code: '✓ GUIDE', label: 'Variants & checklist', desc: 'Portals & RBI rules' },
        { num: '04', code: '↓ DOWNLOAD', label: 'Ready claim letter', desc: 'Print or download' },
      ],
      step1Title: '01 ● Tell us who passed away',
      step1Prompt: 'Pick a relationship or speak naturally in Kannada, Hindi, or English.',
      relationLabel: 'Who passed away?',
      deceasedNameLabel: 'Full name on old records',
      deceasedNamePlaceholder: 'e.g., Ramachandra Rao',
      claimantNameLabel: 'Your name (Claimant / Family member)',
      claimantNamePlaceholder: 'e.g., Ananya Rao',
      cityLabel: 'City / State (optional)',
      cityPlaceholder: 'e.g., Bengaluru, Karnataka',
      yearsLabel: 'Approximate years active',
      nomineeLabel: 'Is a nominee registered?',
      assetsLabel: 'Where might their money be?',
      voiceBtn: 'Speak Name (Voice)',
      voiceListening: 'Listening… speak name now',
      demoPillsLabel: 'Try an instant family scenario:',
      nextBtn: 'Continue',
      backBtn: 'Back',
      step2Title: '02 ▣ Capture or test an old document',
      step2Desc:
        'Photograph a faded passbook, FD slip, cheque leaf, or insurance bond — or click a sample document below to see bank-merger detection in action.',
      uploadPrompt: 'Drop photo / PDF of old document, or click to select',
      uploadSub: 'Processed 100% locally on your device. Nothing leaves your browser.',
      samplesLabel: 'Or try an illustrative sample document:',
      localOnlyBadge: 'Backend-assisted image scan • Verify every field',
      step3Title: '03 ✓ Your Name Variants, Official Portals & Checklist',
      variantsTitle: 'Name Variants to Search',
      variantsSub: 'Old bank ledgers often used initials or swapped surnames. Copy and test each on the portals below.',
      portalsTitle: 'Official Govt. & Regulator Portals',
      checklistTitle: 'Personalized Claim Checklist',
      step4Title: '04 ↓ Ready Formal Claim Letter',
      step4Desc:
        'Review, copy, download, or print this formal letter tailored to the successor bank and RBI 2025 claim directions.',
      copyBtn: 'Copy Letter',
      copiedBtn: 'Copied!',
      downloadBtn: 'Download .txt',
      printBtn: 'Print / Save PDF',
      speakSummaryBtn: 'Read Next Steps Aloud',
    },
    compare: {
      eyebrow: 'BEFORE VS AFTER',
      heading: 'Why families stop paying cuts to agents',
      beforeTitle: 'BEFORE • Alone in the maze',
      beforeItems: [
        '5 separate portals • jargon & rejections',
        'Agents take a cut • months of chasing',
        'Merged banks confuse branch visits',
        'Missed matches from name spelling differences',
      ],
      afterTitle: 'AFTER • With Haq Ka Paisa',
      afterItems: [
        '1 guided flow • local-language checklist',
        'Auto-drafted letter • claim started in ~15 min*',
        'Automatic legacy-to-merged bank routing',
        'Smart name variants ready to copy & search',
      ],
      targetNote: '*Target',
      trustBannerTitle: 'SAFE BY DESIGN',
      trustItems: [
        'No OTP',
        'No Aadhaar / PAN collected',
        'No payments or commissions',
        'Official links only',
        'Banks verify every claim',
      ],
      closingQuote: 'Your family’s money shouldn’t die with your grandparent’s paperwork.',
    },
    footer: {
      credit: 'Presented by Hardcore Coders | HackBites 4.0 | Connectivity',
      disclaimer:
        'Illustrative civic-tech prototype. Official claims are verified and settled directly by banks and statutory authorities (RBI UDGAM, IEPFA, IRDAI, SEBI, EPFO).',
    },
  },
  hi: {
    langName: 'हिन्दी',
    nav: {
      brand: 'हक़ का पैसा',
      story: 'समस्या और लागत',
      flow: 'गाइडेड क्लेम',
      portals: 'बैंक मर्जर खोजें',
      trust: 'सुरक्षा डिज़ाइन',
      startCta: 'क्लेम शुरू करें',
      voiceOn: 'आवाज़ रोकें',
      voiceOff: 'सुनें',
    },
    hero: {
      badge: 'आवाज़ से आसान: कन्नड़, हिन्दी, अंग्रेज़ी • परिवारों के लिए निःशुल्क',
      titleLine1: 'जब किसी का निधन होता है,',
      titleLine2: 'उनका पैसा अटक जाता है।',
      subtitle:
        'सरकार ने नक्शा बनाया है। हम परिवार को वहाँ तक ले जाते हैं — पुरानी पासबुक और 5 उलझने वाले पोर्टल को एक आसान चेकलिस्ट और तैयार पत्र में बदलते हैं।',
      quote: '“दादाजी का कहीं कोई पुराना खाता था… किसी को नहीं पता किस बैंक में।”',
      primaryCta: '4-चरण गाइड शुरू करें',
      secondaryCta: '₹3.5 लाख करोड़ संकट देखें',
      passbookTag: 'पासबुक • उदाहरण',
      passbookLabel: 'खाताधारक: अज्ञात बैंक / मर्ज हुई शाखा?',
      passbookStatus: 'फ़्रीज़ • परिवार का हक़',
      refundGapTitle: '5 वर्षों में RBI DEAF में जमा बनाम रिफंड',
      movedAmount: '5 वर्षों में Rs 1.44 लाख करोड़ ट्रांसफर',
      refundedAmount: 'Rs 5,729 करोड़ वापस मिले (~4%)',
      arithmeticNote: '4% हमारा गणित है। स्रोत: Moneylife, RBI',
    },
    crisis: {
      eyebrow: 'लागत — पैसा जला नहीं, अटका है। अब भी परिवार का है।',
      heading: 'नक्शा अब मौजूद है। रास्ता चलना बाकी है।',
      sub: 'नए नियमों ने रास्ता खोला है, फिर भी ~96% राशि बिना दावे के पड़ी है क्योंकि परिवार मर्ज हुए बैंकों, नाम की वर्तनी और एजेंटों में उलझ जाते हैं।',
      timelineHeading: '2025 → 2026 नीतिगत बदलाव',
      timelineSub: 'RBI के नए निर्देश नामांकित (Nominee) दावों को आसान बनाते हैं।',
      sources:
        'स्रोत: Upstox, Business Today, Outlook Business, Business Standard, Greater Kashmir, Moneylife, RBI',
    },
    wizard: {
      eyebrow: 'हक़ का पैसा • इंटरैक्टिव गाइड',
      heading: 'पुरानी पासबुक से ~15 मिनट* में तैयार क्लेम पत्र',
      sub: 'सब कुछ आपके ब्राउज़र में सुरक्षित चलता है। कोई OTP नहीं, कोई आधार/पैन नहीं, कोई शुल्क नहीं।',
      steps: [
        { num: '01', code: '● चुनें', label: 'किसका निधन हुआ?', desc: 'रिश्ता और जानकारी' },
        { num: '02', code: '▣ फोटो', label: 'पुराने दस्तावेज़', desc: 'फोटो या सैंपल चुनें' },
        { num: '03', code: '✓ गाइड', label: 'नाम व चेकलिस्ट', desc: 'पोर्टल और RBI नियम' },
        { num: '04', code: '↓ डाउनलोड', label: 'तैयार क्लेम पत्र', desc: 'प्रिंट या डाउनलोड करें' },
      ],
      step1Title: '01 ● बताएं कि किसका निधन हुआ',
      step1Prompt: 'रिश्ता चुनें या अपनी भाषा में बोलकर नाम दर्ज करें।',
      relationLabel: 'किसका निधन हुआ?',
      deceasedNameLabel: 'पुराने कागज़ों में दर्ज पूरा नाम',
      deceasedNamePlaceholder: 'जैसे: रामचंद्र राव',
      claimantNameLabel: 'आपका नाम (दावेदार / परिवार के सदस्य)',
      claimantNamePlaceholder: 'जैसे: अनन्या राव',
      cityLabel: 'शहर / राज्य (वैकल्पिक)',
      cityPlaceholder: 'जैसे: बेंगलुरु, कर्नाटक',
      yearsLabel: 'खाता/पॉलिसी कब सक्रिय थी?',
      nomineeLabel: 'क्या नॉमिनी (Nominee) दर्ज है?',
      assetsLabel: 'पैसा कहाँ हो सकता है?',
      voiceBtn: 'बोलकर नाम दर्ज करें',
      voiceListening: 'सुन रहे हैं… अभी नाम बोलें',
      demoPillsLabel: 'तुरंत उदाहरण आज़माएं:',
      nextBtn: 'आगे बढ़ें',
      backBtn: 'पीछे',
      step2Title: '02 ▣ पुराना दस्तावेज़ अपलोड या टेस्ट करें',
      step2Desc:
        'पुरानी पासबुक, FD रसीद या पॉलिसी की फोटो डालें — या नीचे दिए सैंपल दस्तावेज़ पर क्लिक करके मर्ज हुए बैंक की पहचान देखें।',
      uploadPrompt: 'दस्तावेज़ की फोटो / PDF यहाँ डालें या क्लिक करें',
      uploadSub: '100% आपके डिवाइस पर प्रोसेस होता है। कोई डेटा सर्वर पर नहीं जाता।',
      samplesLabel: 'या उदाहरण दस्तावेज़ चुनें:',
      localOnlyBadge: 'सर्वर पर तस्वीर की जाँच • हर जानकारी जाँचें',
      step3Title: '03 ✓ नाम के विकल्प, आधिकारिक पोर्टल और चेकलिस्ट',
      variantsTitle: 'खोजने के लिए नाम के संभावित रूप',
      variantsSub: 'पुराने रजिस्टर में अक्सर इनिशियल या उपनाम आगे-पीछे होते थे। इन्हें कॉपी करके पोर्टल पर खोजें।',
      portalsTitle: 'आधिकारिक सरकारी पोर्टल',
      checklistTitle: 'आपकी व्यक्तिगत क्लेम चेकलिस्ट',
      step4Title: '04 ↓ तैयार औपचारिक क्लेम पत्र',
      step4Desc:
        'RBI 2025 दिशा-निर्देशों और उत्तराधिकारी बैंक के नाम के साथ तैयार पत्र को कॉपी, डाउनलोड या प्रिंट करें।',
      copyBtn: 'पत्र कॉपी करें',
      copiedBtn: 'कॉपी हो गया!',
      downloadBtn: '.txt डाउनलोड करें',
      printBtn: 'प्रिंट / PDF सेव करें',
      speakSummaryBtn: 'अगले कदम सुनें',
    },
    compare: {
      eyebrow: 'पहले बनाम अब',
      heading: 'परिवारों को एजेंटों को कमीशन क्यों न देना पड़े',
      beforeTitle: 'पहले • उलझन भरी दौड़',
      beforeItems: [
        '5 अलग-अलग पोर्टल • कठिन भाषा और रिजेक्शन',
        'एजेंट कमीशन लेते हैं • महीनों की भागदौड़',
        'मर्ज हो चुके बैंकों की शाखा खोजने में भ्रम',
        'नाम की स्पेलिंग के अंतर से खाता न मिलना',
      ],
      afterTitle: 'अब • हक़ का पैसा के साथ',
      afterItems: [
        '1 आसान फ्लो • अपनी भाषा में चेकलिस्ट',
        'तैयार क्लेम पत्र • ~15 मिनट* में शुरुआत',
        'पुराने से नए मर्ज बैंक की अपने-आप पहचान',
        'खोजने के लिए नाम के सभी रूप एक क्लिक में',
      ],
      targetNote: '*लक्ष्य',
      trustBannerTitle: 'सुरक्षित डिज़ाइन (SAFE BY DESIGN)',
      trustItems: [
        'कोई OTP नहीं',
        'आधार / पैन नहीं लिया जाता',
        'कोई शुल्क या कमीशन नहीं',
        'केवल आधिकारिक लिंक',
        'हर दावा सीधे बैंक सत्यापित करता है',
      ],
      closingQuote: 'आपके परिवार का पैसा दादा-दादी के पुराने कागज़ों के साथ खत्म नहीं होना चाहिए।',
    },
    footer: {
      credit: 'प्रस्तुति: Hardcore Coders | HackBites 4.0 | Connectivity',
      disclaimer:
        'यह एक नागरिक-सहायक प्रोटोटाइप है। अंतिम सत्यापन और भुगतान सीधे संबंधित बैंक या आधिकारिक पोर्टल (RBI UDGAM, IEPFA, IRDAI, SEBI, EPFO) द्वारा ही किया जाता है।',
    },
  },
  kn: {
    langName: 'ಕನ್ನಡ',
    nav: {
      brand: 'ಹಕ್ಕಿನ ಹಣ (Haq Ka Paisa)',
      story: 'ಸಮಸ್ಯೆ ಮತ್ತು ವೆಚ್ಚ',
      flow: 'ಮಾರ್ಗದರ್ಶಿ ಕ್ಲೇಮ್',
      portals: 'ಬ್ಯಾಂಕ್ ವಿಲೀನ ಹುಡುಕಾಟ',
      trust: 'ಸುರಕ್ಷಿತ ವಿನ್ಯಾಸ',
      startCta: 'ಮಾರ್ಗದರ್ಶಿ ಆರಂಭಿಸಿ',
      voiceOn: 'ಧ್ವನಿ ನಿಲ್ಲಿಸಿ',
      voiceOff: 'ಕೇಳಿ',
    },
    hero: {
      badge: 'ಧ್ವನಿ-ಮೊದಲು: ಕನ್ನಡ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್ • ಕುಟುಂಬಗಳಿಗೆ ಉಚಿತ',
      titleLine1: 'ಕುಟುಂಬದವರು ತೀರಿಕೊಂಡಾಗ,',
      titleLine2: 'ಅವರ ಹಣ ಸಿಲುಕಿಕೊಳ್ಳುತ್ತದೆ.',
      subtitle:
        'ಸರ್ಕಾರ ನಕ್ಷೆ ನಿರ್ಮಿಸಿದೆ. ನಾವು ಕುಟುಂಬವನ್ನು ಅಲ್ಲಿಗೆ ಕರೆದೊಯ್ಯುತ್ತೇವೆ — ಹಳೆಯ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು 5 ಗೊಂದಲದ ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಒಂದೇ ಸ್ಪಷ್ಟ ಪಟ್ಟಿ ಮತ್ತು ಕ್ಲೇಮ್ ಪತ್ರವಾಗಿ ಬದಲಾಯಿಸುತ್ತೇವೆ.',
      quote: '“ತಾತನವರ ಹಳೆಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಎಲ್ಲೋ ಇತ್ತು… ಯಾವ ಬ್ಯಾಂಕ್ ಎಂದು ಯಾರಿಗೂ ತಿಳಿದಿಲ್ಲ.”',
      primaryCta: '4-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ ಆರಂಭಿಸಿ',
      secondaryCta: '₹3.5 ಲಕ್ಷ ಕೋಟಿ ಬಿಕ್ಕಟ್ಟು ನೋಡಿ',
      passbookTag: 'ಪಾಸ್‌ಬುಕ್ • ಉದಾಹರಣೆ',
      passbookLabel: 'ಖಾತೆದಾರರು: ಅಜ್ಞಾತ ಬ್ಯಾಂಕ್ / ವಿಲೀನಗೊಂಡ ಶಾಖೆ?',
      passbookStatus: 'ಸ್ಥಗಿತಗೊಂಡಿದೆ • ಕುಟುಂಬದ ಹಕ್ಕು',
      refundGapTitle: '5 ವರ್ಷಗಳಲ್ಲಿ RBI DEAF ನಿಧಿ vs ಮರುಪಾವತಿ',
      movedAmount: '5 ವರ್ಷದಲ್ಲಿ Rs 1.44 ಲಕ್ಷ ಕೋಟಿ ವರ್ಗಾವಣೆ',
      refundedAmount: 'Rs 5,729 ಕೋಟಿ ಮಾತ್ರ ಮರುಪಾವತಿ (~4%)',
      arithmeticNote: '4% ನಮ್ಮ ಲೆಕ್ಕಾಚಾರ. ಮೂಲ: Moneylife, RBI',
    },
    crisis: {
      eyebrow: 'ವೆಚ್ಚ — ಹಣ ಸುಟ್ಟುಹೋಗಿಲ್ಲ, ಸ್ಥಗಿತಗೊಂಡಿದೆ. ಇನ್ನೂ ಕುಟುಂಬಕ್ಕೆ ಸೇರಿದ್ದು.',
      heading: 'ನಕ್ಷೆ ಈಗ ಸಿದ್ಧವಾಗಿದೆ. ನಡೆಯುವ ದಾರಿ ಇನ್ನೂ ಇಲ್ಲ.',
      sub: 'ಹೊಸ ನಿಯಮಗಳು ದಾರಿ ತೆರೆದರೂ, ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್‌ಗಳು, ಹೆಸರಿನ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸ ಮತ್ತು ಮಧ್ಯವರ್ತಿಗಳಿಂದ ~96% ಹಣ ಕ್ಲೇಮ್ ಆಗದೆ ಉಳಿದಿದೆ.',
      timelineHeading: '2025 → 2026 ನೀತಿ ಬದಲಾವಣೆ',
      timelineSub: 'RBI 2025ರ ಹೊಸ ನಿರ್ದೇಶನಗಳು ನಾಮಿನಿ ಕ್ಲೇಮ್‌ಗಳನ್ನು ಸುಲಭಗೊಳಿಸಿವೆ.',
      sources:
        'ಮೂಲಗಳು: Upstox, Business Today, Outlook Business, Business Standard, Greater Kashmir, Moneylife, RBI',
    },
    wizard: {
      eyebrow: 'ಹಕ್ಕಿನ ಹಣ • ಸಂವಾದಾತ್ಮಕ ಮಾರ್ಗದರ್ಶಿ',
      heading: 'ಹಳೆಯ ಪಾಸ್‌ಬುಕ್‌ನಿಂದ ~15 ನಿಮಿಷದಲ್ಲಿ* ಸಿದ್ಧ ಕ್ಲೇಮ್ ಪತ್ರ',
      sub: 'ಎಲ್ಲವೂ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ. OTP ಇಲ್ಲ, ಆಧಾರ್/ಪ್ಯಾನ್ ಇಲ್ಲ, ಶುಲ್ಕವಿಲ್ಲ.',
      steps: [
        { num: '01', code: '● ಆಯ್ಕೆ', label: 'ಯಾರು ತೀರಿಕೊಂಡರು?', desc: 'ಸಂಬಂಧ ಮತ್ತು ವಿವರ' },
        { num: '02', code: '▣ ಫೋಟೋ', label: 'ಹಳೆಯ ದಾಖಲೆಗಳು', desc: 'ಫೋಟೋ ಅಥವಾ ಮಾದರಿ' },
        { num: '03', code: '✓ ಮಾರ್ಗ', label: 'ಹೆಸರು ಮತ್ತು ಪಟ್ಟಿ', desc: 'ಪೋರ್ಟಲ್ ಮತ್ತು RBI ನಿಯಮ' },
        { num: '04', code: '↓ ಡೌನ್‌ಲೋಡ್', label: 'ಸಿದ್ಧ ಕ್ಲೇಮ್ ಪತ್ರ', desc: 'ಪ್ರಿಂಟ್ ಅಥವಾ ಡೌನ್‌ಲೋಡ್' },
      ],
      step1Title: '01 ● ಯಾರು ತೀರಿಕೊಂಡರು ಎಂದು ತಿಳಿಸಿ',
      step1Prompt: 'ಸಂಬಂಧವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಕನ್ನಡ, ಹಿಂದಿ, ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಹೆಸರು ಹೇಳಿ.',
      relationLabel: 'ಯಾರು ತೀರಿಕೊಂಡರು?',
      deceasedNameLabel: 'ಹಳೆಯ ದಾಖಲೆಗಳಲ್ಲಿರುವ ಪೂರ್ಣ ಹೆಸರು',
      deceasedNamePlaceholder: 'ಉದಾ: ರಾಮಚಂದ್ರ ರಾವ್',
      claimantNameLabel: 'ನಿಮ್ಮ ಹೆಸರು (ಕ್ಲೇಮ್ ಮಾಡುವವರು)',
      claimantNamePlaceholder: 'ಉದಾ: ಅನನ್ಯ ರಾವ್',
      cityLabel: 'ನಗರ / ರಾಜ್ಯ (ಐಚ್ಛಿಕ)',
      cityPlaceholder: 'ಉದಾ: ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ',
      yearsLabel: 'ಖಾತೆ ಸಕ್ರಿಯವಾಗಿದ್ದ ಅಂದಾಜು ವರ್ಷಗಳು',
      nomineeLabel: 'ನಾಮಿನಿ (Nominee) ದಾಖಲಾಗಿದೆಯೇ?',
      assetsLabel: 'ಹಣ ಎಲ್ಲಿ ಇರಬಹುದು?',
      voiceBtn: 'ಧ್ವನಿಯ ಮೂಲಕ ಹೆಸರು ಹೇಳಿ',
      voiceListening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ… ಈಗ ಹೆಸರು ಹೇಳಿ',
      demoPillsLabel: 'ತಕ್ಷಣ ಮಾದರಿ ಪ್ರಕರಣ ಪರೀಕ್ಷಿಸಿ:',
      nextBtn: 'ಮುಂದುವರಿಸಿ',
      backBtn: 'ಹಿಂದೆ',
      step2Title: '02 ▣ ಹಳೆಯ ದಾಖಲೆಯ ಫೋಟೋ ಹಾಕಿ ಅಥವಾ ಮಾದರಿ ಪರೀಕ್ಷಿಸಿ',
      step2Desc:
        'ಹಳೆಯ ಪಾಸ್‌ಬುಕ್, FD ರಸೀದಿ ಅಥವಾ ಪಾಲಿಸಿ ಫೋಟೋ ಹಾಕಿ — ಅಥವಾ ಕೆಳಗಿನ ಮಾದರಿ ದಾಖಲೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಗುರುತಿಸುವುದನ್ನು ನೋಡಿ.',
      uploadPrompt: 'ದಾಖಲೆಯ ಫೋಟೋ / PDF ಇಲ್ಲಿ ಹಾಕಿ ಅಥವಾ ಕ್ಲಿಕ್ ಮಾಡಿ',
      uploadSub: '100% ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಪ್ರಕ್ರಿಯೆಯಾಗುತ್ತದೆ. ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಹೋಗುವುದಿಲ್ಲ.',
      samplesLabel: 'ಅಥವಾ ಉದಾಹರಣೆ ದಾಖಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
      localOnlyBadge: 'ಸರ್ವರ್ ಮೂಲಕ ಚಿತ್ರ ಪರಿಶೀಲನೆ • ಪ್ರತಿಯೊಂದು ವಿವರವನ್ನು ಪರಿಶೀಲಿಸಿ',
      step3Title: '03 ✓ ಹೆಸರಿನ ರೂಪಗಳು, ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು ಮತ್ತು ಚೆಕ್‌ಲಿಸ್ಟ್',
      variantsTitle: 'ಹುಡುಕಲು ಹೆಸರಿನ ವಿವಿಧ ರೂಪಗಳು',
      variantsSub: 'ಹಳೆಯ ಲೆಡ್ಜರ್‌ಗಳಲ್ಲಿ ಇನಿಶಿಯಲ್ ಅಥವಾ ಸರ್‌ನೇಮ್ ಬದಲಾಗಿರಬಹುದು. ಕಾಪಿ ಮಾಡಿ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಹುಡುಕಿ.',
      portalsTitle: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು',
      checklistTitle: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕ್ಲೇಮ್ ಚೆಕ್‌ಲಿಸ್ಟ್',
      step4Title: '04 ↓ ಸಿದ್ಧ ಅಧಿಕೃತ ಕ್ಲೇಮ್ ಪತ್ರ',
      step4Desc:
        'ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಮತ್ತು RBI 2025 ನಿಯಮಗಳೊಂದಿಗೆ ಸಿದ್ಧವಾದ ಪತ್ರವನ್ನು ಕಾಪಿ, ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಪ್ರಿಂಟ್ ಮಾಡಿ.',
      copyBtn: 'ಪತ್ರ ಕಾಪಿ ಮಾಡಿ',
      copiedBtn: 'ಕಾಪಿ ಆಯಿತು!',
      downloadBtn: '.txt ಡೌನ್‌ಲೋಡ್',
      printBtn: 'ಪ್ರಿಂಟ್ / PDF ಸೇವ್',
      speakSummaryBtn: 'ಮುಂದಿನ ಹಂತಗಳನ್ನು ಕೇಳಿ',
    },
    compare: {
      eyebrow: 'ಮೊದಲು vs ಈಗ',
      heading: 'ಕುಟುಂಬಗಳು ಏಜೆಂಟ್‌ಗಳಿಗೆ ಕಮಿಷನ್ ಕೊಡುವುದನ್ನು ಏಕೆ ನಿಲ್ಲಿಸಬೇಕು',
      beforeTitle: 'ಮೊದಲು • ಗೊಂದಲದ ಅಲೆದಾಟ',
      beforeItems: [
        '5 ಪ್ರತ್ಯೇಕ ಪೋರ್ಟಲ್‌ಗಳು • ಕಠಿಣ ಪದಗಳು ಮತ್ತು ತಿರಸ್ಕಾರ',
        'ಏಜೆಂಟ್‌ಗಳು ಕಮಿಷನ್ ಪಡೆಯುತ್ತಾರೆ • ತಿಂಗಳುಗಟ್ಟಲೆ ಅಲೆದಾಟ',
        'ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಶಾಖೆಗಳ ಬಗ್ಗೆ ಗೊಂದಲ',
        'ಹೆಸರಿನ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸದಿಂದ ಖಾತೆ ಸಿಗದಿರುವುದು',
      ],
      afterTitle: 'ಈಗ • ಹಕ್ಕಿನ ಹಣದೊಂದಿಗೆ',
      afterItems: [
        '1 ಸರಳ ಮಾರ್ಗ • ಸ್ಥಳೀಯ ಭಾಷೆಯ ಚೆಕ್‌ಲಿಸ್ಟ್',
        'ಸ್ವಯಂ-ಸಿದ್ಧ ಪತ್ರ • ~15 ನಿಮಿಷದಲ್ಲಿ* ಆರಂಭ',
        'ಹಳೆಯ ಬ್ಯಾಂಕ್‌ನಿಂದ ಹೊಸ ವಿಲೀನ ಬ್ಯಾಂಕ್ ಮಾರ್ಗದರ್ಶನ',
        'ಹುಡುಕಲು ಹೆಸರಿನ ಎಲ್ಲಾ ರೂಪಗಳು ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ',
      ],
      targetNote: '*ಗುರಿ',
      trustBannerTitle: 'ಸುರಕ್ಷಿತ ವಿನ್ಯಾಸ (SAFE BY DESIGN)',
      trustItems: [
        'OTP ಇಲ್ಲ',
        'ಆಧಾರ್ / ಪ್ಯಾನ್ ಕೇಳುವುದಿಲ್ಲ',
        'ಯಾವುದೇ ಶುಲ್ಕ ಅಥವಾ ಪಾವತಿ ಇಲ್ಲ',
        'ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು ಮಾತ್ರ',
        'ಪ್ರತಿ ಕ್ಲೇಮ್ ಅನ್ನು ಬ್ಯಾಂಕ್‌ಗಳೇ ಪರಿಶೀಲಿಸುತ್ತವೆ',
      ],
      closingQuote: 'ನಿಮ್ಮ ಕುಟುಂಬದ ಹಣ ಅಜ್ಜ-ಅಜ್ಜಿಯ ಹಳೆಯ ಕಾಗದಪತ್ರಗಳೊಂದಿಗೆ ಕೊನೆಯಾಗಬಾರದು.',
    },
    footer: {
      credit: 'ಪ್ರಸ್ತುತಿ: Hardcore Coders | HackBites 4.0 | Connectivity',
      disclaimer:
        'ಇದು ನಾಗರಿಕ-ಸಹಾಯಕ ಮಾದರಿ (Prototype). ಅಧಿಕೃತ ಕ್ಲೇಮ್‌ಗಳನ್ನು ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ನಿಯಂತ್ರಕ ಸಂಸ್ಥೆಗಳು (RBI UDGAM, IEPFA, IRDAI, SEBI, EPFO) ನೇರವಾಗಿ ಪರಿಶೀಲಿಸುತ್ತವೆ.',
    },
  },
}
