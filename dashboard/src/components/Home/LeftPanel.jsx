import React from 'react'
import { useSelector } from 'react-redux'

function LeftPanel() {

    const redisData = useSelector((state) => state.redis.redisData)

    const redisKeysArray = (redisData && Object.keys(redisData))

  return (
      <aside className="flex min-h-110 flex-col overflow-hidden rounded-2xl border border-emerald-500/25 bg-slate-900 shadow-xl shadow-black/20 md:min-h-150">
        <div className="flex min-h-24 items-center justify-between border-b border-emerald-500/20 bg-emerald-950/30 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Live cache</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-100">Redis state</h2>
          </div>
          <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
            Stream
          </span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
        {(redisData && redisKeysArray.length !== 0) ? <>
        {redisKeysArray.map((key) => {
            return <div key={key} className="rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-4 shadow-sm shadow-black/10">
              <p className="break-all font-mono text-xs font-medium uppercase tracking-wide text-emerald-400">{key}</p>
              <div className="mt-3 grid gap-2 break-all font-mono text-sm leading-6 text-slate-200">{Object.keys(redisData[key]).map((nestedKey) => {
                return <div key={nestedKey} className="grid grid-cols-[minmax(5rem,0.65fr)_minmax(0,1fr)] gap-3 border-t border-slate-800 pt-2 first:border-0 first:pt-0"><p className="text-slate-500">{nestedKey}:</p><p className="text-right text-slate-200">{redisData?.[key]?.[nestedKey]}</p></div>
              })}</div>
          </div>
        })}
        </> : <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/50 px-4 py-8 text-center">
          <p className="font-mono text-sm text-slate-400">Redis state is empty</p>
          <p className="mt-2 text-xs text-slate-600">Waiting for cache events…</p>
        </div>}
        </div>
      
      </aside>
  )
}

export default LeftPanel
