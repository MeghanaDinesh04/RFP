import Vendor from "../models/vendor.model.js";

export const createVendor = async (req, res) => {
  try {
    const { name, email } = req.body;
    const vendor = new Vendor({ name, email });
    await vendor.save();
    res.status(201).json(vendor);
  } catch (error) {
    res.status(500).json({ message: "Vendor creation failed", error });
  }
};

export const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch vendors" });
  }
};
