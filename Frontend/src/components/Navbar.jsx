import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { toggleTheme } from "../redux/slice/themeSlice";
import { logout } from "../redux/slice/authSlice";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.theme.mode);
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);

  const isAuthenticated = Boolean(user && token);
  const isDark = theme === "dark";

  const navLinkClass = ({ isActive }) =>
    `text-sm transition ${
      isActive
        ? isDark
          ? "font-medium text-[#FAF9F4]"
          : "font-medium text-[#111111]"
        : isDark
          ? "text-[#A7A7A7] hover:text-[#FAF9F4]"
          : "text-[#4B5563] hover:text-[#111111]"
    }`;

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed left-0 right-0 top-0 z-50 border-b ${
        isDark
          ? "border-[#2B2E33] bg-[#111111]/95 text-[#FAF9F4] backdrop-blur-md"
          : "border-[#E7E7E7] bg-[#FAF9F4]/95 text-[#111111] backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-5 lg:px-8">
        {/* Logo */}
        <Link to="/" className="text-lg font-semibold tracking-tight">
          ResumeForge
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/features" className={navLinkClass}>
            Features
          </NavLink>

          <NavLink to="/templates" className={navLinkClass}>
            Templates
          </NavLink>

          <NavLink to="/dashboard" className={navLinkClass}>
            Dashboard
          </NavLink>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => dispatch(toggleTheme())}
            className={`flex h-10 w-10 items-center justify-center rounded-[12px] border transition md:h-9 md:w-9 ${
              isDark
                ? "border-[#3A3D43] hover:bg-[#191C21]"
                : "border-[#E0E0E0] hover:bg-[#E7E7E7]"
            }`}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>

          {/* Auth Button */}
          {isAuthenticated ? (
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleLogout}
              className={`rounded-[15px] px-4 py-2.5 text-sm font-medium transition ${
                isDark
                  ? "bg-[#FAF9F4] text-[#111111] hover:bg-[#E7E7E7]"
                  : "bg-[#111111] text-[#FAF9F4] hover:bg-[#191C21]"
              }`}
            >
              Logout
            </motion.button>
          ) : (
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/login"
                className={`rounded-[15px] px-4 py-2.5 text-sm font-medium transition ${
                  isDark
                    ? "bg-[#FAF9F4] text-[#111111] hover:bg-[#E7E7E7]"
                    : "bg-[#111111] text-[#FAF9F4] hover:bg-[#191C21]"
                }`}
              >
                Login
              </Link>
            </motion.div>
          )}
          {/* Mobile Navigation Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            className={`flex h-10 w-10 items-center justify-center rounded-[12px] border transition md:hidden ${
              isDark
                ? "border-[#3A3D43] hover:bg-[#191C21]"
                : "border-[#E0E0E0] hover:bg-[#E7E7E7]"
            }`}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`border-t px-4 pb-4 pt-3 md:hidden ${
          isDark ? "border-[#2B2E33] bg-[#111111]" : "border-[#E7E7E7] bg-[#FAF9F4]"
        } ${isMobileMenuOpen ? "block" : "hidden"}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1">
          {[
            ["Home", "/"],
            ["Features", "/features"],
            ["Templates", "/templates"],
            ["Dashboard", "/dashboard"],
          ].map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `${navLinkClass({ isActive })} rounded-xl px-3 py-3 ${
                  isDark ? "hover:bg-[#191C21]" : "hover:bg-[#E7E7E7]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}

          <Link
            to="/builder"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mt-2 rounded-xl px-3 py-3 text-center text-sm font-medium ${
              isDark
                ? "bg-[#FAF9F4] text-[#111111]"
                : "bg-[#111111] text-[#FAF9F4]"
            }`}
          >
            Create Resume
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
