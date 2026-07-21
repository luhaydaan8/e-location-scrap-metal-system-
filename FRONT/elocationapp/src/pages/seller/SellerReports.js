import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function SellerReports() {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get("requests/");
      const requests = res.data.results || res.data;
      
      // Filter requests that are completed and belong to the seller
      // Backend should only return requests for my scraps if we use an endpoint, but since it returns all for admin/etc.
      // Wait, IsRequestBuyerOrScrapSeller permissions means we only see ours.
      const completed = requests.filter(r => r.status === 'completed' || r.status === 'accepted');
      
      // Group by scrap title
      const salesMap = {};
      completed.forEach(req => {
        salesMap[req.scrap.title] = (salesMap[req.scrap.title] || 0) + (req.quantity_requested * req.scrap.price);
      });
      
      const data = Object.keys(salesMap).map(k => ({ name: k, revenue: salesMap[k] }));
      setSalesData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>My Scrap Sales Reports</h1>
      
      {loading ? <p>Loading reports...</p> : salesData.length === 0 ? <p>No sales data available yet.</p> : (
        <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
          <h3>Revenue by Scrap Item</h3>
          <div style={{ height: "400px", marginTop: "1rem" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#10b981" name="Revenue ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
