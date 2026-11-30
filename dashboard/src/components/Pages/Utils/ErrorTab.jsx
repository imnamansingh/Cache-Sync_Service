import React from 'react'

function ErrorTab({errorMessage}) {
  return (
    <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 shadow-sm shadow-rose-950/20">
      <p className="text-sm font-medium text-rose-300">{errorMessage}</p>
    </div>
  )
}

export default ErrorTab
