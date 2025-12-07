import imaps from "imap-simple";
import { extractVendorProposal } from "../services/ai.service.js";
import Proposal from "../models/proposal.model.js";
import Vendor from "../models/vendor.model.js";
import RFP from "../models/rfp.model.js";

export const startEmailListener = async () => {
  const config = {
    imap: {
      user: process.env.GMAIL_USER,
      password: process.env.GMAIL_PASS,
      host: process.env.IMAP_HOST,
      port: Number(process.env.IMAP_PORT),
      tls: process.env.IMAP_TLS === "true",
      authTimeout: 3000
    }
  };

  try {
    const connection = await imaps.connect(config);
    await connection.openBox("INBOX");

    // Poll every 60 seconds for new UNSEEN emails
    setInterval(async () => {
      const searchCriteria = ["UNSEEN"];
      const fetchOptions = { bodies: ["HEADER", "TEXT"], markSeen: true };

      const results = await connection.search(searchCriteria, fetchOptions);

      for (const res of results) {
        const header = res.parts.find(p => p.which === "HEADER").body;
        const bodyPart = res.parts.find(p => p.which === "TEXT").body;

        const from = header.from[0];
        const subject = header.subject[0] || "";
        const body = bodyPart;

        // Assume subject like: "RFP <rfpId> Response"
        const match = subject.match(/RFP\s+([a-fA-F0-9]{24})/);
        if (!match) continue;

        const rfpId = match[1];

        const emailMatch = from.match(/<(.*)>/);
        const email = emailMatch ? emailMatch[1] : from;

        const vendor = await Vendor.findOne({ email });
        if (!vendor) continue;

        const extracted = await extractVendorProposal(body);

        await Proposal.create({
          rfpId,
          vendorId: vendor._id,
          extractedData: extracted
        });

        console.log("Saved proposal from", email, "for RFP", rfpId);
      }
    }, 60000);
  } catch (err) {
    console.error("IMAP listener error:", err.message);
  }
};
