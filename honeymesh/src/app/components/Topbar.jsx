'use client';
import { useState, useEffect } from 'react';

const PAGE_META = {
  dashboard:   { title: 'Command Center',           sub: 'Real-time network threat overview · NIST SP 800-61 compliant' },
  alerts:      { title: 'Live Alert Feed',           sub: 'Canary & honeypot triggered events · Auto-updating every 30s' },
  honeypots:   { title: 'Honeypot Network',          sub: '10 active deception services · OpenCanary + Suricata IDS' },
  canaries:    { title: 'Canary File Registry',      sub: '127 deployed canary files across 14 network shares' },
  addeception: { title: 'AD Deception Layer',        sub: 'Honey credentials, fake OUs, and DC recon detection' },
  forensics:   { title: 'Forensics & Memory Capture',sub: 'Volatility3 automated acquisition · Chain-of-custody logging' },
  ttp:         { title: 'TTP Profiler',              sub: 'Attacker technique mapping · MITRE ATT&CK framework' },
  ai:          { title: 'HoneyMesh-AI Analyst',      sub: 'Deception technology analyst & incident responder' },
  siem:        { title: 'SIEM Integration',          sub: 'Elastic SIEM · Suricata · Alert pipeline configuration' },
  playbooks:   { title: 'SOC Playbooks',             sub: 'Automated response workflows · SOAR integration' },
  settings:    { title: 'Platform Configuration',    sub: 'Deployment settings, thresholds, and integrations' },
};

// Incident started at 22:02 (first recon event)
const INCIDENT_START = new Date();
INCIDENT_START.setHours(22, 2, 0, 0);

function useIncidentTimer() {
  const [elapsed, setElapsed] = useState('');
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const diff = Math.floor((now - INCIDENT_START) / 1000);
      const h = Math.floor(diff / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      setElapsed(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`);
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);
  return elapsed;
}

export default function Topbar({ activePage }) {
  const meta = PAGE_META[activePage] || PAGE_META.dashboard;
  const elapsed = useIncidentTimer();

  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{meta.title}</div>
        <div className="topbar-sub">{meta.sub}</div>
      </div>

      <div className="topbar-actions">
        {/* Incident timer */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
            Incident Duration
          </div>
          <div className="incident-timer">{elapsed}</div>
        </div>

        {/* Live status */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(239,68,68,0.1)',
          border: '1px solid rgba(239,68,68,0.2)',
          borderRadius: 6, padding: '6px 12px',
        }}>
          <div className="status-dot critical"></div>
          <span style={{ fontSize: 12, color: 'var(--red-400)', fontWeight: 600 }}>INCIDENT ACTIVE</span>
        </div>

        {/* Notifications */}
        <div className="alert-bell" title="7 active alerts">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <div className="alert-bell-dot"></div>
        </div>

        {/* Settings */}
        <div className="alert-bell" title="Settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </div>

        {/* Avatar */}
        <div className="user-avatar" title="SOC Analyst">SK</div>
      </div>
    </header>
  );
}
