import React from 'react';

export const Navbar = () => {
  return (
    <header className="w-full pt-6 pb-4 px-4 sm:px-8 max-w-7xl mx-auto">
      <nav className="flex items-center justify-between px-6 py-3 rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl shadow-2xl">
        
        <div className="flex items-center gap-0.5 text-2xl font-bold tracking-tight text-white select-none">
          <span>pr</span>
          <span className="relative flex items-center justify-center w-5 h-6 mx-0.5">
            <span className="w-1.5 h-full bg-linear-to-b from-pink-500 to-rose-600 rounded-full inline-block" />
            <span className="w-1 h-3/4 bg-linear-to-b from-pink-500 to-rose-600 rounded-full inline-block mx-0.5" />
          </span>
          <span>de</span>
        </div>

        <ul className="hidden md:flex items-center gap-8 text-xs font-medium text-gray-400">
          <li>
            <a href="#home" className="text-white hover:text-pink-500 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#new-arrivals" className="hover:text-white transition-colors">
              New arrivals
            </a>
          </li>
          <li>
            <a href="#download" className="hover:text-white transition-colors">
              Download
            </a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-white transition-colors">
              Pricing
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-4 text-xs font-medium">
          <button className="text-gray-300 hover:text-white transition-colors px-2 py-1 cursor-pointer">
            Log in
          </button>
          <button className="px-5 py-2.5 rounded-xl bg-gray-200 text-gray-950 font-semibold hover:bg-white transition-all shadow-md active:scale-95 cursor-pointer">
            Sign Up
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;