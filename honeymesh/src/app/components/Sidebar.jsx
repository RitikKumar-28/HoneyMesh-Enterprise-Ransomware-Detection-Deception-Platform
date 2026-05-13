'use client';
import { useState, useEffect } from 'react';

const navItems = [
  { id: 'dashboard',   label: 'Command Center',   icon: '⚡', badge: null },
  { id: 'alerts',      label: 'Live Alert Feed',   icon: '🚨', badge: 7 },
  { id: 'honeypots',   label: 'Honeypot Network',  icon: '🍯', badge: 3 },
  { id: 'canaries',    label: 'Canary Files',      icon: '🐦', badge: null },
  { id: 'addeception', label: 'AD Deception',      icon: '🏛️', badge: 2 },
  { id: 'forensics',   label: 'Forensics & Memory',icon: '🔬', badge: null },
  { id: 'ttp',         label: 'TTP Profiler',      icon: '🧬', badge: null },
  { id: 'ai',          label: 'HoneyMesh AI',      icon: '🤖', badge: null },
];

const systemItems = [
  { id: 'siem',      label: 'SIEM Integration', icon: '📊' },
  { id: 'playbooks', label: 'SOC Playbooks',    icon: '📋' },
  { id: 'settings',  label: 'Configuration',    icon: '⚙️' },
];

// Threat level: 0–100
const THREAT_LEVEL = 94;

export default function Sidebar({ activePage, onNavigate }) {
  const [time, setTime] = useState('');
  const [meterWidth, setMeterWidth] = useState(0);

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  // Animate threat meter on mount
  useEffect(() => {
    const t = setTimeout(() => setMeterWidth(THREAT_LEVEL), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.35C17.25 22.15 21 17.25 21 12V7L12 2Z"
              fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="1.5"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
            <path d="M12 9v-2M12 17v-2M9 12H7M17 12h-2"
              stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <div className="logo-text">HoneyMesh</div>
          <div className="logo-sub">ENT-03 Platform</div>
        </div>
      </div>

      {/* Incident Banner */}
      <div style={{
        margin: '0 12px 4px',
        background: 'rgba(239,68,68,0.08)',
        border: '1px solid rgba(239,68,68,0.2)',
        borderRadius: 8,
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <div className="status-dot critical"></div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--red-400)', letterSpacing: '0.06em' }}>
            INC-2024-0429 ACTIVE
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>LockBit 3.0 · Stage 4</div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="sidebar-section">
        <div className="sidebar-label">Operations</div>
        {navItems.map(item => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}
      </div>

      {/* System Nav */}
      <div className="sidebar-section">
        <div className="sidebar-label">System</div>
        {systemItems.map(item => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="threat-level-indicator">
          <div className="threat-level-label">Network Threat Level</div>
          <div className="threat-level-value">
            <div className="threat-dot"></div>
            CRITICAL — {THREAT_LEVEL}%
          </div>
          <div className="threat-meter">
            <div className="threat-meter-fill" style={{ width: `${meterWidth}%` }}></div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8, fontFamily: 'var(--font-mono)' }}>
            UTC+5:30 · {time}
          </div>
        </div>

        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0' }}>
          <div className="user-avatar">SK</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>SOC Analyst</div>
            <div style={{ fontSize: 11, color: 'var(--green-400)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <div className="status-dot online" style={{ width: 6, height: 6 }}></div>
              Shift Active
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
