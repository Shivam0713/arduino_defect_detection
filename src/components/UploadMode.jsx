import React, { useState } from 'react'

export default function UploadMode({ onDetectionComplete, onToast }) {
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg']
      if (!validTypes.includes(file.type)) {
        onToast('Only JPG and PNG files are supported', 'error')
        return
      }

      if (file.size > 10 * 1024 * 1024) {
        onToast('File size must be less than 10MB', 'error')
        return
      }

      setImage(file)

      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target.result)
      }
      reader.readAsDataURL(file)
      onToast('Image uploaded successfully', 'success')
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const file = e.dataTransfer.files[0]
    if (file) {
      const dataTransfer = new DataTransfer()
      dataTransfer.items.add(file)
      
      const fileInput = document.getElementById('image-upload')
      fileInput.files = dataTransfer.files
      
      handleFileChange({ target: { files: [file] } })
    }
  }

  const handleRunDetection = async () => {
    if (!image) {
      onToast('Please upload an image first', 'error')
      return
    }

    setLoading(true)

    try {
      // TODO: backend - Replace with actual API endpoint
      const formData = new FormData()
      formData.append('image', image)

      await new Promise(resolve => setTimeout(resolve, 2000))

      const mockResults = {
        image: preview,
        components: [
          { name: 'Microcontroller (ATmega328P)', status: 'OK', confidence: 99.2 },
          { name: 'Crystal Oscillator', status: 'OK', confidence: 97.8 },
          { name: 'USB Connector', status: 'Faulty', confidence: 85.5 },
          { name: 'LED (Power)', status: 'Missing', confidence: 92.1 },
          { name: 'Capacitor C1', status: 'OK', confidence: 94.3 },
          { name: 'Capacitor C2', status: 'OK', confidence: 93.7 },
          { name: 'Voltage Regulator', status: 'OK', confidence: 96.5 },
          { name: 'Reset Button', status: 'OK', confidence: 88.9 },
          { name: 'Power Pins', status: 'OK', confidence: 98.1 },
          { name: 'GND Pins', status: 'Faulty', confidence: 79.4 },
        ]
      }

      onDetectionComplete(mockResults)
    } catch (error) {
      console.error('Detection error:', error)
      onToast('Error during detection. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6">Upload Arduino Image</h3>
          
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById('image-upload').click()}
            className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 transition cursor-pointer bg-slate-50"
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              id="image-upload"
              className="hidden"
            />
            <div className="pointer-events-none">
              <div className="text-6xl mb-4">📷</div>
              <p className="text-slate-600 font-medium mb-2">Drag and drop your image here</p>
              <p className="text-slate-500 text-sm">or click to select a file</p>
              <p className="text-slate-400 text-xs mt-2">JPG, PNG (Max 10MB)</p>
            </div>
          </div>

          {/* File Info */}
          {image && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Selected:</span> {image.name}
              </p>
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Size:</span> {(image.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6">Preview</h3>
          
          {preview ? (
            <div className="space-y-4">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-64 object-cover rounded-lg shadow-md"
              />
              <button
                onClick={handleRunDetection}
                disabled={loading}
                className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  'Run Detection'
                )}
              </button>
            </div>
          ) : (
            <div className="w-full h-64 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300 flex items-center justify-center">
              <p className="text-slate-400">Preview will appear here</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
