import { Link } from 'react-router-dom'
import logo from '../assets/Projectlogo.png'
import { MailIcon, MapPinIcon, PhoneIcon } from './Icons.jsx'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img src={logo} alt="ProjectHub Logo" className="h-12 w-auto object-contain" />
              <span className="text-xl font-bold">ProjectHub</span>
            </div>
            <p className="max-w-sm text-sm leading-6 text-gray-400">
              ProjectHub is a professional project management and showcase platform for managing and presenting projects
              efficiently.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition hover:text-white">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact Us</h3>
            <div className="space-y-4 text-sm text-gray-400">
              <a href="mailto:info@projecthub.com" className="flex items-center gap-3 transition hover:text-white">
                <MailIcon className="h-[18px] w-[18px] shrink-0" /> info@projecthub.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-3 transition hover:text-white">
                <PhoneIcon className="h-[18px] w-[18px] shrink-0" /> +91 98765 43210
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C+Telangana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MapPinIcon className="h-[18px] w-[18px] shrink-0" /> Hyderabad, Telangana
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center">
          <p className="text-sm text-gray-500">© {YEAR} ProjectHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
