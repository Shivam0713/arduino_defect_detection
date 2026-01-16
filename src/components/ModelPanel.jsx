import React from 'react'

export default function ModelPanel() {
  const modelInfo = {
    name: 'YOLOv8-Arduino-Detector',
    architecture: 'YOLO v8 (You Only Look Once)',
    inputResolution: '640x640',
    framework: 'PyTorch',
    accuracy: '94.2%',
    mAP50: '92.8%',
    mAP75: '89.5%',
    inference_time: '45ms',
    model_size: '42.5MB'
  }

  return (
    <section id="model" className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Model Information</h2>

        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-lg p-8 border border-blue-200">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-2">Model Name</h3>
                <p className="text-2xl font-bold text-slate-900">{modelInfo.name}</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-2">Architecture</h3>
                <p className="text-lg font-semibold text-slate-900">{modelInfo.architecture}</p>
                <p className="text-sm text-slate-600 mt-2">Framework: {modelInfo.framework}</p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-2">Input Resolution</h3>
                <p className="text-2xl font-bold text-slate-900">{modelInfo.inputResolution}</p>
                <p className="text-sm text-slate-600 mt-1">Square format for optimal detection</p>
              </div>
            </div>

            {/* Right Column - Performance Metrics */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-4">Performance Metrics</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 font-medium">Overall Accuracy</span>
                    <span className="text-lg font-bold text-green-600">{modelInfo.accuracy}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: modelInfo.accuracy }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-4">mAP Scores</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-700">mAP@0.5:</span>
                    <span className="font-bold text-blue-600">{modelInfo.mAP50}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">mAP@0.75:</span>
                    <span className="font-bold text-blue-600">{modelInfo.mAP75}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-4">System Info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-700">Avg. Inference Time</span>
                    <span className="font-bold text-slate-900">{modelInfo.inference_time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-700">Model Size</span>
                    <span className="font-bold text-slate-900">{modelInfo.model_size}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supported Components */}
          <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
            <h3 className="text-slate-600 text-sm font-semibold uppercase tracking-wide mb-4">Detected Components</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['Microcontroller', 'Crystal', 'Capacitor', 'LED', 'Resistor', 'USB Port', 'Power Pins', 'Ground Pins'].map((comp, idx) => (
                <div key={idx} className="px-3 py-2 bg-blue-100 text-blue-900 rounded-lg text-sm font-medium text-center">
                  {comp}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-8 p-6 bg-blue-50 border-l-4 border-blue-600 rounded-lg">
          <h4 className="font-semibold text-slate-900 mb-2">About This Model</h4>
          <p className="text-slate-700 text-sm leading-relaxed">
            This YOLO v8 model has been trained on a custom dataset of Arduino Uno boards with annotated components.
            It achieves state-of-the-art accuracy in detecting component faults and missing parts. The model is optimized
            for real-time inference while maintaining high precision.
          </p>
        </div>
      </div>
    </section>
  )
}
