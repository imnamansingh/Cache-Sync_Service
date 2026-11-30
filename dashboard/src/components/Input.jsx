
import { forwardRef, useId } from 'react'

const Input = forwardRef(function Input({
  label,
  type = "text",
  ...props
}, ref) {
  const id = useId();
  return <div className="space-y-2">
    {label && <label
      className="block text-sm font-medium text-slate-300"
      htmlFor={id}
    >{label}</label>}

    <input
      className="block min-h-12 w-full rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 shadow-sm outline-none transition placeholder:text-slate-600 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
      type={type}
      ref={ref}
      {...props}
      id={id}
    ></input>
  </div>
})

export default Input
