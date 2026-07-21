import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiCalendar, FiClock, FiMapPin, FiTruck } from "react-icons/fi";
import { toast } from "react-toastify";
import "../buyer/Requests.css";

export default function SellerPickups() {
  const [pickups, setPickups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPickups();
  }, []);

  const fetchPickups = async () => {
    try {
      const res = await api.get("pickup-schedules/");
      setPickups(res.data.results || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load pickup schedules.");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      await api.post(`pickup-schedules/${id}/${action}/`);
      toast.success(`Pickup ${action}ed successfully!`);
      fetchPickups();
    } catch (err) {
      console.error(err);
      toast.error(`Failed to ${action} pickup.`);
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>Pickup Scheduling</h1>
      
      {loading ? (
        <p>Loading pickups...</p>
      ) : pickups.length === 0 ? (
        <p>No pickups scheduled.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "1.5rem", marginTop: "1.5rem" }}>
          {pickups.map(pickup => (
            <div key={pickup.id} style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #e2e8f0", paddingBottom: "1rem", marginBottom: "1rem" }}>
                <h3 style={{ margin: 0 }}><FiTruck /> {pickup.scrap.title}</h3>
                <span className={`status-badge status-${pickup.status}`}>{pickup.status}</span>
              </div>
              
              <p><FiCalendar /> <strong>Date:</strong> {pickup.pickup_date}</p>
              <p><FiClock /> <strong>Time:</strong> {pickup.pickup_time}</p>
              <p><FiMapPin /> <strong>Address:</strong> {pickup.pickup_address}</p>
              {pickup.notes && <p><strong>Notes:</strong> {pickup.notes}</p>}
              
              {pickup.status === "scheduled" && (
                <button className="btn btn-primary w-100 mt-2" onClick={() => handleAction(pickup.id, 'confirm')}>
                  Confirm Pickup
                </button>
              )}
              {pickup.status === "confirmed" && (
                <button className="btn btn-primary w-100 mt-2" onClick={() => handleAction(pickup.id, 'complete')}>
                  Mark as Completed
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
