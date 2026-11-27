import { useSelector } from 'react-redux'

import {
  Menu,
  GetProduct,
  CreateProduct,
  UpdateProduct
} from "../Pages/index.js"

const pages = [Menu, GetProduct, CreateProduct, UpdateProduct]

function RightPanel() {

  const activePageIndex = useSelector((state) => state.page.activePage);

  const ActivePage = pages[activePageIndex];

  return (
    <div>
      {ActivePage ? <ActivePage/> : <text>Error: active page can't' be loaded</text>}
    </div>
  )
}

export default RightPanel
