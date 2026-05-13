// Mock data for HoneyMesh Platform — ENT-03

export const THREAT_ALERTS = [
  { id: 1, severity: 'critical', title: 'Mass Canary File Modification Detected', host: '192.168.10.45', user: 'svc_backup', time: '23:08:12', stage: 'Stage 4 — Pre-Encryption', family: 'LockBit 3.0', icon: '🔴', details: '847 files modified in /Finance/Q4-Reports within 90 seconds. StealBit exfil signature detected. Encryption extension .lockbit observed on 12 files.' },
  { id: 2, severity: 'critical', title: 'Honeypot RDP Brute-Force — Lateral Movement', host: '192.168.10.112', user: 'DOMAIN\\svc_sql', time: '22:54:33', stage: 'Stage 2 — Lateral Movement', family: 'Black Basta', icon: '🔴', details: 'QBot-style SMB traversal detected. 23 failed logon attempts from internal host. Credential stuffing pattern matches Black Basta TTPs.' },
  { id: 3, severity: 'high', title: 'Honey Credential Used in Production AD', host: '192.168.10.67', user: 'admin_helpdesk_bkp', time: '22:41:17', stage: 'Stage 3 — Privilege Escalation', family: 'ALPHV/BlackCat', icon: '🟠', details: 'Decoy AD account used to authenticate against DC01. Immediate enterprise-wide reset triggered. BloodHound enumeration pattern observed.' },
  { id: 4, severity: 'high', title: 'SMB Honeypot Accessed — Credential Dump', host: '192.168.10.23', user: 'wkst-accounting-04', time: '22:30:05', stage: 'Stage 2 — Lateral Movement', family: 'Black Basta', icon: '🟠', details: 'Mimikatz signature detected in memory. NTLM hash extraction attempted. Pass-the-hash lateral movement to 3 additional hosts.' },
  { id: 5, severity: 'medium', title: 'Canary File Opened — Internal Recon', host: '192.168.10.88', user: 'jsmith', time: '22:15:44', stage: 'Stage 1 — Recon', family: 'Unknown', icon: '🟡', details: 'Canary PDF opened: "exec_salary_list_2024.pdf". Host under 10-minute behavioral watch. No further suspicious activity yet.' },
  { id: 6, severity: 'medium', title: 'Port Scan from Internal Host', host: '192.168.10.55', user: 'wkst-hr-02', time: '22:02:19', stage: 'Stage 1 — Recon', family: 'Unknown', icon: '🟡', details: 'SYN scan of ports 445, 3389, 22 across 254 internal hosts. Nmap fingerprint. Likely initial recon phase.' },
  { id: 7, severity: 'low', title: 'Canary DNS Query — Monitoring', host: '192.168.10.201', user: 'wkst-dev-11', time: '21:48:33', stage: 'Stage 1 — Recon', family: 'Unknown', icon: '🟢', details: 'DNS lookup for honeypot FQDN: fake-dc01.corp.internal. Benign intent likely. Host added to watchlist.' },
];

export const HONEYPOT_NODES = [
  { id: 1, name: 'FAKE-DC01', type: 'Active Directory', icon: '🏛️', status: 'triggered', hits: 12, ip: '10.0.1.50', zone: 'Core' },
  { id: 2, name: 'SMB-SHARE01', type: 'File Share (SMB)', icon: '📁', status: 'triggered', hits: 34, ip: '10.0.1.51', zone: 'Core' },
  { id: 3, name: 'RDP-GATEWAY', type: 'Remote Desktop', icon: '🖥️', status: 'triggered', hits: 8, ip: '10.0.1.52', zone: 'DMZ' },
  { id: 4, name: 'SQL-BACKUP', type: 'SQL Server', icon: '🗄️', status: 'active', hits: 0, ip: '10.0.2.10', zone: 'DB' },
  { id: 5, name: 'WEB-ADMIN', type: 'HTTP Admin Panel', icon: '🌐', status: 'active', hits: 2, ip: '10.0.2.11', zone: 'DMZ' },
  { id: 6, name: 'FTP-LEGACY', type: 'FTP Server', icon: '📡', status: 'active', hits: 0, ip: '10.0.2.12', zone: 'Legacy' },
  { id: 7, name: 'PRINT-SRV', type: 'Print Server', icon: '🖨️', status: 'active', hits: 1, ip: '10.0.2.13', zone: 'Office' },
  { id: 8, name: 'MAIL-RELAY', type: 'SMTP Relay', icon: '📧', status: 'active', hits: 0, ip: '10.0.2.14', zone: 'Mail' },
  { id: 9, name: 'VPNCONC01', type: 'VPN Concentrator', icon: '🔒', status: 'offline', hits: 0, ip: '10.0.3.1', zone: 'VPN' },
  { id: 10, name: 'DEVOPS-API', type: 'API Gateway', icon: '⚡', status: 'active', hits: 0, ip: '10.0.3.5', zone: 'Dev' },
];

