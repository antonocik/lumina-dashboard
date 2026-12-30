import { ArrowDownLeft, ArrowUpRight, CreditCard, Download } from 'lucide-react'
import { transactions } from '../../data'
import TransactionsTable from '../TransactionsTable'
import { useToast } from '../Toast'

const summary = [
  { label: 'Berhasil', value: 'Rp 412,6 jt', count: '5.204 transaksi', icon: ArrowUpRight, tone: 'text-emerald-600 dark:text-mint bg-mint/10' },
  { label: 'Tertunda', value: 'Rp 48,2 jt', count: '312 transaksi', icon: CreditCard, tone: 'text-amber-600 dark:text-amber bg-amber/10' },
  { label: 'Gagal', value: 'Rp 22,1 jt', count: '76 transaksi', icon: ArrowDownLeft, tone: 'text-rose-600 dark:text-rose bg-rose/10' },
]

export default function Transactions() {
  const toast = useToast()

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">Transaksi</h2>
          <p className="mt-1 text-sm text-muted">Semua pembayaran masuk dalam satu tempat.</p>
        </div>
        <button
          onClick={() => toast('Ekspor transaksi dimulai…')}
          className="focus-ring inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 text-xs font-semibold text-muted transition hover:text-ink"
        >
          <Download size={14} /> Ekspor
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {summary.map((s, i) => (
          <div key={s.label} className="card animate-fade-up p-5" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">{s.label}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${s.tone}`}>
                <s.icon size={15} />
              </span>
            </div>
            <p className="mt-2 font-display text-xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-0.5 text-[11px] text-faint">{s.count}</p>
          </div>
        ))}
      </div>

      <TransactionsTable limit={transactions.length} />
    </div>
  )
}
