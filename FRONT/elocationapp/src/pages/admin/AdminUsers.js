import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import { FiUser, FiCheckCircle, FiXCircle, FiSlash } from "react-icons/fi";
import { toast } from "react-toastify";

export default function AdminUsers() {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await api.get("profiles/");
      setProfiles(res.data.results || res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSuspend = async (id) => {
    if (!window.confirm("Are you sure you want to suspend this user?")) return;
    try {
      await api.patch(`profiles/${id}/`, { is_verified: false });
      setProfiles(profiles.map(p => p.id === id ? { ...p, is_verified: false } : p));
      toast.success("User suspended.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to suspend user.");
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <h1>Manage Users</h1>
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="table-responsive" style={{ marginTop: "1rem" }}>
          <table className="scraps-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {profiles.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                      {p.user.profile_picture ? (
                        <img src={p.user.profile_picture} alt={p.user.full_name} style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }} />
                      ) : (
                        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#e2e8f0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <FiUser />
                        </div>
                      )}
                      <div>
                        <strong>{p.user.full_name}</strong><br/>
                        <small>{p.user.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`role-pill role-${p.user.role.toLowerCase()}`}>{p.user.role}</span>
                  </td>
                  <td>{p.user.phone_number || "-"}</td>
                  <td>{p.city ? `${p.city}, ${p.country}` : "-"}</td>
                  <td>
                    {p.is_verified ? <span style={{ color: "green", display: "flex", alignItems: "center", gap: "0.25rem" }}><FiCheckCircle/> Verified</span> : <span style={{ color: "red", display: "flex", alignItems: "center", gap: "0.25rem" }}><FiXCircle/> Unverified</span>}
                  </td>
                  <td>
                    <button className="btn-icon delete" onClick={() => handleSuspend(p.id)} title="Suspend User">
                      <FiSlash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
