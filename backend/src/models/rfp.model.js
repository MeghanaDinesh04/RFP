import mongoose from "mongoose";

const rfpSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    structuredData: {
      budget: String,
      deliveryTimeline: String,
      warranty: String,
      paymentTerms: String,
      items: [
        {
          name: String,
          quantity: Number,
          specs: String
        }
      ]
    }
  },
  { timestamps: true }
);

const RFP = mongoose.model("RFP", rfpSchema);
export default RFP;
