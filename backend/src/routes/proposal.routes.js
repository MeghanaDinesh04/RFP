import express from "express";
import {
  getProposalsForRFP,
  compareProposals
} from "../controllers/proposal.controller.js";

const router = express.Router();

router.get("/", getProposalsForRFP);
router.get("/:rfpId/compare", compareProposals);

export default router;
