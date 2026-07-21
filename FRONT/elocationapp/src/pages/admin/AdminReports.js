import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { FiUsers, FiBox, FiDollarSign, FiActivity } from "react-icons/fi";

export default function AdminReports() {
  const [stats, setStats] = useState({
    users: 0,
    scraps: 0,
    transactions: 0,
    revenue: 0,
  });
  const [categoryData, setCategoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, scrapsRes, requestsRes] = await Promise.all([
        api.get("profiles/"),
        api.get("scraps/"),
        api.get("requests/")
      ]);

      const usersCount = usersRes.data.count || (usersRes.data.results || usersRes.data).length;
      const scrapsList = scrapsRes.data.results || scrapsRes.data;
      const requestsList = requestsRes.data.results || requestsRes.data;

      const completedReqs = requestsList.filter(r => r.status === 'completed' || r.status === 'accepted');
      const totalRev = completedReqs.reduce((acc, req) => acc + (req.quantity_requested * req.scrap.price), 0);

      setStats({
        users: usersCount,
        scraps: scrapsList.length,
        transactions: completedReqs.length,
        revenue: totalRev
      });

      // Category distribution
      const catCount = {};
      scrapsList.forEach(s => {
        catCount[s.category] = (catCount[s.category] || 0) + 1;
      });
      const catData = Object.keys(catCount).map(k => ({ name: k, value: catCount[k] }));
      setCategoryData(catData);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>Analytics & Reports</h1>
      
      {loading ? <p>Loading analytics...</p> : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ background: "#e0f2fe", color: "#0284c7", padding: "1rem", borderRadius: "50%" }}><FiUsers size={24} /></div>
              <div>
                <p style={{ margin: 0, color: "#64748b" }}>Total Users</p>
                <h2 style={{ margin: 0 }}>{stats.users}</h2>
              </div>
            </div>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ background: "#fef08a", color: "#ca8a04", padding: "1rem", borderRadius: "50%" }}><FiBox size={24} /></div>
              <div>
                <p style={{ margin: 0, color: "#64748b" }}>Total Scraps</p>
                <h2 style={{ margin: 0 }}>{stats.scraps}</h2>
              </div>
            </div>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ background: "#dcfce7", color: "#16a34a", padding: "1rem", borderRadius: "50%" }}><FiActivity size={24} /></div>
              <div>
                <p style={{ margin: 0, color: "#64748b" }}>Transactions</p>
                <h2 style={{ margin: 0 }}>{stats.transactions}</h2>
              </div>
            </div>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ background: "#fce7f3", color: "#db2777", padding: "1rem", borderRadius: "50%" }}><FiDollarSign size={24} /></div>
              <div>
                <p style={{ margin: 0, color: "#64748b" }}>Total Revenue</p>
                <h2 style={{ margin: 0 }}>${stats.revenue.toFixed(2)}</h2>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
              <h3>Scrap Categories Distribution</h3>
              <div style={{ height: "300px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" outerRadius={100} fill="#8884d8" dataKey="value" label>
                      {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            <div style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
              <h3>Category Quantities</h3>
              <div style={{ height: "300px" }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
