import dotenv from "dotenv";
dotenv.config();

import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import { startEmailListener } from "./src/config/imapListener.js";

connectDB();

// Comment out IMAP if you are not ready yet
// startEmailListener();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
