import React from 'react';
import { useAuth } from '../../context/AuthContext';

const roleConfig = {
  Admin: {
    emoji: '🛡️',
    color: '#9b59b6',
    gradientFrom: 'rgba(155,89,182,0.15)',
    gradientTo: 'rgba(155,89,182,0.05)',
    border: 'rgba(155,89,182,0.3)',
    description: 'You have full administrative control over the E-Location platform.',
    stats: [
      { label: 'Platform Users', value: '—', icon: '👥' },
      { label: 'Active Listings', value: '—', icon: '📦' },
      { label: 'Pending Reviews', value: '—', icon: '⏳' },
    ],
  },
  Seller: {
    emoji: '🏭',
    color: '#b87333',
    gradientFrom: 'rgba(184,115,51,0.15)',
    gradientTo: 'rgba(184,115,51,0.05)',
    border: 'rgba(184,115,51,0.3)',
    description: 'List your scrap metal inventory and connect with buyers across Tanzania.',
    stats: [
      { label: 'My Listings', value: '—', icon: '📋' },
      { label: 'Pending Offers', value: '—', icon: '📨' },
      { label: 'Total Earned', value: '—', icon: '💰' },
    ],
  },
  Buyer: {
    emoji: '🛒',
    color: '#27ae60',
    gradientFrom: 'rgba(39,174,96,0.15)',
    gradientTo: 'rgba(39,174,96,0.05)',
    border: 'rgba(39,174,96,0.3)',
    description: 'Browse and purchase scrap metal from verified sellers across all regions.',
    stats: [
      { label: 'Active Offers', value: '—', icon: '📝' },
      { label: 'Saved Items', value: '—', icon: '❤️' },
      { label: 'Total Spent', value: '—', icon: '💳' },
    ],
  },
};

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.role || 'Buyer';
  const config = roleConfig[role] || roleConfig.Buyer;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const firstName = user?.full_name?.split(' ')[0] || 'User';

  return (
    <div style={{ padding: '2rem', animation: 'fadeIn 0.4s ease forwards' }}>
      {/* Welcome Banner */}
      <div style={{
        background: `linear-gradient(135deg, ${config.gradientFrom} 0%, ${config.gradientTo} 100%)`,
        border: `1px solid ${config.border}`,
        borderRadius: '16px',
        padding: '2.5rem',
        marginBottom: '2rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          right: '-40px',
          fontSize: '9rem',
          opacity: 0.07,
          lineHeight: 1,
          userSelect: 'none',
        }}>
          {config.emoji}
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <span style={{
              fontSize: '3rem',
              filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))',
            }}>
              {config.emoji}
            </span>
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                {greeting()}
              </p>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 800,
                fontFamily: "'Outfit', sans-serif",
                color: 'var(--text-primary)',
                lineHeight: 1.2,
              }}>
                Welcome, {firstName}! 👋
              </h1>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '600px', lineHeight: 1.6 }}>
            {config.description}
          </p>

          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.3rem 0.9rem',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 700,
              background: config.border,
              color: config.color,
              border: `1px solid ${config.border}`,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
            }}>
              {config.emoji} {role}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              {user?.email}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Placeholder Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        {config.stats.map((stat, i) => (
          <div key={i} className="stat-card copper" style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            padding: '1.5rem',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{stat.icon}</div>
            <div style={{
              fontSize: '1.75rem',
              fontWeight: 800,
              fontFamily: "'Outfit', sans-serif",
              color: 'var(--text-muted)',
              marginBottom: '0.3rem',
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {stat.label}
            </div>
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '3px',
              background: `linear-gradient(90deg, ${config.color}, transparent)`,
              borderRadius: '12px 12px 0 0',
            }} />
          </div>
        ))}
      </div>

      {/* Phase 2 Notice */}
      <div style={{
        background: 'rgba(243,156,18,0.05)',
        border: '1px solid rgba(243,156,18,0.2)',
        borderRadius: '12px',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
      }}>
        <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🚧</span>
        <div>
          <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            Phase One — Authentication Complete
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.6 }}>
            You are now securely authenticated as a <strong style={{ color: config.color }}>{role}</strong>.
            The full dashboard with scrap management, listings, offers, contracts, and map features
            will be implemented in Phase 2.
          </p>
        </div>
      </div>
    </div>
  );
}
