import { CalendarDays, Download, Plus, Target, TrendingUp } from 'lucide-react'
import type { View } from '../../App'
import { rangeMeta, stats } from '../../data'
import ActivityFeed from '../ActivityFeed'
import RevenueChart from '../RevenueChart'
import StatCard from '../StatCard'
import TrafficDonut from '../TrafficDonut'
import TransactionsTable from '../TransactionsTable'
import { Progress } from '../ui'
import { useToast } from '../Toast'

export default function Overview({ onNavigate }: { onNavigate: (v: View) => void }) {
  const toast = useToast()

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            Semua sistem normal
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-[28px]">
            Selamat malam, <span className="brand-text">Nadia</span>
          </h2>
          <p className="mt-1 text-sm text-muted">
            Berikut ringkasan performa Northwind hari ini — semuanya terlihat sehat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 text-xs font-medium text-muted">
            <CalendarDays size={14} /> 1 – 30 Des 2026
          </span>
          <button
            onClick={() => toast('Laporan sedang disiapkan — tautan dikirim ke email Anda.')}
            className="focus-ring inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 text-xs font-semibold text-muted transition hover:text-ink"
          >
            <Download size={14} /> Ekspor
          </button>
          <button
            onClick={() => onNavigate('reports')}
            className="brand-btn focus-ring inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-white"
          >
            <Plus size={15} /> Buat laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s, i) => (
          <StatCard key={s.id} stat={s} index={i} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <TrafficDonut />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TransactionsTable limit={5} onViewAll={() => onNavigate('transactions')} />
        </div>
        <div className="space-y-4">
          <div className="card overflow-hidden p-5">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-[15px] font-semibold tracking-tight">Target Bulanan</h2>
                <p className="mt-0.5 text-xs text-muted">Desember 2026</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-300 ring-1 ring-brand-400/20">
                <Target size={15} />
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-display text-2xl font-bold tracking-tight">Rp 482,9 jt</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-mint">92,9%</span>
            </div>
            <Progress value={92.9} color="linear-gradient(90deg,#5b86ff,#a78bfa)" className="mt-3 h-2" />
            <div className="mt-2 flex items-center justify-between text-[11px] text-muted">
              <span>dari Rp 520 jt</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-mint">
                <TrendingUp size={11} /> {rangeMeta['30d'].delta}
              </span>
            </div>
          </div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
