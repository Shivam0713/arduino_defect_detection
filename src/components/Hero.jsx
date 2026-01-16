import React from 'react'

export default function Hero({ onTabChange }) {
  return (
    <section id="home" className="py-16 md:py-24 px-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="max-w-4xl mx-auto text-center animate-fadeIn">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Arduino Uno Component Fault Detection
        </h2>
        
        <p className="text-lg md:text-xl text-blue-100 mb-4">
          Vision-Based Defect Detection using Deep Learning
        </p>
        
        <p className="text-blue-50 text-base md:text-lg max-w-2xl mx-auto mb-12">
          Upload or capture an image of an Arduino Uno board to automatically detect
          faulty or missing components using advanced computer vision technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => onTabChange('upload')}
            className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition shadow-lg transform hover:scale-105"
          >
            Upload Image
          </button>
          <button
            onClick={() => onTabChange('camera')}
            className="px-8 py-4 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition border-2 border-white transform hover:scale-105"
          >
            Start Live Camera
          </button>
        </div>

        {/* Feature indicators */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl mb-2">lightning</div>
            <p className="text-blue-100 font-medium">Real-time Detection</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">target</div>
            <p className="text-blue-100 font-medium">High Accuracy</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-2">shield</div>
            <p className="text-blue-100 font-medium">Reliable Results</p>
          </div>
        </div>
      </div>
    </section>
  )
}
