import React from 'react'
import UploadMode from './UploadMode'
import LiveCameraMode from './LiveCameraMode'

export default function DetectionModes({ activeTab, onTabChange, onDetectionComplete, onToast }) {
  return (
    <section id="detection" className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Detection Modes</h2>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8 justify-center md:justify-start">
          <button
            onClick={() => onTabChange('upload')}
            className={`px-6 py-3 rounded-lg font-medium transition-all $
              activeTab === 'upload'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
            `}
          >
            Upload Image
          </button>
          <button
            onClick={() => onTabChange('camera')}
            className={`px-6 py-3 rounded-lg font-medium transition-all $
              activeTab === 'camera'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
            `}
          >
            Live Camera
          </button>
        </div>

        {/* Tab Content */}
        <div className="animate-fadeIn">
          {activeTab === 'upload' && (
            <UploadMode onDetectionComplete={onDetectionComplete} onToast={onToast} />
          )}
          {activeTab === 'camera' && (
            <LiveCameraMode onDetectionComplete={onDetectionComplete} onToast={onToast} />
          )}
        </div>
      </div>
    </section>
  )
}