export const CANARY_FILES = [
  { id: 1, name: 'exec_salary_list_2024.pdf', path: '\\\\FS01\\Finance\\HR\\', deployed: '2024-01-10', accesses: 1, lastAccess: '23:08:12', risk: 'medium', host: '192.168.10.88' },
  { id: 2, name: 'board_acquisition_targets.xlsx', path: '\\\\FS01\\Executive\\Confidential\\', deployed: '2024-01-08', accesses: 0, lastAccess: '—', risk: 'clean', host: null },
  { id: 3, name: 'vpn_credentials_backup.txt', path: '\\\\FS01\\IT\\Credentials\\', deployed: '2024-01-09', accesses: 3, lastAccess: '22:41:17', risk: 'high', host: '192.168.10.67' },
  { id: 4, name: 'customer_pii_database_2023.csv', path: '\\\\FS01\\CRM\\Exports\\', deployed: '2024-01-11', accesses: 847, lastAccess: '23:08:12', risk: 'critical', host: '192.168.10.45' },
  { id: 5, name: 'aws_root_keys.json', path: '\\\\FS01\\DevOps\\Terraform\\', deployed: '2024-01-07', accesses: 0, lastAccess: '—', risk: 'clean', host: null },
  { id: 6, name: 'domain_admin_recovery.kdbx', path: '\\\\FS01\\IT\\Recovery\\', deployed: '2024-01-12', accesses: 1, lastAccess: '22:30:05', risk: 'high', host: '192.168.10.23' },
  { id: 7, name: 'q4_financial_projections.xlsx', path: '\\\\FS01\\Finance\\Q4\\', deployed: '2024-01-13', accesses: 0, lastAccess: '—', risk: 'clean', host: null },
  { id: 8, name: 'azure_service_principal.json', path: '\\\\FS01\\DevOps\\Azure\\', deployed: '2024-01-14', accesses: 0, lastAccess: '—', risk: 'clean', host: null },
];

export const TIMELINE_DATA = [
  { time: '22:02', label: 'Port Scan', value: 20, severity: 'medium' },
  { time: '22:15', label: 'Canary', value: 35, severity: 'medium' },
  { time: '22:30', label: 'SMB Hit', value: 55, severity: 'high' },
  { time: '22:41', label: 'Cred Use', value: 70, severity: 'high' },
  { time: '22:54', label: 'RDP Brute', value: 80, severity: 'critical' },
  { time: '23:08', label: 'Encryption', value: 100, severity: 'critical' },
];

export const ALERT_STATS_HOURLY = [
  { hour: '18:00', critical: 0, high: 1, medium: 2, low: 3 },
  { hour: '19:00', critical: 0, high: 0, medium: 3, low: 2 },
  { hour: '20:00', critical: 0, high: 1, medium: 1, low: 4 },
  { hour: '21:00', critical: 1, high: 2, medium: 3, low: 1 },
  { hour: '22:00', critical: 2, high: 3, medium: 2, low: 1 },
  { hour: '23:00', critical: 3, high: 2, medium: 2, low: 0 },
];

export const RANSOMWARE_FAMILIES = [
  { name: 'LockBit 3.0', percentage: 38, color: '#ef4444', indicators: ['.lockbit extension', 'StealBit exfil', 'Cobalt Strike C2'] },
  { name: 'ALPHV/BlackCat', percentage: 27, color: '#8b5cf6', indicators: ['Rust-based binary', 'Triple extortion', 'Pre-encryption exfil'] },
  { name: 'Black Basta', percentage: 21, color: '#f97316', indicators: ['QBot initial access', 'Mimikatz dump', 'Network scanner'] },
  { name: "Cl0p", percentage: 9, color: '#06b6d4', indicators: ['MOVEit exploit', 'GoAnywhere vuln', 'Mass exfiltration'] },
  { name: 'Other', percentage: 5, color: '#475569', indicators: ['Unknown TTPs', 'Custom tools'] },
];

