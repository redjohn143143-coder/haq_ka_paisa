import { AlertCircle, Mic, MicOff, Send, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Language } from '../types/claim'
import { speakText, stopSpeech } from '../utils/claimLogic'
import {
  DADAJI_DISCLAIMER,
  DADAJI_WELCOME,
  askDadajiAssistant,
} from '../utils/geminiDadaji'

interface ChatMessage {
  id: string
  sender: 'dadaji' | 'user'
  text: string
}

interface DadajiChatbotProps {
  lang: Language
}

interface BrowserSpeechRecognition {
  lang: string
  interimResults: boolean
  maxAlternatives: number
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

const QUICK_PROMPTS: Record<Language, string[]> = {
  en: [
    'Old Syndicate Bank passbook',
    'Do we need a succession certificate?',
    'How to search RBI UDGAM?',
  ],
  hi: [
    'पुरानी सिंडिकेट बैंक पासबुक',
    'क्या सक्सेशन सर्टिफिकेट चाहिए?',
    'RBI UDGAM पर कैसे खोजें?',
  ],
  kn: [
    'ಹಳೆಯ ಸಿಂಡಿಕೇಟ್ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
    'ಸಕ್ಸೆಷನ್ ಸರ್ಟಿಫಿಕೇಟ್ ಬೇಕೇ?',
    'RBI UDGAM ನಲ್ಲಿ ಹುಡುಕುವುದು ಹೇಗೆ?',
  ],
}

export function DadajiChatbot({ lang }: DadajiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [micHint, setMicHint] = useState('')
  const [scrollNudge, setScrollNudge] = useState<string>('')
  const [nudgeDismissed, setNudgeDismissed] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const endRef = useRef<HTMLDivElement | null>(null)
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null)

  useEffect(() => {
    const sectionPrompts: Array<{ id: string; text: Record<Language, string> }> = [
      {
        id: 'crisis',
        text: {
          en: '₹98,073 Cr waiting! Tap me to ask how to start.',
          hi: '₹98,073 Cr अटके हैं! शुरू करने के लिए मुझसे पूछें।',
          kn: '₹98,073 ಕೋಟಿ ಬಾಕಿ ಇದೆ! ಕೇಳಲು ನನ್ನನ್ನು ಒತ್ತಿ.',
        },
      },
      {
        id: 'guided-flow',
        text: {
          en: 'Need voice help? Tap mic inside Ask Dadaji!',
          hi: 'बोलकर पूछना है? दादाजी का माइक दबाएं!',
          kn: 'ಮಾತನಾಡಿ ಕೇಳಬೇಕೆ? ಮೈಕ್ ಒತ್ತಿ!',
        },
      },
      {
        id: 'merger-lookup',
        text: {
          en: 'Old bank merged? Ask me where to go!',
          hi: 'पुराना बैंक मर्ज हुआ? मुझसे पूछें!',
          kn: 'ಹಳೆಯ ಬ್ಯಾಂಕ್ ವಿಲೀನವಾಗಿದೆಯೇ? ನನ್ನನ್ನು ಕೇಳಿ!',
        },
      },
    ]

    const onScroll = () => {
      const y = window.scrollY
      if (y < 280) {
        setScrollNudge('')
        return
      }
      let activePrompt = ''
      for (const item of sectionPrompts) {
        const el = document.getElementById(item.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.65 && rect.bottom >= 140) {
            activePrompt = item.text[lang]
          }
        }
      }
      setScrollNudge(activePrompt)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lang])

