import { Router } from "express";
import {
    getRedisState
} from "../controllers/listener.controllers.js"

const router = Router();

router.route("/:key").get(getRedisState)