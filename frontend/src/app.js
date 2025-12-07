import React, { useState } from "react";
import RfpPage from "./pages/rfppage";
import VendorsPage from "./pages/vendorpage";
import ProposalsPage from "./pages/proposalpage";

function App() {
  const [tab, setTab] = useState("rfp");

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>AI-Powered RFP Management System</h1>

      <div style={{ marginTop: "20px", marginBottom: "20px" }}>
        <button onClick={() => setTab("rfp")}>RFPs</button>
        <button onClick={() => setTab("vendors")} style={{ marginLeft: 10 }}>
          Vendors
        </button>
        <button onClick={() => setTab("proposals")} style={{ marginLeft: 10 }}>
          Proposals & Comparison
        </button>
      </div>

      {tab === "rfp" && <RfpPage />}
      {tab === "vendors" && <VendorsPage />}
      {tab === "proposals" && <ProposalsPage />}
    </div>
  );
}

export default App;
