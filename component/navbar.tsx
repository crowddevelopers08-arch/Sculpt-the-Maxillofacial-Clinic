"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="text-xl font-bold text-gray-900">
            CrowMedi
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Treatments
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Doctors
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </a>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
              Book Now
            </button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-700"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 pb-6 pt-2 space-y-4 bg-white border-t border-gray-200">
          <a href="#" className="block text-gray-700 font-medium">
            Home
          </a>
          <a href="#" className="block text-gray-700 font-medium">
            Treatments
          </a>
          <a href="#" className="block text-gray-700 font-medium">
            Doctors
          </a>
          <a href="#" className="block text-gray-700 font-medium">
            Contact
          </a>
          <button className="w-full bg-blue-600 text-white py-2 rounded-full">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  )
}
