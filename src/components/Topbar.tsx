import { Bell, Command, Menu, Moon, Search, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { View } from '../App'
import { transactions } from '../data'
import { Avatar, cn } from './ui'
import { useToast } from './Toast'

const titles: Record<View, { title: string; crumb: string }> = {
  overview: { title: 'Ringkasan', crumb: 'Dasbor' },
  analytics: { title: 'Analitik', crumb: 'Dasbor' },
  customers: { title: 'Pelanggan', crumb: 'Dasbor' },
  transactions: { title: 'Transaksi', crumb: 'Keuangan' },
  reports: { title: 'Laporan', crumb: 'Keuangan' },
  settings: { title: 'Pengaturan', crumb: 'Sistem' },
}

export default function Topbar({
  view,
  onMenu,
  dark,
  onToggleTheme,
  onSearch,
}: {
  view: View
  onMenu: () => void
  dark: boolean
  onToggleTheme: () => void
  onSearch: () => void
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const toast = useToast()

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-canvas/75 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="focus-ring rounded-lg p-2 text-muted transition hover:bg-elevated hover:text-ink lg:hidden"
          aria-label="Buka menu"
        >
          <Menu size={20} />
        </button>

        <div className="hidden min-w-0 sm:block">
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-faint">
            {titles[view].crumb}
            <span className="text-line">/</span>
            <span className="text-muted">{titles[view].title}</span>
          </p>
          <h1 className="truncate font-display text-lg font-semibold tracking-tight">
            {titles[view].title}
          </h1>
        </div>

        <button
          onClick={onSearch}
          className="focus-ring group ml-auto flex h-9 items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 text-left text-xs text-faint transition hover:border-brand-400/30 hover:text-muted sm:w-64"
        >
          <Search size={15} />
          <span className="hidden flex-1 sm:block">Cari apa saja…</span>
          <kbd className="hidden items-center gap-0.5 rounded-md border border-line bg-panel px-1.5 py-0.5 text-[10px] font-medium text-muted sm:flex">
            <Command size={9} /> K
          </kbd>
        </button>

        <button
          onClick={onToggleTheme}
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated/60 text-muted transition hover:text-ink"
          aria-label="Ganti tema"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <div className="relative" ref={ref}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="focus-ring relative flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated/60 text-muted transition hover:text-ink"
            aria-label="Notifikasi"
          >
            <Bell size={16} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose ring-2 ring-panel" />
          </button>

          <div
            className={cn(
              'absolute right-0 top-11 w-72 origin-top-right rounded-2xl border border-line bg-panel p-2 shadow-2xl transition-all duration-150',
              notifOpen ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0',
            )}
          >
            <div className="flex items-center justify-between px-2 py-1.5">
              <p className="text-xs font-semibold">Notifikasi</p>
              <span className="rounded-full bg-brand-500/20 px-2 py-0.5 text-[10px] font-bold text-brand-600 dark:text-brand-300">
                3 baru
              </span>
            </div>
            {transactions.slice(0, 3).map((t) => (
              <div key={t.id} className="flex items-start gap-2.5 rounded-xl px-2 py-2 transition hover:bg-elevated">
                <Avatar initials={t.initials} hue={t.hue} size="xs" />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-ink">
                    {t.status === 'Gagal' ? 'Pembayaran gagal' : 'Pembayaran diterima'}
                  </p>
                  <p className="truncate text-[10px] text-muted">
                    {t.name} • {t.plan}
                  </p>
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                setNotifOpen(false)
                toast('Semua notifikasi ditandai sudah dibaca.')
              }}
              className="mt-1 w-full rounded-lg py-1.5 text-[11px] font-semibold text-brand-600 dark:text-brand-300 transition hover:bg-brand-500/10"
            >
              Tandai semua dibaca
            </button>
          </div>
        </div>

        <button className="focus-ring flex items-center gap-2 rounded-xl border border-line bg-elevated/60 p-1 pr-2.5 transition hover:border-brand-400/30">
          <Avatar initials="NP" hue="from-brand-400 to-violet" size="xs" />
          <span className="hidden text-xs font-semibold sm:block">Nadia</span>
        </button>
      </div>
    </header>
  )
}
