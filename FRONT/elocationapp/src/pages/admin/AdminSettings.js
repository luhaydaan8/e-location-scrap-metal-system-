import React, { useState } from "react";
import { toast } from "react-toastify";
import { FiSave, FiSettings, FiShield } from "react-icons/fi";

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: "E-Location Scrap Metal",
    maintenanceMode: false,
    allowRegistration: true,
    requireEmailVerification: false,
    maxUploadSize: 10,
    currency: "USD",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("System settings updated successfully!");
  };

  return (
    <div style={{ padding: "1.5rem", maxWidth: "800px" }}>
      <h1>System Settings</h1>
      
      <form onSubmit={handleSave}>
        <div style={{ background: "white", padding: "2rem", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "1.5rem" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: 0 }}><FiSettings /> General Settings</h3>
          
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem" }}>Site Name</label>
            <input type="text" name="siteName" value={settings.siteName} onChange={handleChange} className="form-control" style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }} />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>Default Currency</label>
              <select name="currency" value={settings.currency} onChange={handleChange} className="form-control" style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }}>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="TZS">TZS (TSh)</option>
              </select>
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.5rem" }}>Max Upload Size (MB)</label>
              <input type="number" name="maxUploadSize" value={settings.maxUploadSize} onChange={handleChange} className="form-control" style={{ width: "100%", padding: "0.75rem", border: "1px solid #cbd5e1", borderRadius: "4px" }} />
            </div>
          </div>
        </div>
        
        <div style={{ background: "white", padding: "2rem", borderRadius: "8px", border: "1px solid #e2e8f0", marginBottom: "1.5rem" }}>
          <h3 style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: 0 }}><FiShield /> Security & Access</h3>
          
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", cursor: "pointer" }}>
            <input type="checkbox" name="maintenanceMode" checked={settings.maintenanceMode} onChange={handleChange} style={{ width: "18px", height: "18px" }} />
            Enable Maintenance Mode
          </label>
          
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", cursor: "pointer" }}>
            <input type="checkbox" name="allowRegistration" checked={settings.allowRegistration} onChange={handleChange} style={{ width: "18px", height: "18px" }} />
            Allow New User Registration
          </label>
          
          <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", cursor: "pointer" }}>
            <input type="checkbox" name="requireEmailVerification" checked={settings.requireEmailVerification} onChange={handleChange} style={{ width: "18px", height: "18px" }} />
            Require Email Verification
          </label>
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <FiSave /> Save Settings
        </button>
      </form>
    </div>
  );
}
