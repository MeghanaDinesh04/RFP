import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

function ProposalsPage() {
  const [rfps, setRfps] = useState([]);
  const [selectedRfpId, setSelectedRfpId] = useState("");
  const [proposals, setProposals] = useState([]);
  const [comparison, setComparison] = useState(null);

  const fetchRfps = async () => {
    const res = await axios.get(`${API_BASE}/rfps`);
    setRfps(res.data);
  };

  useEffect(() => {
    fetchRfps();
  }, []);

  const fetchProposals = async () => {
    if (!selectedRfpId) return;
    const res = await axios.get(
      `${API_BASE}/proposals?rfpId=${selectedRfpId}`
    );
    setProposals(res.data);
    setComparison(null);
  };

  const handleCompare = async () => {
    if (!selectedRfpId) return;
    const res = await axios.get(
      `${API_BASE}/proposals/${selectedRfpId}/compare`
    );
    setComparison(res.data);
  };

  return (
    <div>
      <h2>Proposals & AI Comparison</h2>
      <div>
        <label>Select RFP</label>
        <br />
        <select
          value={selectedRfpId}
          onChange={(e) => setSelectedRfpId(e.target.value)}
        >
          <option value="">Select</option>
          {rfps.map((r) => (
            <option key={r._id} value={r._id}>
              {r.title}
            </option>
          ))}
        </select>
        <button style={{ marginLeft: 10 }} onClick={fetchProposals}>
          Load Proposals
        </button>
      </div>

      <h3 style={{ marginTop: 20 }}>Proposals</h3>
      {proposals.length === 0 && <p>No proposals yet (check inbox / IMAP).</p>}
      {proposals.length > 0 && (
        <table border="1" cellPadding="6" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Price</th>
              <th>Delivery Days</th>
              <th>Warranty</th>
              <th>Payment Terms</th>
              <th>Score (if evaluated)</th>
            </tr>
          </thead>
          <tbody>
            {proposals.map((p) => (
              <tr key={p._id}>
                <td>{p.vendorId?.name}</td>
                <td>
                  {p.extractedData?.price} {p.extractedData?.currency}
                </td>
                <td>{p.extractedData?.deliveryDays}</td>
                <td>{p.extractedData?.warranty}</td>
                <td>{p.extractedData?.paymentTerms}</td>
                <td>{p.score ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {proposals.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <button onClick={handleCompare}>AI Compare & Recommend</button>
        </div>
      )}

      {comparison && (
        <div style={{ marginTop: 20 }}>
          <h3>AI Recommendation</h3>
          <p>
            <b>Recommended Proposal ID:</b>{" "}
            {comparison.recommendedProposalId}
          </p>
          <p>
            <b>Explanation:</b> {comparison.explanation}
          </p>
        </div>
      )}
    </div>
  );
}

export default ProposalsPage;
