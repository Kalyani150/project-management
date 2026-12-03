import { useCallback, useState } from 'react'
import { ToastContext } from './toast.js'

const STYLES = {
  success: 'bg-emerald-50 border-emerald-500 text-emerald-800',
  error: 'bg-rose-50 border-rose-500 text-rose-800',
  info: 'bg-sky-50 border-sky-500 text-sky-800',
}
const ICONS = { success: '✓', error: '✕', info: 'i' }

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const remove = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id))
  }, [])

  const show = useCallback(
    (message, type = 'info') => {
      const id = Date.now() + Math.random()
      setToasts((list) => [...list, { id, message, type }])
      setTimeout(() => remove(id), 4000)
    },
    [remove],
  )

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-3 sm:w-96">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="alert"
            className={`flex items-start gap-3 rounded-lg border-l-4 p-4 shadow-lg ${STYLES[t.type]}`}
          >
            <span className="font-bold">{ICONS[t.type]}</span>
            <p className="flex-1 text-sm">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-sm opacity-60 hover:opacity-100" aria-label="Close">
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