  const displayMessages: ChatMessage[] = [
    {
      id: 'welcome-msg',
      sender: 'dadaji',
      text: DADAJI_WELCOME[lang],
    },
    ...messages,
  ]

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages.length, isOpen])

  const handleOpenToggle = () => {
    const nextOpen = !isOpen
    setIsOpen(nextOpen)
    if (!nextOpen) {
      stopSpeech()
      if (recognitionRef.current && isListening) {
        recognitionRef.current.stop()
        setIsListening(false)
      }
    }
  }

  const handleSend = async (customText?: string) => {
    const text = (customText ?? input).trim()
    if (!text || isThinking) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
    }
    setMessages((prev) => [...prev, userMsg])
    if (!customText) setInput('')
    setMicHint('')
    setIsThinking(true)

    let reply: string
    try {
      const history = messages.map((message) => ({
        role: message.sender === 'user' ? 'user' as const : 'model' as const,
        text: message.text,
      }))
      reply = await askDadajiAssistant(text, lang, history)
    } catch (error) {
      reply = error instanceof Error ? error.message : 'Dadaji could not reply just now. Please try again shortly.'
    }
    const botMsg: ChatMessage = {
      id: `dadaji-${Date.now()}`,
      sender: 'dadaji',
      text: reply,
    }
    setMessages((prev) => [...prev, botMsg])
    setIsThinking(false)
    speakText(reply, lang)
  }

  const handleMicToggle = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
      return
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition
    }
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition

    if (!SpeechRec) {
      setMicHint('Microphone speech recognition is not supported in this browser. Please type your question below.')
      return
    }

    try {
      const rec = new SpeechRec()
      recognitionRef.current = rec
      rec.lang = lang === 'kn' ? 'kn-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN'
      rec.interimResults = false
      rec.maxAlternatives = 1
      setIsListening(true)
      setMicHint('Listening… speak your question now.')

      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim()
        if (transcript) {
          setInput(transcript)
          setMicHint('')
          void handleSend(transcript)
        }
      }
      rec.onerror = () => {
        setIsListening(false)
        setMicHint('Could not access microphone. Please check permission or type below.')
      }
      rec.onend = () => {
        setIsListening(false)
      }
      rec.start()
    } catch {
      setIsListening(false)
      setMicHint('Microphone unavailable. Please type your question below.')
    }
  }

  const lastDadajiMsg = [...displayMessages]
    .reverse()
    .find((m) => m.sender === 'dadaji')?.text

  return (
    <div className="no-print fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {/* Dadaji AI Popup */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask Dadaji Assistant"
          className="animate-bubble-pop mb-3 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-ink/15 bg-parchment shadow-2xl sm:w-96"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-ink/10 bg-emerald-deep px-4 py-3.5 text-ink">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brass text-[#070d0b] shadow-xs">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                  <circle cx="11" cy="14" r="4" stroke="currentColor" strokeWidth="2.1" />
                  <circle cx="21" cy="14" r="4" stroke="currentColor" strokeWidth="2.1" />
                  <path d="M15 14h2" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M9 22c2-2 5-2 7 0 2-2 5-2 7 0"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-ink">
                  Ask Dadaji
                </h3>
                <p className="font-mono text-[10px] text-ink-muted">
                  Voice & Text Claim Helper • EN / हिन्दी / ಕನ್ನಡ
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  if (lastDadajiMsg) speakText(lastDadajiMsg, lang)
                }}
                className="rounded-lg p-1.5 text-brass transition-colors hover:bg-white/10"
                title="Listen to last reply"
                aria-label="Listen to last reply"
              >
                <Volume2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  stopSpeech()
                }}
                className="rounded-lg p-1.5 text-ink/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close Ask Dadaji"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="max-h-72 space-y-3 overflow-y-auto bg-[#0a1411] p-4">
            {displayMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'rounded-br-sm bg-emerald-civic text-white'
                      : 'rounded-bl-sm border border-brass/35 bg-[#15241e] text-ink'
                  }`}
                >
                  {msg.sender === 'dadaji' && (
                    <span className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-wider text-brass">
                      DADAJI
                    </span>
                  )}
                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
            {isThinking && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-ink/10 bg-[#15241e] px-3.5 py-2 font-mono text-xs text-ink-muted">
                  Dadaji is thinking…
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-ink/10 bg-parchment-deep px-3 py-2">
            {QUICK_PROMPTS[lang].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSend(q)}
                className="rounded-full border border-ink/15 bg-[#15241e] px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-emerald-civic hover:text-brass"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Mic Status Hint */}
          {micHint && (
            <div className="border-t border-ink/10 bg-brass-soft px-3 py-1.5 text-[11px] font-medium text-ink">
              {micHint}
            </div>
          )}

          {/* Input + Microphone */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void handleSend()
            }}
            className="flex items-center gap-2 border-t border-ink/10 bg-[#111d19] p-3"
          >
            <button
              type="button"
              onClick={handleMicToggle}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all ${
                isListening
                  ? 'animate-pulse-gentle border-terracotta bg-terracotta text-white'
                  : 'border-ink/15 bg-parchment-deep text-brass hover:border-emerald-civic hover:bg-emerald-civic/15'
              }`}
              title={isListening ? 'Stop listening' : 'Speak to Dadaji'}
              aria-label={isListening ? 'Stop voice input' : 'Speak to Dadaji using microphone'}
            >
              {isListening ? (
                <MicOff className="h-4 w-4" />
              ) : (
                <Mic className="h-4 w-4" />
              )}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? 'Listening…' : 'Speak or type your question…'}
              className="flex-1 rounded-xl border border-ink/15 bg-[#0a1411] px-3 py-2 text-sm text-ink outline-none focus:border-emerald-civic focus:bg-[#15241e]"
            />

            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass text-[#070d0b] transition-colors hover:bg-[#f5bf66] disabled:opacity-45"
              aria-label="Send message to Dadaji"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          {/* Disclaimer */}
          <div className="flex items-start gap-1.5 border-t border-ink/10 bg-[#0d1714] px-3.5 py-2 text-[11px] leading-snug text-ink-muted">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
            <span>{DADAJI_DISCLAIMER[lang]}</span>
          </div>
        </div>
      )}

      {/* Scroll-reactive pop-up thought bubble */}
      {!isOpen && scrollNudge && !nudgeDismissed && (
        <div
          key={scrollNudge}
          className="animate-bubble-pop mb-2.5 ml-auto flex max-w-[260px] items-center gap-2 rounded-2xl border border-brass/50 bg-[#13211c] px-3.5 py-2 text-xs font-semibold text-ink shadow-xl"
        >
          <button
            type="button"
            onClick={handleOpenToggle}
            className="text-left hover:text-brass"
          >
            {scrollNudge}
          </button>
          <button
            type="button"
            onClick={() => setNudgeDismissed(true)}
            className="shrink-0 rounded-full p-0.5 text-ink-muted hover:bg-parchment-deep hover:text-ink"
            aria-label="Dismiss tip"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Floating Dadaji Chatbot Trigger Button */}
      <button
        type="button"
        onClick={handleOpenToggle}
        className="animate-float-bob group ml-auto flex items-center gap-3 rounded-full border border-brass/50 bg-emerald-deep px-4 py-3 text-ink shadow-2xl transition-all hover:scale-105 hover:bg-emerald-civic active:scale-95"
        aria-expanded={isOpen}
        aria-label="Open Dadaji Assistant"
      >
        <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brass text-[#070d0b] shadow-xs">
          <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
            <circle cx="11" cy="14" r="4" stroke="currentColor" strokeWidth="2.1" />
            <circle cx="21" cy="14" r="4" stroke="currentColor" strokeWidth="2.1" />
            <path d="M15 14h2" stroke="currentColor" strokeWidth="2" />
            <path
              d="M9 22c2-2 5-2 7 0 2-2 5-2 7 0"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-deep" />
        </div>
        <div className="text-left">
          <p className="font-display text-sm font-semibold leading-tight text-ink">
            Ask Dadaji
          </p>
          <p className="font-mono text-[10px] font-semibold text-brass">
            {isOpen ? 'Close Assistant' : 'Speak or Type'}
          </p>
        </div>
      </button>
    </div>
  )
}
