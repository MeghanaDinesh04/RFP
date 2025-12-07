import RFP from "../models/rfp.model.js";

export const createRFP = async (req, res) => {
  try {
    const { title, description, structuredData } = req.body;

    const rfp = new RFP({
      title,
      description,
      structuredData
    });

    await rfp.save();
    res.status(201).json(rfp);
  } catch (error) {
    console.error("RFP creation error:", error);
    res.status(500).json({ message: "RFP creation failed" });
  }
};

export const getRFPs = async (req, res) => {
  try {
    const rfps = await RFP.find();
    res.json(rfps);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch RFPs" });
  }
};
