'use client';

export default function SIEM() {
  return (
    <div className="page-content">
      <div className="grid-3" style={{ marginBottom: 20 }}>
        {[
          { label: 'Events/Sec (EPS)', value: '4,821', color: 'var(--cyan-500)', icon: '📊' },
          { label: 'SIEM Rules Active', value: '247', color: 'var(--indigo-500)', icon: '⚙️' },
          { label: 'Alerts Today', value: '1,284', color: 'var(--red-500)', icon: '🚨' },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ '--accent-color': s.color }}>
            <div className="stat-icon" style={{ background: `${s.color}20`, fontSize: 20 }}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Elastic SIEM */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Elastic SIEM Integration</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div className="status-dot online"></div>
              <span style={{ fontSize: 12, color: 'var(--green-400)' }}>Connected</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'Elasticsearch URL', value: 'https://elk.corp.internal:9200', status: '✅' },
              { label: 'Kibana Dashboard', value: 'HoneyMesh-SOC-v3', status: '✅' },
              { label: 'Index Pattern', value: 'honeymesh-alerts-*', status: '✅' },
              { label: 'Ingest Pipeline', value: 'honeymesh-pipeline', status: '✅' },
              { label: 'Alert Webhook', value: 'POST /api/honeymesh/alert', status: '✅' },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: i < 4 ? '1px solid var(--border-dim)' : 'none' }}>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.label}</span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-primary)' }}>{row.value}</span>
                  <span>{row.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suricata */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Suricata IDS Integration</div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div className="status-dot online"></div>
              <span style={{ fontSize: 12, color: 'var(--green-400)' }}>Active</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { sig: 'ET RANSOMWARE LockBit 3.0 SMB Activity', count: 847, sev: 'critical' },
              { sig: 'ET MALWARE StealBit Exfil Traffic', count: 12, sev: 'critical' },
              { sig: 'ET SCAN Mimikatz LDAP Sweep', count: 34, sev: 'high' },
              { sig: 'ET RDP Brute Force', count: 23, sev: 'high' },
            ].map((rule, i) => (
              <div key={i} className={`alert-item ${rule.sev}`}>
                <span className={`alert-severity-badge badge-${rule.sev}`}>{rule.sev.toUpperCase()}</span>
                <div className="alert-content">
                  <div className="alert-title" style={{ fontSize: 12 }}>{rule.sig}</div>
                </div>
                <span className="mono" style={{ fontSize: 12, color: 'var(--red-400)' }}>{rule.count} hits</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <div className="card-title">Alert Pipeline Status</div>
        </div>
        <div style={{ display: 'flex', gap: 0, alignItems: 'center', overflowX: 'auto', paddingBottom: 8 }}>
          {['OpenCanary\nEvent', 'Suricata\nSignature', 'Elastic\nIngest', 'Correlation\nEngine', 'SOAR\nPlaybook', 'SOC\nAlert'].map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <div style={{ textAlign: 'center', padding: '12px 16px', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--indigo-400)', whiteSpace: 'pre-line' }}>{step}</div>
                <div style={{ fontSize: 10, color: 'var(--green-400)', marginTop: 4 }}>● Online</div>
              </div>
              {i < 5 && <div style={{ width: 30, height: 2, background: 'linear-gradient(90deg, rgba(99,102,241,0.5), rgba(239,68,68,0.5))' }}></div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
