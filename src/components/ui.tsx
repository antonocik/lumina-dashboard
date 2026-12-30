import type { ReactNode } from 'react'

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

export function Avatar({
  initials,
  hue = 'from-brand-400 to-violet',
  size = 'md',
  ring = false,
}: {
  initials: string
  hue?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  ring?: boolean
}) {
  const sizes = {
    xs: 'h-7 w-7 text-[10px]',
    sm: 'h-9 w-9 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-14 w-14 text-lg',
  }
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-semibold text-white shadow-inner',
        sizes[size],
        hue,
        ring && 'ring-2 ring-panel',
      )}
    >
      {initials}
    </span>
  )
}

export function Badge({
  children,
  tone = 'neutral',
  dot = false,
}: {
  children: ReactNode
  tone?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  dot?: boolean
}) {
  const tones = {
    success: 'bg-mint/10 text-emerald-600 dark:text-mint border-mint/25',
    warning: 'bg-amber/10 text-amber-600 dark:text-amber border-amber/25',
    danger: 'bg-rose/10 text-rose-600 dark:text-rose border-rose/25',
    info: 'bg-brand-400/10 text-brand-600 dark:text-brand-300 border-brand-400/25',
    neutral: 'bg-elevated text-muted border-line',
  }
  const dots = {
    success: 'bg-mint',
    warning: 'bg-amber',
    danger: 'bg-rose',
    info: 'bg-brand-400',
    neutral: 'bg-faint',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
        tones[tone],
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dots[tone])} />}
      {children}
    </span>
  )
}

export function Sparkline({
  data,
  color,
  className,
}: {
  data: number[]
  color: string
  className?: string
}) {
  const w = 120
  const h = 36
  const min = Math.min(...data)
  const max = Math.max(...data)
  const span = max - min || 1
  const step = w / (data.length - 1)
  const points = data.map((d, i) => [i * step, h - ((d - min) / span) * (h - 6) - 3])
  const path = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ')
  const area = `${path} L${w},${h} L0,${h} Z`
  const id = `spark-${color.replace('#', '')}-${data[0]}`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={cn('h-9 w-28', className)} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function Progress({
  value,
  color = '#5b86ff',
  className,
}: {
  value: number
  color?: string
  className?: string
}) {
  return (
    <div className={cn('h-1.5 w-full overflow-hidden rounded-full bg-elevated', className)}>
      <div
        className="h-full rounded-full transition-[width] duration-700 ease-out"
        style={{ width: `${Math.min(100, value)}%`, background: color }}
      />
    </div>
  )
}

export function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="font-display text-[15px] font-semibold tracking-tight text-ink">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}
