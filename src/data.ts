export type Range = '7d' | '30d' | '90d'

export type SeriesPoint = { label: string; value: number; prev: number }

const weekly = [
  { label: 'Sen', value: 12.4, prev: 10.8 },
  { label: 'Sel', value: 14.1, prev: 12.2 },
  { label: 'Rab', value: 11.8, prev: 12.9 },
  { label: 'Kam', value: 16.2, prev: 13.7 },
  { label: 'Jum', value: 18.9, prev: 15.4 },
  { label: 'Sab', value: 15.4, prev: 14.1 },
  { label: 'Min', value: 21.3, prev: 16.2 },
]

const monthly = [
  9.2, 10.1, 9.8, 11.4, 12.2, 11.6, 13.1, 12.8, 14.6, 15.2, 14.1, 16.8, 15.9,
  17.4, 16.2, 18.1, 19.4, 18.2, 20.1, 19.6, 21.8, 20.9, 22.4, 21.6, 23.9, 22.8,
  24.6, 23.7, 26.1, 25.4,
].map((value, i) => ({
  label: `${i + 1}`,
  value,
  prev: Math.round((value * 0.82 + Math.sin(i / 2) * 1.1) * 10) / 10,
}))

const quarterly = [
  { label: 'W1', value: 42, prev: 36 },
  { label: 'W2', value: 48, prev: 39 },
  { label: 'W3', value: 45, prev: 41 },
  { label: 'W4', value: 54, prev: 43 },
  { label: 'W5', value: 58, prev: 47 },
  { label: 'W6', value: 55, prev: 49 },
  { label: 'W7', value: 64, prev: 51 },
  { label: 'W8', value: 69, prev: 54 },
  { label: 'W9', value: 66, prev: 57 },
  { label: 'W10', value: 74, prev: 59 },
  { label: 'W11', value: 81, prev: 62 },
  { label: 'W12', value: 88, prev: 68 },
]

export const revenueSeries: Record<Range, SeriesPoint[]> = {
  '7d': weekly,
  '30d': monthly,
  '90d': quarterly,
}

export const rangeMeta: Record<
  Range,
  { label: string; total: string; delta: string; positive: boolean; sub: string }
> = {
  '7d': { label: '7 hari', total: 'Rp 110,1 jt', delta: '+18,2%', positive: true, sub: 'vs minggu lalu' },
  '30d': { label: '30 hari', total: 'Rp 482,9 jt', delta: '+24,6%', positive: true, sub: 'vs bulan lalu' },
  '90d': { label: '90 hari', total: 'Rp 1,42 m', delta: '+31,4%', positive: true, sub: 'vs kuartal lalu' },
}

export type Stat = {
  id: string
  label: string
  value: string
  delta: string
  positive: boolean
  caption: string
  icon: 'revenue' | 'customers' | 'conversion' | 'orders'
  spark: number[]
  accent: 'brand' | 'violet' | 'mint' | 'amber'
}

export const stats: Stat[] = [
  {
    id: 'revenue',
    label: 'Total Pendapatan',
    value: 'Rp 482,9 jt',
    delta: '+18,2%',
    positive: true,
    caption: 'dari target Rp 520 jt',
    icon: 'revenue',
    spark: [8, 12, 10, 15, 13, 18, 17, 22, 21, 26, 24, 29],
    accent: 'brand',
  },
  {
    id: 'customers',
    label: 'Pelanggan Aktif',
    value: '12.480',
    delta: '+6,4%',
    positive: true,
    caption: '842 pelanggan baru',
    icon: 'customers',
    spark: [14, 13, 15, 16, 15, 18, 19, 18, 21, 22, 21, 24],
    accent: 'violet',
  },
  {
    id: 'conversion',
    label: 'Tingkat Konversi',
    value: '3,84%',
    delta: '-0,6%',
    positive: false,
    caption: 'dari 324 rb sesi',
    icon: 'conversion',
    spark: [22, 20, 23, 21, 19, 20, 18, 19, 17, 18, 16, 17],
    accent: 'amber',
  },
  {
    id: 'orders',
    label: 'Rata-rata Pesanan',
    value: 'Rp 86,4 rb',
    delta: '+2,1%',
    positive: true,
    caption: '5.592 transaksi',
    icon: 'orders',
    spark: [12, 14, 13, 15, 17, 16, 18, 17, 19, 18, 20, 21],
    accent: 'mint',
  },
]

