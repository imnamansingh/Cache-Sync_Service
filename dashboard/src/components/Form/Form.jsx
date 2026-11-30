import {useForm} from "react-hook-form"
import Input from "../Input.jsx"

function Form({submitHandler}) {

  const {register, handleSubmit} = useForm()

  return (
    <div className="w-full max-w-2xl">
        <form className="space-y-5" onSubmit={handleSubmit(submitHandler)} autoComplete="off" >
          <Input 
            label="Id:" 
            placeholder="Enter product id"
            autoComplete="off"
            {...register("_id", {
              required: true
            })}
          />
          <Input 
            label="Name:" 
            placeholder="Enter product name"
            autoComplete="off"
            {...register("name", {
              required: true
            })}
          />
          <Input 
            label="Price:" 
            placeholder="Enter product price"
            autoComplete="off"
            {...register("price", {
              required: true
            })}
          />
          <Input 
            label="Category:" 
            placeholder="Enter product category"
            autoComplete="off"
            {...register("category")}
          />
          <Input 
            label="Description:" 
            placeholder="Enter product description"
            autoComplete="off"
            {...register("description")}
          />
          <button className="mt-2 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900 active:scale-[0.98]" type="submit">Submit</button>
        </form>
      
    </div>
  )
}

export default Form
