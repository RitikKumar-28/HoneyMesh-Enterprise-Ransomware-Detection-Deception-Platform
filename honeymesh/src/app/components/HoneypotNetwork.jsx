'use client';
import { useState } from 'react';
import { HONEYPOT_NODES } from '../data/mockData';

const SERVICE_DETAILS = {
  'Active Directory': { port: 389, protocol: 'LDAP', banner: 'Windows Server 2019 AD DS', lure: 'Full LDAP browseable directory with fake OUs, users, and GPOs' },
  'File Share (SMB)': { port: 445, protocol: 'SMB3', banner: 'Windows Server 2019 CIFS', lure: '12 fake shares: Finance, HR, Executive, IT with realistic canary files' },
  'Remote Desktop': { port: 3389, protocol: 'RDP/TLS', banner: 'Microsoft Terminal Server', lure: 'Full RDP login page with fake domain prompt. Captures credentials.' },
  'SQL Server': { port: 1433, protocol: 'TDS', banner: 'Microsoft SQL Server 2019', lure: 'Fake database with realistic table names. Full query logging.' },
  'HTTP Admin Panel': { port: 8443, protocol: 'HTTPS', banner: 'VMware vCenter 7.0', lure: 'Full admin panel clone. Captures POST credentials and session tokens.' },
  'FTP Server': { port: 21, protocol: 'FTP', banner: 'vsftpd 3.0.3', lure: 'Legacy FTP with anonymous login and fake sensitive file listing.' },
  'Print Server': { port: 9100, protocol: 'RAW/LPD', banner: 'CUPS 2.3.1', lure: 'Network printer with fake print queue and device fingerprinting.' },
  'SMTP Relay': { port: 25, protocol: 'SMTP', banner: 'Postfix 3.4', lure: 'Open relay honeypot. Captures sender headers and phishing attempts.' },
  'VPN Concentrator': { port: 443, protocol: 'SSL-VPN', banner: 'Cisco ASA 9.x', lure: 'Cisco AnyConnect portal clone with credential capture.' },
  'API Gateway': { port: 8080, protocol: 'HTTP/REST', banner: 'Kong Gateway 3.0', lure: 'REST API with fake endpoints. JWT token extraction and replay detection.' },
};

