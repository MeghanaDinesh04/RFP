import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/rfp";

function RfpPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rfps, setRfps] = useState([]);
  const [selectedRfpId, setSelectedRfpId] = useState("");

  const fetchRfps = async () => {
    try {
      const res = await axios.get(API_BASE);
      setRfps(res.data);
    } catch (error) {
      console.error("Error fetching RFPs:", error);
    }
  };

  useEffect(() => {
    fetchRfps();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_BASE, { title, description });
      setTitle("");
      setDescription("");
      fetchRfps();
    } catch (error) {
      console.error("Error creating RFP:", error);
    }
  };

  const selectedRfp = rfps.find((r) => r._id === selectedRfpId);

  return (
    <div>
      <h2>Create RFP</h2>
      <form onSubmit={handleCreate}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />

        <textarea
          style={{ width: 300, height: 100 }}
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">Create</button>
      </form>

      <h2>Existing RFPs</h2>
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

      {selectedRfp && (
        <pre style={{ background: "#eee", padding: 10 }}>
          {JSON.stringify(selectedRfp, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default RfpPage;
