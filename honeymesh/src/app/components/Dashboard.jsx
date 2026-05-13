'use client';
import { useState, useEffect } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
} from 'recharts';
import {
  THREAT_ALERTS, HONEYPOT_NODES, ALERT_STATS_HOURLY,
  RANSOMWARE_FAMILIES, QUARANTINE_HOSTS, TIMELINE_DATA,
  ATTACK_PATH, EXFIL_DATA,
} from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: '#0d1424', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, padding: '10px 14px' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 11, marginBottom: 6 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, fontSize: 12, fontFamily: 'var(--font-mono)' }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const SEV_COLOR = { medium: 'var(--yellow-500)', high: 'var(--orange-500)', critical: 'var(--red-500)' };

export default function Dashboard() {
  const [liveCount, setLiveCount] = useState(0);
  const [exfilCount, setExfilCount] = useState(0);

  // Animate file counter
  useEffect(() => {
    let n = 0;
    const iv = setInterval(() => {
      n += 3;
      setLiveCount(Math.min(n, 847));
      if (n >= 847) clearInterval(iv);
    }, 20);
    return () => clearInterval(iv);
  }, []);

  // Animate exfil counter
  useEffect(() => {
    let n = 0;
    const iv = setInterval(() => {
      n += 0.3;
      setExfilCount(Math.min(n, 42.3));
      if (n >= 42.3) clearInterval(iv);
    }, 30);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="page-content">

      {/* ── CRITICAL INCIDENT BANNER ── */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(220,38,38,0.08))',
        border: '1px solid rgba(239,68,68,0.4)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 20px',
        marginBottom: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        animation: 'borderPulse 2s ease-in-out infinite',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="scanning-line"></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 28 }}>🚨</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--red-400)', fontFamily: 'var(--font-display)' }}>
              CRITICAL INCIDENT — INC-2024-0429 ACTIVE
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
              Mass file modification on WKST-FINANCE-07 · LockBit 3.0 indicators · Host isolated at 23:08:15 · 42.3 GB exfiltrated
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-danger btn-sm">View Incident</button>
          <button className="btn btn-ghost btn-sm">5-Min Playbook</button>
        </div>
      </div>

      {/* ── STAT CARDS ── */}
      <div className="stats-grid">
        <div className="stat-card" style={{ '--accent-color': '#ef4444' }}>
          <div className="stat-icon" style={{ background: 'rgba(239,68,68,0.15)' }}>
            <span style={{ fontSize: 20 }}>🔴</span>
          </div>
          <div className="stat-value glow-red">{liveCount.toLocaleString()}</div>
          <div className="stat-label">Files Modified (Active)</div>
          <div className="stat-change up">↑ 847 in last 90 seconds</div>
        </div>

        <div className="stat-card" style={{ '--accent-color': '#ef4444' }}>
          <div className="stat-icon" style={{ background: 'rgba(239,68,68,0.15)' }}>
            <span style={{ fontSize: 20 }}>📤</span>
          </div>
          <div className="exfil-counter">{exfilCount.toFixed(1)} GB</div>
          <div className="stat-label">Data Exfiltrated</div>
          <div className="stat-change up">↑ StealBit → 185.220.101.45</div>
        </div>

        <div className="stat-card" style={{ '--accent-color': '#f97316' }}>
          <div className="stat-icon" style={{ background: 'rgba(249,115,22,0.15)' }}>
            <span style={{ fontSize: 20 }}>🍯</span>
          </div>
          <div className="stat-value">3</div>
          <div className="stat-label">Honeypots Triggered</div>
          <div className="stat-change up">↑ 2 new in last hour</div>
        </div>

        <div className="stat-card" style={{ '--accent-color': '#22c55e' }}>
          <div className="stat-icon" style={{ background: 'rgba(34,197,94,0.15)' }}>
            <span style={{ fontSize: 20 }}>🛡️</span>
          </div>
          <div className="stat-value glow-green">2</div>
          <div className="stat-label">Hosts Quarantined</div>
          <div className="stat-change down">Auto-isolated in &lt;3s</div>
        </div>
      </div>

      {/* ── ATTACK PATH ── */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Attack Path Reconstruction</div>
            <div className="card-subtitle">MITRE ATT&CK stage progression · 22:02 → 23:08 (66 min dwell)</div>
          </div>
          <span className="tag tag-red">Stage 4 of 4</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, overflowX: 'auto', paddingBottom: 8 }}>
          {ATTACK_PATH.map((node, i) => (
            <div key={node.id} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
              <div className="attack-node">
                <div
                  className={`attack-node-circle ${node.severity === 'critical' ? 'pulse-ring' : ''}`}
                  style={{
                    borderColor: SEV_COLOR[node.severity],
                    background: `${SEV_COLOR[node.severity]}15`,
                  }}
                >
                  {node.icon}
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: SEV_COLOR[node.severity], textAlign: 'center' }}>
                  {node.label}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
                  {node.time}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center', maxWidth: 80 }}>
                  {node.detail}
                </div>
                <span className="tag tag-blue" style={{ fontSize: 9 }}>{node.mitre}</span>
              </div>
              {i < ATTACK_PATH.length - 1 && (
                <div className="attack-path-line" style={{ width: 40, flexShrink: 0 }}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── CHARTS ROW ── */}
      <div className="grid-60-40">
        {/* Alert Timeline */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Threat Activity Timeline</div>
              <div className="card-subtitle">Last 6 hours · Alerts by severity</div>
            </div>
            <span className="tag tag-red">LIVE</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={ALERT_STATS_HOURLY} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="hour" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="critical" name="Critical" fill="#ef4444" radius={[2,2,0,0]} />
              <Bar dataKey="high"     name="High"     fill="#f97316" radius={[2,2,0,0]} />
              <Bar dataKey="medium"   name="Medium"   fill="#eab308" radius={[2,2,0,0]} />
              <Bar dataKey="low"      name="Low"      fill="#22c55e" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ransomware Family */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Ransomware Family Profile</div>
              <div className="card-subtitle">TTPs matched this incident</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={RANSOMWARE_FAMILIES} dataKey="percentage" cx="50%" cy="50%" innerRadius={40} outerRadius={65}>
                {RANSOMWARE_FAMILIES.map((f, i) => <Cell key={i} fill={f.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {RANSOMWARE_FAMILIES.slice(0, 3).map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: f.color, flexShrink: 0 }}></div>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1 }}>{f.name}</span>
                <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: f.color }}>{f.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ALERTS + EXFIL ROW ── */}
      <div className="grid-60-40">
        {/* Live Alerts */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Live Alert Feed</div>
              <div className="card-subtitle">Real-time canary & honeypot events</div>
            </div>
            <button className="btn btn-ghost btn-sm">View All</button>
          </div>
          <div className="alert-feed">
            {THREAT_ALERTS.slice(0, 5).map((alert, i) => (
              <div key={alert.id} className={`alert-item ${alert.severity}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <span className={`alert-severity-badge badge-${alert.severity}`}>{alert.severity}</span>
                <div className="alert-content">
                  <div className="alert-title">{alert.title}</div>
                  <div className="alert-meta">{alert.host} · {alert.user} · {alert.stage}</div>
                </div>
                <div className="alert-time">{alert.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Exfil + Quarantine */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Exfil Summary */}
          <div className="card" style={{ border: '1px solid rgba(239,68,68,0.25)', background: 'rgba(239,68,68,0.04)' }}>
            <div className="card-header">
              <div className="card-title">📤 Exfiltration Summary</div>
              <span className="tag tag-red">StealBit</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Total Exfiltrated', value: '42.3 GB', color: 'var(--red-400)' },
                { label: 'Destination', value: '185.220.101.45 (RU)', color: 'var(--orange-400)' },
                { label: 'Protocol', value: 'HTTPS/443', color: 'var(--text-secondary)' },
                { label: 'Duration', value: '9 min 44 sec', color: 'var(--text-secondary)' },
                { label: 'Files Stolen', value: '1,284 files', color: 'var(--red-400)' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 4 ? '1px solid var(--border-dim)' : 'none' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{row.label}</span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: row.color }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quarantine */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Quarantined Hosts</div>
              <span className="tag tag-red">{QUARANTINE_HOSTS.length} Active</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {QUARANTINE_HOSTS.map((q, i) => (
                <div key={i} style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 10, padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{q.hostname}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{q.host} · {q.user}</div>
                    </div>
                    <span className="tag tag-red">ISOLATED</span>
                  </div>
                  <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="tag tag-purple">🔬 Mem Captured</span>
                    <span className="tag tag-orange">⏰ {q.time}</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>{q.reason}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── ATTACK STAGE PROGRESS ── */}
      <div className="grid-60-40">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Attack Stage Progression</div>
            <div className="card-subtitle">Dwell time: 66 minutes · Detection-to-isolation: 3 minutes</div>
          </div>
          {TIMELINE_DATA.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', width: 44, flexShrink: 0 }}>{t.time}</span>
              <div style={{ flex: 1 }}>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${t.value}%`,
                    background: t.severity === 'critical' ? 'var(--red-500)' : t.severity === 'high' ? 'var(--orange-500)' : 'var(--yellow-500)',
                  }}></div>
                </div>
              </div>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', width: 80, flexShrink: 0 }}>{t.label}</span>
              <span style={{ fontSize: 10, color: SEV_COLOR[t.severity], width: 30, textAlign: 'right', flexShrink: 0 }}>{t.value}%</span>
            </div>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Response Metrics</div>
            <div className="card-subtitle">vs. industry average</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { label: 'Detection Time', value: '3 min', baseline: '21 days avg', color: 'var(--green-400)', icon: '⚡' },
              { label: 'Host Isolation', value: '< 3 sec', baseline: 'Manual: 2–4 hrs', color: 'var(--green-400)', icon: '🛡️' },
              { label: 'Memory Capture', value: 'Auto', baseline: 'Manual: 30+ min', color: 'var(--green-400)', icon: '🔬' },
              { label: 'AD Lockout', value: '8 sec', baseline: 'Manual: 15+ min', color: 'var(--green-400)', icon: '🏛️' },
              { label: 'Blast Radius', value: '2 hosts', baseline: 'Avg: 40+ hosts', color: 'var(--green-400)', icon: '💥' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ fontSize: 18, flexShrink: 0 }}>{m.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{m.label}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 1 }}>{m.baseline}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: m.color, fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── HONEYPOT GRID ── */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Honeypot Sensor Grid</div>
            <div className="card-subtitle">10 deployed deception services — click any node for details</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="tag tag-red">3 Triggered</span>
            <span className="tag tag-green">6 Active</span>
            <span className="tag tag-orange">1 Offline</span>
          </div>
        </div>
        <div className="network-grid">
          {HONEYPOT_NODES.map(node => (
            <div key={node.id} className={`honeypot-node ${node.status === 'triggered' ? 'active' : ''}`}>
              <div className="node-icon">{node.icon}</div>
              <div className="node-name">{node.name}</div>
              <div className="node-type">{node.type}</div>
              <div className="node-status" style={{
                background: node.status === 'triggered' ? 'rgba(239,68,68,0.2)' : node.status === 'offline' ? 'rgba(71,85,105,0.3)' : 'rgba(34,197,94,0.15)',
                color: node.status === 'triggered' ? 'var(--red-400)' : node.status === 'offline' ? 'var(--text-muted)' : 'var(--green-400)',
              }}>
                {node.status === 'triggered' ? `🔴 ${node.hits} hits` : node.status === 'offline' ? '⚫ Offline' : '🟢 Active'}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