export const AD_HONEY_ACCOUNTS = [
  { username: 'admin_helpdesk_bkp', ou: 'OU=ServiceAccounts', groups: ['HelpDesk', 'RemoteUsers'], lastLogin: '22:41:17', status: 'TRIGGERED', from: '192.168.10.67' },
  { username: 'svc_backup_agent', ou: 'OU=ServiceAccounts', groups: ['BackupOperators'], lastLogin: '23:08:12', status: 'TRIGGERED', from: '192.168.10.45' },
  { username: 'dbadmin_legacy', ou: 'OU=LegacyAccounts', groups: ['DBAdmins'], lastLogin: '—', status: 'CLEAN', from: null },
  { username: 'ceo_assistant_bkp', ou: 'OU=Executive', groups: ['ExecutiveStaff'], lastLogin: '—', status: 'CLEAN', from: null },
  { username: 'svc_exchange_relay', ou: 'OU=ServiceAccounts', groups: ['MailFlow'], lastLogin: '—', status: 'CLEAN', from: null },
];

export const QUARANTINE_HOSTS = [
  { host: '192.168.10.45', hostname: 'WKST-FINANCE-07', user: 'jdoe', time: '23:08:15', action: 'Auto-Quarantined', memCapture: true, reason: 'Mass file modification — 847 files in 90s' },
  { host: '192.168.10.67', hostname: 'WKST-IT-03', user: 'msmith', time: '22:41:20', action: 'Auto-Quarantined', memCapture: true, reason: 'Honey credential used against DC01' },
];

export const ATTACK_PATH = [
  { id: 1, label: 'Initial Recon', icon: '🔍', time: '22:02', host: '192.168.10.55', detail: 'Port scan — 254 hosts', severity: 'medium', mitre: 'T1046' },
  { id: 2, label: 'Canary Access', icon: '🐦', time: '22:15', host: '192.168.10.88', detail: 'Salary PDF opened', severity: 'medium', mitre: 'T1083' },
  { id: 3, label: 'SMB Lateral', icon: '📁', time: '22:30', host: '192.168.10.23', detail: 'Mimikatz — NTLM dump', severity: 'high', mitre: 'T1003.001' },
  { id: 4, label: 'Priv Escalation', icon: '🏛️', time: '22:41', host: '192.168.10.67', detail: 'Honey cred → DC01', severity: 'high', mitre: 'T1078.002' },
  { id: 5, label: 'RDP Brute', icon: '🖥️', time: '22:54', host: '192.168.10.112', detail: '23 auth attempts', severity: 'critical', mitre: 'T1110.001' },
  { id: 6, label: 'Pre-Encryption', icon: '🔴', time: '23:08', host: '192.168.10.45', detail: '847 files modified', severity: 'critical', mitre: 'T1486' },
];

export const EXFIL_DATA = {
  totalGB: 42.3,
  destination: '185.220.101.45',
  destinationCountry: 'RU',
  protocol: 'HTTPS/443',
  tool: 'StealBit',
  startTime: '22:58:00',
  endTime: '23:07:44',
  filesExfiltrated: 1284,
  topTargets: [
    { share: '\\\\FS01\\Finance', size: '18.2 GB', files: 412 },
    { share: '\\\\FS01\\CRM', size: '14.7 GB', files: 634 },
    { share: '\\\\FS01\\Executive', size: '9.4 GB', files: 238 },
  ],
};

