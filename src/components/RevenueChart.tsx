import { useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react'
import { rangeMeta, revenueSeries, type Range } from '../data'
import { cn } from './ui'

const W = 720
const H = 260
const PAD = { top: 18, right: 16, bottom: 30, left: 44 }

function smoothPath(points: Array<[number, number]>) {
  if (points.length < 2) return ''
  let d = `M${points[0][0]},${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0]},${p2[1]}`
  }
  return d
}

export default function RevenueChart() {
  const [range, setRange] = useState<Range>('30d')
  const [hover, setHover] = useState<number | null>(null)
  const data = revenueSeries[range]
  const meta = rangeMeta[range]

  const { points, prevPoints, max, min } = useMemo(() => {
    const all = data.flatMap((d) => [d.value, d.prev])
    const max = Math.ceil(Math.max(...all) / 5) * 5
    const min = Math.max(0, Math.floor(Math.min(...all) / 5) * 5 - 5)
    const plotW = W - PAD.left - PAD.right
    const plotH = H - PAD.top - PAD.bottom
    const x = (i: number) => PAD.left + (i / (data.length - 1)) * plotW
    const y = (v: number) => PAD.top + plotH - ((v - min) / (max - min)) * plotH
    return {
      points: data.map((d, i) => [x(i), y(d.value)] as [number, number]),
      prevPoints: data.map((d, i) => [x(i), y(d.prev)] as [number, number]),
      max,
      min,
    }
  }, [data])

  const line = smoothPath(points)
  const prevLine = smoothPath(prevPoints)
  const area = `${line} L${points[points.length - 1][0]},${H - PAD.bottom} L${points[0][0]},${H - PAD.bottom} Z`
  const plotW = W - PAD.left - PAD.right
  const active = hover ?? null
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  const onMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * W
    const ratio = Math.min(1, Math.max(0, (x - PAD.left) / plotW))
    setHover(Math.round(ratio * (data.length - 1)))
  }

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[15px] font-semibold tracking-tight">Pendapatan</h2>
            <span className="chip">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> Live
            </span>
          </div>
          <div className="mt-2 flex items-end gap-3">
            <span className="font-display text-3xl font-bold tracking-tight">{meta.total}</span>
            <span
              className={cn(
                'mb-1 inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold',
                meta.positive ? 'bg-mint/10 text-emerald-600 dark:text-mint' : 'bg-rose/10 text-rose-600 dark:text-rose',
              )}
            >
              {meta.positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {meta.delta}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted">{meta.sub} • diperbarui 2 mnt lalu</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-line bg-elevated/60 p-1">
            {(['7d', '30d', '90d'] as Range[]).map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRange(r)
                  setHover(null)
                }}
                className={cn(
                  'focus-ring rounded-lg px-3 py-1.5 text-xs font-semibold transition-all',
                  range === r
                    ? 'bg-panel text-ink shadow-sm ring-1 ring-line'
                    : 'text-muted hover:text-ink',
                )}
              >
                {rangeMeta[r].label}
              </button>
            ))}
          </div>
          <button className="focus-ring hidden h-9 w-9 items-center justify-center rounded-xl border border-line bg-elevated/60 text-muted transition hover:text-ink sm:flex">
            <Download size={15} />
          </button>
        </div>
      </div>

      <div className="relative mt-5">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full touch-none select-none"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
          role="img"
          aria-label="Grafik pendapatan"
        >
          <defs>
            <linearGradient id="rev-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5b86ff" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#5b86ff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#5b86ff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="rev-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7aa2ff" />
              <stop offset="55%" stopColor="#5b86ff" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <filter id="rev-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {ticks.map((t) => {
            const y = PAD.top + (H - PAD.top - PAD.bottom) * t
            const val = Math.round(max - (max - min) * t)
            return (
              <g key={t}>
                <line
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  className="text-line"
                  strokeDasharray="3 6"
                  strokeWidth="1"
                />
                <text
                  x={PAD.left - 10}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-faint text-[10px]"
                >
                  {val}
                </text>
              </g>
            )
          })}

          <path d={prevLine} fill="none" stroke="currentColor" className="text-faint" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.7" />

          <g key={range} className="animate-draw" style={{ strokeDasharray: 1400 }}>
            <path d={area} fill="url(#rev-area)" stroke="none" />
            <path
              d={line}
              fill="none"
              stroke="url(#rev-line)"
              strokeWidth="2.6"
              strokeLinecap="round"
              filter="url(#rev-glow)"
            />
          </g>

          {data.map((d, i) => {
            const step = data.length > 20 ? 5 : data.length > 10 ? 2 : 1
            if (i % step !== 0 && i !== data.length - 1) return null
            return (
              <text
                key={d.label}
                x={points[i][0]}
                y={H - 8}
                textAnchor="middle"
                className="fill-faint text-[10px]"
              >
                {d.label}
              </text>
            )
          })}

          {active !== null && (
            <g>
              <line
                x1={points[active][0]}
                x2={points[active][0]}
                y1={PAD.top}
                y2={H - PAD.bottom}
                stroke="#5b86ff"
                strokeWidth="1"
                strokeDasharray="3 4"
                opacity="0.6"
              />
              <circle cx={points[active][0]} cy={points[active][1]} r="9" fill="#5b86ff" opacity="0.18" />
              <circle
                cx={points[active][0]}
                cy={points[active][1]}
                r="4.5"
                fill="#0b1020"
                stroke="#7aa2ff"
                strokeWidth="2.5"
              />
            </g>
          )}
        </svg>

        {active !== null && (
          <div
            className="pointer-events-none absolute top-2 z-10 -translate-x-1/2 rounded-xl border border-line bg-panel/95 px-3 py-2 shadow-xl backdrop-blur"
            style={{ left: `${(points[active][0] / W) * 100}%` }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-faint">
              {range === '30d' ? `Tanggal ${data[active].label}` : data[active].label}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-ink">
              Rp {data[active].value.toLocaleString('id-ID')} jt
            </p>
            <p className="text-[11px] text-muted">
              Periode lalu Rp {data[active].prev.toLocaleString('id-ID')} jt
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-line pt-4 text-[11px] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-400" /> Periode ini
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-faint" /> Periode lalu
        </span>
        <span className="ml-auto hidden items-center gap-1.5 sm:inline-flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          Data real-time
        </span>
      </div>
    </div>
  )
}