export default function HoneypotNetwork() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [activeTab, setActiveTab] = useState('nodes');

  return (
    <div className="page-content">
      <div className="tab-bar">
        {['nodes', 'traffic', 'deploy'].map(t => (
          <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'nodes' ? '🍯 Sensor Nodes' : t === 'traffic' ? '📡 Live Traffic' : '🚀 Deploy New'}
          </div>
        ))}
      </div>

      {activeTab === 'nodes' && (
        <div style={{ display: 'grid', gridTemplateColumns: selectedNode ? '1fr 1fr' : '1fr', gap: 20 }}>
          {/* Node Grid */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Honeypot Sensor Registry</div>
                <div className="card-subtitle">10 OpenCanary instances · Suricata IDS monitoring</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="tag tag-red">3 Triggered</span>
                <span className="tag tag-green">6 Active</span>
                <span className="tag tag-orange">1 Offline</span>
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Node</th>
                  <th>Type</th>
                  <th>IP Address</th>
                  <th>Zone</th>
                  <th>Status</th>
                  <th>Hit Count</th>
                </tr>
              </thead>
              <tbody>
                {HONEYPOT_NODES.map(node => (
                  <tr key={node.id} onClick={() => setSelectedNode(node)} style={{ cursor: 'pointer' }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 16 }}>{node.icon}</span>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{node.name}</span>
                      </div>
                    </td>
                    <td>{node.type}</td>
                    <td className="mono">{node.ip}</td>
                    <td><span className="tag tag-blue">{node.zone}</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className={`status-dot ${node.status === 'triggered' ? 'critical' : node.status === 'offline' ? 'offline' : 'online'}`}></div>
                        <span style={{ fontSize: 12, textTransform: 'capitalize', color: node.status === 'triggered' ? 'var(--red-400)' : node.status === 'offline' ? 'var(--text-muted)' : 'var(--green-400)' }}>
                          {node.status}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', color: node.hits > 0 ? 'var(--red-400)' : 'var(--text-muted)' }}>
                        {node.hits} hits
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Node Detail */}
          {selectedNode && (
            <div className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontSize: 24 }}>{selectedNode.icon}</div>
                  <div className="card-title" style={{ marginTop: 6 }}>{selectedNode.name}</div>
                  <div className="card-subtitle">{selectedNode.type} · {selectedNode.zone}</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => setSelectedNode(null)}>✕</button>
              </div>

              {(() => {
                const detail = SERVICE_DETAILS[selectedNode.type] || {};
                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border-dim)', overflow: 'hidden' }}>
                      {[
                        { label: 'IP Address', value: selectedNode.ip },
                        { label: 'Port', value: detail.port },
                        { label: 'Protocol', value: detail.protocol },
                        { label: 'Fake Banner', value: detail.banner },
                        { label: 'Zone', value: selectedNode.zone },
                        { label: 'Hit Count', value: `${selectedNode.hits} interactions` },
                      ].map((row, i) => (
                        <div key={i} style={{ display: 'flex', padding: '10px 14px', borderBottom: i < 5 ? '1px solid var(--border-dim)' : 'none' }}>
                          <span style={{ width: 120, fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{row.label}</span>
                          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{row.value}</span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase' }}>Deception Lure</div>
                      <div style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 8, padding: 12, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {detail.lure}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-ghost" style={{ flex: 1 }}>📊 View Logs</button>
                      <button className="btn btn-danger btn-sm">Reset</button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {activeTab === 'traffic' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Live Honeypot Traffic</div>
            <span className="tag tag-red">LIVE</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { time: '23:08:12', src: '192.168.10.45', dst: '10.0.1.51', port: 445, event: 'SMB mass file enumeration — 847 operations', sev: 'critical' },
              { time: '22:54:33', src: '192.168.10.112', dst: '10.0.1.52', port: 3389, event: 'RDP brute-force — 23 auth attempts', sev: 'critical' },
              { time: '22:41:17', src: '192.168.10.67', dst: '10.0.1.50', port: 389, event: 'LDAP bind — honey credential admin_helpdesk_bkp', sev: 'high' },
              { time: '22:30:05', src: '192.168.10.23', dst: '10.0.1.51', port: 445, event: 'SMB connection — NTLM relay attempt', sev: 'high' },
              { time: '22:15:44', src: '192.168.10.88', dst: '10.0.1.50', port: 389, event: 'LDAP query — user enumeration', sev: 'medium' },
            ].map((row, i) => (
              <div key={i} className={`alert-item ${row.sev}`}>
                <span className={`alert-severity-badge badge-${row.sev}`}>{row.sev.toUpperCase()}</span>
                <div className="alert-content">
                  <div className="alert-title">{row.event}</div>
                  <div className="alert-meta mono">{row.src} → {row.dst}:{row.port}</div>
                </div>
                <div className="alert-time">{row.time}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'deploy' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Deploy New Honeypot</div>
            <div className="card-subtitle">Docker-based OpenCanary deployment</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {['SMB File Share', 'RDP Terminal', 'HTTP Admin', 'SQL Server', 'SSH Server', 'FTP Server', 'SMTP Relay', 'SNMP Agent', 'VNC Server'].map(s => (
              <div key={s} className="honeypot-node" style={{ cursor: 'pointer' }} onClick={() => alert(`Deploying ${s} honeypot...`)}>
                <div className="node-icon">🚀</div>
                <div className="node-name">{s}</div>
                <div className="node-status" style={{ background: 'rgba(99,102,241,0.15)', color: 'var(--indigo-400)' }}>Deploy</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
