import express from "express";
import { createRFP, getRFPs } from "../controllers/rfp.controller.js";

const router = express.Router();

router.post("/", createRFP);
router.get("/", getRFPs);

export default router;
