import Proposal from "../models/proposal.model.js";
import RFP from "../models/rfp.model.js";
import { compareProposalsAI } from "../services/ai.service.js";

export const getProposalsForRFP = async (req, res) => {
  const { rfpId } = req.query;
  const proposals = await Proposal.find({ rfpId }).populate("vendorId");
  res.json(proposals);
};

export const compareProposals = async (req, res) => {
  try {
    const { rfpId } = req.params;

    const rfp = await RFP.findById(rfpId);
    const proposals = await Proposal.find({ rfpId }).populate("vendorId");

    const aiResult = await compareProposalsAI(rfp, proposals);

    // update proposals with scores
    for (const s of aiResult.scores) {
      await Proposal.findByIdAndUpdate(s.proposalId, {
        score: s.score,
        aiExplanation:
          aiResult.explanation || "Evaluated as part of AI comparison."
      });
    }

    res.json({
      scores: aiResult.scores,
      recommendedProposalId: aiResult.recommendedProposalId,
      explanation: aiResult.explanation,
      proposals
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error comparing proposals", error: err.message });
  }
};
