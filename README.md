# 🌐 Lumina Global — UNESCO Digital Learning Initiative

An international digital learning and fellowship platform engineered to advance **United Nations Sustainable Development Goal 4 (SDG-4)**. Built with React 18, Vite, Material UI, Tailwind CSS, Node.js, Express, and resilient data persistence.

---

## 🏗️ Project Architecture

- **`course-selling-site/`**: React 18 frontend with Vite, Tailwind CSS, Lucide Icons, and Material UI v5.
- **`backend/`**: Node.js & Express REST API with JWT-based role authentication (Admin/Student) and persistent storage.
- **`workflows/`**: Technical workflow documentation for frontend, backend, database, and modernization blueprints.

---

## ⚡ Quick Start

### 1. Backend Server (Port 3000)
```bash
cd backend
npm install
node server.js
```
API runs on `http://localhost:3000` (Health check at `/health`).

### 2. Frontend Client (Port 5173)
```bash
cd course-selling-site
npm install
npm run dev
```
Client runs on `http://localhost:5173`.

---

## 📖 Documentation
Detailed technical blueprints and workflows can be found in [`workflows/`](./workflows/) and [`WORKFLOW.md`](./WORKFLOW.md).
