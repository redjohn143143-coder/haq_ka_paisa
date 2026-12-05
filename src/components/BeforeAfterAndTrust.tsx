import { ArrowRight, Building2, CheckCircle2, Search, ShieldCheck, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BANK_MERGERS } from '../data/knowledgeBase'
import type { CopyBundle } from '../data/translations'
import type { BankMergerInfo } from '../types/claim'
import { ScrollReveal, TiltCard } from './ScrollReveal'
import type { RevealDirection } from './ScrollReveal'

interface BeforeAfterAndTrustProps {
  copy: CopyBundle['compare']
  onUseMergedBank: (bank: BankMergerInfo) => void
}

export function BeforeAfterAndTrust({
  copy,
  onUseMergedBank,
}: BeforeAfterAndTrustProps) {
  const [bankQuery, setBankQuery] = useState('')

  const filteredBanks = useMemo(() => {
    const q = bankQuery.trim().toLowerCase()
    if (!q) return BANK_MERGERS.slice(0, 6)
    return BANK_MERGERS.filter(
      (b) =>
        b.legacyName.toLowerCase().includes(q) ||
        b.currentBank.toLowerCase().includes(q) ||
        b.aliases.some((a) => a.includes(q)),
    )
  }, [bankQuery])

  return (
    <>
      {/* Legacy Bank Merger Quick Lookup */}
      <section
        id="merger-lookup"
        className="no-print border-t border-ink/10 bg-parchment-deep/65 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <ScrollReveal direction="left" className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brass">
                LEGACY BANK ROUTING
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Old bank closed or merged? Find where the account lives today.
              </h2>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                India’s public-sector mergers moved millions of passbooks into new banks. Search your grandparent’s old bank name below.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delayMs={100} className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={bankQuery}
                onChange={(e) => setBankQuery(e.target.value)}
                placeholder="Search e.g. Syndicate, Vijaya, Mysore..."
                className="w-full rounded-xl border border-ink/20 bg-[#121f1a] py-3 pr-4 pl-10 text-sm text-ink shadow-2xs outline-none focus:border-emerald-civic"
              />
            </ScrollReveal>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredBanks.length > 0 ? (
              filteredBanks.map((bank, idx) => {
                const dirs: RevealDirection[] = ['left', 'bottom', 'right']
                return (
                  <ScrollReveal
                    key={bank.legacyName}
                    direction={dirs[idx % 3]}
                    delayMs={(idx % 3) * 90}
                  >
                    <TiltCard className="flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-[#121f1a] p-5 shadow-2xs transition-colors hover:border-emerald-civic/45 hover:shadow-md">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-ink-muted">
                            <Building2 className="h-3.5 w-3.5 text-brass" />
                            Merged {bank.mergerYear}
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm font-medium text-ink-muted line-through">
                          {bank.legacyName}
                        </p>
                        <p className="font-display text-xl font-semibold text-brass">
                          → {bank.currentBank}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                          {bank.note}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onUseMergedBank(bank)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-civic hover:text-brass"
                      >
                        <span>Use this bank in Claim Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </TiltCard>
                  </ScrollReveal>
                )
              })
            ) : (
              <div className="col-span-full rounded-2xl border border-ink/12 bg-[#121f1a] p-6 text-center text-sm text-ink-muted">
                No legacy merger match for “{bankQuery}”. Try searching RBI UDGAM directly for private or regional rural banks.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Before vs After + Safe by Design */}
      <section id="trust" className="no-print border-t border-ink/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="zoom" className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
              {copy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {copy.heading}
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* BEFORE */}
            <ScrollReveal direction="left" delayMs={70}>
              <TiltCard className="h-full rounded-3xl border border-terracotta/25 bg-terracotta-soft/55 p-6 sm:p-8">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-terracotta">
                  {copy.beforeTitle}
                </p>
                <ul className="mt-5 space-y-3.5">
                  {copy.beforeItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base font-medium text-ink">
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </ScrollReveal>

            {/* AFTER */}
            <ScrollReveal direction="right" delayMs={130}>
              <TiltCard className="h-full rounded-3xl border border-emerald-civic/35 bg-emerald-deep p-6 text-ink shadow-lg sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-brass">
                    {copy.afterTitle}
                  </p>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-ink/80">
                    {copy.targetNote}
                  </span>
                </div>
                <ul className="mt-5 space-y-3.5">
                  {copy.afterItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </ScrollReveal>
          </div>

          {/* Safe by Design Banner */}
          <ScrollReveal direction="bottom" delayMs={120}>
            <div className="mt-10 rounded-3xl border border-emerald-civic/30 bg-[#121f1a] p-6 shadow-md sm:p-8">
              <div className="flex flex-col items-start justify-between gap-4 border-b border-ink/10 pb-5 md:flex-row md:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-civic text-white">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-civic">
                      {copy.trustBannerTitle}
                    </p>
                    <p className="font-display text-xl font-semibold text-ink">
                      {copy.closingQuote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {copy.trustItems.map((trustItem) => (
                  <span
                    key={trustItem}
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-civic/30 bg-emerald-civic/12 px-3.5 py-1.5 text-xs font-semibold text-ink transition-transform hover:scale-105"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-civic" />
                    <span>{trustItem}</span>
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
