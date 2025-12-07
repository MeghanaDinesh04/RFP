import express from "express";
import cors from "cors";
import rfpRoutes from "./routes/rfp.routes.js";
import vendorRoutes from "./routes/vendor.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/rfp", rfpRoutes);
app.use("/api/vendors", vendorRoutes);

export default app;
