import { Router } from "express";
import {
    getProduct,
    createProduct,
    updateProduct
    
} from "../controllers/product.controllers.js"

const router = Router()

router
    .route("/:productId")
    .get(getProduct)
    .patch(updateProduct)

router.route("").post(createProduct)

export default router;