import { useState } from "react"
import MenuButton from "./Utils/MenuButton.jsx"
import ErrorTab from "./Utils/ErrorTab.jsx"
import Form from "../Form/Form.jsx";

import { updateProduct } from "../../backend/product.js"

function UpdateProduct() {

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false)

  

  const submitHandler = (data) => {

    setLoading(true)

    const {_id, ...restData} = data

    updateProduct(_id, restData)
    .then(() => {
      setError("")
      setLoading(false)
    })
    .catch((err) => {
      setError(err.message)
      setLoading(false)
    })
  }

  return loading ? <div>...Loading</div> : (
    <div className="mx-auto w-full max-w-2xl">
        <MenuButton/>

        { error && <ErrorTab errorMessage={error}/>}

        <div className="mb-8">
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Update Product</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">Enter the product ID and the fields you want to update.</p>
        </div>

        <Form submitHandler={submitHandler}/>

        
        
        

        

        


    </div>
  )
}

export default UpdateProduct
