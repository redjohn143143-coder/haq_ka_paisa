import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

export type RevealDirection =
  | 'left'
  | 'right'
  | 'bottom'
  | 'top'
  | 'zoom'
  | 'stamp'

interface ScrollRevealProps {
  children: ReactNode
  direction?: RevealDirection
  delayMs?: number
  className?: string
  threshold?: number
}

const DIRECTION_CLASS: Record<RevealDirection, string> = {
  left: 'reveal-from-left',
  right: 'reveal-from-right',
  bottom: 'reveal-from-bottom',
  top: 'reveal-from-top',
  zoom: 'reveal-pop-zoom',
  stamp: 'reveal-stamp',
}

export function ScrollReveal({
  children,
  direction = 'bottom',
  delayMs = 0,
  className = '',
  threshold = 0.14,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`reveal-base ${DIRECTION_CLASS[direction]} ${
        visible ? 'reveal-visible' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

interface TiltCardProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function TiltCard({
  children,
  className = '',
  intensity = 7,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    const rotateY = x * intensity
    const rotateX = -y * intensity
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`tilt-card ${className}`}
    >
      {children}
    </div>
  )
}

interface AnimatedCounterProps {
  target: number
  decimals?: number
  prefix?: string
  suffix?: string
  durationMs?: number
}

export function AnimatedCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 1100,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [value, setValue] = useState(target)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            const start = performance.now()
            const step = (now: number) => {
              const progress = Math.min(1, (now - start) / durationMs)
              const eased = 1 - Math.pow(1 - progress, 3)
              setValue(target * eased)
              if (progress < 1) {
                requestAnimationFrame(step)
              } else {
                setValue(target)
              }
            }
            requestAnimationFrame(step)
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, durationMs])

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('en-IN')

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setProgress(0)
        return
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-1 bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-linear-to-r from-terracotta via-brass to-emerald-civic transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
