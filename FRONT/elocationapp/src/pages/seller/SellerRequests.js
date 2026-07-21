import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiClock, FiCheckCircle, FiXCircle, FiPackage } from "react-icons/fi";
import { toast } from "react-toastify";
import "../buyer/Requests.css";

export default function SellerRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get("requests/");
      // Only keep requests for my scraps. Backend sends all if admin, but let's just use what comes back.
      setRequests(res.data.results || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load requests.");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      await api.post(`requests/${id}/${action}/`);
      toast.success(`Request ${action}ed successfully!`);
      fetchRequests();
    } catch (err) {
      console.error(err);
      toast.error(`Failed to ${action} request.`);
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
      <h1>Buyer Requests</h1>
      {loading ? (
        <p>Loading requests...</p>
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
                <p><strong>Buyer:</strong> {req.buyer.email}</p>
                <p><strong>Quantity Requested:</strong> {req.quantity_requested} {req.scrap.unit}</p>
                <p><strong>Total Value:</strong> ${(req.quantity_requested * req.scrap.price).toFixed(2)}</p>
                <p><strong>Date:</strong> {new Date(req.request_date).toLocaleString()}</p>
                {req.message && <p className="request-message">"{req.message}"</p>}
                
                {req.status === "pending" && (
                  <div className="action-buttons mt-4" style={{display: 'flex', gap: '1rem'}}>
                    <button className="btn btn-primary" onClick={() => handleAction(req.id, 'accept')}>
                      Accept Request
                    </button>
                    <button className="btn btn-secondary" onClick={() => handleAction(req.id, 'reject')}>
                      Reject Request
                    </button>
                  </div>
                )}
                
                {req.status === "accepted" && (
                  <div className="action-buttons mt-4">
                    <button className="btn btn-primary" onClick={() => handleAction(req.id, 'complete')}>
                      Mark as Completed
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
