'use client';
import { useState } from 'react';
import { AD_HONEY_ACCOUNTS } from '../data/mockData';

const MITRE_TECHNIQUES = [
  { id: 'T1078.002', name: 'Valid Accounts: Domain Accounts', tactic: 'Initial Access / Persistence', desc: 'Honey credential admin_helpdesk_bkp used from 192.168.10.67', detected: true },
  { id: 'T1110.001', name: 'Brute Force: Password Guessing', tactic: 'Credential Access', desc: '23 failed logon attempts against honeypot RDP', detected: true },
  { id: 'T1021.001', name: 'Remote Services: RDP', tactic: 'Lateral Movement', desc: 'RDP honeypot accessed from internal VLAN', detected: true },
  { id: 'T1003.001', name: 'LSASS Memory', tactic: 'Credential Access', desc: 'Mimikatz signature detected on SMB honeypot host', detected: true },
  { id: 'T1083', name: 'File and Directory Discovery', tactic: 'Discovery', desc: 'Mass file enumeration on SMB share', detected: true },
  { id: 'T1490', name: 'Inhibit System Recovery', tactic: 'Impact', desc: 'Shadow copy deletion predicted — monitoring', detected: false },
];

export default function ADDeception() {
  const [activeTab, setActiveTab] = useState('accounts');

  return (
    <div className="page-content">
      <div className="tab-bar">
        {['accounts', 'mitre', 'response'].map(t => (
          <div key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t === 'accounts' ? '🏛️ Honey Accounts' : t === 'mitre' ? '🧬 MITRE ATT&CK' : '🛡️ AD Response'}
          </div>
        ))}
      </div>

      {activeTab === 'accounts' && (
        <>
          <div className="grid-2" style={{ marginBottom: 20 }}>
            <div className="stat-card" style={{ '--accent-color': '#ef4444' }}>
              <div className="stat-value glow-red">2</div>
              <div className="stat-label">Honey Accounts Triggered</div>
              <div className="stat-change up">↑ Enterprise-wide reset initiated</div>
            </div>
            <div className="stat-card" style={{ '--accent-color': '#22c55e' }}>
              <div className="stat-value glow-green">3</div>
              <div className="stat-label">Honey Accounts Clean</div>
              <div className="stat-change down">No interactions detected</div>
            </div>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div className="card-title">Active Directory Honey Accounts</div>
                <div className="card-subtitle">Decoy accounts planted across OUs with realistic group memberships</div>
              </div>
              <button className="btn btn-danger btn-sm">🏛️ Add Honey Account</button>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>OU</th>
                  <th>Groups</th>
                  <th>Last Login</th>
                  <th>Status</th>
                  <th>Source IP</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {AD_HONEY_ACCOUNTS.map((acc, i) => (
                  <tr key={i}>
                    <td><span className="mono" style={{ fontWeight: 600, color: acc.status === 'TRIGGERED' ? 'var(--red-400)' : 'var(--text-primary)' }}>{acc.username}</span></td>
                    <td><span className="mono" style={{ fontSize: 11 }}>{acc.ou}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {acc.groups.map(g => <span key={g} className="tag tag-blue">{g}</span>)}
                      </div>
                    </td>
                    <td className="mono" style={{ color: acc.lastLogin !== '—' ? 'var(--red-400)' : 'var(--text-muted)' }}>{acc.lastLogin}</td>
                    <td>
                      <span style={{
                        padding: '3px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700,
                        background: acc.status === 'TRIGGERED' ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.15)',
                        color: acc.status === 'TRIGGERED' ? 'var(--red-400)' : 'var(--green-400)',
                      }}>{acc.status}</span>
                    </td>
                    <td className="mono" style={{ fontSize: 11, color: acc.from ? 'var(--orange-400)' : 'var(--text-muted)' }}>{acc.from || '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {acc.status === 'TRIGGERED' && <button className="btn btn-danger btn-sm">Disable</button>}
                        <button className="btn btn-ghost btn-sm">Logs</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* DC Recon Alert */}
          <div className="card" style={{ marginTop: 20, border: '1px solid rgba(249,115,22,0.3)', background: 'rgba(249,115,22,0.05)' }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 28 }}>⚠️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--orange-400)', marginBottom: 6 }}>Domain Controller Recon Detected</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  BloodHound-style enumeration observed from 192.168.10.45. SharpHound LDAP queries targeting AdminCount=1 accounts, Group Policy Objects, and Trust relationships. 
                  This is consistent with <strong style={{ color: 'var(--text-primary)' }}>Stage 3 — Privilege Escalation</strong> activity.
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <span className="tag tag-red">T1069 — Group Discovery</span>
                  <span className="tag tag-orange">T1482 — Domain Trust</span>
                  <span className="tag tag-purple">T1087 — Account Discovery</span>
                </div>
              </div>
              <button className="btn btn-danger btn-sm">Investigate</button>
            </div>
          </div>
        </>
      )}

      {activeTab === 'mitre' && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">MITRE ATT&CK Technique Coverage</div>
              <div className="card-subtitle">Techniques detected this incident · Enterprise framework mapping</div>
            </div>
            <span className="tag tag-red">6 Techniques Mapped</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {MITRE_TECHNIQUES.map((t, i) => (
              <div key={i} style={{
                background: t.detected ? 'rgba(239,68,68,0.05)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${t.detected ? 'rgba(239,68,68,0.25)' : 'var(--border-dim)'}`,
                borderRadius: 10, padding: 14,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span className="mono" style={{ fontSize: 12, color: t.detected ? 'var(--red-400)' : 'var(--text-muted)' }}>{t.id}</span>
                      <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>{t.name}</span>
                      {t.detected && <span className="tag tag-red" style={{ fontSize: 10 }}>DETECTED</span>}
                      {!t.detected && <span className="tag tag-orange" style={{ fontSize: 10 }}>PREDICTED</span>}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--indigo-400)', marginBottom: 4 }}>{t.tactic}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{t.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'response' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>🛡️ AD Emergency Response</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Disable All Triggered Accounts', status: 'done', detail: '2 accounts disabled at 23:08:20' },
                { label: 'Enterprise-wide Password Reset', status: 'active', detail: 'Reset push in progress — 4,231 accounts' },
                { label: 'Block Service Account Logons', status: 'done', detail: 'GPO applied at 23:08:25' },
                { label: 'Revoke All Active Kerberos Tickets', status: 'pending', detail: 'Pending IR lead approval' },
                { label: 'Enable Privileged Access Workstation Mode', status: 'pending', detail: 'PAW lockdown not yet activated' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border-dim)' }}>
                  <div style={{ fontSize: 16, flexShrink: 0 }}>
                    {item.status === 'done' ? '✅' : item.status === 'active' ? '⏳' : '⭕'}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{item.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>📋 Chain of Custody</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { time: '23:08:12', event: 'Mass file modification alert triggered' },
                { time: '23:08:15', event: 'Host 192.168.10.45 auto-isolated via NAC' },
                { time: '23:08:18', event: 'Memory capture initiated (Volatility3)' },
                { time: '23:08:20', event: 'AD accounts svc_backup_agent disabled' },
                { time: '23:08:25', event: 'GPO applied — service account block' },
                { time: '23:08:30', event: 'Backup systems notified — immutable mode' },
                { time: '23:09:00', event: 'IR Lead paged — case INC-2024-0429 opened' },
              ].map((e, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '8px 0', borderBottom: i < 6 ? '1px solid var(--border-dim)' : 'none' }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>{e.time}</span>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{e.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
