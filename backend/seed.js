import mongoose from "mongoose";
import Vendor from "./src/models/vendor.model.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/rfpDB";

const seedVendors = async () => {
  await mongoose.connect(MONGO_URI);
  await Vendor.deleteMany();

  await Vendor.insertMany([
    { name: "Meghana", email: "meghanamegha7947@gmail.com" },
    { name: "Tech Vendor", email: "vendor@example.com" }
  ]);

  console.log("Vendor seed complete");
  process.exit();
};

seedVendors();
