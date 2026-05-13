# 🛡️ HoneyMesh — Ransomware Detection & Deception Platform

> A cybersecurity dashboard that catches hackers **before** they can encrypt your files — using fake traps, fake files, and fake accounts.

![Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=flat-square&logo=next.js)
![Status](https://img.shields.io/badge/Status-Demo%20Ready-green?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🤔 What is this project?

Imagine you work at a company and a hacker sneaks into your network. Normally, you wouldn't know they're there until they've already stolen everything and locked all your files (ransomware). By then it's too late.

**HoneyMesh solves this by setting traps.**

You place fake files, fake accounts, and fake servers around your network. These look completely real to a hacker. The moment they touch anything fake — you know exactly who they are, where they are, and what they're doing. Then the system automatically kicks them out before any real damage is done.

Think of it like this:

> 🍯 **A honeypot is like leaving a fake wallet on the ground.** If someone picks it up, you know they're a thief. A real person who works there would never touch it because they know it's not theirs.

---

## 😱 The Problem It Solves

- Hackers spend an average of **21 days** hiding inside a company's network before anyone notices
- By the time ransomware starts encrypting files, it's already too late
- Traditional antivirus and security tools often miss the early sneaky stages

**HoneyMesh catches hackers at Stage 1 — when they're just looking around — not at Stage 4 when they're already encrypting.**

---

## 🪤 How the Traps Work

### 1. 🐦 Canary Files — Fake Bait Documents
These are fake files placed on company file servers with tempting names like:
- `exec_salary_list_2024.pdf`
- `vpn_credentials_backup.txt`
- `aws_root_keys.json`

No real employee ever needs to open these files. The moment anyone opens one, a silent alarm fires instantly. You know the host, the user, and the time — down to the second.

### 2. 🏛️ Honey Accounts — Fake Logins
Fake user accounts are created in the company's login system (Active Directory) with realistic names like `admin_helpdesk_bkp`. No real person uses these accounts. If a hacker steals passwords and tries to log in with one of these — **instant alert**. The account is disabled and all real passwords are reset automatically.

### 3. 🍯 Honeypot Servers — Fake Computers
10 fake servers are running on the network pretending to be real machines:

| Fake Server | Pretends to be |
|---|---|
| FAKE-DC01 | Company's main login server |
| SMB-SHARE01 | File sharing server |
| RDP-GATEWAY | Remote desktop server |
| SQL-BACKUP | Database server |
| WEB-ADMIN | Website admin panel |

A hacker scanning the network will find these and try to break in. The moment they do — alert fired, host blocked.

---

## ⚡ What Happens When a Trap is Triggered

The system responds **automatically in under 3 seconds** — no human needed:

```
Hacker touches a trap
        ↓
Alert fires instantly
        ↓
Hacker's computer is cut off from the network (quarantine)
        ↓
Computer's memory is saved for investigation (like a crime scene photo)
        ↓
Fake account is disabled everywhere
        ↓
All backup files are locked so hacker can't delete them
        ↓
Security team is paged
```

Compare that to the old way: **21 days** of the hacker roaming freely vs. **3 seconds** to containment.

---

## 📺 What the Dashboard Shows

This project is the **visual control center** for all of this. Here's what each section does:

| Page | What you see |
|---|---|
| ⚡ **Command Center** | Live overview — active attack, files modified, data stolen, hosts blocked |
| 🚨 **Live Alert Feed** | Every trap trigger in real-time with severity levels |
| 🍯 **Honeypot Network** | All 10 fake servers — which ones got hit and how many times |
| 🐦 **Canary Files** | All fake documents — which ones were opened and by who |
| 🏛️ **AD Deception** | Fake login accounts — which ones were used and from where |
| 🔬 **Forensics** | Memory analysis of the hacker's computer after capture |
| 🧬 **TTP Profiler** | Which hacker group it is (LockBit, BlackCat, etc.) and their methods |
| 🤖 **HoneyMesh AI** | AI assistant you can ask questions like "what stage is the attack at?" |
| 📊 **SIEM Integration** | Connection to enterprise security tools (Elastic, Suricata) |
| 📋 **SOC Playbooks** | Step-by-step response guides that run automatically |

---

## 🎬 Live Demo Mode

The dashboard includes a **built-in demo** that replays a real ransomware attack live:

1. Run the project (see below)
2. Look for the **▶ Run Demo** button in the bottom-right corner
3. Click it and watch a full LockBit 3.0 attack unfold over 44 seconds:
   - Port scan detected
   - Canary file opened
   - SMB honeypot hit
   - Fake password used
   - RDP brute-force attempt
   - Mass file encryption attempt → **auto-blocked**

Every alert appears in real-time on the dashboard as it happens.

---

## 🚀 How to Run It

You need [Node.js](https://nodejs.org) installed. Then:

```bash
# Step 1 — Go into the project folder
cd honeymesh

# Step 2 — Install dependencies
npm install

# Step 3 — Start the app
npm run dev
```

Open your browser and go to **http://localhost:3000**

That's it. No database, no accounts, no setup needed.

---

## 🗂️ Project Structure (simplified)

```
honeymesh/
├── src/app/
│   ├── components/        ← All the dashboard pages (Dashboard, AlertFeed, etc.)
│   ├── data/mockData.js   ← The fake attack scenario data
│   ├── hooks/             ← Live event streaming logic
│   ├── api/
│   │   ├── events/        ← Real-time event stream (Server-Sent Events)
│   │   ├── demo/          ← Demo attack replay engine
│   │   └── canary-hit/    ← Receives real canary token webhooks
│   └── lib/eventStore.js  ← In-memory event broadcaster
├── package.json
└── README.md
```

---

## 🔌 Connecting Real Canary Files (Optional)

Want a real file that fires an alert when opened? Takes 5 minutes:

1. Go to [canarytokens.org](https://canarytokens.org/generate)
2. Choose **"Word Document"** or **"PDF"**
3. Set the webhook URL to: `http://YOUR-IP:3000/api/canary-hit`
4. Download the file and put it somewhere on your computer
5. Open it — watch the alert appear live on the dashboard

---

## 🧠 The Simulated Attack Scenario

The demo shows a **LockBit 3.0 ransomware attack** that was caught and stopped:

```
22:02  Hacker starts scanning the network
22:15  Opens a canary file (salary PDF)
22:30  Breaks into the fake file server
22:41  Uses a stolen fake password on the login server
22:54  Tries to break into the fake remote desktop server
23:08  Starts encrypting 847 files
23:08  ← AUTO-BLOCKED in under 3 seconds ✅
```

**Without HoneyMesh:** Hacker has 21 days undetected  
**With HoneyMesh:** Caught in 66 minutes, blocked in 3 seconds

---

## 🛠️ Tech Used

| What | Why |
|---|---|
| Next.js 16 | The web framework (frontend + backend in one) |
| React 19 | Building the UI components |
| Recharts | The charts and graphs |
| Server-Sent Events | Real-time live alert streaming |
| CSS Variables | The dark cybersecurity theme |

---

## ⚠️ Disclaimer

This is a **portfolio/demo project**. All the attack data, IP addresses, usernames, and alerts are completely made up. No real hacking, no real network, no real credentials. Built to demonstrate cybersecurity concepts and UI design.

---

## 👤 Author

Built by **Ritik** as a cybersecurity portfolio project.

*If you found this useful, give it a ⭐ on GitHub!*
