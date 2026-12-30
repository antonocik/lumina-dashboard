import { ArrowDownRight, ArrowUpRight, CreditCard, Percent, Receipt, Users, Wallet } from 'lucide-react'
import type { Stat } from '../data'
import { cn, Sparkline } from './ui'

const icons = {
  revenue: Wallet,
  customers: Users,
  conversion: Percent,
  orders: Receipt,
} as const

const accents = {
  brand: { color: '#7aa2ff', bg: 'bg-brand-500/10 text-brand-600 dark:text-brand-300', ring: 'ring-brand-400/20' },
  violet: { color: '#a78bfa', bg: 'bg-violet/10 text-violet', ring: 'ring-violet/20' },
  mint: { color: '#34d399', bg: 'bg-mint/10 text-emerald-600 dark:text-mint', ring: 'ring-mint/20' },
  amber: { color: '#fbbf24', bg: 'bg-amber/10 text-amber-600 dark:text-amber', ring: 'ring-amber/20' },
} as const

export default function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const Icon = icons[stat.icon] ?? CreditCard
  const accent = accents[stat.accent]

  return (
    <div
      className="card group animate-fade-up overflow-hidden p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/30"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-xl ring-1',
            accent.bg,
            accent.ring,
          )}
        >
          <Icon size={18} strokeWidth={2.2} />
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold',
            stat.positive ? 'bg-mint/10 text-emerald-600 dark:text-mint' : 'bg-rose/10 text-rose-600 dark:text-rose',
          )}
        >
          {stat.positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {stat.delta}
        </span>
      </div>

      <p className="mt-4 text-xs font-medium text-muted">{stat.label}</p>
      <div className="mt-1 flex items-end justify-between gap-2">
        <span className="font-display text-[26px] font-bold leading-none tracking-tight">
          {stat.value}
        </span>
        <Sparkline data={stat.spark} color={accent.color} className="mb-0.5 opacity-80 transition group-hover:opacity-100" />
      </div>
      <p className="mt-2 text-[11px] text-faint">{stat.caption}</p>
    </div>
  )
}
