import React from 'react';

export default function Navbar() {
  return (
    <header className="w-full bg-[#07090e] border-b border-white/10 text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-white">
            pr<span className="text-pink-500">i</span>de
          </span>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#" className="text-white hover:text-pink-500 transition-colors">
            Home
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            New arrivals
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            Download
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">
            Pricing
          </a>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-4">
          <button className="text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">
            Log in
          </button>
          <button className="text-sm font-semibold bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-xl border border-white/10 transition-all cursor-pointer">
            Sign Up
          </button>
        </div>

      </div>
    </header>
  );
}