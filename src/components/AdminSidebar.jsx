import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ConfirmDialog } from './Feedback.jsx'
import { ArrowLeftIcon, FolderIcon, MenuIcon, XIcon } from './Icons.jsx'

const LINKS = [
  { to: '/admin/projects', label: 'Projects', icon: FolderIcon },
]

const linkClass = ({ isActive }) =>
  `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 transition ${isActive ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-slate-800 hover:text-white'}`

export default function AdminSidebar() {
  const [open, setOpen] = useState(false)
  const [confirmLeave, setConfirmLeave] = useState(false)
  const navigate = useNavigate()
  const close = () => setOpen(false)

  const askToLeave = () => {
    close()
    setConfirmLeave(true)
  }

  const leaveToWebsite = () => {
    setConfirmLeave(false)
    navigate('/')
  }

  return (
    <>
      {/* Mobile header */}
      <div className="fixed top-0 left-0 z-40 flex h-16 w-full items-center justify-between bg-slate-900 px-4 text-white md:hidden">
        <div>
          <p className="text-xl font-bold text-blue-400">ProjectHub</p>
          <p className="text-xs text-gray-400">Admin Panel</p>
        </div>
        <button onClick={() => setOpen(!open)} className="rounded-lg p-2 hover:bg-slate-800" aria-label="Toggle menu">
          {open ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {open && <div onClick={close} className="fixed inset-0 z-40 bg-black/50 md:hidden" />}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-64 flex-col bg-slate-900 text-white transition-transform duration-300 md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="border-b border-slate-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-blue-400">ProjectHub</p>
              <p className="mt-1 text-sm text-gray-400">Admin Panel</p>
            </div>
            <button onClick={close} className="rounded-lg p-2 text-gray-400 hover:bg-slate-800 hover:text-white md:hidden" aria-label="Close menu">
              <XIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-gray-500">Manage</p>
          {LINKS.map(({ to, label, icon: IconCmp, end }) => (
            <NavLink key={to} to={to} end={end} onClick={close} className={linkClass}>
              <IconCmp className="h-5 w-5" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-700 p-4">
          <button
            type="button"
            onClick={askToLeave}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Website</span>
          </button>
        </div>
      </aside>

      <ConfirmDialog
        open={confirmLeave}
        title="Go to website?"
        message="You are about to leave the admin panel and open the public website."
        confirmText="Go to Website"
        icon={ArrowLeftIcon}
        tone="primary"
        onConfirm={leaveToWebsite}
        onCancel={() => setConfirmLeave(false)}
      />
    </>
  )
}
