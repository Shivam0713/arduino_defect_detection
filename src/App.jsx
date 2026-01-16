import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DetectionModes from './components/DetectionModes'
import Results from './components/Results'
import ModelPanel from './components/ModelPanel'
import Footer from './components/Footer'
import Toast from './components/Toast'

function App() {
  const [results, setResults] = useState(null)
  const [toasts, setToasts] = useState([])
  const [activeTab, setActiveTab] = useState('upload')

  const addToast = (message, type = 'info') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }

  const handleDetectionComplete = (detectionResults) => {
    setResults(detectionResults)
    addToast('Detection complete!', 'success')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero onTabChange={setActiveTab} />
        <DetectionModes 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onDetectionComplete={handleDetectionComplete}
          onToast={addToast}
        />
        {results && <Results results={results} onToast={addToast} />}
        <ModelPanel />
      </main>

      <Footer />

      {/* Toast notifications */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map(toast => (
          <Toast key={toast.id} message={toast.message} type={toast.type} />
        ))}
      </div>
    </div>
  )
}

export default App
