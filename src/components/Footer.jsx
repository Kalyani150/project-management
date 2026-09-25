
import logo from "../assets/Projectlogo.png";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">

          {/* Logo & Description */}
          <div>
            <img
              src={logo}
              alt="ProjectHub Logo"
              className="mb-4 h-12 w-auto object-contain"
            />

            <p className="max-w-sm text-sm leading-6 text-gray-400">
              ProjectHub is a professional project management and showcase
              platform for managing and presenting projects efficiently.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a
                  href="/"
                  className="transition hover:text-white"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="transition hover:text-white"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/projects"
                  className="transition hover:text-white"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="transition hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm text-gray-400">

              {/* Email */}
              <a
                href="mailto:info@projecthub.com"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail size={18} className="shrink-0" />
                <span>info@projecthub.com</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone size={18} className="shrink-0" />
                <span>+91 98765 43210</span>
              </a>

              {/* Google Maps */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad,Telangana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MapPin size={18} className="shrink-0" />
                <span>Hyderabad, Telangana</span>
              </a>

            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ProjectHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

