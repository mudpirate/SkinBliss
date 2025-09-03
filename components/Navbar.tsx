"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react"; // icon library

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-100 fixed w-full top-0 left-0  z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-black">
            Skin
            <span className="italic font-extralight">Bliss</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-5 items-center">
            <a href="#about" className="text-black font-normal hover:text-gray-600">
              About
            </a>
            <a href="#pricing" className="text-black font-normal hover:text-gray-600">
              Pricing
            </a>
            <a href="#ai" className="text-black font-normal hover:text-gray-600">
              Analysis
            </a>
           
            <button className="px-4 py-1 border border-black text-white bg-black rounded-lg hover:bg-gray-100">
              Login
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-black">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 pt-4 pb-6 space-y-4">
            <a
              href="#about"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#pricing"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#ai"
              className="block text-black hover:text-gray-600"
              onClick={() => setIsOpen(false)}
            >
              AI-Analysis
            </a>
            <button className="w-full px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800">
              Get Started
            </button>
            <button className="w-full px-4 py-2 border border-black text-black rounded-lg hover:bg-gray-100">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
