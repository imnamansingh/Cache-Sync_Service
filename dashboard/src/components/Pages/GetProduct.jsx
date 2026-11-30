import { useState, useRef } from "react"
import MenuButton from "./Utils/MenuButton.jsx"
import ErrorTab from "./Utils/ErrorTab.jsx"
import Input from "../Input.jsx"
import Button from "../Button.jsx"

import { getProduct } from "../../backend/product.js"

function GetProduct() {
    const inputRef = useRef(null)
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false)
    const [product, setProduct] = useState(null)

    const submitHandler = () => {

        setLoading(true)
        
        const value = inputRef.current?.value
        getProduct(value).then((data) => {
            setError("")
            setProduct(data)
            setLoading(false)
        }).catch((err) => {
            setError(err.message);
            setProduct(null)
            setLoading(false)
        })

    }

    

  return loading ? <div>...Loading</div> : (
    <div className="mx-auto w-full max-w-2xl">
        <MenuButton/>

        { error && <ErrorTab errorMessage={error}/>}

        <div className="mb-8">
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Get Product</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">Look up a product using its ID.</p>
        </div>

        {product ? <div className="rounded-xl border border-slate-700 bg-slate-950/70 p-5 font-mono text-sm leading-7 text-emerald-300">{Object.keys(product).map((key) => {
            return <div key={key}>{key}:{product[key]}</div>
        })}</div> : <div className="max-w-2xl space-y-5">
            <Input label="Product ID" placeholder="Enter product ID" ref={inputRef}/>
            <Button text="Search product" onClick={submitHandler}/>
        </div>}

        

        


    </div>
  )
}

export default GetProduct
