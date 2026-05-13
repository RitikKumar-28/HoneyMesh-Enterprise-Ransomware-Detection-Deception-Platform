'use client';

const PLAYBOOKS = [
  {
    id: 'PB-001', name: 'CRITICAL: Mass File Modification', trigger: 'Mass canary modification detected', steps: [
      { n: 1, action: 'Isolate affected host(s) via NAC/EDR API', tool: 'EDR API', time: '< 30s', auto: true },
      { n: 2, action: 'Capture volatile memory with Volatility3', tool: 'Volatility3', time: '< 2min', auto: true },
      { n: 3, action: 'Disable compromised AD accounts enterprise-wide', tool: 'AD API', time: '< 1min', auto: true },
      { n: 4, action: 'Signal backup systems to enter immutable mode', tool: 'Backup API', time: '< 30s', auto: true },
      { n: 5, action: 'Page IR lead — open chain-of-custody ticket', tool: 'PagerDuty', time: '< 1min', auto: true },
    ]
  },
  {
    id: 'PB-002', name: 'HIGH: Honey Credential Used', trigger: 'AD honey account authentication detected', steps: [
      { n: 1, action: 'Immediately disable the triggered honey account', tool: 'AD API', time: '< 10s', auto: true },
      { n: 2, action: 'Isolate source host from network', tool: 'NAC', time: '< 30s', auto: true },
      { n: 3, action: 'Initiate enterprise-wide password reset', tool: 'AD API', time: '< 5min', auto: false },
      { n: 4, action: 'Begin memory forensics on source host', tool: 'Volatility3', time: '< 2min', auto: true },
      { n: 5, action: 'Alert Tier-2 SOC analyst', tool: 'SIEM', time: '< 1min', auto: true },
    ]
  },
  {
    id: 'PB-003', name: 'CRITICAL: RDP/SMB Honeypot Access', trigger: 'Honeypot service authentication attempt', steps: [
      { n: 1, action: 'Fingerprint and log attacker credentials/tools', tool: 'OpenCanary', time: '< 5s', auto: true },
      { n: 2, action: 'Capture full session and credentials in honeypot', tool: 'OpenCanary', time: 'ongoing', auto: true },
      { n: 3, action: 'Isolate source host if internal IP', tool: 'NAC', time: '< 30s', auto: true },
      { n: 4, action: 'Page on-call IR team immediately', tool: 'PagerDuty', time: '< 1min', auto: true },
      { n: 5, action: 'Block C2 IPs at perimeter firewall', tool: 'Firewall API', time: '< 2min', auto: false },
    ]
  },
];

export default function Playbooks() {
  return (
    <div className="page-content">
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'Active Playbooks', value: 8, color: 'var(--indigo-500)', icon: '📋' },
          { label: 'Auto-Executions Today', value: 14, color: 'var(--green-500)', icon: '⚡' },
          { label: 'Avg Response Time', value: '3.2m', color: 'var(--cyan-500)', icon: '⏱️' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ '--accent-color': s.color }}>
            <div className="stat-icon" style={{ background: `${s.color}20`, fontSize: 20 }}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {PLAYBOOKS.map(pb => (
          <div key={pb.id} className="card">
            <div className="card-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--indigo-400)' }}>{pb.id}</span>
                  <div className="card-title">{pb.name}</div>
                </div>
                <div className="card-subtitle">Trigger: {pb.trigger}</div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <span className="tag tag-green">Active</span>
                <button className="btn btn-ghost btn-sm">Edit</button>
                <button className="btn btn-danger btn-sm">Run Now</button>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {pb.steps.map(step => (
                <div key={step.n} style={{ display: 'flex', gap: 12, padding: '10px 14px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border-dim)', alignItems: 'center' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: 'var(--indigo-400)', flexShrink: 0 }}>{step.n}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: 'var(--text-primary)' }}>{step.action}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{step.tool} · ETA: {step.time}</div>
                  </div>
                  <span className={step.auto ? 'tag tag-green' : 'tag tag-orange'}>{step.auto ? '⚡ Auto' : '👤 Manual'}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
