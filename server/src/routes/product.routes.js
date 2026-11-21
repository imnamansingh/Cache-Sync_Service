import { Router } from "express";
import {
    getProduct,
    updateProduct
} from "../controllers/product.controllers.js"

const router = Router()

router
    .route("/:productId")
    .get(getProduct)
    .patch(updateProduct)

export default router;