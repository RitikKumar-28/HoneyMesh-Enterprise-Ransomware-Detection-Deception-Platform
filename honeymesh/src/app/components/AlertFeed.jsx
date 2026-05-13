'use client';
import { useState } from 'react';
import { THREAT_ALERTS } from '../data/mockData';
import { useLiveEvents } from '../hooks/useLiveEvents';

export default function AlertFeed() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const { liveEvents, isConnected, isRunning, startDemo, stopDemo, resetDemo } = useLiveEvents();

  // Merge live events on top of static mock alerts
  const allAlerts = [
    ...liveEvents.map(e => ({
      id: e.id,
      severity: e.severity,
      title: e.title,
      host: e.host,
      user: e.user || '—',
      time: e.time,
      stage: e.stage,
      family: e.family || 'Unknown',
      details: e.details,
      icon: e.severity === 'critical' ? '🔴' : e.severity === 'high' ? '🟠' : e.severity === 'medium' ? '🟡' : '🟢',
      live: true,
    })),
    ...THREAT_ALERTS,
  ];

  const filtered = filter === 'all' ? allAlerts : allAlerts.filter(a => a.severity === filter);

  return (
    <div className="page-content">
      {/* Filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="tab-bar" style={{ marginBottom: 0 }}>
          {['all', 'critical', 'high', 'medium', 'low'].map(f => (
            <div key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f !== 'all' && (
                <span style={{ marginLeft: 6, fontSize: 10, opacity: 0.8 }}>
                  ({allAlerts.filter(a => a.severity === f).length})
                </span>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          {/* Live connection indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-dim)', borderRadius: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: isConnected ? 'var(--green-500)' : 'var(--text-muted)', boxShadow: isConnected ? '0 0 6px rgba(34,197,94,0.6)' : 'none' }}></div>
            <span style={{ fontSize: 11, color: isConnected ? 'var(--green-400)' : 'var(--text-muted)' }}>
              {isConnected ? 'Live' : 'Offline'}
            </span>
            {liveEvents.length > 0 && (
              <span style={{ fontSize: 11, color: 'var(--red-400)', fontWeight: 600 }}>+{liveEvents.length} new</span>
            )}
          </div>
          <button className="btn btn-ghost btn-sm" onClick={resetDemo}>Reset</button>
          {isRunning ? (
            <button className="btn btn-danger btn-sm" onClick={stopDemo}>⏹ Stop</button>
          ) : (
            <button className="btn btn-danger btn-sm" onClick={startDemo}>▶ Run Demo</button>
          )}
          <button className="btn btn-ghost btn-sm">Export CSV</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1fr' : '1fr', gap: 20 }}>
        {/* Alert List */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="card-title">Alert Queue — {filtered.length} Events</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div className="status-dot critical"></div>
              <span style={{ fontSize: 12, color: 'var(--red-400)' }}>LIVE FEED</span>
            </div>
          </div>
              <div className="alert-feed" style={{ padding: 12, gap: 6 }}>
            {filtered.map(alert => (
              <div
                key={alert.id}
                className={`alert-item ${alert.severity}`}
                onClick={() => setSelected(alert)}
                style={{ cursor: 'pointer', border: selected?.id === alert.id ? '1px solid rgba(99,102,241,0.5)' : undefined }}
              >
                <span className={`alert-severity-badge badge-${alert.severity}`}>{alert.severity.toUpperCase()}</span>
                <div className="alert-content">
                  <div className="alert-title">
                    {alert.icon} {alert.title}
                    {alert.live && (
                      <span style={{ marginLeft: 8, fontSize: 9, background: 'rgba(34,197,94,0.2)', color: 'var(--green-400)', padding: '1px 5px', borderRadius: 3, fontWeight: 700 }}>
                        LIVE
                      </span>
                    )}
                  </div>
                  <div className="alert-meta">{alert.host} · {alert.user} · {alert.family}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <div className="alert-time">{alert.time}</div>
                  <span className="tag tag-blue" style={{ fontSize: 10 }}>S{alert.stage.charAt(6)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert Detail Panel */}
        {selected && (
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">Alert Details</div>
                <div className="card-subtitle">INC-2024-0429 · {selected.time}</div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setSelected(null)}>✕ Close</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Severity */}
              <div style={{ display: 'flex', gap: 8 }}>
                <span className={`alert-severity-badge badge-${selected.severity}`} style={{ fontSize: 11, padding: '4px 10px' }}>{selected.severity.toUpperCase()}</span>
                <span className="tag tag-blue">{selected.stage}</span>
                {selected.family !== 'Unknown' && <span className="tag tag-red">{selected.family}</span>}
              </div>

              {/* Title */}
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>{selected.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{selected.details}</div>
              </div>

              {/* Meta Table */}
              <div style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid var(--border-dim)', overflow: 'hidden' }}>
                {[
                  { label: 'Source Host', value: selected.host },
                  { label: 'User Account', value: selected.user },
                  { label: 'Attack Stage', value: selected.stage },
                  { label: 'Malware Family', value: selected.family },
                  { label: 'Event Time', value: selected.time },
                ].map((row, i) => (
                  <div key={i} style={{ display: 'flex', padding: '10px 14px', borderBottom: i < 4 ? '1px solid var(--border-dim)' : 'none' }}>
                    <span style={{ width: 130, fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{row.label}</span>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Response Actions</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button className="btn btn-danger" style={{ justifyContent: 'center' }}>🛡️ Isolate Host Now</button>
                  <button className="btn btn-ghost" style={{ justifyContent: 'center' }}>🔬 Capture Memory (Volatility3)</button>
                  <button className="btn btn-ghost" style={{ justifyContent: 'center' }}>🏛️ Disable AD Account</button>
                  <button className="btn btn-success" style={{ justifyContent: 'center' }}>📋 Open Incident Ticket</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
