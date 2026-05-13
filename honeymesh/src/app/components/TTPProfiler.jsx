'use client';
import { RANSOMWARE_FAMILIES } from '../data/mockData';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts';

const TTP_DATA = [
  { subject: 'Recon', A: 95 },
  { subject: 'Initial Access', A: 60 },
  { subject: 'Persistence', A: 75 },
  { subject: 'Privilege Esc', A: 80 },
  { subject: 'Lateral Move', A: 90 },
  { subject: 'Exfiltration', A: 85 },
  { subject: 'Impact', A: 95 },
];

export default function TTPProfiler() {
  return (
    <div className="page-content">
      {/* Family Comparison */}
      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Attacker TTP Radar</div>
            <div className="card-subtitle">Current incident technique coverage</div>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={TTP_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Radar dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Matched Ransomware Family</div>
          </div>
          <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--red-400)', fontFamily: 'var(--font-display)' }}>LockBit 3.0</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>Confidence: 94.7%</div>
              </div>
              <span className="tag tag-red">PRIMARY MATCH</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              RaaS group with sophisticated triple-extortion model. Known for fast encryption speed and evasion techniques.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {RANSOMWARE_FAMILIES[0].indicators.map((ind, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--red-400)' }}>⚠</span> {ind}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All Families */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Ransomware Family Intelligence Database</div>
          <div className="card-subtitle">TTPs, indicators, and detection rules</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {RANSOMWARE_FAMILIES.filter(f => f.name !== 'Other').map((f, i) => (
            <div key={i} style={{ border: `1px solid ${f.color}30`, background: `${f.color}08`, borderRadius: 10, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 12, height: 12, borderRadius: '50%', background: f.color, boxShadow: `0 0 8px ${f.color}` }}></div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: f.color }}>{f.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>Attribution confidence: {f.percentage}%</div>
                  </div>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--font-display)', color: f.color }}>{f.percentage}%</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {f.indicators.map((ind, j) => (
                  <span key={j} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 4, background: `${f.color}20`, color: f.color }}>{ind}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SIEM Rules */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="card-header">
          <div className="card-title">Auto-Generated Detection Rules</div>
          <div className="card-subtitle">Elastic SIEM · Suricata · Sigma rules</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { rule: 'alert smb any $HOME_NET any -> $HOME_NET any (msg:"LockBit SMB Mass Modification"; flow:established; content:"|FF|SMB"; threshold:type both, track by_src, count 100, seconds 60; sid:9000001;)', type: 'Suricata', active: true },
            { rule: 'event_id:4625 AND user:"admin_helpdesk_bkp" | stats count by src_ip | where count > 5', type: 'Elastic', active: true },
            { rule: 'title: Ransomware Canary File Access\ndetection:\n  selection:\n    CommandLine|contains: exec_salary_list', type: 'Sigma', active: true },
          ].map((r, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-dim)', borderRadius: 8, padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className={r.type === 'Suricata' ? 'tag tag-blue' : r.type === 'Elastic' ? 'tag tag-orange' : 'tag tag-purple'}>{r.type}</span>
                <span className="tag tag-green">Active</span>
              </div>
              <pre style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--green-400)', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{r.rule}</pre>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