export type Traffic = {
  label: string
  value: number
  color: string
  sessions: string
}

export const traffic: Traffic[] = [
  { label: 'Organik', value: 42, color: '#5b86ff', sessions: '136,1 rb' },
  { label: 'Berbayar', value: 27, color: '#a78bfa', sessions: '87,5 rb' },
  { label: 'Sosial', value: 18, color: '#38bdf8', sessions: '58,3 rb' },
  { label: 'Rujukan', value: 13, color: '#34d399', sessions: '42,1 rb' },
]

export type TxnStatus = 'Lunas' | 'Tertunda' | 'Gagal'

export type Transaction = {
  id: string
  name: string
  email: string
  plan: 'Enterprise' | 'Business' | 'Starter'
  amount: number
  status: TxnStatus
  date: string
  initials: string
  hue: string
}

export const transactions: Transaction[] = [
  { id: 'INV-2041', name: 'Nadia Pratama', email: 'nadia@northwind.io', plan: 'Enterprise', amount: 12500000, status: 'Lunas', date: 'Hari ini, 09:42', initials: 'NP', hue: 'from-brand-400 to-violet' },
  { id: 'INV-2040', name: 'Rizky Hidayat', email: 'rizky@karsa.dev', plan: 'Business', amount: 4850000, status: 'Lunas', date: 'Hari ini, 08:15', initials: 'RH', hue: 'from-mint to-sky' },
  { id: 'INV-2039', name: 'Clara Wijaya', email: 'clara@lumio.co', plan: 'Starter', amount: 890000, status: 'Tertunda', date: 'Kemarin, 21:03', initials: 'CW', hue: 'from-amber to-rose' },
  { id: 'INV-2038', name: 'Bagas Saputra', email: 'bagas@vertex.id', plan: 'Business', amount: 4850000, status: 'Lunas', date: 'Kemarin, 16:48', initials: 'BS', hue: 'from-violet to-brand-400' },
  { id: 'INV-2037', name: 'Ayu Lestari', email: 'ayu@serat.studio', plan: 'Enterprise', amount: 12500000, status: 'Gagal', date: 'Kemarin, 11:27', initials: 'AL', hue: 'from-rose to-amber' },
  { id: 'INV-2036', name: 'Dimas Kurnia', email: 'dimas@orbit.app', plan: 'Starter', amount: 890000, status: 'Lunas', date: '28 Des, 19:12', initials: 'DK', hue: 'from-sky to-mint' },
  { id: 'INV-2035', name: 'Sinta Maulida', email: 'sinta@papaya.id', plan: 'Business', amount: 4850000, status: 'Lunas', date: '28 Des, 14:05', initials: 'SM', hue: 'from-brand-400 to-sky' },
  { id: 'INV-2034', name: 'Fajar Nugroho', email: 'fajar@quanta.io', plan: 'Enterprise', amount: 12500000, status: 'Tertunda', date: '27 Des, 10:38', initials: 'FN', hue: 'from-violet to-rose' },
]

export type Channel = {
  name: string
  value: number
  delta: number
  color: string
}

export const channels: Channel[] = [
  { name: 'Pencarian organik', value: 84, delta: 12.4, color: '#5b86ff' },
  { name: 'Iklan berbayar', value: 63, delta: 8.1, color: '#a78bfa' },
  { name: 'Media sosial', value: 47, delta: 21.7, color: '#38bdf8' },
  { name: 'Email marketing', value: 38, delta: -3.2, color: '#34d399' },
  { name: 'Afiliasi', value: 26, delta: 5.6, color: '#fbbf24' },
  { name: 'Langsung', value: 19, delta: -1.4, color: '#fb7185' },
]

export const funnel = [
  { label: 'Mengunjungi situs', value: 324000, pct: 100 },
  { label: 'Melihat produk', value: 148500, pct: 46 },
  { label: 'Menambah ke keranjang', value: 42900, pct: 13.2 },
  { label: 'Checkout', value: 18600, pct: 5.7 },
  { label: 'Pembelian', value: 12440, pct: 3.8 },
]

export const countries = [
  { name: 'Indonesia', flag: 'ID', value: '48,2%', amount: 'Rp 232,7 jt' },
  { name: 'Singapura', flag: 'SG', value: '21,4%', amount: 'Rp 103,4 jt' },
  { name: 'Malaysia', flag: 'MY', value: '14,1%', amount: 'Rp 68,1 jt' },
  { name: 'Australia', flag: 'AU', value: '9,6%', amount: 'Rp 46,4 jt' },
  { name: 'Lainnya', flag: 'WW', value: '6,7%', amount: 'Rp 32,3 jt' },
]

