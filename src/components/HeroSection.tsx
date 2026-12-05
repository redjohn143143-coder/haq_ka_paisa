import { ArrowDown, ArrowRight, BookOpen, LockKeyhole, Mic, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { CopyBundle } from '../data/translations'
import { AnimatedCounter, ScrollReveal, TiltCard } from './ScrollReveal'

interface HeroSectionProps {
  copy: CopyBundle['hero']
  onLoadQuickDemo: () => void
}

export function HeroSection({ copy, onLoadQuickDemo }: HeroSectionProps) {
  const [passbookFlipped, setPassbookFlipped] = useState(false)

  return (
    <section id="top" className="no-print relative overflow-hidden border-b border-ink/10 pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="ledger-grid pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Storytelling & CTAs */}
        <ScrollReveal direction="left" className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-brass/35 bg-brass-soft/80 px-3.5 py-1.5 text-xs font-semibold text-ink">
            <Mic className="h-3.5 w-3.5 text-brass" />
            <span>{copy.badge}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.07]">
            {copy.titleLine1}
            <br />
            <span className="text-terracotta">{copy.titleLine2}</span>
          </h1>

          {/* Dadaji quote callout */}
          <ScrollReveal direction="zoom" delayMs={120}>
            <blockquote className="mt-6 rounded-2xl border-l-4 border-brass bg-[#13211c]/90 px-5 py-4 shadow-md backdrop-blur-xs">
              <p className="font-display text-lg italic text-ink sm:text-xl">
                {copy.quote}
              </p>
            </blockquote>
          </ScrollReveal>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {copy.subtitle}
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#guided-flow"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-civic px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#25a072] active:scale-[0.98] sm:text-base"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onLoadQuickDemo}
              className="inline-flex items-center gap-2 rounded-xl border border-brass/50 bg-brass-soft/80 px-5 py-3.5 text-sm font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-brass-soft active:scale-[0.98] sm:text-base"
            >
              <Sparkles className="h-4 w-4 text-brass" />
              <span>Try Dadaji’s Passbook Demo</span>
            </button>

            <a
              href="#crisis"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          {/* Mini Safe-by-Design strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <LockKeyhole className="h-3.5 w-3.5 text-emerald-civic" />
              No OTP or Aadhaar/PAN
            </span>
            <span>•</span>
            <span>Official portals only (UDGAM, IEPFA, Bima Bharosa, MITRA, EPFO)</span>
            <span>•</span>
            <span>Banks verify every claim</span>
          </div>
        </ScrollReveal>

        {/* Right: Interactive Frozen Passbook + 4% Refund Gap Card */}
        <ScrollReveal direction="right" delayMs={140} className="lg:col-span-5">
          <TiltCard className="relative mx-auto max-w-md">
            {/* Background tilted ledger card */}
            <div className="absolute -top-4 -right-3 hidden h-full w-full rotate-2 rounded-3xl border border-ink/10 bg-parchment-deep sm:block" />

            {/* Main interactive passbook artifact */}
            <div className="relative overflow-hidden rounded-3xl border border-ink/15 bg-[#121f1a] shadow-2xl">
              {/* Passbook cover header */}
              <div className="flex items-center justify-between border-b border-ink/10 bg-emerald-deep px-5 py-4 text-ink">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-5 w-5 text-brass" />
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brass">
                      {copy.passbookTag}
                    </p>
                    <p className="text-xs text-ink/80">
                      {copy.passbookLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPassbookFlipped((prev) => !prev)}
                  className="rounded-lg border border-ink/25 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition-all hover:scale-105 hover:bg-white/20 active:scale-95"
                >
                  {passbookFlipped ? 'Show Mystery' : 'Show Solution'}
                </button>
              </div>

              {/* Passbook inner ruled pages */}
              <div className="passbook-lines relative px-5 py-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      {passbookFlipped ? 'HAQ KA PAISA ROUTE' : 'LEGACY LEDGER ENTRY'}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-ink">
                      {passbookFlipped ? 'Syndicate Bank → Canara Bank' : '? ? ? — Old Savings Passbook'}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPassbookFlipped((prev) => !prev)}
                    className={`stamp-mark inline-block cursor-pointer rounded-md border-2 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-transform hover:scale-110 active:scale-95 ${
                      passbookFlipped
                        ? 'border-emerald-civic bg-emerald-civic/5 text-emerald-civic'
                        : 'border-terracotta bg-terracotta/5 text-terracotta'
                    }`}
                    title="Click stamp to flip passbook"
                  >
                    {passbookFlipped ? 'MAPPED & READY' : copy.passbookStatus}
                  </button>
                </div>

                <div
                  key={passbookFlipped ? 'flipped' : 'unflipped'}
                  className="animate-step-pop mt-4 space-y-2 rounded-xl border border-ink/10 bg-parchment/75 p-3.5 font-mono text-xs text-ink"
                >
                  {passbookFlipped ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">MATCHED PORTAL:</span>
                        <span className="font-semibold text-emerald-civic">RBI UDGAM (DEAF)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">NAME VARIANTS:</span>
                        <span className="font-semibold">R. C. Rao / Rao Ramachandra</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">RULE APPLIED:</span>
                        <span className="font-semibold">RBI 2025 Directions (15d)</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">BANK NAME:</span>
                        <span className="font-semibold text-terracotta">Merged / Unknown</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">SPELLING:</span>
                        <span className="font-semibold">Initials vs Full Name?</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink-muted">STATUS:</span>
                        <span className="font-semibold">Moved to RBI DEAF Fund</span>
                      </div>
                    </>
                  )}
                </div>

                {/* 5-year RBI Fund Refund Gap Meter */}
                <div className="mt-5 rounded-2xl border border-ink/10 bg-parchment-deep/80 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-ink">
                    <span>{copy.refundGapTitle}</span>
                    <span className="font-mono text-terracotta">~4% refunded</span>
                  </div>

                  {/* Bar visualization */}
                  <div className="mt-2.5 h-4 w-full overflow-hidden rounded-full bg-ink/12 p-0.5">
                    <div
                      className="h-full rounded-full bg-emerald-civic transition-all duration-700"
                      style={{ width: '4.5%' }}
                      title="~4% refunded (Rs 5,729 crore out of Rs 1.44 lakh crore)"
                    />
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg border border-ink/10 bg-[#13211c] px-2.5 py-1.5">
                      <p className="font-mono font-semibold text-ink">
                        <AnimatedCounter target={1.44} decimals={2} prefix="Rs " suffix="L Cr" />
                      </p>
                      <p className="text-ink-muted">{copy.movedAmount}</p>
                    </div>
                    <div className="rounded-lg border border-ink/10 bg-[#13211c] px-2.5 py-1.5">
                      <p className="font-mono font-semibold text-emerald-civic">
                        <AnimatedCounter target={5729} prefix="Rs " suffix=" Cr" />
                      </p>
                      <p className="text-ink-muted">{copy.refundedAmount}</p>
                    </div>
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-ink-muted">
                    {copy.arithmeticNote}
                  </p>
                </div>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>
      </div>
    </section>
  )
}
