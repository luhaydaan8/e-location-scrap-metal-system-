import React, { useState, useEffect } from "react";
import api from "../../api/axios";

export default function AdminTransactions() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await api.get("requests/");
      // Filter for completed or accepted requests as transactions
      const data = res.data.results || res.data;
      setRequests(data.filter(r => r.status === 'completed' || r.status === 'accepted'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>Transactions Monitoring</h1>
      {loading ? (
        <p>Loading transactions...</p>
      ) : requests.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <div className="table-responsive" style={{ marginTop: "1rem" }}>
          <table className="scraps-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Item</th>
                <th>Seller</th>
                <th>Buyer</th>
                <th>Total Value</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(req => (
                <tr key={req.id}>
                  <td><small>{req.id.substring(0, 8)}...</small></td>
                  <td>{req.scrap.title}</td>
                  <td>{req.scrap.seller.email}</td>
                  <td>{req.buyer.email}</td>
                  <td><strong>${(req.quantity_requested * req.scrap.price).toFixed(2)}</strong></td>
                  <td>
                    <span className={`status-badge status-${req.status}`}>
                      {req.status}
                    </span>
                  </td>
                  <td>{new Date(req.updated_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
