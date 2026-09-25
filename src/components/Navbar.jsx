import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/Projectlogo.png";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="border-b bg-white">
      <div className="mx-auto max-w-7xl px-6 py-4">

        {/* Top Navbar */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" onClick={closeMenu}>
            <img
              src={logo}
              alt="ProjectHub Logo"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              className="text-gray-700 transition hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="text-gray-700 transition hover:text-blue-600"
            >
              About
            </Link>

            <Link
              to="/projects"
              className="text-gray-700 transition hover:text-blue-600"
            >
              Projects
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 transition hover:text-blue-600"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Login */}
          <Link
            to="/login"
            className="hidden rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700 md:block"
          >
            Login
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 border-t pt-4 md:hidden">

            <nav className="flex flex-col gap-4">

              <Link
                to="/"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                About
              </Link>

              <Link
                to="/projects"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Projects
              </Link>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Contact
              </Link>

              {/* Mobile Login */}
              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-lg bg-blue-600 px-5 py-2 text-center text-white hover:bg-blue-700"
              >
                Login
              </Link>

            </nav>
          </div>
        )}

      </div>
    </header>
  );
}