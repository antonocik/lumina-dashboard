import { ArrowUpRight, MoreHorizontal } from 'lucide-react'
import { formatIDR, transactions, type TxnStatus } from '../data'
import { Avatar, Badge, cn } from './ui'

const statusTone: Record<TxnStatus, 'success' | 'warning' | 'danger'> = {
  Lunas: 'success',
  Tertunda: 'warning',
  Gagal: 'danger',
}

export default function TransactionsTable({
  limit,
  onViewAll,
}: {
  limit?: number
  onViewAll?: () => void
}) {
  const rows = limit ? transactions.slice(0, limit) : transactions

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-5 pb-4 pt-5 sm:px-6">
        <div>
          <h2 className="font-display text-[15px] font-semibold tracking-tight">Transaksi Terbaru</h2>
          <p className="mt-0.5 text-xs text-muted">{transactions.length} transaksi hari ini</p>
        </div>
        <button
          onClick={onViewAll}
          className="focus-ring inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-brand-600 dark:text-brand-300 transition hover:bg-brand-500/10"
        >
          Lihat semua <ArrowUpRight size={13} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-y border-line text-[10px] uppercase tracking-wider text-faint">
              <th className="px-5 py-2.5 font-semibold sm:px-6">Pelanggan</th>
              <th className="px-4 py-2.5 font-semibold">Paket</th>
              <th className="px-4 py-2.5 font-semibold">Tanggal</th>
              <th className="px-4 py-2.5 text-right font-semibold">Jumlah</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="w-10 px-3 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr
                key={t.id}
                className="group border-b border-line/60 transition-colors last:border-0 hover:bg-elevated/60"
              >
                <td className="px-5 py-3 sm:px-6">
                  <div className="flex items-center gap-3">
                    <Avatar initials={t.initials} hue={t.hue} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-ink">{t.name}</p>
                      <p className="truncate text-[11px] text-muted">{t.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="chip">{t.plan}</span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-muted">{t.date}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right text-[13px] font-semibold tabular-nums">
                  {formatIDR(t.amount)}
                </td>
                <td className="px-4 py-3">
                  <Badge tone={statusTone[t.status]} dot>
                    {t.status}
                  </Badge>
                </td>
                <td className="px-3 py-3">
                  <button className={cn('focus-ring rounded-lg p-1.5 text-faint opacity-0 transition group-hover:opacity-100 hover:bg-panel hover:text-ink')}>
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
