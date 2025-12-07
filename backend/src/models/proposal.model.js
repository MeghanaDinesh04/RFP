import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema(
  {
    rfpId: { type: mongoose.Schema.Types.ObjectId, ref: "RFP", required: true },
    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true
    },
    extractedData: { type: Object, required: true },
    score: { type: Number, default: null },
    aiExplanation: { type: String, default: "" }
  },
  { timestamps: true }
);

const Proposal = mongoose.model("Proposal", proposalSchema);

export default Proposal;
