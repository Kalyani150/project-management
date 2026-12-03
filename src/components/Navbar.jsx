import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/Projectlogo.png'
import { MenuIcon, XIcon } from './Icons.jsx'

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
]

const desktopLink = ({ isActive }) => `transition ${isActive ? 'font-semibold text-blue-600' : 'text-gray-700 hover:text-blue-600'}`
const mobileLink = ({ isActive }) =>
  `rounded-lg px-3 py-2 ${isActive ? 'bg-blue-50 font-semibold text-blue-600' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" onClick={close} className="flex items-center gap-2">
            <img src={logo} alt="ProjectHub Logo" className="h-10 w-auto object-contain" />
            <span className="text-xl font-bold text-gray-900">ProjectHub</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={desktopLink}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <XIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
          </button>
        </div>

        {open && (
          <div className="mt-4 border-t pt-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {LINKS.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} onClick={close} className={mobileLink}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
