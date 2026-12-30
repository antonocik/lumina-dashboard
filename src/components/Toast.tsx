import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { CheckCircle2, Info, X } from 'lucide-react'

type Tone = 'success' | 'info'
type Toast = { id: number; message: string; tone: Tone }

const ToastContext = createContext<(message: string, tone?: Tone) => void>(() => {})

export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const idRef = useRef(0)

  const dismiss = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const notify = useCallback(
    (message: string, tone: Tone = 'success') => {
      const id = ++idRef.current
      setToasts((list) => [...list.slice(-2), { id, message, tone }])
      window.setTimeout(() => dismiss(id), 4500)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[70] flex w-[calc(100%-2.5rem)] max-w-xs flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="pointer-events-auto flex animate-fade-up items-start gap-2.5 rounded-xl border border-line bg-panel/95 px-3.5 py-3 shadow-2xl backdrop-blur"
          >
            {t.tone === 'success' ? (
              <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-600 dark:text-mint" />
            ) : (
              <Info size={17} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" />
            )}
            <p className="flex-1 text-xs font-medium leading-relaxed text-ink">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="focus-ring rounded-md p-0.5 text-faint transition hover:text-ink"
              aria-label="Tutup notifikasi"
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
