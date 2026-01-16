import React, { useState, useRef, useEffect } from 'react'

export default function LiveCameraMode({ onDetectionComplete, onToast }) {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const streamRef = useRef(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setIsCameraActive(true)
      onToast('Camera started successfully', 'success')
    } catch (error) {
      console.error('Camera error:', error)
      if (error.name === 'NotAllowedError') {
        onToast('Camera permission denied. Please allow camera access.', 'error')
      } else if (error.name === 'NotFoundError') {
        onToast('No camera device found', 'error')
      } else {
        onToast('Failed to access camera', 'error')
      }
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      setIsCameraActive(false)
      onToast('Camera stopped', 'info')
    }
  }

  const captureFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return

    setIsProcessing(true)

    try {
      const context = canvasRef.current.getContext('2d')
      canvasRef.current.width = videoRef.current.videoWidth
      canvasRef.current.height = videoRef.current.videoHeight
      
      context.drawImage(videoRef.current, 0, 0)
      const imageData = canvasRef.current.toDataURL('image/jpeg')

      // TODO: backend - Send frame to detection API
      await new Promise(resolve => setTimeout(resolve, 1500))

      const mockResults = {
        image: imageData,
        components: [
          { name: 'Microcontroller (ATmega328P)', status: 'OK', confidence: 98.5 },
          { name: 'Crystal Oscillator', status: 'OK', confidence: 96.2 },
          { name: 'USB Connector', status: 'OK', confidence: 94.8 },
          { name: 'LED (Power)', status: 'OK', confidence: 89.3 },
          { name: 'Capacitor C1', status: 'OK', confidence: 95.1 },
          { name: 'Capacitor C2', status: 'OK', confidence: 94.6 },
          { name: 'Voltage Regulator', status: 'OK', confidence: 97.2 },
          { name: 'Reset Button', status: 'OK', confidence: 91.5 },
          { name: 'Power Pins', status: 'OK', confidence: 99.0 },
          { name: 'GND Pins', status: 'OK', confidence: 98.7 },
        ]
      }

      onDetectionComplete(mockResults)
      onToast('Frame captured and processed!', 'success')
    } catch (error) {
      console.error('Capture error:', error)
      onToast('Error capturing frame', 'error')
    } finally {
      setIsProcessing(false)
    }
  }

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Live Camera Detection</h3>

        {/* Camera Feed */}
        <div className="relative mb-6 rounded-lg overflow-hidden bg-slate-900 shadow-lg">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-96 object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />

          {/* Camera Status Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 px-3 py-2 rounded-full">
            <div className={isCameraActive ? 'w-3 h-3 rounded-full bg-red-500 animate-pulse' : 'w-3 h-3 rounded-full bg-gray-500'}></div>
            <span className="text-white text-sm font-medium">
              {isCameraActive ? 'Live' : 'Offline'}
            </span>
          </div>

          {/* Instructions Overlay */}
          {!isCameraActive && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <p className="text-white text-center font-medium">Click "Start Camera" to begin</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4">
          {!isCameraActive ? (
            <button
              onClick={startCamera}
              className="flex-1 px-6 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-md flex items-center justify-center gap-2"
            >
              Start Camera
            </button>
          ) : (
            <>
              <button
                onClick={captureFrame}
                disabled={isProcessing}
                className="flex-1 px-6 py-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition shadow-md disabled:bg-gray-400 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    Capture & Detect
                  </>
                )}
              </button>
              <button
                onClick={stopCamera}
                className="flex-1 px-6 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-md"
              >
                Stop Camera
              </button>
            </>
          )}
        </div>

        {/* Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-slate-600">
            <span className="font-semibold">Tip:</span> Position your Arduino Uno board clearly in the camera view for best detection results.
          </p>
        </div>
      </div>
    </div>
  )
}
