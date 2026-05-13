'use client';
import { useState } from 'react';
import { RANSOMWARE_FAMILIES } from '../data/mockData';

const FORENSICS_JOBS = [
  { id: 'MEM-001', host: '192.168.10.45', hostname: 'WKST-FINANCE-07', started: '23:08:18', status: 'complete', size: '8.3 GB', tool: 'Volatility3', findings: 6 },
  { id: 'MEM-002', host: '192.168.10.67', hostname: 'WKST-IT-03', started: '22:41:25', status: 'complete', size: '16.0 GB', tool: 'Volatility3', findings: 3 },
];

const MEMORY_ARTIFACTS = [
  { pid: 4892, name: 'lockbit3.exe', parent: 'explorer.exe (1204)', cmdline: 'C:\\Users\\jdoe\\AppData\\Local\\Temp\\lockbit3.exe --enc-mode full', suspicious: true, finding: 'LockBit 3.0 binary — known hash match' },
  { pid: 4901, name: 'StealBit.exe', parent: 'lockbit3.exe (4892)', cmdline: 'StealBit.exe exfil --target 185.220.101.45:443', suspicious: true, finding: 'Data exfiltration to known C2 IP' },
  { pid: 3201, name: 'cmd.exe', parent: 'lockbit3.exe (4892)', cmdline: 'vssadmin delete shadows /all /quiet', suspicious: true, finding: 'Shadow copy deletion — T1490' },
  { pid: 3310, name: 'net.exe', parent: 'lockbit3.exe (4892)', cmdline: 'net use \\\\192.168.10.51\\Finance /user:CORP\\svc_backup_agent P@ssw0rd!', suspicious: true, finding: 'Lateral movement with compromised credential' },
  { pid: 1024, name: 'lsass.exe', parent: 'wininit.exe (512)', cmdline: 'C:\\Windows\\System32\\lsass.exe', suspicious: false, finding: null },
  { pid: 2048, name: 'svchost.exe', parent: 'services.exe (708)', cmdline: '-k NetworkService -p', suspicious: false, finding: null },
];

