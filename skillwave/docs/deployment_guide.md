# Enterprise Cloud Deployment Guide - SkillWave

This guide outlines step-by-step production deployment for SkillWave across **Vercel** (Frontend), **Railway / Render** (Backend & Containers), **Cloudflare R2** (Video & Asset CDN), and **Managed PostgreSQL / Redis**.

---

## 🏗 System Architecture Diagram

```
                       [ Cloudflare CDN & DNS ]
                                 │
           ┌─────────────────────┴─────────────────────┐
           ▼                                           ▼
 [ Vercel Frontend Next.js ]               [ Railway Backend Container ]
 (3D Canvas, UI, SSG/SSR)                  (API Routes, Docker Runner)
           │                                           │
           ├──────────────────┬────────────────────────┤
           ▼                  ▼                        ▼
 [ PostgreSQL DB ]      [ Redis Cache ]     [ Cloudflare R2 / S3 Storage ]
 (Managed DB Node)      (Session & LRU)     (HLS Stream Assets & PDFs)
```

---

## 🚀 1. Database Deployment (Managed PostgreSQL)

1. Provision a PostgreSQL 16 database on **Railway**, **Supabase**, or **AWS RDS**.
2. Copy the connection string:
   `DATABASE_URL="postgresql://user:password@host:5432/skillwave_prod?sslmode=require"`
3. Execute migrations from local directory:
   ```bash
   npx prisma db push
   ```

---

## ⚡ 2. Redis Caching Cluster

1. Provision a Redis 7 instance on **Upstash** or **Railway**.
2. Export the connection URI:
   `REDIS_URL="redis://default:password@redis-node.railway.app:6379"`

---

## 📦 3. Cloudflare R2 Video & Asset Storage

1. Navigate to **Cloudflare Dashboard** -> **R2 Object Storage**.
2. Create bucket `skillwave-video-assets`.
3. Generate S3 API tokens (`S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`).
4. Bind custom domain `media.skillwave.ai` for low-latency HLS video delivery.

---

## 🚢 4. Container Deployment on Railway / Docker

1. Push code to GitHub repository.
2. Connect repository to Railway or Render.
3. Select Dockerfile deployment root.
4. Attach environment variables from `.env.example`.
5. Deploy container stack.

---

## 🌐 5. Frontend Deployment on Vercel

1. Import GitHub repository into **Vercel**.
2. Set Framework Preset to **Next.js**.
3. Add Environment Variables (`DATABASE_URL`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL`).
4. Deploy to Production.
