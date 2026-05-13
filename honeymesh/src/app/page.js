'use client';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import AlertFeed from './components/AlertFeed';
import HoneypotNetwork from './components/HoneypotNetwork';
import CanaryFiles from './components/CanaryFiles';
import ADDeception from './components/ADDeception';
import Forensics from './components/Forensics';
import TTPProfiler from './components/TTPProfiler';
import HoneyMeshAI from './components/HoneyMeshAI';
import Playbooks from './components/Playbooks';
import SIEM from './components/SIEM';
import LiveAlertTicker from './components/LiveAlertTicker';

function Settings() {
  return (
    <div className="page-content">
      <div className="card">
        <div className="card-title" style={{ marginBottom: 20 }}>Platform Configuration</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { label: 'Organization Name', value: 'Enterprise Corp Inc.' },
            { label: 'Platform Version', value: 'HoneyMesh v3.2.1' },
            { label: 'Deployment Mode', value: 'Enterprise — Multi-Site' },
            { label: 'Honeypot Count', value: '10 Active Nodes' },
            { label: 'Canary File Count', value: '127 Deployed' },
            { label: 'Alert Retention', value: '90 Days' },
          ].map((field, i) => (
            <div key={i}>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{field.label}</label>
              <input defaultValue={field.value} style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-dim)', borderRadius: 6, padding: '10px 14px', color: 'var(--text-primary)', fontSize: 13, outline: 'none', fontFamily: 'var(--font-sans)' }} />
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
          <button className="btn btn-danger">Save Configuration</button>
          <button className="btn btn-ghost">Reset to Defaults</button>
        </div>
      </div>
    </div>
  );
}

const PAGE_COMPONENTS = {
  dashboard: Dashboard,
  alerts: AlertFeed,
  honeypots: HoneypotNetwork,
  canaries: CanaryFiles,
  addeception: ADDeception,
  forensics: Forensics,
  ttp: TTPProfiler,
  ai: HoneyMeshAI,
  siem: SIEM,
  playbooks: Playbooks,
  settings: Settings,
};

export default function Home() {
  const [activePage, setActivePage] = useState('dashboard');
  const ActiveComponent = PAGE_COMPONENTS[activePage] || Dashboard;

  return (
    <>
      <div className="hex-bg"></div>
      <div className="app-shell">
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        <div className="main-content">
          <Topbar activePage={activePage} />
          <ActiveComponent />
        </div>
      </div>
      <LiveAlertTicker />
    </>
  );
}
