import { useState, useRef } from "react"
import MenuButton from "./Utils/MenuButton.jsx"
import ErrorTab from "./Utils/ErrorTab.jsx"
import Input from "../Input.jsx"
import Button from "../Button.jsx"

import { deleteProduct } from "../../backend/product.js"

function DeleteProduct() {
    const inputRef = useRef(null)
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)

    const submitHandler = () => {

        setLoading(true)
        
        const value = inputRef.current?.value
        deleteProduct(value).then(() => {
            setError("")
            setLoading(false)
        }).catch((err) => {
            setError(err.message);
            setLoading(false)
        })

    }

    

  return loading ? <div>...Loading</div> : (
    <div className="mx-auto w-full max-w-2xl">
        <MenuButton/>

        { error && <ErrorTab errorMessage={error}/>}

        <div className="mb-8">
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Delete Product</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">Delete a product using its ID.</p>
        </div>

        <div className="max-w-2xl space-y-5">
            <Input label="Product ID" placeholder="Enter product ID" ref={inputRef}/>
            <Button text="Delete product" onClick={submitHandler}/>
        </div>

        

        


    </div>
  )
}

export default DeleteProduct
