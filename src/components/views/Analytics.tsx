import { ArrowDownRight, ArrowUpRight, Globe2, MousePointerClick, Timer, Users2 } from 'lucide-react'
import { channels, countries, funnel } from '../../data'
import { cn, Progress } from '../ui'

const mini = [
  { label: 'Total sesi', value: '324.104', delta: '+12,8%', up: true, icon: Users2 },
  { label: 'Tingkat pentalan', value: '38,4%', delta: '-4,1%', up: true, icon: MousePointerClick },
  { label: 'Durasi rata-rata', value: '4m 12s', delta: '+9,3%', up: true, icon: Timer },
  { label: 'Sesi per pengguna', value: '3,8', delta: '-1,2%', up: false, icon: Globe2 },
]

export default function Analytics() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {mini.map((m, i) => (
          <div
            key={m.label}
            className="card animate-fade-up p-4 sm:p-5"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-muted ring-1 ring-line">
                <m.icon size={15} />
              </span>
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-[11px] font-semibold',
                  m.up ? 'text-emerald-600 dark:text-mint' : 'text-rose-600 dark:text-rose',
                )}
              >
                {m.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {m.delta}
              </span>
            </div>
            <p className="mt-3 text-[11px] font-medium text-muted">{m.label}</p>
            <p className="mt-0.5 font-display text-xl font-bold tracking-tight">{m.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="card p-5 sm:p-6 xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-[15px] font-semibold tracking-tight">Performa Kanal</h2>
              <p className="mt-0.5 text-xs text-muted">Sesi per kanal • 30 hari terakhir</p>
            </div>
            <span className="chip">Relatif terhadap kanal terbaik</span>
          </div>

          <div className="mt-6 space-y-5">
            {channels.map((c, i) => (
              <div key={c.name} className="group">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{c.name}</span>
                  <span className="flex items-center gap-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-0.5 text-[11px] font-semibold',
                        c.delta >= 0 ? 'text-emerald-600 dark:text-mint' : 'text-rose-600 dark:text-rose',
                      )}
                    >
                      {c.delta >= 0 ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {Math.abs(c.delta)}%
                    </span>
                    <span className="w-9 text-right font-semibold tabular-nums text-muted">{c.value} rb</span>
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-elevated">
                  <div
                    className="h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-110"
                    style={{
                      width: `${c.value}%`,
                      background: `linear-gradient(90deg, ${c.color}, ${c.color}aa)`,
                      boxShadow: `0 0 14px -2px ${c.color}99`,
                      transitionDelay: `${i * 70}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <h2 className="font-display text-[15px] font-semibold tracking-tight">Pendapatan per Negara</h2>
          <p className="mt-0.5 text-xs text-muted">Kontribusi terhadap total</p>
          <div className="mt-5 space-y-4">
            {countries.map((c) => (
              <div key={c.name} className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-[10px] font-bold tracking-wide text-muted ring-1 ring-line">
                  {c.flag}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">{c.name}</span>
                    <span className="text-muted">{c.value}</span>
                  </div>
                  <Progress
                    value={parseFloat(c.value)}
                    color="#5b86ff"
                    className="mt-1.5 h-1"
                  />
                </div>
                <span className="w-20 text-right text-[11px] font-semibold text-muted">{c.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-[15px] font-semibold tracking-tight">Corong Konversi</h2>
            <p className="mt-0.5 text-xs text-muted">Dari kunjungan hingga pembelian</p>
          </div>
          <span className="chip">Konversi total 3,84%</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-5">
          {funnel.map((f, i) => (
            <div key={f.label} className="relative">
              <div
                className="rounded-xl border border-line bg-elevated/50 p-4 transition hover:border-brand-400/30"
                style={{
                  background: `linear-gradient(160deg, rgba(91,134,255,${0.16 - i * 0.025}), rgba(167,139,250,${0.1 - i * 0.015}))`,
                }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">{f.label}</p>
                <p className="mt-1.5 font-display text-lg font-bold tracking-tight">
                  {f.value.toLocaleString('id-ID')}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-brand-600 dark:text-brand-300">{f.pct}%</p>
              </div>
              {i < funnel.length - 1 && (
                <span className="absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-[10px] text-faint sm:flex">
                  ›
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
