// Visual helpers for project placeholders

const GRADIENTS = [
  'from-blue-600 to-blue-900',
  'from-sky-500 to-blue-700',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-orange-500',
  'from-slate-700 to-slate-950',
]

export function initials(name = '') {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('') || '?'
  )
}

export function gradientFor(id = '') {
  const sum = [...id].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  return GRADIENTS[sum % GRADIENTS.length]
}

export function formatDate(value) {
  if (!value) return ''
  return new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
}

// Rough reading time for the project description, blog style
export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export const STATUS_FILTERS = [
  { value: 'all', label: 'All Projects' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'on-hold', label: 'On Hold' },
  { value: 'completed', label: 'Completed' },
]
