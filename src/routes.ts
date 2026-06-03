import { Router } from "express";

import messageController from "./controllers/message"

const router = Router()

router.get("/", (request, response) => response.json("Hello world"))

router.post("/message", messageController.create)

export default router