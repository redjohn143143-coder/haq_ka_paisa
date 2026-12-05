import { Clock, Compass, IndianRupee, Users, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { CRISIS_METRICS, POLICY_TIMELINE } from '../data/knowledgeBase'
import type { CopyBundle } from '../data/translations'
import { AnimatedCounter, ScrollReveal, TiltCard } from './ScrollReveal'
import type { RevealDirection } from './ScrollReveal'

interface CrisisAndTimelineProps {
  copy: CopyBundle['crisis']
}

export function CrisisAndTimeline({ copy }: CrisisAndTimelineProps) {
  const [monthlyPace, setMonthlyPace] = useState<number>(760)
  const yearsToClear = (98073 / (monthlyPace * 12)).toFixed(1)

  const iconMap = {
    '01': IndianRupee,
    '02': Clock,
    '03': Users,
  }

  const toneClasses = {
    brass: {
      badge: 'bg-brass-soft text-ink border-brass/30',
      tag: 'bg-brass/15 text-ink',
      accent: 'text-brass',
    },
    terracotta: {
      badge: 'bg-terracotta-soft text-terracotta border-terracotta/30',
      tag: 'bg-terracotta/12 text-terracotta',
      accent: 'text-terracotta',
    },
    emerald: {
      badge: 'bg-emerald-civic/10 text-emerald-civic border-emerald-civic/25',
      tag: 'bg-emerald-civic/12 text-emerald-civic',
      accent: 'text-emerald-civic',
    },
  }

  return (
    <section id="crisis" className="no-print border-b border-ink/10 bg-[#0b1512] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal direction="top" className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
            {copy.sub}
          </p>
        </ScrollReveal>

        {/* 3 Cost Pillars: 01 MONEY, 02 TIME, 03 PEOPLE */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CRISIS_METRICS.map((item, idx) => {
            const Icon = iconMap[item.index as keyof typeof iconMap]
            const tone = toneClasses[item.tone]
            const directions: RevealDirection[] = ['left', 'zoom', 'right']
            return (
              <ScrollReveal
                key={item.index}
                direction={directions[idx] ?? 'bottom'}
                delayMs={idx * 110}
              >
                <TiltCard className="flex h-full flex-col justify-between rounded-3xl border border-ink/12 bg-[#121f1a] p-6 shadow-md hover:shadow-xl">
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-bold ${tone.badge}`}
                      >
                        <span>{item.index}</span>
                        <span>{item.label}</span>
                      </span>
                      <Icon className={`h-5 w-5 ${tone.accent}`} />
                    </div>

                    <p className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                      {item.index === '01' ? (
                        <AnimatedCounter target={98073} prefix="Rs " suffix=" crore" />
                      ) : (
                        item.headline
                      )}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-ink-muted">
                      {item.subHeadline}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4 text-sm text-ink-muted">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/45" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-3">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider ${tone.tag}`}
                    >
                      {item.footerTag}
                    </span>
                  </div>
                </TiltCard>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Policy Timeline + Interactive Clear-Rate Explorer */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 2025 -> 2026 Timeline */}
          <ScrollReveal direction="left" delayMs={80} className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-ink/12 bg-emerald-deep p-6 text-ink sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-brass">
                <Compass className="h-4 w-4" />
                <span>{copy.timelineHeading}</span>
              </div>
              <p className="mt-2 text-sm text-ink/80">{copy.timelineSub}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {POLICY_TIMELINE.map((node, i) => (
                  <ScrollReveal
                    key={node.year}
                    direction={i === 0 ? 'left' : i === 1 ? 'zoom' : 'right'}
                    delayMs={160 + i * 110}
                  >
                    <div className="relative h-full rounded-2xl border border-ink/15 bg-white/6 p-4 transition-transform hover:-translate-y-1 hover:bg-white/10">
                      <div className="flex items-center justify-between">
                        <span className="rounded-md bg-brass px-2 py-0.5 font-mono text-[11px] font-bold text-[#070d0b]">
                          {node.year}
                        </span>
                        {i < POLICY_TIMELINE.length - 1 && (
                          <ArrowRight className="hidden h-4 w-4 text-ink/45 sm:block" />
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                        {node.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {node.detail}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Arithmetic Explorer */}
          <ScrollReveal direction="right" delayMs={150} className="lg:col-span-5">
            <TiltCard className="flex h-full flex-col justify-between rounded-3xl border border-ink/12 bg-[#121f1a] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink-muted">
                    Interactive Backlog Arithmetic
                  </span>
                  <span className="rounded-full border border-ink/10 bg-parchment-deep px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                    ₹98,073 Cr Fund
                  </span>
                </div>

                <p className="mt-3 text-sm text-ink-muted">
                  At today’s pace (~Rs 760 crore/month), clearing one RBI fund takes{' '}
                  <strong className="text-ink">10–11 years</strong>. Slide to see what guided family claims can change:
                </p>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold text-ink-muted">
                      Monthly family claim pace
                    </span>
                    <span className="font-mono text-lg font-bold text-emerald-civic">
                      Rs {monthlyPace.toLocaleString('en-IN')} Cr / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={760}
                    max={3500}
                    step={140}
                    value={monthlyPace}
                    onChange={(e) => setMonthlyPace(Number(e.target.value))}
                    className="mt-2 h-2 w-full cursor-pointer accent-emerald-civic"
                    aria-label="Monthly claim clearing pace in crore rupees"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-muted">
                    <span>Current (~₹760 Cr)</span>
                    <span>Guided Scale (₹3,500 Cr)</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-ink/10 bg-parchment-deep px-4 py-3">
                <span className="text-xs font-semibold text-ink-muted">
                  Estimated time to clear Rs 98,073 Cr
                </span>
                <span className="font-display text-2xl font-bold text-terracotta">
                  {yearsToClear} years
                </span>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>

        <p className="mt-5 font-mono text-[11px] text-ink-muted">{copy.sources}</p>
      </div>
    </section>
  )
}
