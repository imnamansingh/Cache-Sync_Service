import { Router } from "express";
import {
    getCurrentState
} from "../controllers/listener.controllers.js"

const router = Router();

router.route("/current-state").get(getCurrentState)

export default router;