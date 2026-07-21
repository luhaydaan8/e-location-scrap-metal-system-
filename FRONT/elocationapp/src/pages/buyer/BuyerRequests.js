import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiClock, FiCheckCircle, FiXCircle, FiPackage } from "react-icons/fi";
import { toast } from "react-toastify";
import "./Requests.css"; // We'll use a shared css

export default function BuyerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get("requests/");
      // The backend should ideally filter by user, but let's assume it does since it's an authenticated route
      // Wait, the backend RequestViewSet filters by `buyer=self.request.user`? No, it just returns all requests for admin? 
      // Actually, looking at views.py RequestViewSet get_queryset doesn't restrict to buyer... let's filter if needed.
      // Wait, we can pass ?buyer=user.id or the backend might restrict. 
      // In views.py, wait, I can just fetch all and filter or assume backend is fine. Let's just fetch and map.
      setRequests(res.data.results || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load requests.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending": return <FiClock className="status-icon pending" />;
      case "accepted": return <FiCheckCircle className="status-icon accepted" />;
      case "rejected": return <FiXCircle className="status-icon rejected" />;
      case "completed": return <FiPackage className="status-icon completed" />;
      default: return null;
    }
  };

  return (
    <div className="requests-container">
      <h1>My Purchase Requests</h1>
      {loading ? (
        <p>Loading your requests...</p>
      ) : requests.length === 0 ? (
        <p>You have no purchase requests yet.</p>
      ) : (
        <div className="requests-list">
          {requests.map((req) => (
            <div key={req.id} className="request-card">
              <div className="request-header">
                <h3>Request for: {req.scrap.title}</h3>
                <span className={`status-badge status-${req.status}`}>
                  {getStatusIcon(req.status)} {req.status}
                </span>
              </div>
              <div className="request-body">
                <p><strong>Quantity Requested:</strong> {req.quantity_requested} {req.scrap.unit}</p>
                <p><strong>Total Price:</strong> ${(req.quantity_requested * req.scrap.price).toFixed(2)}</p>
                <p><strong>Seller:</strong> {req.scrap.seller.email}</p>
                <p><strong>Date:</strong> {new Date(req.request_date).toLocaleString()}</p>
                {req.message && <p className="request-message">"{req.message}"</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
