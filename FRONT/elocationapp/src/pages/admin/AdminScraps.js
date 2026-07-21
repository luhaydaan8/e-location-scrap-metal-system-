import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiBox, FiMapPin, FiTrash2, FiEyeOff } from "react-icons/fi";
import { toast } from "react-toastify";
import ScrapMap from "../../components/ScrapMap";

export default function AdminScraps() {
  const [scraps, setScraps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScraps();
  }, []);

  const fetchScraps = async () => {
    try {
      const res = await api.get("scraps/");
      setScraps(res.data.results || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this scrap listing?")) return;
    try {
      await api.delete(`scraps/${id}/`);
      setScraps(scraps.filter(s => s.id !== id));
      toast.success("Scrap deleted.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete scrap.");
    }
  };

  const handleMarkUnavailable = async (id) => {
    try {
      await api.patch(`scraps/${id}/`, { availability_status: 'sold' });
      setScraps(scraps.map(s => s.id === id ? { ...s, availability_status: 'sold' } : s));
      toast.success("Scrap marked unavailable.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark scrap unavailable.");
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>Manage Scraps (Admin)</h1>
      
      <div style={{ marginTop: "1rem", marginBottom: "2rem" }}>
        <ScrapMap scraps={scraps} />
      </div>

      <div className="table-responsive">
        <table className="scraps-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Seller</th>
              <th>Qty/Unit</th>
              <th>Price</th>
              <th>Status</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="7" className="text-center">Loading...</td></tr>
            ) : scraps.length === 0 ? (
              <tr><td colSpan="7" className="text-center">No scraps found.</td></tr>
            ) : (
              scraps.map(scrap => (
                <tr key={scrap.id}>
                  <td>
                    <div className="scrap-cell" style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      {scrap.image ? <img src={scrap.image} alt="scrap" style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover" }} /> : <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}><FiBox/></div>}
                      <span>{scrap.title}</span>
                    </div>
                  </td>
                  <td>{scrap.seller.email}</td>
                  <td>{scrap.quantity} {scrap.unit}</td>
                  <td>${scrap.price}</td>
                  <td>
                    <span className={`status-badge status-${scrap.availability_status}`}>
                      {scrap.availability_status}
                    </span>
                  </td>
                  <td><FiMapPin /> {scrap.location_name.split(',')[0]}</td>
                  <td>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button className="btn-icon" onClick={() => handleMarkUnavailable(scrap.id)} title="Mark Unavailable"><FiEyeOff /></button>
                      <button className="btn-icon delete" onClick={() => handleDelete(scrap.id)} title="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
