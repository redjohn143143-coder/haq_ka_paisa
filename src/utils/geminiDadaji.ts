import type { Language } from '../types/claim'

// Internal AI provider hook — user can plug in VITE_GEMINI_API_KEY in .env later.
// Never expose provider branding in the UI.
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined

export const DADAJI_WELCOME: Record<Language, string> = {
  en: 'Namaste! I am Dadaji. Tap the mic or type your question about old passbooks, merged banks, or unclaimed deposits.',
  hi: 'नमस्ते! मैं दादाजी हूँ। पुरानी पासबुक, मर्ज हुए बैंक या अटके पैसों के बारे में पूछने के लिए माइक दबाएं या लिखें।',
  kn: 'ನಮಸ್ಕಾರ! ನಾನು ದಾದಾಜಿ. ಹಳೆಯ ಪಾಸ್‌ಬುಕ್, ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಿಲುಕಿರುವ ಹಣದ ಬಗ್ಗೆ ಕೇಳಲು ಮೈಕ್ ಒತ್ತಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
}

export const DADAJI_DISCLAIMER: Record<Language, string> = {
  en: 'Dadaji can make mistakes. Always verify rules and claim steps with official portals and your bank.',
  hi: 'दादाजी से गलती हो सकती है। कृपया आधिकारिक पोर्टल और बैंक से जानकारी अवश्य सत्यापित करें।',
  kn: 'ದಾದಾಜಿ ತಪ್ಪುಗಳನ್ನು ಮಾಡಬಹುದು. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್‌ನೊಂದಿಗೆ ಮಾಹಿತಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
}

export async function askDadajiAssistant(
  userMessage: string,
  lang: Language,
): Promise<string> {
  const trimmed = userMessage.trim()
  if (!trimmed) return DADAJI_WELCOME[lang]

  // TODO: Once API_KEY is configured, replace this local fallback with your API call.
  if (!API_KEY) {
    if (lang === 'hi') {
      return `आपका सवाल ("${trimmed}") मिल गया है। अभी मैं ऑफ़लाइन डेमो मोड में हूँ — आप ऊपर दिए 4-चरण गाइड से पुराने बैंक का नाम, नाम के विकल्प और क्लेम पत्र तुरंत तैयार कर सकते हैं।`
    }
    if (lang === 'kn') {
      return `ನಿಮ್ಮ ಪ್ರಶ್ನೆ ("${trimmed}") ತಲುಪಿದೆ. ಸದ್ಯಕ್ಕೆ ನಾನು ಆಫ್‌ಲೈನ್ ಡೆಮೋ ಮೋಡ್‌ನಲ್ಲಿದ್ದೇನೆ — ಮೇಲಿನ 4-ಹಂತದ ಮಾರ್ಗದರ್ಶಿಯಲ್ಲಿ ವಿಲೀನ ಬ್ಯಾಂಕ್, ಹೆಸರಿನ ರೂಪಗಳು ಮತ್ತು ಕ್ಲೇಮ್ ಪತ್ರವನ್ನು ತಕ್ಷಣ ಪಡೆಯಬಹುದು.`
    }
    return `I heard "${trimmed}". Right now I’m in offline preview mode — try the 4-step guide above to detect merged banks, generate name variants, and draft your formal claim letter.`
  }

  return DADAJI_WELCOME[lang]
}
