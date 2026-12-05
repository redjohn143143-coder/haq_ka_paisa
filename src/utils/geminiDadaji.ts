import type { Language } from '../types/claim'

interface ChatHistoryItem {
  role: 'user' | 'model'
  text: string
}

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
  history: ChatHistoryItem[] = [],
): Promise<string> {
  const trimmed = userMessage.trim()
  if (!trimmed) return DADAJI_WELCOME[lang]
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: trimmed, language: lang, history: history.slice(-10) }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || typeof result.reply !== 'string') {
    const message = typeof result.error?.message === 'string'
      ? result.error.message
      : lang === 'hi'
        ? 'दादाजी अभी जवाब नहीं दे पा रहे हैं। कृपया थोड़ी देर बाद कोशिश करें।'
        : lang === 'kn'
          ? 'ದಾದಾಜಿ ಈಗ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'
          : 'Dadaji could not reply just now. Please try again shortly.'
    throw new Error(message)
  }
  return result.reply
}
