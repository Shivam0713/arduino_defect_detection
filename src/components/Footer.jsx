import React from 'react'

export default function Footer() {
  return (
    <footer id="about" className="bg-slate-900 text-white py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Project Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Arduino Fault Detection</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              A vision-based defect detection system using deep learning to identify faulty and missing components on Arduino Uno boards automatically.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-slate-400 hover:text-white transition">Home</a></li>
              <li><a href="#detection" className="text-slate-400 hover:text-white transition">Detection</a></li>
              <li><a href="#results" className="text-slate-400 hover:text-white transition">Results</a></li>
              <li><a href="#model" className="text-slate-400 hover:text-white transition">Model Info</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Connect</h3>
            <p className="text-slate-400 text-sm mb-3">
              <span className="font-semibold">Developed by:</span> Shivam Kumar
            </p>
            <p className="text-slate-400 text-sm">
              <span className="font-semibold">Institution:</span> IIT ISM Dhanbad
            </p>
            <p className="text-slate-400 text-sm">
              <span className="font-semibold">Period:</span> 2025-2026
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm">
              Internship Project | IIT ISM Dhanbad | Computer Vision & AI
            </p>
            <p className="text-slate-400 text-sm">
              © 2025-2026 Shivam Kumar. All rights reserved.
            </p>
          </div>
        </div>

        {/* Tech Stack Info */}
        <div className="mt-8 p-4 bg-slate-800 rounded-lg">
          <p className="text-slate-300 text-xs">
            <span className="font-semibold">Built with:</span> React, Tailwind CSS, Vite | <span className="font-semibold">Deep Learning:</span> YOLOv8, PyTorch
          </p>
        </div>
      </div>
    </footer>
  )
}
