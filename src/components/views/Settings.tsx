import { useState } from 'react'
import { Bell, Check, MonitorSmartphone, Moon, Palette, ShieldCheck, Sun, UserRound } from 'lucide-react'
import { cn } from '../ui'
import { useToast } from '../Toast'

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'focus-ring relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200',
        checked ? 'bg-brand-500' : 'bg-line',
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200',
          checked ? 'translate-x-[22px]' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}

export default function Settings({
  dark,
  setTheme,
  reduceMotion,
  setReduceMotion,
}: {
  dark: boolean
  setTheme: (dark: boolean) => void
  reduceMotion: boolean
  setReduceMotion: (v: boolean) => void
}) {
  const [notifs, setNotifs] = useState({ email: true, product: false, security: true })
  const toast = useToast()

  const themes = [
    { id: 'dark', label: 'Gelap', icon: Moon, active: dark },
    { id: 'light', label: 'Terang', icon: Sun, active: !dark },
  ] as const

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">Pengaturan</h2>
        <p className="mt-1 text-sm text-muted">Sesuaikan profil, tampilan, dan preferensi notifikasi.</p>
      </div>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <UserRound size={16} className="text-brand-600 dark:text-brand-300" />
          <h3 className="font-display text-sm font-semibold">Profil</h3>
        </div>
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-violet text-xl font-bold text-white shadow-glow">
              NP
            </span>
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-panel bg-mint text-[10px] text-slate-900">
              <Check size={12} strokeWidth={3} />
            </span>
          </div>
          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[11px] font-medium text-muted">Nama lengkap</span>
              <input
                defaultValue="Nadia Pratama"
                className="focus-ring h-9 w-full rounded-xl border border-line bg-elevated/60 px-3 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-medium text-muted">Email</span>
              <input
                defaultValue="nadia@northwind.io"
                className="focus-ring h-9 w-full rounded-xl border border-line bg-elevated/60 px-3 text-xs text-ink"
              />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-[11px] font-medium text-muted">Perusahaan</span>
              <input
                defaultValue="Northwind Inc."
                className="focus-ring h-9 w-full rounded-xl border border-line bg-elevated/60 px-3 text-xs text-ink"
              />
            </label>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => toast('Perubahan profil berhasil disimpan.')}
            className="brand-btn focus-ring rounded-xl px-4 py-2 text-xs font-semibold text-white"
          >
            Simpan perubahan
          </button>
        </div>
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Palette size={16} className="text-violet" />
          <h3 className="font-display text-sm font-semibold">Tampilan</h3>
        </div>

        <p className="mt-4 text-[11px] font-medium text-muted">Tema</p>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:max-w-sm">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id === 'dark')}
              className={cn(
                'focus-ring flex items-center gap-2.5 rounded-xl border p-3 text-left transition',
                t.active
                  ? 'border-brand-400/60 bg-brand-500/10 ring-1 ring-brand-400/30'
                  : 'border-line bg-elevated/40 hover:border-brand-400/30',
              )}
            >
              <span
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-lg',
                  t.active ? 'bg-brand-500/20 text-brand-600 dark:text-brand-300' : 'bg-panel text-muted',
                )}
              >
                <t.icon size={15} />
              </span>
              <span className="text-xs font-semibold">{t.label}</span>
              {t.active && <Check size={14} className="ml-auto text-brand-600 dark:text-brand-300" />}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs font-semibold">
              <MonitorSmartphone size={14} className="text-muted" /> Kurangi animasi
            </p>
            <p className="mt-0.5 text-[11px] text-muted">Matikan transisi dan animasi agar lebih ringan.</p>
          </div>
          <Switch checked={reduceMotion} onChange={setReduceMotion} label="Kurangi animasi" />
        </div>
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-amber-600 dark:text-amber" />
          <h3 className="font-display text-sm font-semibold">Notifikasi</h3>
        </div>
        <div className="mt-3 divide-y divide-line">
          {[
            { key: 'email' as const, title: 'Ringkasan email', desc: 'Terima ringkasan performa setiap Senin.' },
            { key: 'product' as const, title: 'Pembaruan produk', desc: 'Info fitur baru dan peningkatan Lumina.' },
            { key: 'security' as const, title: 'Peringatan keamanan', desc: 'Login baru dan aktivitas mencurigakan.' },
          ].map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-xs font-semibold">{row.title}</p>
                <p className="mt-0.5 text-[11px] text-muted">{row.desc}</p>
              </div>
              <Switch
                checked={notifs[row.key]}
                onChange={(v) => setNotifs((n) => ({ ...n, [row.key]: v }))}
                label={row.title}
              />
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-mint/20 bg-mint/5 p-3">
          <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-600 dark:text-mint" />
          <p className="text-[11px] leading-relaxed text-muted">
            Akun Anda dilindungi autentikasi dua faktor. Terakhir diverifikasi 3 hari lalu.
          </p>
        </div>
      </section>
    </div>
  )
}
