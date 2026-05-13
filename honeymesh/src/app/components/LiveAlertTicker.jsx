'use client';
import { useLiveEvents } from '../hooks/useLiveEvents';

const SEV_COLOR = {
  critical: 'var(--red-400)',
  high:     'var(--orange-400)',
  medium:   'var(--yellow-400)',
  low:      'var(--green-400)',
};

const SEV_BG = {
  critical: 'rgba(239,68,68,0.12)',
  high:     'rgba(249,115,22,0.12)',
  medium:   'rgba(234,179,8,0.12)',
  low:      'rgba(34,197,94,0.12)',
};

export default function LiveAlertTicker() {
  const { liveEvents, isConnected, isRunning, startDemo, stopDemo, resetDemo } = useLiveEvents();

  const latest = liveEvents[0];

  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      right: 20,
      width: 380,
      zIndex: 200,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
    }}>

      {/* ── Control Bar ── */}
      <div style={{
        background: 'rgba(10,15,30,0.97)',
        border: '1px solid var(--border-dim)',
        borderRadius: 10,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backdropFilter: 'blur(12px)',
        gap: 10,
      }}>
        {/* Connection status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
            background: isConnected ? 'var(--green-500)' : 'var(--text-muted)',
            boxShadow: isConnected ? '0 0 6px rgba(34,197,94,0.6)' : 'none',
          }}></div>
          <span style={{ fontSize: 12, color: isConnected ? 'var(--green-400)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
            {isConnected ? 'Live Stream' : 'Connecting...'}
          </span>
          {liveEvents.length > 0 && (
            <span style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              · {liveEvents.length} events
            </span>
          )}
          {isRunning && (
            <span style={{
              fontSize: 10, padding: '2px 6px', borderRadius: 3, whiteSpace: 'nowrap',
              background: 'rgba(239,68,68,0.15)', color: 'var(--red-400)',
              fontWeight: 700, animation: 'badgePulse 1.5s ease-in-out infinite',
            }}>
              ● RUNNING
            </span>
          )}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
          <button
            onClick={resetDemo}
            style={{
              fontSize: 11, padding: '4px 10px', borderRadius: 5, cursor: 'pointer',
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-dim)',
              color: 'var(--text-muted)', fontFamily: 'var(--font-sans)', fontWeight: 500,
            }}
          >
            Reset
          </button>

          {isRunning ? (
            /* ── STOP button ── */
            <button
              onClick={stopDemo}
              style={{
                fontSize: 11, padding: '4px 12px', borderRadius: 5, cursor: 'pointer',
                background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.5)',
                color: 'var(--red-400)', fontWeight: 700, fontFamily: 'var(--font-sans)',
                display: 'flex', alignItems: 'center', gap: 5,
              }}
            >
              <span style={{ fontSize: 10 }}>⏹</span> Stop
            </button>
          ) : (
            /* ── RUN button ── */
            <button
              onClick={startDemo}
              style={{
                fontSize: 11, padding: '4px 12px', borderRadius: 5, cursor: 'pointer',
                background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.35)',
                color: 'var(--green-400)', fontWeight: 700, fontFamily: 'var(--font-sans)',
                display: 'flex', alignItems: 'center', gap: 5,
              }}
            >
              <span style={{ fontSize: 10 }}>▶</span> Run Demo
            </button>
          )}
        </div>
      </div>

      {/* ── Latest event toast ── */}
      {latest && latest.type !== 'demo_reset' && (
        <div
          key={latest.id}
          style={{
            background: SEV_BG[latest.severity] || 'rgba(255,255,255,0.05)',
            border: `1px solid ${SEV_COLOR[latest.severity] || 'var(--border-dim)'}40`,
            borderLeft: `3px solid ${SEV_COLOR[latest.severity] || 'var(--text-muted)'}`,
            borderRadius: 10,
            padding: '12px 14px',
            backdropFilter: 'blur(12px)',
            animation: 'slideInAlert 0.3s ease',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
            <span style={{
              fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
              padding: '2px 6px', borderRadius: 3,
              background: `${SEV_COLOR[latest.severity]}25`,
              color: SEV_COLOR[latest.severity] || 'var(--text-muted)',
            }}>
              {latest.severity}
            </span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {latest.time}
            </span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4, lineHeight: 1.4 }}>
            {latest.title}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            {latest.host} · {latest.stage}
          </div>
        </div>
      )}

      {/* ── Mini log — last 3 older events ── */}
      {liveEvents
        .slice(1, 4)
        .filter(ev => ev.type !== 'demo_reset')
        .map(ev => (
          <div key={ev.id} style={{
            background: 'rgba(10,15,30,0.9)',
            border: '1px solid var(--border-dim)',
            borderLeft: `2px solid ${SEV_COLOR[ev.severity] || 'var(--text-muted)'}`,
            borderRadius: 8,
            padding: '8px 12px',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            animation: 'slideInAlert 0.3s ease',
          }}>
            <span style={{
              fontSize: 9, fontWeight: 700, textTransform: 'uppercase',
              color: SEV_COLOR[ev.severity], flexShrink: 0,
            }}>
              {ev.severity}
            </span>
            <span style={{
              fontSize: 12, color: 'var(--text-secondary)', flex: 1,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              {ev.title}
            </span>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
              {ev.time}
            </span>
          </div>
        ))}
    </div>
  );
}
