import React from 'react'

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Arduino Fault Detection</h1>
              <p className="text-xs text-slate-500">Vision-Based Defect Detection</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-slate-600 hover:text-blue-600 transition font-medium">Home</a>
            <a href="#detection" className="text-slate-600 hover:text-blue-600 transition font-medium">Detection</a>
            <a href="#results" className="text-slate-600 hover:text-blue-600 transition font-medium">Results</a>
            <a href="#about" className="text-slate-600 hover:text-blue-600 transition font-medium">About</a>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
