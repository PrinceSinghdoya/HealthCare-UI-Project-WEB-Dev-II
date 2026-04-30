import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Helper to highlight active link
  const isActive = (path) => location.pathname === path;

  // Only show navbar when logged in
  if (!user) return null;

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">H+</span>
            </div>
            <span className="font-semibold text-slate-800 text-lg tracking-tight">
              MediBook
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/dashboard"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/dashboard")
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:text-teal-700 hover:bg-slate-50"
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/doctors"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/doctors")
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:text-teal-700 hover:bg-slate-50"
              }`}
            >
              Doctors
            </Link>
          </div>

          {/* User info + logout */}
          <div className="hidden md:flex items-center gap-3">
            <span className="text-sm text-slate-500">
              Hello,{" "}
              <span className="font-medium text-slate-700 capitalize">
                {user.name}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <div className="w-5 h-0.5 bg-current mb-1"></div>
            <div className="w-5 h-0.5 bg-current mb-1"></div>
            <div className="w-5 h-0.5 bg-current"></div>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden pb-4 pt-2 space-y-1 border-t border-slate-100">
            <Link
              to="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm text-slate-700 hover:bg-teal-50 rounded-lg"
            >
              Dashboard
            </Link>
            <Link
              to="/doctors"
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2 text-sm text-slate-700 hover:bg-teal-50 rounded-lg"
            >
              Doctors
            </Link>
            <div className="px-4 py-2 text-xs text-slate-400">{user.email}</div>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}