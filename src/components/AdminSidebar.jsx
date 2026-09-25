import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  LogOut,
  Menu,
  X,
} from "lucide-react";

export default function AdminSidebar() {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    navigate("/login");
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ========================= */}
      {/* Mobile Header */}
      {/* ========================= */}

      <div className="fixed left-0 top-0 z-40 flex h-16 w-full items-center justify-between bg-slate-900 px-4 text-white md:hidden">

        <div>
          <h1 className="text-xl font-bold text-blue-400">
            ProjectHub
          </h1>

          <p className="text-xs text-gray-400">
            Admin Panel
          </p>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 hover:bg-slate-800"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>

      {/* ========================= */}
      {/* Mobile Overlay */}
      {/* ========================= */}

      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* ========================= */}
      {/* Sidebar */}
      {/* ========================= */}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-slate-900 text-white transition-transform duration-300 md:translate-x-0 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="border-b border-slate-700 p-6">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-2xl font-bold text-blue-400">
                ProjectHub
              </h1>

              <p className="mt-1 text-sm text-gray-400">
                Admin Panel
              </p>
            </div>

            {/* Close button - Mobile only */}
            <button
              onClick={closeSidebar}
              className="rounded-lg p-2 text-gray-400 hover:bg-slate-800 hover:text-white md:hidden"
            >
              <X size={22} />
            </button>

          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">

          {/* Dashboard */}
          <Link
            to="/admin/dashboard"
            onClick={closeSidebar}
            className="mb-2 flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800"
          >
            <LayoutDashboard size={20} />

            <span>
              Dashboard
            </span>
          </Link>

          {/* Projects */}
          <Link
            to="/admin/projects"
            onClick={closeSidebar}
            className="mb-2 flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800"
          >
            <FolderKanban size={20} />

            <span>
              Projects
            </span>
          </Link>

          {/* Contact */}
          <Link
            to="/admin/contact"
            onClick={closeSidebar}
            className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800"
          >
            <MessageSquare size={20} />

            <span>
              Contact
            </span>
          </Link>

        </nav>

        {/* Logout */}
        <div className="border-t border-slate-700">

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-400 hover:bg-slate-800"
          >
            <LogOut size={20} />

            <span>
              Logout
            </span>
          </button>

        </div>

      </aside>
    </>
  );
}