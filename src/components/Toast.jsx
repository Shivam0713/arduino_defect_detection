import React from 'react'

export default function Toast({ message, type = 'info' }) {
  const getTypeStyles = () => {
    switch (type) {
      case 'success':
        return 'bg-green-500 text-white'
      case 'error':
        return 'bg-red-500 text-white'
      case 'warning':
        return 'bg-yellow-500 text-white'
      default:
        return 'bg-blue-500 text-white'
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return 'checkmark'
      case 'error':
        return 'close'
      case 'warning':
        return 'alert'
      default:
        return 'info'
    }
  }

  return (
    <div className={`animate-slideIn px-6 py-4 rounded-lg shadow-lg flex items-center gap-3 ${ getTypeStyles()}`}>
      <span className="text-xl">{getIcon()}</span>
      <p className="font-medium">{message}</p>
    </div>
  )
}
