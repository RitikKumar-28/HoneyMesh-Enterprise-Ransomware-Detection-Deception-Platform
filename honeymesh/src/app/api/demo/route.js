/**
 * POST /api/demo        → start demo
 * POST /api/demo?stop   → stop demo mid-run
 * POST /api/demo?reset  → clear all events
 */
import { pushEvent } from '../../lib/eventStore';

// Global cancellation flag — shared across requests in the same Node process
let cancelFlag = false;
let demoRunning = false;

const INCIDENT_SCRIPT = [
  {
    delay: 0,
    severity: 'low',
    title: 'Internal Port Scan Detected',
    host: '192.168.10.55',
    user: 'wkst-hr-02',
    stage: 'Stage 1 — Recon',
    family: 'Unknown',
    details: 'SYN scan of ports 445, 3389, 22 across 254 internal hosts. Nmap fingerprint detected by Suricata.',
  },
  {
    delay: 4000,
    severity: 'medium',
    title: 'Honeypot Port Scan Hit — FAKE-DC01',
    host: '192.168.10.55',
    user: 'wkst-hr-02',
    stage: 'Stage 1 — Recon',
    family: 'Unknown',
    details: 'Port 389 (LDAP) probed on honeypot FAKE-DC01 (10.0.1.50). Host added to watchlist.',
  },
  {
    delay: 9000,
    severity: 'medium',
    title: 'Canary File Opened — exec_salary_list_2024.pdf',
    host: '192.168.10.88',
    user: 'jsmith',
    stage: 'Stage 1 — Recon',
    family: 'Unknown',
    details: 'Canary PDF opened. DNS beacon fired to monitoring server. Host under 10-minute behavioral watch.',
  },
  {
    delay: 16000,
    severity: 'high',
    title: 'SMB Honeypot Accessed — Credential Dump Attempt',
    host: '192.168.10.23',
    user: 'wkst-accounting-04',
    stage: 'Stage 2 — Lateral Movement',
    family: 'Black Basta',
    details: 'Mimikatz signature detected in memory. NTLM hash extraction attempted on SMB-SHARE01. Pass-the-hash lateral movement to 3 additional hosts.',
  },
  {
    delay: 24000,
    severity: 'high',
    title: 'Honey Credential Used — admin_helpdesk_bkp on DC01',
    host: '192.168.10.67',
    user: 'admin_helpdesk_bkp',
    stage: 'Stage 3 — Privilege Escalation',
    family: 'ALPHV/BlackCat',
    details: 'Decoy AD account authenticated against DC01. BloodHound-style LDAP enumeration observed. Enterprise-wide password reset triggered automatically.',
  },
  {
    delay: 33000,
    severity: 'critical',
    title: 'RDP Honeypot Brute-Force — Lateral Movement',
    host: '192.168.10.112',
    user: 'DOMAIN\\svc_sql',
    stage: 'Stage 2 — Lateral Movement',
    family: 'Black Basta',
    details: '23 failed RDP logon attempts from internal host. QBot-style SMB traversal. Host auto-isolated via NAC.',
  },
  {
    delay: 42000,
    severity: 'critical',
    title: '🔴 MASS CANARY FILE MODIFICATION — ENCRYPTION IMMINENT',
    host: '192.168.10.45',
    user: 'svc_backup',
    stage: 'Stage 4 — Pre-Encryption',
    family: 'LockBit 3.0',
    details: '847 files modified in /Finance/Q4-Reports within 90 seconds. StealBit exfil signature detected. .lockbit extension observed. HOST AUTO-ISOLATED IN < 3 SECONDS.',
  },
  {
    delay: 44000,
    severity: 'critical',
    title: '🛡️ AUTO-RESPONSE COMPLETE — Host Quarantined',
    host: '192.168.10.45',
    user: 'SYSTEM',
    stage: 'Stage 4 — Contained',
    family: 'LockBit 3.0',
    details: 'WKST-FINANCE-07 isolated to VLAN 999. Memory capture initiated (Volatility3). AD accounts disabled. Backup systems in immutable mode. IR lead paged.',
  },
];

/** Sleep that resolves early if cancelled */
function cancellableSleep(ms) {
  return new Promise(resolve => {
    const start = Date.now();
    const tick = setInterval(() => {
      if (cancelFlag || Date.now() - start >= ms) {
        clearInterval(tick);
        resolve();
      }
    }, 100);
  });
}

export async function POST(request) {
  const url = new URL(request.url);

  // ── STOP ──
  if (url.searchParams.has('stop')) {
    cancelFlag = true;
    demoRunning = false;
    pushEvent({ type: 'demo_stopped', title: '⏹ Demo Stopped', severity: 'low', stage: '—', host: 'SYSTEM', user: 'SOC Analyst' });
    return Response.json({ ok: true, message: 'Demo stopped' });
  }

  // ── RESET ──
  if (url.searchParams.has('reset')) {
    cancelFlag = true;
    demoRunning = false;
    pushEvent({ type: 'demo_reset', title: 'Demo Reset', severity: 'low', stage: '—', host: 'SYSTEM', user: 'SOC Analyst' });
    return Response.json({ ok: true, message: 'Demo reset' });
  }

  // ── START ──
  // If already running, stop the old one first
  cancelFlag = true;
  await new Promise(r => setTimeout(r, 150)); // let old loop notice
  cancelFlag = false;
  demoRunning = true;

  // Fire events with delays — non-blocking, returns immediately
  (async () => {
    let lastDelay = 0;
    for (const step of INCIDENT_SCRIPT) {
      const wait = step.delay - lastDelay;
      await cancellableSleep(wait);
      lastDelay = step.delay;

      if (cancelFlag) break;

      pushEvent({ type: 'incident', ...step });
    }
    demoRunning = false;
  })();

  return Response.json({
    ok: true,
    message: 'Demo started',
    steps: INCIDENT_SCRIPT.length,
    duration: `${INCIDENT_SCRIPT[INCIDENT_SCRIPT.length - 1].delay / 1000}s`,
  });
}

export async function GET() {
  return Response.json({ running: demoRunning });
}
