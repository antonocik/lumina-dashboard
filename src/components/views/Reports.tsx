import { CalendarClock, Download, FileSpreadsheet, FileText, Plus, Sparkles } from 'lucide-react'
import { reports } from '../../data'
import { useToast } from '../Toast'

export default function Reports() {
  const toast = useToast()

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-brand-400/25 bg-gradient-to-br from-brand-500/20 via-violet/10 to-transparent p-6">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-lg">
            <span className="chip border-brand-400/30 bg-brand-500/10 text-brand-600 dark:text-brand-300">
              <Sparkles size={12} /> Baru
            </span>
            <h2 className="mt-3 font-display text-xl font-bold tracking-tight sm:text-2xl">
              Laporan otomatis dengan AI
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Biarkan Lumina merangkum performa bulanan, menyoroti anomali, dan mengirimkannya ke inbox tim Anda.
            </p>
          </div>
          <button
            onClick={() => toast('Laporan otomatis berhasil dijadwalkan.')}
            className="brand-btn focus-ring inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold text-white"
          >
            <Plus size={16} /> Jadwalkan laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((r, i) => {
          const isSheet = r.type === 'XLSX' || r.type === 'CSV'
          return (
            <div
              key={r.name}
              className="card group animate-fade-up p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/30"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-elevated text-brand-600 dark:text-brand-300 ring-1 ring-line">
                  {isSheet ? <FileSpreadsheet size={18} /> : <FileText size={18} />}
                </span>
                <span className="chip">{r.type}</span>
              </div>
              <h3 className="mt-3.5 text-sm font-semibold text-ink">{r.name}</h3>
              <p className="mt-0.5 text-xs text-muted">{r.period}</p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[11px] text-faint">
                <span className="inline-flex items-center gap-1">
                  <CalendarClock size={11} /> {r.updated}
                </span>
                <button
                  onClick={() => toast(`Mengunduh ${r.name}…`)}
                  className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-semibold text-brand-600 dark:text-brand-300 transition hover:bg-brand-500/10"
                >
                  <Download size={12} /> {r.size}
                </button>
              </div>
            </div>
          )
        })}

        <button
          onClick={() => toast('Editor laporan baru dibuka.', 'info')}
          className="focus-ring flex min-h-[180px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line text-muted transition hover:border-brand-400/40 hover:text-ink"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-elevated">
            <Plus size={18} />
          </span>
          <span className="text-xs font-semibold">Buat laporan baru</span>
        </button>
      </div>
    </div>
  )
}
