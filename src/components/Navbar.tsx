import { ShieldCheck, Volume2, VolumeX, ArrowRight } from 'lucide-react'
import type { CopyBundle } from '../data/translations'
import type { Language } from '../types/claim'

interface NavbarProps {
  lang: Language
  onChangeLang: (lang: Language) => void
  copy: CopyBundle['nav']
  isSpeaking: boolean
  onToggleSpeak: () => void
}

export function Navbar({
  lang,
  onChangeLang,
  copy,
  isSpeaking,
  onToggleSpeak,
}: NavbarProps) {
  const langs: Array<{ id: Language; label: string }> = [
    { id: 'en', label: 'EN' },
    { id: 'hi', label: 'हिन्दी' },
    { id: 'kn', label: 'ಕನ್ನಡ' },
  ]

  return (
    <header className="no-print sticky top-0 z-40 border-b border-ink/10 bg-parchment/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand emblem */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-deep text-brass shadow-sm ring-1 ring-brass/30 transition-transform group-hover:scale-105">
            <svg viewBox="0 0 36 36" className="h-6 w-6" fill="none" aria-hidden="true">
              <rect x="6" y="5" width="24" height="26" rx="3" stroke="currentColor" strokeWidth="2.2" />
              <path d="M11 12h14M11 17h14M11 22h8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx="24" cy="24" r="5" fill="#175c43" stroke="#faf7f0" strokeWidth="1.6" />
              <path d="M22 24l1.4 1.4L26.2 22.6" stroke="#faf7f0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {copy.brand}
              </span>
              <span className="hidden items-center gap-1 rounded-full bg-emerald-civic/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-civic sm:inline-flex">
                <ShieldCheck className="h-3 w-3" />
                Zero OTP
              </span>
            </div>
            <p className="hidden text-[11px] text-ink-muted sm:block">
              HackBites 4.0 • Hardcore Coders
            </p>
          </div>
        </a>

        {/* Navigation links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-muted lg:flex">
          <a href="#crisis" className="transition-colors hover:text-ink">
            {copy.story}
          </a>
          <a href="#guided-flow" className="transition-colors hover:text-ink">
            {copy.flow}
          </a>
          <a href="#merger-lookup" className="transition-colors hover:text-ink">
            {copy.portals}
          </a>
          <a href="#trust" className="transition-colors hover:text-ink">
            {copy.trust}
          </a>
        </nav>

        {/* Controls: Language, Voice, CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex rounded-full border border-ink/15 bg-parchment-deep p-0.5 shadow-xs"
            role="group"
            aria-label="Language selector"
          >
            {langs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeLang(item.id)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 ${
                  lang === item.id
                    ? 'bg-emerald-civic text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleSpeak}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
              isSpeaking
                ? 'border-terracotta bg-terracotta text-white shadow-xs'
                : 'border-ink/15 bg-parchment-deep text-ink hover:border-ink/30'
            }`}
            title="Read page overview aloud"
          >
            {isSpeaking ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-emerald-civic" />
            )}
            <span className="hidden sm:inline">
              {isSpeaking ? copy.voiceOn : copy.voiceOff}
            </span>
          </button>

          <a
            href="#guided-flow"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-civic px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-emerald-deep sm:px-4 sm:py-2 sm:text-sm"
          >
            <span>{copy.startCta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  )
}