export default function Forensics() {
  const [selectedJob, setSelectedJob] = useState(FORENSICS_JOBS[0]);
  const [activeTab, setActiveTab] = useState('jobs');

  return (
    <div className="page-content">
      <div className="tab-bar">
        {['jobs', 'artifacts', 'network'].map(t => (
          <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'jobs' ? '🔬 Capture Jobs' : t === 'artifacts' ? '🧬 Memory Artifacts' : '📡 Network Forensics'}
          </div>
        ))}
      </div>

      {activeTab === 'jobs' && (
        <div className="grid-2">
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)', display: 'flex', justifyContent: 'space-between' }}>
              <div className="card-title">Memory Capture Queue</div>
              <button className="btn btn-danger btn-sm">+ New Capture</button>
            </div>
            <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {FORENSICS_JOBS.map(job => (
                <div key={job.id} onClick={() => setSelectedJob(job)} style={{
                  padding: 14, borderRadius: 10,
                  background: selectedJob?.id === job.id ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${selectedJob?.id === job.id ? 'rgba(99,102,241,0.4)' : 'var(--border-dim)'}`,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--indigo-400)' }}>{job.id}</span>
                    <span className="tag tag-green">✅ {job.status}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{job.hostname}</div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{job.host} · {job.size} · {job.started}</div>
                  <div style={{ marginTop: 8, display: 'flex', gap: 6 }}>
                    <span className="tag tag-red">{job.findings} suspicious findings</span>
                    <span className="tag tag-purple">{job.tool}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedJob && (
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">{selectedJob.id} — Analysis Report</div>
                  <div className="card-subtitle">{selectedJob.hostname} · Captured {selectedJob.started}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="tag tag-red">🚨 {selectedJob.findings} Findings</span>
                  <span className="tag tag-green">✅ Chain-of-Custody Intact</span>
                  <span className="tag tag-purple">{selectedJob.tool}</span>
                  <span className="tag tag-blue">{selectedJob.size}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.8, background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: 14 }}>
                  <strong style={{ color: 'var(--red-400)' }}>Key Finding:</strong> LockBit 3.0 binary (lockbit3.exe PID:4892) found running under user context with SYSTEM-level token manipulation. StealBit exfiltration tool detected communicating with 185.220.101.45:443. Shadow copy deletion via vssadmin confirmed (T1490).
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>Volatility3 Plugins Run</div>
                  {['windows.pslist', 'windows.cmdline', 'windows.netstat', 'windows.malfind', 'windows.hashdump', 'windows.dlllist'].map((p, i) => (
                    <div key={i} className="mono" style={{ fontSize: 12, padding: '6px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: 4, marginBottom: 4, color: 'var(--green-400)' }}>
                      $ vol.py -f mem.dmp {p}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost" style={{ flex: 1 }}>Download Report</button>
                  <button className="btn btn-danger btn-sm">Open Full Analysis</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'artifacts' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)' }}>
            <div className="card-title">Process Memory Artifacts — WKST-FINANCE-07</div>
            <div className="card-subtitle">windows.pslist · windows.cmdline analysis</div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>PID</th>
                <th>Process Name</th>
                <th>Parent</th>
                <th>Command Line</th>
                <th>Status</th>
                <th>Finding</th>
              </tr>
            </thead>
            <tbody>
              {MEMORY_ARTIFACTS.map((p, i) => (
                <tr key={i} style={{ background: p.suspicious ? 'rgba(239,68,68,0.04)' : undefined }}>
                  <td className="mono" style={{ color: p.suspicious ? 'var(--red-400)' : 'var(--text-muted)' }}>{p.pid}</td>
                  <td><span style={{ fontWeight: 600, color: p.suspicious ? 'var(--red-400)' : 'var(--text-primary)' }}>{p.name}</span></td>
                  <td className="mono" style={{ fontSize: 11 }}>{p.parent}</td>
                  <td className="mono" style={{ fontSize: 10, maxWidth: 200, wordBreak: 'break-all', color: 'var(--text-muted)' }}>{p.cmdline}</td>
                  <td>
                    {p.suspicious
                      ? <span className="tag tag-red">🚨 Malicious</span>
                      : <span className="tag tag-green">✅ Clean</span>}
                  </td>
                  <td style={{ fontSize: 12, color: p.suspicious ? 'var(--orange-400)' : 'var(--text-muted)' }}>{p.finding || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'network' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Network Connection Forensics</div>
            <div className="card-subtitle">windows.netstat · Suricata PCAP correlation</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { proto: 'TCP', local: '192.168.10.45:49231', remote: '185.220.101.45:443', state: 'ESTABLISHED', pid: 4901, note: '🚨 C2 — StealBit exfil', sev: 'critical' },
              { proto: 'TCP', local: '192.168.10.45:49198', remote: '192.168.10.51:445', state: 'ESTABLISHED', pid: 3310, note: '🚨 SMB lateral movement', sev: 'critical' },
              { proto: 'TCP', local: '192.168.10.45:49199', remote: '192.168.10.50:389', state: 'ESTABLISHED', pid: 4892, note: '⚠️ LDAP enumeration', sev: 'high' },
              { proto: 'UDP', local: '192.168.10.45:53', remote: '8.8.8.8:53', state: 'SENT', pid: 4, note: '🔍 DNS — possible C2 beacon', sev: 'medium' },
            ].map((conn, i) => (
              <div key={i} className={`alert-item ${conn.sev}`}>
                <span className={`alert-severity-badge badge-${conn.sev}`}>{conn.proto}</span>
                <div className="alert-content">
                  <div className="alert-title mono" style={{ fontSize: 12 }}>{conn.local} → {conn.remote}</div>
                  <div className="alert-meta">PID {conn.pid} · {conn.state} · {conn.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
