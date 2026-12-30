import {
  ChartNoAxesCombined,
  ChevronsUpDown,
  FileText,
  LayoutDashboard,
  ReceiptText,
  Settings,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react'
import type { View } from '../App'
import { Avatar, cn } from './ui'
import { useToast } from './Toast'

const groups: Array<{
  label: string
  items: Array<{ id: View; label: string; icon: typeof LayoutDashboard; badge?: string }>
}> = [
  {
    label: 'Utama',
    items: [
      { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
      { id: 'analytics', label: 'Analitik', icon: ChartNoAxesCombined },
      { id: 'customers', label: 'Pelanggan', icon: Users, badge: '9' },
    ],
  },
  {
    label: 'Keuangan',
    items: [
      { id: 'transactions', label: 'Transaksi', icon: ReceiptText },
      { id: 'reports', label: 'Laporan', icon: FileText },
    ],
  },
  {
    label: 'Sistem',
    items: [{ id: 'settings', label: 'Pengaturan', icon: Settings }],
  },
]

export default function Sidebar({
  view,
  setView,
  open,
  onClose,
}: {
  view: View
  setView: (v: View) => void
  open: boolean
  onClose: () => void
}) {
  const toast = useToast()

  return (
    <>
      <div
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        className={cn(
          'glass fixed inset-y-0 left-0 z-50 flex w-[272px] flex-col border-r border-line transition-transform duration-300 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <button
            onClick={() => setView('overview')}
            className="focus-ring flex items-center gap-2.5 rounded-lg"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 via-brand-500 to-violet shadow-glow">
              <Sparkles size={17} className="text-white" strokeWidth={2.4} />
            </span>
            <span className="text-left">
              <span className="block font-display text-[17px] font-bold leading-none tracking-tight">
                Lumina
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-faint">
                Analytics Suite
              </span>
            </span>
          </button>
          <button
            onClick={onClose}
            className="focus-ring rounded-lg p-1.5 text-muted hover:bg-elevated hover:text-ink lg:hidden"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-4">
          <button className="focus-ring group flex w-full items-center gap-2.5 rounded-xl border border-line bg-elevated/60 px-3 py-2.5 text-left transition hover:border-brand-400/30">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 text-[11px] font-bold text-white ring-1 ring-white/10">
              NW
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-ink">Northwind Inc.</span>
              <span className="block text-[10px] text-muted">Paket Enterprise</span>
            </span>
            <ChevronsUpDown size={14} className="text-faint transition group-hover:text-muted" />
          </button>
        </div>

        <nav className="mt-5 flex-1 space-y-6 overflow-y-auto px-4 pb-4">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-faint">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon
                  const active = view === item.id
                  return (
                    <button
                      key={item.id}
                      data-active={active}
                      onClick={() => {
                        setView(item.id)
                        onClose()
                      }}
                      className="nav-item focus-ring w-full"
                    >
                      <Icon size={17} strokeWidth={2.1} className={active ? 'text-brand-600 dark:text-brand-300' : ''} />
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto rounded-full bg-brand-500/20 px-2 py-0.5 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-4">
          <div className="relative overflow-hidden rounded-2xl border border-brand-400/20 bg-gradient-to-br from-brand-500/20 via-violet/10 to-transparent p-4">
            <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-brand-500/25 blur-2xl" />
            <div className="relative">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20">
                <Zap size={15} className="text-amber-600 dark:text-amber" />
              </span>
              <p className="mt-2.5 text-xs font-semibold text-ink">Coba Lumina Pro</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                Analitik prediktif, ekspor tanpa batas, dan 20 kursi tim.
              </p>
              <button
                onClick={() => toast('Permintaan upgrade dikirim ke tim sales.', 'info')}
                className="brand-btn focus-ring mt-3 w-full rounded-lg py-1.5 text-[11px] font-semibold text-white"
              >
                Upgrade sekarang
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-line p-4">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Avatar initials="NP" hue="from-brand-400 to-violet" size="sm" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-panel bg-mint" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-ink">Nadia Pratama</p>
              <p className="truncate text-[10px] text-muted">nadia@northwind.io</p>
            </div>
            <button
              onClick={() => setView('settings')}
              className="focus-ring rounded-lg p-1.5 text-faint transition hover:bg-elevated hover:text-ink"
              aria-label="Pengaturan profil"
            >
              <ChevronsUpDown size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