export const AI_RESPONSES = {
  default: "I'm HoneyMesh-AI, your deception technology analyst. I'm monitoring 10 honeypot services, 127 canary files, and 5 honey AD accounts across your network. How can I assist with the active incident?",

  lockbit: `**LockBit 3.0 Analysis — CRITICAL THREAT**

**Indicators Detected:**
• .lockbit file extension pattern in mass modification event
• StealBit exfiltration tool signature in network capture
• Cobalt Strike C2 beacon on port 443 (malleable profile)
• vssadmin delete shadows /all /quiet — T1490 confirmed

**Attack Timeline:**
1. Initial access via phishing ~4 hours ago (estimated)
2. Lateral movement using SMB Pass-the-Hash
3. Privilege escalation via backup service account
4. Pre-encryption exfil of ~42GB to 185.220.101.45

**Immediate Actions Required:**
1. ✅ Host 192.168.10.45 isolated via NAC
2. ✅ Memory capture initiated (Volatility3)
3. 🔴 Disable svc_backup_agent enterprise-wide NOW
4. 🔴 Check all backup integrity immediately
5. 🔴 Initiate immutable backup mode`,

  playbook: `**FIRST-5-MINUTE PLAYBOOK — CRITICAL INCIDENT**

**Step 1** [0:00-1:00] — Host Isolation
• EDR API: isolate host 192.168.10.45 immediately
• NAC quarantine VLAN assignment: VLAN 999
• ⚠️ Do NOT reboot — volatile evidence preserved

**Step 2** [0:30-2:00] — Memory Capture
• Volatility3: vol.py -f mem.dmp windows.pslist
• Priority processes: lsass.exe, suspicious child processes
• Hash all captures for chain-of-custody

**Step 3** [1:00-3:00] — AD Lockout
• Disable: svc_backup_agent, admin_helpdesk_bkp
• Enterprise-wide password reset initiated
• Block all service account logons temporarily

**Step 4** [2:00-4:00] — Backup Protection
• Signal all backup systems: IMMUTABLE MODE
• Disconnect backup network segment
• Verify last known-good snapshot integrity

**Step 5** [4:00-5:00] — Escalation
• Page IR Lead: +1-555-IR-TEAM
• Open chain-of-custody ticket: INC-2024-0429
• Notify Legal & CISO immediately`,

  stage: `**Attack Stage Analysis — Current State**

**Active Stage: Stage 4 — Pre-Encryption** 🔴

Progression timeline detected:
• 22:02 — Stage 1: Port scanning from 192.168.10.55
• 22:15 — Stage 1: Canary file accessed by jsmith
• 22:30 — Stage 2: SMB honeypot credential dump
• 22:41 — Stage 3: Admin honey account used (DC recon)
• 22:54 — Stage 2: RDP brute-force lateral movement
• 23:08 — Stage 4: Mass file modification (847 files/90s)

**Risk Assessment:** CRITICAL — Encryption likely imminent
**Estimated blast radius:** Finance & HR shares (2.3TB)
**Exfil estimate:** 42.3GB already transferred to 185.220.101.45`,

  exfil: `**Exfiltration Analysis — StealBit Detected**

**Exfil Summary:**
• Total data exfiltrated: **42.3 GB**
• Destination: 185.220.101.45 (Tor exit node — RU)
• Protocol: HTTPS/443 (encrypted tunnel)
• Tool: StealBit v2 (LockBit affiliate tool)
• Duration: 22:58 → 23:07 (9 minutes 44 seconds)

**Top Targeted Shares:**
1. \\\\FS01\\Finance — 18.2 GB (412 files)
2. \\\\FS01\\CRM — 14.7 GB (634 files)
3. \\\\FS01\\Executive — 9.4 GB (238 files)

**Recommended Actions:**
• Notify DPO — GDPR/HIPAA breach likely
• Block 185.220.101.45 at perimeter firewall
• Preserve Suricata PCAP for legal evidence
• Engage cyber insurance carrier immediately`,

  honeypot: `**Honeypot Network Status**

**Triggered Sensors (3):**
🔴 FAKE-DC01 (10.0.1.50) — 12 hits — LDAP enumeration, BloodHound queries
🔴 SMB-SHARE01 (10.0.1.51) — 34 hits — Mass file access, NTLM relay
🔴 RDP-GATEWAY (10.0.1.52) — 8 hits — Brute-force, 23 auth attempts

**Active Sensors (6):**
🟢 SQL-BACKUP, WEB-ADMIN, FTP-LEGACY, PRINT-SRV, MAIL-RELAY, DEVOPS-API

**Offline (1):**
⚫ VPNCONC01 — Scheduled maintenance

**Recommendation:** Deploy 3 additional honeypots in the backup network segment to detect T1490 (shadow copy deletion) activity.`,
};
