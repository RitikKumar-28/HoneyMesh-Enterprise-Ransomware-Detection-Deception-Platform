'use client';
import { useState } from 'react';
import { CANARY_FILES } from '../data/mockData';

const RISK_COLORS = { critical: 'var(--red-400)', high: 'var(--orange-400)', medium: 'var(--yellow-400)', clean: 'var(--green-400)' };
const RISK_BG = { critical: 'rgba(239,68,68,0.15)', high: 'rgba(249,115,22,0.15)', medium: 'rgba(234,179,8,0.15)', clean: 'rgba(34,197,94,0.15)' };

const CANARY_TYPES = [
  { type: 'Financial Documents', count: 34, icon: '💰', path: '\\\\FS01\\Finance\\' },
  { type: 'HR & Payroll', count: 28, icon: '👥', path: '\\\\FS01\\HR\\' },
  { type: 'Executive Files', count: 15, icon: '🏛️', path: '\\\\FS01\\Executive\\' },
  { type: 'IT Credentials', count: 22, icon: '🔑', path: '\\\\FS01\\IT\\' },
  { type: 'Customer PII', count: 18, icon: '🧑', path: '\\\\FS01\\CRM\\' },
  { type: 'DevOps/Cloud', count: 10, icon: '☁️', path: '\\\\FS01\\DevOps\\' },
];

export default function CanaryFiles() {
  const [activeTab, setActiveTab] = useState('registry');

  return (
    <div className="page-content">
      {/* Summary Cards */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
        <div className="stat-card" style={{ '--accent-color': '#6366f1' }}>
          <div className="stat-value">127</div>
          <div className="stat-label">Total Canary Files</div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#ef4444' }}>
          <div className="stat-value glow-red">4</div>
          <div className="stat-label">Files Triggered</div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#22c55e' }}>
          <div className="stat-value glow-green">123</div>
          <div className="stat-label">Untouched (Clean)</div>
        </div>
        <div className="stat-card" style={{ '--accent-color': '#f97316' }}>
          <div className="stat-value">14</div>
          <div className="stat-label">Network Shares</div>
        </div>
      </div>

      <div className="tab-bar">
        {['registry', 'coverage', 'deploy'].map(t => (
          <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'registry' ? '🐦 File Registry' : t === 'coverage' ? '🗺️ Coverage Map' : '🚀 Deploy Canaries'}
          </div>
        ))}
      </div>

      {activeTab === 'registry' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)', display: 'flex', justifyContent: 'space-between' }}>
            <div className="card-title">Deployed Canary Files — {CANARY_FILES.length} shown</div>
            <button className="btn btn-ghost btn-sm">Export Registry</button>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>File Name</th>
                <th>UNC Path</th>
                <th>Deployed</th>
                <th>Accesses</th>
                <th>Last Access</th>
                <th>Risk</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {CANARY_FILES.map(f => (
                <tr key={f.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 14 }}>
                        {f.name.endsWith('.pdf') ? '📄' : f.name.endsWith('.xlsx') ? '📊' : f.name.endsWith('.csv') ? '📋' : f.name.endsWith('.json') ? '⚙️' : f.name.endsWith('.kdbx') ? '🔐' : '📝'}
                      </span>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 12 }}>{f.name}</span>
                    </div>
                  </td>
                  <td><span className="mono" style={{ fontSize: 11 }}>{f.path}</span></td>
                  <td className="mono" style={{ fontSize: 11 }}>{f.deployed}</td>
                  <td>
                    <span style={{ fontFamily: 'var(--font-mono)', color: f.accesses > 0 ? 'var(--red-400)' : 'var(--text-muted)' }}>
                      {f.accesses.toLocaleString()}
                    </span>
                  </td>
                  <td className="mono" style={{ fontSize: 11, color: f.lastAccess !== '—' ? 'var(--red-400)' : 'var(--text-muted)' }}>{f.lastAccess}</td>
                  <td>
                    <span style={{ background: RISK_BG[f.risk], color: RISK_COLORS[f.risk], fontSize: 11, padding: '3px 8px', borderRadius: 4, fontWeight: 600, textTransform: 'uppercase' }}>
                      {f.risk}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button className="btn btn-ghost btn-sm">View</button>
                      {f.risk !== 'clean' && <button className="btn btn-danger btn-sm">Respond</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'coverage' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Coverage Map by Share Category</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {CANARY_TYPES.map((cat, i) => (
              <div key={i} className="card" style={{ padding: 16, border: '1px solid var(--border-dim)' }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{cat.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{cat.type}</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>{cat.path}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--indigo-400)' }}>{cat.count}</span>
                  <span className="tag tag-green">Deployed</span>
                </div>
                <div className="progress-bar" style={{ marginTop: 10 }}>
                  <div className="progress-fill" style={{ width: `${(cat.count / 34) * 100}%`, background: 'var(--indigo-500)' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'deploy' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Deploy New Canary File</div>
            <div className="card-subtitle">Auto-generates realistic lure documents with embedded telemetry</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Share Path', placeholder: '\\\\FS01\\Finance\\Q4\\', type: 'text' },
                { label: 'File Type', placeholder: 'Select template...', type: 'select' },
                { label: 'Lure Topic', placeholder: 'e.g. 2024 Salary Review', type: 'text' },
              ].map((field, i) => (
                <div key={i}>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, display: 'block', marginBottom: 6 }}>{field.label}</label>
                  <input style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-dim)', borderRadius: 6, padding: '10px 14px', color: 'var(--text-primary)', fontSize: 13, outline: 'none', fontFamily: 'var(--font-sans)' }} placeholder={field.placeholder} />
                </div>
              ))}
              <button className="btn btn-danger" style={{ marginTop: 8, justifyContent: 'center' }}>🐦 Generate & Deploy Canary</button>
            </div>
            <div style={{ background: 'rgba(99,102,241,0.05)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--indigo-400)', marginBottom: 12 }}>Canary Telemetry Features</div>
              {['📍 DNS callback on open', '🍪 HTTP beacon token', '🔑 Embedded fake credentials', '📸 Metadata fingerprinting', '🕒 Timestamp manipulation', '🌐 Geo-IP callback tracking'].map((f, i) => (
                <div key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '6px 0', borderBottom: i < 5 ? '1px solid var(--border-dim)' : 'none' }}>{f}</div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
