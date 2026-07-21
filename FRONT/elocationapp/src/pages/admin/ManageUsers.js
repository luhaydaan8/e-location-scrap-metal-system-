import React, { useState } from 'react';
import { FiSearch, FiFilter, FiMoreVertical, FiCheckCircle, FiXCircle, FiEdit, FiTrash2 } from 'react-icons/fi';
import { mockUsers } from '../../data/mockData';
import './ManageUsers.css';

export default function ManageUsers() {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');

  const filteredUsers = mockUsers.filter(u => {
    const matchesTab = activeTab === 'All' || u.role === activeTab;
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || 
                          u.email.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="manage-users-page">
      <div className="page-header">
        <h1 className="page-title">Manage Users</h1>
        <p className="page-subtitle">View and manage all buyers and sellers on the platform</p>
      </div>

      <div className="card">
        {/* Toolbar */}
        <div className="users-toolbar">
          <div className="users-tabs">
            {['All', 'Buyer', 'Seller'].map(tab => (
              <button 
                key={tab} 
                className={`user-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}s
              </button>
            ))}
          </div>
          
          <div className="users-actions">
            <div className="search-wrapper">
              <FiSearch className="search-icon" />
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search users..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn btn-secondary">
              <FiFilter /> Filter
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Contact</th>
                <th>Location</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar-placeholder" style={{width: 36, height: 36, fontSize: '0.85rem'}}>
                          {user.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-primary">{user.name}</p>
                          <p className="text-xs text-muted flex items-center gap-1">
                            {user.verified ? <FiCheckCircle className="text-green" /> : <FiXCircle className="text-red" />}
                            {user.verified ? 'Verified' : 'Unverified'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${user.role === 'Seller' ? 'badge-copper' : 'badge-green'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>
                      <p className="text-sm">{user.email}</p>
                      <p className="text-xs text-muted">{user.phone}</p>
                    </td>
                    <td>{user.city}</td>
                    <td>
                      <span className={`badge ${user.status === 'Active' ? 'badge-gray' : 'badge-red'}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="text-sm">{user.joined}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button className="icon-action-btn" title="Edit"><FiEdit /></button>
                        <button className="icon-action-btn delete" title="Delete"><FiTrash2 /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="empty-table">No users found matching your criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="pagination-wrapper">
          <span className="text-sm text-muted">Showing {filteredUsers.length} users</span>
          <div className="pagination">
            <button className="page-btn">&lt;</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
}
