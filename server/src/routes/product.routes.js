import { Router } from "express";
import {
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
    
} from "../controllers/product.controllers.js"

const router = Router()

router
    .route("/:productId")
    .get(getProduct)
    .patch(updateProduct)
    .delete(deleteProduct)

router.route("").post(createProduct)

export default router;