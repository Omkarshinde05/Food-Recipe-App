import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react"; // ✅ install: npm i lucide-react

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", name: "Home" },
    { path: "/about", name: "About" },
    { path: "/favorites", name: "Favorites" },
    { path: "/contact", name: "Contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        {/* 🍽️ Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-600">
          🍽️ RecipeFinder
        </Link>

        {/* 📱 Hamburger Button (mobile only) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-orange-600 focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* 🖥️ Desktop Links */}
        <div className="hidden md:flex gap-8 text-lg font-medium items-center">
          {navLinks.map(({ path, name }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `cursor-pointer pb-1 ${
                  isActive
                    ? "border-b-4 border-orange-500 text-orange-600"
                    : "text-gray-700 hover:text-orange-600"
                }`
              }
            >
              {name}
            </NavLink>
          ))}
          <NavLink to="/signpage">
            <button className="ml-4 px-5 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition">
              Sign In
            </button>
          </NavLink>
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-md flex flex-col items-center gap-6 py-6 transition-all duration-300 ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        {navLinks.map(({ path, name }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setMenuOpen(false)} // close menu on click
            className={({ isActive }) =>
              `block text-lg ${
                isActive
                  ? "text-orange-600 font-semibold"
                  : "text-gray-700 hover:text-orange-600"
              }`
            }
          >
            {name}
          </NavLink>
        ))}
        <NavLink to="/signpage" onClick={() => setMenuOpen(false)}>
          <button className="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition">
            Sign In
          </button>
        </NavLink>
      </div>
    </nav>
  );
}
