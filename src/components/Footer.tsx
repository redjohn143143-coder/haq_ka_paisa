import type { CopyBundle } from '../data/translations'

interface FooterProps {
  copy: CopyBundle['footer']
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer className="no-print border-t border-ink/10 bg-[#050a08] py-10 text-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-brass">
            Haq Ka Paisa
          </p>
          <p className="mt-1 font-mono text-xs text-ink/85">{copy.credit}</p>
        </div>

        <p className="max-w-xl text-xs leading-relaxed text-ink-muted">
          {copy.disclaimer}
        </p>
      </div>
    </footer>
  )
}
