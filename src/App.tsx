import { useEffect, useMemo, useState } from 'react'
import {
  ChartNoAxesCombined,
  CornerDownLeft,
  FileText,
  LayoutDashboard,
  ReceiptText,
  Search,
  Settings as SettingsIcon,
  Users,
} from 'lucide-react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Analytics from './components/views/Analytics'
import Customers from './components/views/Customers'
import Overview from './components/views/Overview'
import Reports from './components/views/Reports'
import Settings from './components/views/Settings'
import Transactions from './components/views/Transactions'
import { cn } from './components/ui'

export type View = 'overview' | 'analytics' | 'customers' | 'transactions' | 'reports' | 'settings'

const commands: Array<{ id: View; label: string; group: string; icon: typeof LayoutDashboard }> = [
  { id: 'overview', label: 'Ringkasan', group: 'Navigasi', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analitik', group: 'Navigasi', icon: ChartNoAxesCombined },
  { id: 'customers', label: 'Pelanggan', group: 'Navigasi', icon: Users },
  { id: 'transactions', label: 'Transaksi', group: 'Keuangan', icon: ReceiptText },
  { id: 'reports', label: 'Laporan', group: 'Keuangan', icon: FileText },
  { id: 'settings', label: 'Pengaturan', group: 'Sistem', icon: SettingsIcon },
]

export default function App() {
  const [view, setView] = useState<View>('overview')
  const [dark, setDark] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('lumina-theme')
    if (saved === 'light') setDark(false)
    if (saved === 'dark') setDark(true)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('lumina-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion)
  }, [reduceMotion])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
      if (e.key === 'Escape') {
        setPaletteOpen(false)
        setSidebarOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setPaletteOpen(false)
    setQuery('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])

  const results = useMemo(() => {
    const q = query.toLowerCase().trim()
    return commands.filter((c) => !q || c.label.toLowerCase().includes(q))
  }, [query])

  return (
    <div className="min-h-screen">
      <Sidebar
        view={view}
        setView={setView}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pl-[272px]">
        <Topbar
          view={view}
          onMenu={() => setSidebarOpen(true)}
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onSearch={() => setPaletteOpen(true)}
        />

        <main className="px-4 pb-12 pt-5 sm:px-6 lg:px-8">
          <div key={view} className="animate-fade-up">
            {view === 'overview' && <Overview onNavigate={setView} />}
            {view === 'analytics' && <Analytics />}
            {view === 'customers' && <Customers />}
            {view === 'transactions' && <Transactions />}
            {view === 'reports' && <Reports />}
            {view === 'settings' && (
              <Settings
                dark={dark}
                setTheme={setDark}
                reduceMotion={reduceMotion}
                setReduceMotion={setReduceMotion}
              />
            )}
          </div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-line pt-5 text-[11px] text-faint sm:flex-row">
            <span>© 2026 Lumina Analytics. Semua hak dilindungi.</span>
            <span className="flex items-center gap-4">
              <span className="transition hover:text-muted">Status</span>
              <span className="transition hover:text-muted">Privasi</span>
              <span className="transition hover:text-muted">Dokumentasi</span>
            </span>
          </footer>
        </main>
      </div>

      <div
        className={cn(
          'fixed inset-0 z-[60] flex items-start justify-center bg-slate-950/60 p-4 pt-[12vh] backdrop-blur-sm transition-opacity',
          paletteOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setPaletteOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={cn(
            'w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl transition-all duration-150',
            paletteOpen ? 'translate-y-0 scale-100' : '-translate-y-2 scale-95',
          )}
        >
          <div className="flex items-center gap-2.5 border-b border-line px-4">
            <Search size={17} className="text-faint" />
            <input
              autoFocus={paletteOpen}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari halaman atau aksi…"
              className="h-12 flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
            />
            <kbd className="rounded-md border border-line bg-elevated px-1.5 py-0.5 text-[10px] font-medium text-muted">
              ESC
            </kbd>
          </div>

          <div className="max-h-72 overflow-y-auto p-2">
            {results.length === 0 && (
              <p className="px-3 py-6 text-center text-xs text-muted">Tidak ada hasil untuk “{query}”.</p>
            )}
            {results.map((c) => (
              <button
                key={c.id}
                onClick={() => setView(c.id)}
                className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-elevated"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-elevated text-muted ring-1 ring-line group-hover:text-brand-600 dark:text-brand-300">
                  <c.icon size={15} />
                </span>
                <span className="flex-1 text-xs font-semibold text-ink">{c.label}</span>
                <span className="text-[10px] uppercase tracking-wider text-faint">{c.group}</span>
                <CornerDownLeft size={13} className="text-faint opacity-0 transition group-hover:opacity-100" />
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[10px] text-faint">
            <span>{results.length} hasil</span>
            <span className="flex items-center gap-3">
              <span>↑↓ navigasi</span>
              <span>↵ buka</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
