# 🎓 CampusSync AI — Smart College Management & Collaboration Platform

> **CampusSync AI** is a production-ready, enterprise-grade EdTech SaaS web application designed to unify college administration, multi-modal attendance tracking, academic workflows, fee processing, placement management, and AI-powered assistance into a high-performance, dark glassmorphic single-page application.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-v24%20LTS-green.svg)](https://nodejs.org/)
[![React Version](https://img.shields.io/badge/React-v19.0-cyan.svg)](https://react.dev/)
[![Vite Version](https://img.shields.io/badge/Vite-v8.1-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.0-blue.svg)](https://tailwindcss.com/)

---

## 🌟 Core System Highlights

- 🔐 **Multi-Role RBAC Security**: Supports **13 User Role Personas** out of the box (`Student`, `Teacher`, `HOD`, `Principal`, `Super Admin`, `Parent`, `Librarian`, `Accounts`, `Placement`, `Hostel Warden`, `Transport`, `QA Auditor`, `Visitor`) with one-click instant demo switching.
- ⏱️ **Smart Attendance Engine**: Dynamic 5-minute time-decaying QR token generation for faculty paired with a camera scanner & 50m radius GPS Geofence validation for students.
- 🤖 **Campus AI Assistant & Voice Engine**: Powered by Google Gemini NLP Engine, featuring **Web Speech API Voice Dictation (STT)** and **Spoken Audio Synthesis (TTS)** alongside a 1-click ATS Resume Generator.
- 💳 **Fee Payment Sandbox**: Digital fee invoice itemization, payment simulation, and downloadable PDF receipt tokens (`REC-2026-XXXX`).
- 🎨 **Modern Dark Glassmorphism UI**: High-contrast Slate 950 canvas (`#0b0f19`), Glassmorphic cards, Framer Motion animations, and Google Plus Jakarta Sans typography.

---

## 🛠️ Architecture & Tech Stack

```
CampusSync AI Monorepo Architecture
├── client/                     # Frontend Single Page Application (React 18, Vite 8, Redux Toolkit, Tailwind CSS v4)
│   ├── src/
│   │   ├── components/         # Reusable atomic UI library (Navbar, Sidebar, Cards, Modals)
│   │   ├── layouts/            # DashboardLayout shell
│   │   ├── pages/              # Role-specific dashboard views (Student, Teacher, Admin, AI Chatbot)
│   │   ├── routes/             # React Router v6 guarded route definitions
│   │   ├── services/           # Axios apiClient service with automatic JWT Bearer interceptors
│   │   └── store/              # Redux Toolkit global session state
└── server/                     # Backend REST API Gateway (Node.js, Express, MySQL 8.0 connection pool)
    ├── src/
    │   ├── config/             # Environment variables & MySQL pool configuration
    │   ├── controllers/        # Express REST controllers (Auth, Attendance, Academics, Fees, AI)
    │   ├── middleware/         # JWT verification, authorizeRoles() RBAC guards & error handlers
    │   ├── routes/             # RESTful API route definitions mapped to /api/v1
    │   └── data/               # Seed data store supporting all 13 user role credentials
```

---

## ⚡ Quick Start & Local Execution

### Prerequisites
- **Node.js**: v20.0 or higher (v24 LTS recommended)
- **npm**: v10.0 or higher

### Step 1: Start Backend REST API Gateway
```bash
cd server
npm install
npm run dev
```
*Backend API Gateway will launch on `http://localhost:5000/api/v1`*

### Step 2: Start Frontend React Client SPA
```bash
cd client
npm install
npm run dev
```
*Frontend Web Application will launch on `http://localhost:5173`*

---

## 🔑 Test Demo Credentials Matrix

All 13 user accounts use the default password: **`Password@123`**

| Role Persona | Email Credential | Password | User Custom ID | Dashboard Features |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | `student@campussync.edu` | `Password@123` | `STU-2026-101` | Academic hub, QR/GPS check-in, Fees, AI Chatbot |
| **Teacher** | `teacher@campussync.edu` | `Password@123` | `TCH-2026-004` | Dynamic QR Token generator, Student directory |
| **HOD (CSE)** | `hod.cse@campussync.edu` | `Password@123` | `HOD-CSE-003` | Department schedules, faculty oversight, timetables |
| **Principal** | `principal@campussync.edu` | `Password@123` | `PRN-2026-002` | Campus executive analytics, global notice approvals |
| **Super Admin** | `admin@campussync.edu` | `Password@123` | `ADM-2026-001` | Complete system control, RBAC manager, audit logs |
| **Parent** | `parent@campussync.edu` | `Password@123` | `PRT-2026-201` | Child attendance summary, semester grade progress |
| **Librarian** | `librarian@campussync.edu` | `Password@123` | `LIB-2026-007` | Book cataloging, borrowing logs, fine tracking |
| **Accounts** | `accounts@campussync.edu` | `Password@123` | `ACC-2026-008` | Fee structure configuration, invoice generation |
| **Placement** | `placement@campussync.edu` | `Password@123` | `PLC-2026-009` | Placement drive postings, ATS resume screening |
| **Hostel Warden** | `warden@campussync.edu` | `Password@123` | `WRD-2026-010` | Room allotments, gate passes, hostel attendance |
| **Transport** | `transport@campussync.edu` | `Password@123` | `TRN-2026-011` | Fleet routes, driver allocation, bus pass verification |
| **QA Auditor** | `qa@campussync.edu` | `Password@123` | `AUD-2026-012` | Compliance metrics, grievance monitoring |
| **Visitor** | `visitor@campussync.edu` | `Password@123` | `GST-2026-013` | Guest admission portal, public campus FAQs |

---

## 📜 License & Copyright

Distributed under the **MIT License**. Copyright © 2026 CampusSync AI Team.
