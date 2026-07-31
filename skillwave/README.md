# 🌊 SkillWave - Premium 3D Autonomous AI LMS Platform

![SkillWave Platform](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80)

SkillWave is a production-grade Learning Management System (LMS) combining Apple + Stripe + Linear design aesthetics with interactive **Three.js WebGL 3D visualizers**, **Autonomous AI Agents**, **HLS Video Streaming**, **Web3 Verifiable Certificates**, and **Multi-Role Workspaces** (Student, Teacher, Admin).

---

## ✨ Enterprise Features

- 🎨 **Futuristic 3D WebGL Engine**: Three.js WebGL canvas featuring interactive glass polyhedra, floating torus physics, and ambient particle clouds.
- ⚡ **Multi-Role Workdesk**: 1-click active role switcher between Student Workspace, Teacher Studio, and Admin Control Center.
- 📺 **Next-Gen Video Classroom**: Adaptive HLS video resolution (4K, 1080p, 720p), playback speed control, student anti-piracy watermark overlay, AI Doubt Solver, timestamped notes, and quiz engine.
- 🎓 **Web3 Verifiable Certificates**: High-res certificate generator with PDF export (`jspdf`) and public QR verification scanner route.
- 🤖 **AI Study Suite**: Real-time AI Neural Tutor, Voice Assistant visualizer, Synthetic Quiz Generator, and Study Roadmap Planner.
- 🔒 **Enterprise Security Hardening**: Dual-token JWT (Access + Secure HTTP-Only Refresh), Zod input validation schemas, HTTP Security Headers (CSP, HSTS), Edge RBAC middleware, and rate limiting.
- 🚢 **Production DevOps Pipeline**: Multi-stage `Dockerfile`, `docker-compose.yml`, `nginx.conf`, and `.github/workflows/ci-cd.yml`.

---

## 🛠 Tech Stack

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS v4, Framer Motion, Three.js, React Three Fiber, Lucide Icons, Recharts, Zustand.
- **Backend APIs**: REST API `/api/v1/*` with Zod validation, JWT authentication, and Webhook signature processing.
- **Database Schema**: PostgreSQL ORM definition (`prisma/schema.prisma`) with B-tree indexing, foreign key cascade rules, and connection pooling.
- **DevOps**: Docker, NGINX Reverse Proxy, Redis 7, GitHub Actions CI/CD.

---

## 🚀 Quick Start (Local Development)

### 1. Clone Repository & Install Dependencies
```bash
git clone https://github.com/sejalpatel9875-del/CampusSync-AI.git
cd skillwave
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker Staging Stack

To run the full enterprise stack (Next.js App + PostgreSQL 16 + Redis 7 + NGINX):
```bash
docker-compose up --build
```

---

## 🧪 Automated Testing

Run the Vitest unit and validation test suite:
```bash
npx vitest run
```

---

## 📚 Documentation Index

- [Phase 1 Audit Report](docs/audit_report.md)
- [Enterprise Cloud Deployment Guide](docs/deployment_guide.md)
- [REST API Specification](docs/api_documentation.md)
- [Production Readiness Checklist](docs/production_checklist.md)
- [PostgreSQL Database Schema](prisma/schema.prisma)
