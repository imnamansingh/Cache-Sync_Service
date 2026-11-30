import Button from '../../Button.jsx'
import { useDispatch } from "react-redux"
import { setActivePage } from "../../../store/pageSlice.js"

function MenuButton() {
    const dispatch = useDispatch()
    function handleClick () {
      dispatch(setActivePage({index:0}))
    }
  return (
    <div className="mb-7">
      <Button text="←  Menu" onClick={handleClick}/>
    </div>
  )
}

export default MenuButton
