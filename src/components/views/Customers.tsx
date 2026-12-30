import { Download, Search, UserPlus, Users2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { customers, formatIDR, type Customer } from '../../data'
import { Avatar, Badge, cn } from '../ui'
import { useToast } from '../Toast'

const planTone: Record<Customer['plan'], 'info' | 'neutral' | 'success'> = {
  Enterprise: 'info',
  Business: 'success',
  Starter: 'neutral',
}
const statusTone: Record<Customer['status'], 'success' | 'info' | 'warning'> = {
  Aktif: 'success',
  'Uji coba': 'info',
  Berisiko: 'warning',
}

const segments = [
  { label: 'Total pelanggan', value: '12.480', detail: '+6,4% bulan ini' },
  { label: 'Aktif', value: '11.204', detail: '89,8% dari total' },
  { label: 'Uji coba', value: '842', detail: 'konversi 38%' },
  { label: 'Berisiko', value: '434', detail: 'perlu tindak lanjut' },
]

export default function Customers() {
  const [query, setQuery] = useState('')
  const [plan, setPlan] = useState<'Semua' | Customer['plan']>('Semua')
  const [status, setStatus] = useState<'Semua' | Customer['status']>('Semua')
  const toast = useToast()

  const rows = useMemo(
    () =>
      customers.filter((c) => {
        const q = query.toLowerCase().trim()
        const matchQuery =
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.company.toLowerCase().includes(q)
        return matchQuery && (plan === 'Semua' || c.plan === plan) && (status === 'Semua' || c.status === status)
      }),
    [query, plan, status],
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">Pelanggan</h2>
          <p className="mt-1 text-sm text-muted">Kelola basis pelanggan dan pantau kesehatannya.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => toast('Ekspor CSV dimulai — file akan tersedia sebentar lagi.')}
            className="focus-ring inline-flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 text-xs font-semibold text-muted transition hover:text-ink"
          >
            <Download size={14} /> Ekspor CSV
          </button>
          <button
            onClick={() => toast('Formulir pelanggan baru dibuka.', 'info')}
            className="brand-btn focus-ring inline-flex h-9 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-white"
          >
            <UserPlus size={15} /> Tambah pelanggan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {segments.map((s, i) => (
          <div key={s.label} className="card animate-fade-up p-4 sm:p-5" style={{ animationDelay: `${i * 60}ms` }}>
            <p className="text-[11px] font-medium text-muted">{s.label}</p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight">{s.value}</p>
            <p className="mt-0.5 text-[11px] text-faint">{s.detail}</p>
          </div>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-line p-4">
          <div className="relative flex-1 sm:max-w-xs">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, email, atau perusahaan…"
              className="focus-ring h-9 w-full rounded-xl border border-line bg-elevated/60 pl-9 pr-3 text-xs text-ink placeholder:text-faint"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-line bg-elevated/60 p-1">
            {(['Semua', 'Aktif', 'Uji coba', 'Berisiko'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={cn(
                  'focus-ring rounded-lg px-2.5 py-1 text-[11px] font-semibold transition',
                  status === s ? 'bg-panel text-ink shadow-sm ring-1 ring-line' : 'text-muted hover:text-ink',
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <select
            value={plan}
            onChange={(e) => setPlan(e.target.value as typeof plan)}
            className="focus-ring ml-auto h-9 rounded-xl border border-line bg-elevated/60 px-3 text-xs font-medium text-muted"
          >
            {['Semua', 'Enterprise', 'Business', 'Starter'].map((p) => (
              <option key={p} value={p}>
                {p === 'Semua' ? 'Semua paket' : p}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line text-[10px] uppercase tracking-wider text-faint">
                <th className="px-4 py-2.5 font-semibold sm:px-5">Pelanggan</th>
                <th className="px-4 py-2.5 font-semibold">Perusahaan</th>
                <th className="px-4 py-2.5 font-semibold">Paket</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5 text-right font-semibold">Total belanja</th>
                <th className="px-4 py-2.5 font-semibold">Bergabung</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.email} className="border-b border-line/60 transition-colors last:border-0 hover:bg-elevated/60">
                  <td className="px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-3">
                      <Avatar initials={c.initials} hue={c.hue} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold">{c.name}</p>
                        <p className="truncate text-[11px] text-muted">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">{c.company}</td>
                  <td className="px-4 py-3">
                    <Badge tone={planTone[c.plan]}>{c.plan}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone[c.status]} dot>
                      {c.status}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right text-[13px] font-semibold tabular-nums">
                    {formatIDR(c.spend)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-muted">{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {rows.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-elevated text-faint">
                <Users2 size={20} />
              </span>
              <p className="text-sm font-semibold">Tidak ada pelanggan ditemukan</p>
              <p className="text-xs text-muted">Coba ubah kata kunci atau filter yang dipilih.</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line px-4 py-3 text-[11px] text-muted">
          <span>
            Menampilkan {rows.length} dari {customers.length} pelanggan
          </span>
          <div className="flex items-center gap-1">
            <button className="focus-ring rounded-lg border border-line px-2.5 py-1 font-medium text-faint" disabled>
              Sebelumnya
            </button>
            <button
              onClick={() => toast('Memuat halaman berikutnya…', 'info')}
              className="focus-ring rounded-lg border border-line bg-elevated px-2.5 py-1 font-semibold text-ink"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
