import { AlertIcon, TrashIcon } from './Icons.jsx'

export function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-slate-500">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-blue-600" />
      </div>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="max-w-sm text-center text-xs text-slate-400">
        The server is on a free tier and may take up to a minute to wake up on the first request.
      </p>
    </div>
  )
}

export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse rounded-xl bg-white p-4 shadow-md">
          <div className="h-48 rounded-lg bg-gray-200" />
          <div className="mt-5 h-5 w-2/3 rounded bg-gray-200" />
          <div className="mt-3 h-3 w-1/2 rounded bg-gray-100" />
          <div className="mt-2 h-3 w-1/3 rounded bg-gray-100" />
          <div className="mt-4 h-3 w-full rounded bg-gray-100" />
          <div className="mt-6 h-10 w-32 rounded-lg bg-gray-200" />
        </div>
      ))}
    </div>
  )
}

// Grey placeholder rows for the admin table while projects load
export function TableSkeleton({ rows = 6 }) {
  return (
    <div className="mt-8 animate-pulse">
      <div className="grid grid-cols-1 gap-4 min-[300px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-[88px] rounded-xl bg-white shadow-sm" />
        ))}
      </div>
      <div className="mt-8 h-10 w-2/3 rounded-lg bg-gray-200" />
      <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="h-12 bg-gray-50" />
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 border-t border-gray-100 px-5 py-4">
            <div className="h-12 w-16 shrink-0 rounded-lg bg-gray-200" />
            <div className="h-4 w-1/4 rounded bg-gray-200" />
            <div className="h-4 w-1/6 rounded bg-gray-100" />
            <div className="h-4 w-1/6 rounded bg-gray-100" />
            <div className="ml-auto h-6 w-20 rounded-full bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  )
}

// Grey placeholder for the edit form while the project loads
export function FormSkeleton() {
  return (
    <div className="mx-auto max-w-4xl animate-pulse p-6 md:p-10">
      <div className="h-4 w-16 rounded bg-gray-200" />
      <div className="mt-4 h-8 w-1/3 rounded bg-gray-200" />
      <div className="mt-2 h-4 w-1/2 rounded bg-gray-100" />
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="mt-8 space-y-4 rounded-2xl bg-white p-6 shadow-sm">
          <div className="h-5 w-1/4 rounded bg-gray-200" />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-10 rounded-xl bg-gray-100" />
            <div className="h-10 rounded-xl bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600">
        <AlertIcon className="h-6 w-6" />
      </div>
      <p className="mt-4 font-semibold text-slate-900">Something went wrong</p>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Try again
        </button>
      )}
    </div>
  )
}

const STATUS_STYLES = {
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'in-progress': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  'on-hold': 'bg-slate-100 text-slate-600 ring-slate-500/20',
}
const STATUS_DOTS = {
  completed: 'bg-emerald-500',
  'in-progress': 'bg-amber-500',
  'on-hold': 'bg-slate-400',
}

export function StatusBadge({ status, className = '' }) {
  const value = (status || 'unknown').toLowerCase()
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${
        STATUS_STYLES[value] || 'bg-slate-100 text-slate-600 ring-slate-500/20'
      } ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOTS[value] || 'bg-slate-400'}`} />
      {value.replace('-', ' ')}
    </span>
  )
}

const CONFIRM_TONES = {
  danger: { iconBox: 'bg-rose-100 text-rose-600', button: 'bg-rose-600 hover:bg-rose-700' },
  primary: { iconBox: 'bg-blue-100 text-blue-600', button: 'bg-blue-600 hover:bg-blue-700' },
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmText = 'Delete',
  loadingText = 'Deleting...',
  icon: IconCmp = TrashIcon,
  tone = 'danger',
  onConfirm,
  onCancel,
  loading,
}) {
  if (!open) return null
  const colors = CONFIRM_TONES[tone] || CONFIRM_TONES.danger
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" onClick={onCancel}>
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex gap-4">
          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${colors.iconBox}`}>
            <IconCmp className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">{message}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onCancel}
            disabled={loading}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50 ${colors.button}`}
          >
            {loading ? loadingText : confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}
