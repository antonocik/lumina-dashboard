import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { traffic } from '../data'
import { cn } from './ui'

const R = 56
const C = 2 * Math.PI * R

export default function TrafficDonut() {
  const [active, setActive] = useState<number | null>(null)
  const total = traffic.reduce((s, t) => s + t.value, 0)
  let offset = 0
  const segments = traffic.map((t) => {
    const len = (t.value / total) * C
    const seg = { ...t, len, offset }
    offset += len
    return seg
  })

  const focus = active !== null ? traffic[active] : null

  return (
    <div className="card flex flex-col p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="font-display text-[15px] font-semibold tracking-tight">Sumber Trafik</h2>
          <p className="mt-0.5 text-xs text-muted">324.104 sesi • 30 hari</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-mint/10 px-2 py-1 text-[11px] font-semibold text-emerald-600 dark:text-mint">
          <ArrowUpRight size={12} /> 12,8%
        </span>
      </div>

      <div className="relative mx-auto mt-4 h-[168px] w-[168px]">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
          <circle cx="80" cy="80" r={R} fill="none" stroke="currentColor" className="text-elevated" strokeWidth="15" />
          {segments.map((s, i) => (
            <circle
              key={s.label}
              cx="80"
              cy="80"
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth={active === i ? 19 : 15}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(s.len - 4, 0)} ${C - Math.max(s.len - 4, 0)}`}
              strokeDashoffset={-s.offset}
              opacity={active === null || active === i ? 1 : 0.32}
              className="cursor-pointer transition-all duration-300"
              style={{ filter: active === i ? `drop-shadow(0 0 8px ${s.color})` : undefined }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-faint">
            {focus ? focus.label : 'Total sesi'}
          </span>
          <span className="mt-0.5 font-display text-2xl font-bold tracking-tight">
            {focus ? `${focus.value}%` : '324 rb'}
          </span>
          <span className="text-[11px] text-muted">{focus ? focus.sessions : '+12,8% MoM'}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {traffic.map((t, i) => (
          <button
            key={t.label}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-1.5 py-1 text-left transition',
              active === i && 'bg-elevated',
            )}
          >
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: t.color }} />
            <span className="text-xs font-medium text-ink">{t.label}</span>
            <span className="ml-auto text-[11px] text-muted">{t.sessions}</span>
            <span className="w-9 text-right text-xs font-semibold tabular-nums">{t.value}%</span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-line bg-elevated/50 px-3 py-2">
          <p className="text-[10px] font-medium text-faint">Pengguna baru</p>
          <p className="mt-0.5 text-xs font-semibold text-ink">18,4 rb</p>
        </div>
        <div className="rounded-xl border border-line bg-elevated/50 px-3 py-2">
          <p className="text-[10px] font-medium text-faint">Kembali</p>
          <p className="mt-0.5 text-xs font-semibold text-ink">305,7 rb</p>
        </div>
      </div>

      <div className="mt-auto flex items-start gap-2 rounded-xl border border-brand-400/20 bg-brand-500/5 p-3 pt-3">
        <Sparkles size={14} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" />
        <p className="text-[11px] leading-relaxed text-muted">
          Trafik organik naik <span className="font-semibold text-ink">12,4%</span> — kanal dengan pertumbuhan tercepat.
        </p>
      </div>
    </div>
  )
}