export type Customer = {
  name: string
  email: string
  company: string
  plan: 'Enterprise' | 'Business' | 'Starter'
  spend: number
  status: 'Aktif' | 'Uji coba' | 'Berisiko'
  initials: string
  hue: string
  joined: string
}

export const customers: Customer[] = [
  { name: 'Nadia Pratama', email: 'nadia@northwind.io', company: 'Northwind', plan: 'Enterprise', spend: 184200000, status: 'Aktif', initials: 'NP', hue: 'from-brand-400 to-violet', joined: '12 Mar 2023' },
  { name: 'Rizky Hidayat', email: 'rizky@karsa.dev', company: 'Karsa Studio', plan: 'Business', spend: 96400000, status: 'Aktif', initials: 'RH', hue: 'from-mint to-sky', joined: '04 Jun 2023' },
  { name: 'Clara Wijaya', email: 'clara@lumio.co', company: 'Lumio', plan: 'Starter', spend: 12400000, status: 'Uji coba', initials: 'CW', hue: 'from-amber to-rose', joined: '18 Des 2026' },
  { name: 'Bagas Saputra', email: 'bagas@vertex.id', company: 'Vertex Labs', plan: 'Business', spend: 72100000, status: 'Aktif', initials: 'BS', hue: 'from-violet to-brand-400', joined: '22 Sep 2023' },
  { name: 'Ayu Lestari', email: 'ayu@serat.studio', company: 'Serat', plan: 'Enterprise', spend: 148900000, status: 'Berisiko', initials: 'AL', hue: 'from-rose to-amber', joined: '30 Jan 2022' },
  { name: 'Dimas Kurnia', email: 'dimas@orbit.app', company: 'Orbit', plan: 'Starter', spend: 8600000, status: 'Aktif', initials: 'DK', hue: 'from-sky to-mint', joined: '11 Nov 2024' },
  { name: 'Sinta Maulida', email: 'sinta@papaya.id', company: 'Papaya', plan: 'Business', spend: 54300000, status: 'Aktif', initials: 'SM', hue: 'from-brand-400 to-sky', joined: '07 Feb 2024' },
  { name: 'Fajar Nugroho', email: 'fajar@quanta.io', company: 'Quanta', plan: 'Enterprise', spend: 132400000, status: 'Aktif', initials: 'FN', hue: 'from-violet to-rose', joined: '15 Agu 2022' },
  { name: 'Maya Anggraini', email: 'maya@tirta.id', company: 'Tirta', plan: 'Starter', spend: 5200000, status: 'Uji coba', initials: 'MA', hue: 'from-amber to-mint', joined: '23 Des 2026' },
]

export const activity = [
  { title: 'Pembayaran diterima', detail: 'Nadia Pratama • Rp 12,5 jt', time: '2 mnt lalu', tone: 'mint' as const },
  { title: 'Pelanggan baru mendaftar', detail: 'Maya Anggraini • Tirta', time: '18 mnt lalu', tone: 'brand' as const },
  { title: 'Tagihan gagal diproses', detail: 'Ayu Lestari • Kartu ditolak', time: '1 jam lalu', tone: 'rose' as const },
  { title: 'Laporan bulanan siap', detail: 'November 2026 • PDF', time: '3 jam lalu', tone: 'violet' as const },
  { title: 'Target kuartal tercapai', detail: 'Pendapatan 104% dari target', time: '5 jam lalu', tone: 'amber' as const },
]

export const reports = [
  { name: 'Ringkasan Pendapatan', period: 'Desember 2026', size: '2,4 MB', type: 'PDF', updated: 'Hari ini' },
  { name: 'Laporan Pelanggan', period: 'Q4 2026', size: '1,8 MB', type: 'XLSX', updated: 'Kemarin' },
  { name: 'Performa Kanal', period: '30 hari terakhir', size: '860 KB', type: 'PDF', updated: '2 hari lalu' },
  { name: 'Rekap Transaksi', period: 'Desember 2026', size: '3,1 MB', type: 'CSV', updated: '3 hari lalu' },
  { name: 'Analisis Retensi', period: 'Tahunan 2026', size: '1,2 MB', type: 'PDF', updated: '1 minggu lalu' },
]

export const formatIDR = (n: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)
