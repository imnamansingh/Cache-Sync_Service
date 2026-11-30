import Button from '../Button.jsx'
import { useDispatch } from "react-redux"
import { setActivePage } from "../../store/pageSlice.js"

function Menu() {
  const dispatch = useDispatch()
  function handleGetProduct() {
    dispatch(setActivePage({index:1}))
  }
  function handleCreateProduct() {
    dispatch(setActivePage({index:2}))
  }
  function handleUpdateProduct() {
    dispatch(setActivePage({index:3}))
  }
  function handleDeleteProduct() {
    dispatch(setActivePage({index:4}))
  }

  return (
    <div className="flex min-h-90 flex-1 flex-col justify-start py-4">
      <div className="mb-8 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 sm:text-sm">Product workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">What would you like to do?</h1>
        <p className="mt-3 text-base leading-7 text-slate-400">Choose an operation to inspect or manage your product data.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button text="Get Product" onClick={handleGetProduct} />
        <Button text="Create Product" onClick={handleCreateProduct} />
        <Button text="Update Product" onClick={handleUpdateProduct} />
        <Button text="Delete Product" onClick={handleDeleteProduct} />
      </div>
    </div>
  )
}

export default Menu
