import React from 'react'

export default function Results({ results, onToast }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'OK':
        return 'bg-green-50 border-green-300 text-green-900'
      case 'Faulty':
        return 'bg-red-50 border-red-300 text-red-900'
      case 'Missing':
        return 'bg-yellow-50 border-yellow-300 text-yellow-900'
      default:
        return 'bg-gray-50 border-gray-300 text-gray-900'
    }
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'OK':
        return 'bg-green-100 text-green-800'
      case 'Faulty':
        return 'bg-red-100 text-red-800'
      case 'Missing':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleDownloadResults = () => {
    const csvContent = [
      ['Component', 'Status', 'Confidence (%)'],
      ...results.components.map(c => [c.name, c.status, c.confidence])
    ]
      .map(row => row.join(','))
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'detection-results.csv'
    a.click()
    window.URL.revokeObjectURL(url)
    onToast('Results downloaded!', 'success')
  }

  return (
    <section id="results" className="py-16 px-4 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Detection Results</h2>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Annotated Image */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-slideIn">
            <img
              src={results.image}
              alt="Detection Result"
              className="w-full h-96 object-cover"
            />
            <div className="p-4 border-t border-slate-200">
              <p className="text-sm text-slate-600">Processed Image with Annotations</p>
            </div>
          </div>

          {/* Components List */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Component Status</h3>
            
            <div className="space-y-4 mb-8">
              {results.components.map((component, idx) => (
                <div
                  key={idx}
                  className={'p-4 rounded-lg border-2 transition hover:shadow-md ' + getStatusColor(component.status)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-lg">{component.name}</h4>
                    <span className={'px-3 py-1 rounded-full text-sm font-semibold ' + getStatusBadgeColor(component.status)}>
                      {component.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Confidence</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-300 rounded-full h-2">
                        <div
                          className={'h-2 rounded-full ' + (
                            component.confidence >= 90 ? 'bg-green-500' :
                            component.confidence >= 75 ? 'bg-yellow-500' :
                            'bg-red-500'
                          )}
                          style={{ width: component.confidence + '%' }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{component.confidence.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownloadResults}
              className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-md"
            >
              Download Results (CSV)
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <p className="text-slate-600 text-sm mb-2">Total Components</p>
            <p className="text-3xl font-bold text-blue-600">{results.components.length}</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <p className="text-slate-600 text-sm mb-2">OK Status</p>
            <p className="text-3xl font-bold text-green-600">
              {results.components.filter(c => c.status === 'OK').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <p className="text-slate-600 text-sm mb-2">Faulty</p>
            <p className="text-3xl font-bold text-red-600">
              {results.components.filter(c => c.status === 'Faulty').length}
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md text-center">
            <p className="text-slate-600 text-sm mb-2">Missing</p>
            <p className="text-3xl font-bold text-yellow-600">
              {results.components.filter(c => c.status === 'Missing').length}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
