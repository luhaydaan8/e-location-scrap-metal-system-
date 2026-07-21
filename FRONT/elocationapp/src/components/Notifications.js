import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { FiBell, FiCheck } from "react-icons/fi";
import { toast } from "react-toastify";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get("notifications/");
      setNotifications(res.data.results || res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.post(`notifications/${id}/mark-read/`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n));
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.post("notifications/mark-all-read/");
      setNotifications(notifications.map(n => ({ ...n, is_read: true })));
      toast.success("All notifications marked as read.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark all as read.");
    }
  };

  return (
    <div style={{ padding: "1.5rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <h1>Notifications</h1>
        <button className="btn btn-secondary" onClick={markAllAsRead}>Mark All as Read</button>
      </div>

      {loading ? (
        <p>Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p>No notifications found.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {notifications.map(notif => (
            <div 
              key={notif.id} 
              style={{
                background: notif.is_read ? "white" : "#f0f9ff",
                padding: "1.5rem",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <h3 style={{ margin: "0 0 0.5rem 0", color: "#0f172a", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <FiBell color={notif.is_read ? "#94a3b8" : "#3b82f6"} /> 
                  {notif.title}
                </h3>
                <p style={{ margin: "0", color: "#475569" }}>{notif.message}</p>
                <small style={{ color: "#94a3b8", display: "block", marginTop: "0.5rem" }}>
                  {new Date(notif.created_at).toLocaleString()}
                </small>
              </div>
              {!notif.is_read && (
                <button 
                  className="btn-icon" 
                  title="Mark as read"
                  onClick={() => markAsRead(notif.id)}
                  style={{ background: "transparent", border: "none", color: "#3b82f6", cursor: "pointer", fontSize: "1.2rem" }}
                >
                  <FiCheck />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
