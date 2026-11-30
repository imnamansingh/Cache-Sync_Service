import { useSelector } from 'react-redux'

import {
  Menu,
  GetProduct,
  CreateProduct,
  UpdateProduct,
  DeleteProduct
} from "../Pages/index.js"

const pages = [Menu, GetProduct, CreateProduct, UpdateProduct, DeleteProduct]

function RightPanel() {

  const activePageIndex = useSelector((state) => state.page.activePage);

  const ActivePage = pages[activePageIndex];
  
  return (
    <section className="flex min-h-110 flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/30 md:min-h-150">
      <div className="flex min-h-24 items-center justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">DB operations</p>
          <p className="mt-1 text-sm leading-5 text-slate-400">Manage products in your Redis-backed service</p>
        </div>
        <span className="shrink-0 rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-slate-400 sm:px-3 sm:text-xs">DASHBOARD</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-8">
        {ActivePage ? <ActivePage/> : <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">Error: active page can't be loaded</p>}
      </div>
    </section>
  )
}

export default RightPanel
