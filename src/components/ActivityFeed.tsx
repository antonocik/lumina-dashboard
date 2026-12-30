import { activity } from '../data'
import { cn } from './ui'

const tones = {
  mint: 'bg-mint shadow-[0_0_0_4px_rgba(52,211,153,0.12)]',
  brand: 'bg-brand-400 shadow-[0_0_0_4px_rgba(91,134,255,0.12)]',
  rose: 'bg-rose shadow-[0_0_0_4px_rgba(251,113,133,0.12)]',
  violet: 'bg-violet shadow-[0_0_0_4px_rgba(167,139,250,0.12)]',
  amber: 'bg-amber shadow-[0_0_0_4px_rgba(251,191,36,0.12)]',
} as const

export default function ActivityFeed() {
  return (
    <div className="card flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-[15px] font-semibold tracking-tight">Aktivitas</h2>
          <p className="mt-0.5 text-xs text-muted">Pembaruan terakhir</p>
        </div>
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
        </span>
      </div>

      <ol className="relative mt-5 flex-1 space-y-5 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-line">
        {activity.map((a, i) => (
          <li key={a.title} className="relative flex gap-3.5 pl-0">
            <span className={cn('relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full', tones[a.tone])} />
            <div className="min-w-0 -translate-y-0.5">
              <p className="text-[13px] font-semibold leading-tight text-ink">{a.title}</p>
              <p className="mt-0.5 truncate text-[11px] text-muted">{a.detail}</p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wide text-faint">{a.time}</p>
            </div>
            {i === 0 && <span className="ml-auto h-fit rounded-full bg-brand-500/10 px-2 py-0.5 text-[10px] font-semibold text-brand-600 dark:text-brand-300">Baru</span>}
          </li>
        ))}
      </ol>

      <button className="focus-ring mt-5 w-full rounded-xl border border-line bg-elevated/60 py-2 text-xs font-semibold text-muted transition hover:border-brand-400/30 hover:text-ink">
        Muat aktivitas lainnya
      </button>
    </div>
  )
}
