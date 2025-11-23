"use client"

import { useState } from "react"
import { Menu, X, Search, User } from "lucide-react"

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-stone-950/95 backdrop-blur border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-full" />
          <span className="text-xl font-bold">FloraVision.</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-gray-400 hover:text-white transition">
            About
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition">
            Herb Type
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition">
            Care
          </a>
          <a href="#" className="text-sm text-gray-400 hover:text-white transition">
            Contact
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Search className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition" />
          <User className="w-5 h-5 text-gray-400 cursor-pointer hover:text-white transition" />

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-stone-900 border-t border-stone-800 p-4 space-y-4">
          <a href="#" className="block text-sm text-gray-400 hover:text-white">
            About
          </a>
          <a href="#" className="block text-sm text-gray-400 hover:text-white">
            Herb Type
          </a>
          <a href="#" className="block text-sm text-gray-400 hover:text-white">
            Care
          </a>
          <a href="#" className="block text-sm text-gray-400 hover:text-white">
            Contact
          </a>
        </div>
      )}
    </header>
  )
}
