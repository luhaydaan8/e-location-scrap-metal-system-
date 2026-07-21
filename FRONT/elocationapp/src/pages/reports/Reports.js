import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { mockReportData, mockMetalTypes } from '../../data/mockData';
import { FiDownload, FiCalendar, FiTrendingUp } from 'react-icons/fi';
import './Reports.css';

export default function Reports() {
  const COLORS = ['#b87333', '#718096', '#a0aec0', '#4a5568', '#d4884a', '#2d3561'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.name === 'Revenue' ? 'TZS ' : ''}{entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="reports-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Analytics & Reports</h1>
          <p className="page-subtitle">Platform performance and market trends</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-secondary">
            <FiCalendar /> This Year
          </button>
          <button className="btn btn-primary">
            <FiDownload /> Export PDF
          </button>
        </div>
      </div>

      <div className="reports-grid">
        {/* Revenue Chart */}
        <div className="card report-card full-width">
          <div className="card-header">
            <div>
              <h3 className="card-title">Revenue Growth</h3>
              <p className="text-xs text-muted mt-1">Monthly transaction volume (TZS)</p>
            </div>
            <div className="badge badge-green flex items-center gap-1">
              <FiTrendingUp /> +24% vs Last Year
            </div>
          </div>
          <div className="chart-container" style={{ height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockReportData} margin={{ top: 10, right: 10, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#718096" tick={{fill: '#718096', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis 
                  stroke="#718096" 
                  tick={{fill: '#718096', fontSize: 12}} 
                  tickFormatter={(value) => `${(value/1000000).toFixed(1)}M`}
                  axisLine={false} 
                  tickLine={false} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  name="Revenue" 
                  stroke="url(#colorRevenue)" 
                  strokeWidth={4} 
                  dot={{r: 4, fill: '#1a1a2e', strokeWidth: 2}} 
                  activeDot={{r: 6, fill: '#b87333', stroke: '#fff'}}
                />
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#b87333" />
                    <stop offset="100%" stopColor="#d4884a" />
                  </linearGradient>
                </defs>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Listings vs Contracts */}
        <div className="card report-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Listings vs Contracts</h3>
              <p className="text-xs text-muted mt-1">Platform activity overview</p>
            </div>
          </div>
          <div className="chart-container" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockReportData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#718096" tick={{fill: '#718096', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#718096" tick={{fill: '#718096', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.02)'}} />
                <Bar dataKey="listings" name="New Listings" fill="#2d3561" radius={[4, 4, 0, 0]} />
                <Bar dataKey="contracts" name="Signed Contracts" fill="#27ae60" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Metal Types Distribution */}
        <div className="card report-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Market Composition</h3>
              <p className="text-xs text-muted mt-1">Scrap metal types by volume</p>
            </div>
          </div>
          <div className="chart-container" style={{ height: 300, display: 'flex', flexDirection: 'column' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockMetalTypes}
                  cx="50%"
                  cy="45%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {mockMetalTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px' }} 
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="pie-legend">
              {mockMetalTypes.map((type, idx) => (
                <div key={idx} className="pie-legend-item">
                  <div className="pie-legend-dot" style={{ backgroundColor: type.color }}></div>
                  <span className="pie-legend-label">{type.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
