

import React, { useEffect, useState } from "react";
import axios from "axios";

const RFP_API = "http://localhost:5000/api/rfps";        // Correct endpoint
const PROPOSAL_API = "http://localhost:5000/api/proposals"; // If needed later

function ProposalComparisonPage() {
  const [rfps, setRfps] = useState([]);
  const [selectedRfpId, setSelectedRfpId] = useState("");
  const [proposals, setProposals] = useState([]);

  // Fetch all RFPs on load
  const fetchRfps = async () => {
    try {
      const res = await axios.get(RFP_API);
      setRfps(res.data);
    } catch (err) {
      console.error("Error fetching RFPs:", err);
      alert("Failed to load RFPs. Check backend.");
    }
  };

  // Load proposals for selected RFP
  const fetchProposals = async () => {
    try {
      if (!selectedRfpId) {
        alert("Select an RFP first");
        return;
      }

      // Placeholder - replace later with real endpoint like /api/proposals/:id
      const res = await axios.get(`${PROPOSAL_API}/${selectedRfpId}`);
      setProposals(res.data);
    } catch (err) {
      console.error("Error loading proposals:", err);
      alert("No proposals yet (check inbox / IMAP).");
    }
  };

  useEffect(() => {
    fetchRfps();
  }, []);

  return (
    <div>
      <h2>Proposals & AI Comparison</h2>

      {/* Select RFP */}
      <label>Select RFP</label>
      <br />
      <select
        value={selectedRfpId}
        onChange={(e) => setSelectedRfpId(e.target.value)}
      >
        <option value="">Select RFP</option>
        {rfps.map((r) => (
          <option key={r._id} value={r._id}>
            {r.title}
          </option>
        ))}
      </select>

      <button style={{ marginLeft: 10 }} onClick={fetchProposals}>
        Load Proposals
      </button>

      <h3>Proposals</h3>
      {proposals.length === 0 ? (
        <p>No proposals yet (check inbox / IMAP)</p>
      ) : (
        <pre style={{ background: "#eee", padding: 10 }}>
          {JSON.stringify(proposals, null, 2)}
        </pre>
      )}

      {/* Comparison placeholder */}
      <h3>AI Comparison Result</h3>
      <div style={{ background: "#f7f7f7", padding: "15px", borderRadius: "5px" }}>
        <p>AI comparison summary will be shown here...</p>
      </div>
    </div>
  );
}

export default ProposalComparisonPage;
