import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/vendors";

function VendorPage() {
  const [vendors, setVendors] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchVendors = async () => {
    const res = await axios.get(API_BASE);
    setVendors(res.data);
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const handleAddVendor = async () => {
    await axios.post(API_BASE, { name, email });
    setName("");
    setEmail("");
    fetchVendors();
  };

  return (
    <div>
      <h2>Vendors</h2>

      <input placeholder="Vendor Name" value={name}
        onChange={(e) => setName(e.target.value)} />
      <input placeholder="Vendor Email" value={email}
        onChange={(e) => setEmail(e.target.value)} />

      <button onClick={handleAddVendor}>Add Vendor</button>

      <h3>Vendor List</h3>
      {vendors.map((v) => (
        <div key={v._id}>
          {v.name} — {v.email}
        </div>
      ))}
    </div>
  );
}

export default VendorPage;
