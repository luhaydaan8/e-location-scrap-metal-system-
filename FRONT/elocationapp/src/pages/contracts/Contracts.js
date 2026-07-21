import React, { useState } from 'react';
import { FiFileText, FiDownload, FiSearch, FiFilter, FiEye, FiCheck } from 'react-icons/fi';
import { mockContracts } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import './Contracts.css';

export default function Contracts() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  // Filter based on role (Mock filtering)
  const roleContracts = mockContracts.filter(c => {
    if (user?.role === 'admin') return true;
    if (user?.role === 'seller') return c.seller === user.name;
    if (user?.role === 'buyer') return c.buyer === user.name;
    return true; // Fallback
  });

  const filteredContracts = roleContracts.filter(c => {
    const matchesTab = activeTab === 'All' || c.status === activeTab;
    const matchesSearch = c.id.toLowerCase().includes(search.toLowerCase()) || 
                          c.item.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="contracts-page">
      <div className="page-header flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="page-title">Digital Contracts</h1>
          <p className="page-subtitle">Manage your scrap metal trading agreements</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <FiDownload /> Export CSV
          </button>
        </div>
      </div>

      <div className="card">
        {/* Toolbar */}
        <div className="users-toolbar">
          <div className="users-tabs">
            {['All', 'Pending', 'Active', 'Completed'].map(tab => (
              <button 
                key={tab} 
                className={`user-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="users-actions">
            <div className="search-wrapper">
              <FiSearch className="search-icon" />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search contract ID or item..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn btn-secondary">
              <FiFilter /> Filter
            </button>
          </div>
        </div>

        {/* Contracts Table */}
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Contract ID</th>
                <th>Item Details</th>
                <th>Parties</th>
                <th>Value</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredContracts.length > 0 ? (
                filteredContracts.map(contract => (
                  <tr key={contract.id}>
                    <td>
                      <span className="text-accent font-bold font-mono">{contract.id}</span>
                    </td>
                    <td>
                      <p className="font-medium text-primary">{contract.item}</p>
                      <p className="text-xs text-muted">{contract.weight} | {contract.region}</p>
                    </td>
                    <td>
                      <p className="text-sm">S: {contract.seller}</p>
                      <p className="text-sm">B: {contract.buyer}</p>
                    </td>
                    <td>
                      <span className="font-semibold text-green">{contract.value}</span>
                    </td>
                    <td className="text-sm">{contract.date}</td>
                    <td>
                      <span className={`badge ${contract.status === 'Completed' ? 'badge-green' : contract.status === 'Active' ? 'badge-copper' : 'badge-yellow'}`}>
                        {contract.status}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="icon-action-btn" title="View Details"><FiEye /></button>
                        {contract.status === 'Pending' && <button className="icon-action-btn text-green" title="Approve"><FiCheck /></button>}
                        <button className="icon-action-btn" title="Download PDF"><FiDownload /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-table">No contracts found matching your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
