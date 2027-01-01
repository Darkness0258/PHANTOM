<p align="center">
  <img src="apps/phantom-admin-desktop/electron/phantom_icon_512.png" alt="PHANTOM Logo" width="160" />
</p>

<h1 align="center">PHANTOM — Network Guardian</h1>

<p align="center">
  Real-time network monitoring, intrusion detection, and parental controls for your home and business.
</p>

<p align="center">
  <a href="https://phantom-phantom-admin-desktop-58gfz3jp3.vercel.app"><img src="https://img.shields.io/badge/Landing-Live-red?style=flat-square" alt="Live Demo" /></a>
  <a href="https://darkness592-phantom-api.hf.space"><img src="https://img.shields.io/badge/API-HuggingFace-yellow?style=flat-square" alt="API Status" /></a>
  <a href="https://github.com/Darkness0258/PHANTOM/releases"><img src="https://img.shields.io/github/v/release/Darkness0258/PHANTOM?style=flat-square" alt="Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue?style=flat-square" alt="License" /></a>
</p>

---

## Overview

**PHANTOM** is a full-stack network security and monitoring suite built for home and small-business networks. It combines a **Rust** core and agent for low-level network discovery and telemetry, a **FastAPI** cloud backend for authentication and AI analysis, an **Electron** desktop dashboard, and a **React Native (Expo)** mobile companion app.

---

## Downloads

| Platform | Download |
|----------|----------|
| Windows 10/11 | [PHANTOM-Admin-Setup-1.0.0.exe](https://github.com/Darkness0258/PHANTOM/releases/download/v1.0.0/PHANTOM-Admin-Setup-1.0.0.exe) |
| Android 8+ | [PHANTOM-Mobile.apk](https://github.com/Darkness0258/PHANTOM/releases/download/v1.0.0/PHANTOM-Mobile.apk) |

---

## Screenshots

| Desktop Admin | Mobile Companion |
|:-------------:|:----------------:|
| <img src="screenshots/home-desktop-sample-data.png" alt="PHANTOM Desktop Home" width="520" /> | <img src="screenshots/home-mobile-sample-data.png" alt="PHANTOM Mobile Home" width="220" /> |

---

## Features

- **Network Map** — Real-time visual topology of every device connected to your network
- **Threat Detection** — Port scan, ARP spoof, and unknown device alerting
- **Desktop Agent** — Native Electron + React app with system tray integration and NSIS installer
- **Mobile App** — Cross-platform React Native (Expo) companion with push notifications
- **Parental Controls** — Per-device access blocking and screen time management
- **Phantom AI** — Groq-powered AI assistant for analyzing network activity and alerts
- **Rust System Services** — Lightweight `phantom-core` and `phantom-agent` services powered by Tokio

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Desktop | Electron 28 + React 18 + Vite 5 + TypeScript |
| Mobile | React Native 0.81 + Expo 54 + TypeScript |
| Backend API | Python FastAPI |
| Database | Supabase (PostgreSQL) |
| AI | Groq API (`llama3-8b-8192`) |
| System Services | Rust (`phantom-core`, `phantom-agent`, Tokio) |
| Backend Hosting | Hugging Face Spaces (Docker) |
| Landing Page | Vercel |

---

## Project Structure

```text
PHANTOM/
├── apps/
│   ├── phantom-admin-desktop/   # Electron + React desktop app
│   └── phantom-mobile/          # React Native (Expo) mobile app
├── services/
│   ├── phantom-api/             # FastAPI backend service
│   ├── phantom-core/            # Rust core service
│   └── phantom-agent/           # Rust network agent
├── data/                        # Default configuration files
├── landing/                     # Vercel landing page
├── installer/                   # Installer scripts and assets
├── scripts/                     # DDNS and firewall helper scripts
├── screenshots/                 # Desktop and mobile preview images
├── PHANTOM-INSTALL.bat          # Windows setup helper
├── PHANTOM-START.bat            # Windows launcher
├── phantom-stop.bat             # Windows stop script
└── PHANTOM-UNINSTALL.bat        # Windows uninstall helper
```

---

## Backend API

Live at: `https://darkness592-phantom-api.hf.space`

| Endpoint | Description |
|----------|-------------|
| `GET /` | Health check |
| `POST /auth/login` | User authentication |
| `GET /devices` | List network devices |
| `GET /alerts` | Security alerts |
| `POST /ai/chat` | Phantom AI chat |

API Docs: `https://darkness592-phantom-api.hf.space/docs`

---

## Local Development

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.10+
- **Rust** toolchain (`cargo`) for `phantom-core` and `phantom-agent`
- **Expo CLI** / Android Studio (optional, for mobile builds)

### 1. Backend (`phantom-api`)

```bash
cd services/phantom-api
pip install -r requirements.txt
cp .env.example .env  # Add your keys
uvicorn main:app --reload
```

### 2. Desktop App (`phantom-admin-desktop`)

```bash
cd apps/phantom-admin-desktop
npm install
npm run start          # Dev mode with Vite + Electron hot reload
npm run electron:build # Build Windows NSIS installer into dist-electron/
```

### 3. Mobile App (`phantom-mobile`)

```bash
cd apps/phantom-mobile
npm install
npx expo start
```

### 4. Rust Services (`phantom-core` & `phantom-agent`)

```bash
# From repository root
cargo build --release
```

### Windows Convenience Scripts

At the repository root, batch scripts are provided for local Windows management:

- `PHANTOM-INSTALL.bat` — Install dependencies / setup
- `PHANTOM-START.bat` — Start PHANTOM services
- `phantom-stop.bat` — Stop running PHANTOM processes
- `PHANTOM-UNINSTALL.bat` — Remove local installation

---

## Environment Variables

Create a `.env` file in `services/phantom-api/` (see `services/phantom-api/.env.example`):

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key
GROQ_API_KEY=your-groq-key
```

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Author

**Darkness X** — [GitHub](https://github.com/Darkness0258)

---

*Built with FastAPI, Electron, React Native, and Rust.*
