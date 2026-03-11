import express from "express";
import { sendPromt } from "../controller/promt.controller.js";
import userMiddleware from "../middleware/promt.middleware.js";

const router = express.Router();

router.post("/promt", userMiddleware, sendPromt);

router.post("/promt",sendPromt);
export default router;