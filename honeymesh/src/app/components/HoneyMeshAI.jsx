'use client';
import { useState, useEffect, useRef } from 'react';
import { AI_RESPONSES } from '../data/mockData';

const INITIAL_MESSAGES = [
  {
    role: 'bot',
    content: `🛡️ **HoneyMesh-AI Online — Deception Technology Analyst**

I'm monitoring your network in real-time:
• **10** honeypot services active
• **127** canary files deployed  
• **5** honey AD accounts seeded
• **1** active critical incident (INC-2024-0429)

**Current Threat Assessment:** CRITICAL — LockBit 3.0 indicators on WKST-FINANCE-07

How can I assist? Try asking me:
- *"Analyze the LockBit indicators"*
- *"Run the 5-minute playbook"*
- *"What attack stage are we at?"*`,
    time: new Date().toLocaleTimeString('en-US', { hour12: false }),
  }
];

const QUICK_PROMPTS = [
  { label: '🔍 Analyze LockBit IOCs', key: 'lockbit' },
  { label: '📋 5-Min Playbook', key: 'playbook' },
  { label: '📊 Attack Stage Status', key: 'stage' },
  { label: '📤 Exfil Analysis', key: 'exfil' },
  { label: '🍯 Honeypot Status', key: 'honeypot' },
];

function formatMessage(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--text-primary)">$1</strong>')
    .replace(/\n/g, '<br/>');
}

export default function HoneyMeshAI() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, thinking]);

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText) return;
    setInput('');

    const userMsg = { role: 'user', content: userText, time: new Date().toLocaleTimeString('en-US', { hour12: false }) };
    setMessages(prev => [...prev, userMsg]);
    setThinking(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const lower = userText.toLowerCase();
    let response = AI_RESPONSES.default;
    if (lower.includes('lockbit') || lower.includes('ioc') || lower.includes('indicator')) response = AI_RESPONSES.lockbit;
    else if (lower.includes('playbook') || lower.includes('first') || lower.includes('5 min') || lower.includes('steps')) response = AI_RESPONSES.playbook;
    else if (lower.includes('stage') || lower.includes('attack') || lower.includes('progression')) response = AI_RESPONSES.stage;
    else if (lower.includes('exfil') || lower.includes('stealbit') || lower.includes('data')) response = AI_RESPONSES.exfil;
    else if (lower.includes('honeypot') || lower.includes('sensor') || lower.includes('honey')) response = AI_RESPONSES.honeypot;
    else if (lower.includes('quarantine') || lower.includes('isolat')) response = '**Host Isolation Status**\n\nTwo hosts auto-quarantined via NAC API:\n• 192.168.10.45 (WKST-FINANCE-07) — isolated at 23:08:15 ✅\n• 192.168.10.67 (WKST-IT-03) — isolated at 22:41:20 ✅\n\nBoth hosts assigned to quarantine VLAN 999. No additional network access. Memory capture completed successfully for forensic analysis.';
    else if (lower.includes('canary') || lower.includes('file')) response = '**Canary File Alert Summary**\n\n4 of 127 canary files have been accessed this incident:\n\n🔴 `customer_pii_database_2023.csv` — 847 accesses (mass modification)\n🟠 `vpn_credentials_backup.txt` — 3 accesses\n🟠 `domain_admin_recovery.kdbx` — 1 access\n🟡 `exec_salary_list_2024.pdf` — 1 access (recon phase)\n\nThe mass modification of the PII CSV file triggered the CRITICAL alert and initiated auto-isolation.';

    setThinking(false);
    setMessages(prev => [...prev, {
      role: 'bot',
      content: response,
      time: new Date().toLocaleTimeString('en-US', { hour12: false }),
    }]);
  };

  return (
    <div className="page-content">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, height: 'calc(100vh - 120px)' }}>
        {/* Chat Area */}
        <div className="card" style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Chat Header */}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-dim)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>🤖</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>HoneyMesh-AI</div>
              <div style={{ fontSize: 12, color: 'var(--green-400)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <div className="status-dot online"></div>
                Deception Technology Analyst · Online
              </div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <span className="tag tag-red">INCIDENT ACTIVE</span>
              <span className="tag tag-purple">GPT-4 Powered</span>
            </div>
          </div>

          {/* Messages */}
          <div className="ai-messages" style={{ flex: 1, overflowY: 'auto' }}>
            {messages.map((msg, i) => (
              <div key={i} className={`ai-message ${msg.role === 'user' ? 'justify-end' : ''}`} style={{ flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                <div className="ai-avatar" style={{ background: msg.role === 'bot' ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'linear-gradient(135deg, #ef4444, #dc2626)' }}>
                  {msg.role === 'bot' ? '🤖' : '👤'}
                </div>
                <div>
                  <div className={`ai-bubble ${msg.role}`} dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}></div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4, textAlign: msg.role === 'user' ? 'right' : 'left', fontFamily: 'var(--font-mono)' }}>{msg.time}</div>
                </div>
              </div>
            ))}
            {thinking && (
              <div className="ai-message">
                <div className="ai-avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>🤖</div>
                <div className="ai-bubble bot" style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '12px 16px' }}>
                  {[0, 1, 2].map(i => (
                    <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--indigo-400)', animation: 'typingDot 1.2s ease-in-out infinite', animationDelay: `${i * 0.2}s` }}></div>
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef}></div>
          </div>

          {/* Input */}
          <div className="ai-input-row">
            <input
              className="ai-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask HoneyMesh-AI anything about this incident..."
            />
            <button className="btn btn-danger" onClick={() => sendMessage()} disabled={!input.trim()}>
              Send
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick Prompts */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>⚡ Quick Analysis</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {QUICK_PROMPTS.map(p => (
                <button key={p.key} className="btn btn-ghost" style={{ justifyContent: 'flex-start', width: '100%' }} onClick={() => sendMessage(p.label)}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Context Panel */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>📡 Live Context</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Incident', value: 'INC-2024-0429', color: 'var(--red-400)' },
                { label: 'Stage', value: 'Stage 4 — Pre-Enc', color: 'var(--red-400)' },
                { label: 'Family', value: 'LockBit 3.0', color: 'var(--orange-400)' },
                { label: 'Files', value: '847 modified', color: 'var(--red-400)' },
                { label: 'Hosts', value: '2 isolated', color: 'var(--green-400)' },
                { label: 'Dwell Time', value: '~4 hours', color: 'var(--yellow-400)' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: i < 5 ? '1px solid var(--border-dim)' : 'none' }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.label}</span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance */}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 12 }}>📋 Compliance</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['NIST SP 800-61', 'CIS Controls v8', 'ISO 27035'].map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="status-dot online"></div>
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
