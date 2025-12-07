// AI service without Gemini API - rule based processing

export const extractRFPStructure = async (rawText) => {
  return {
    items: [],
    budget: null,
    deliveryTimeline: null,
    warranty: "",
    paymentTerms: "",
    notes: rawText // store raw text as notes
  };
};

export const extractVendorProposal = async (emailText) => {
  return {
    price: null,
    currency: "INR",
    deliveryDays: null,
    warranty: "",
    paymentTerms: "",
    productDetails: emailText,
    notes: ""
  };
};

export const compareProposalsAI = async (rfp, proposals) => {
  const scores = proposals.map((p) => {
    const data = p.extractedData;
    let score = 0;

    // simple scoring rules
    if (data.price) score += (100 - data.price) * 0.4;
    if (data.deliveryDays) score += (100 - data.deliveryDays) * 0.3;
    if (data.warranty) score += 20;

    return { proposalId: p._id, score };
  });

  const recommended = scores.sort((a, b) => b.score - a.score)[0];

  return {
    scores,
    recommendedProposalId: recommended ? recommended.proposalId : null,
    explanation: "Selected based on price, delivery and warranty scoring."
  };
};
