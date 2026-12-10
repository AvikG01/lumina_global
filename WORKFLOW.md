# 📘 Coursify Master System Workflows & Technical Architecture

This document serves as the master navigation index and architectural specification for the **Coursify** full-stack e-learning platform.

---

## 📂 Workflow Documentation Files

| Component | Documentation File | Scope & Technical Coverage |
| :--- | :--- | :--- |
| 🖥️ **Frontend Workflow** | [FRONTEND_WORKFLOW.md](file:///D:/PROJECT_S/Coursify/workflows/FRONTEND_WORKFLOW.md) | React 18 component tree, Material UI design system, React Router v6 matrix, dual User/Admin session state, Axios client interceptors, and Vite dev/build lifecycles. |
| 🌐 **Modernization Blueprint** | [Lumina_Global_Frontend_Modernization_Blueprint.md](file:///D:/PROJECT_S/Coursify/Lumina_Global_Frontend_Modernization_Blueprint.md) | Complete frontend presentation tier replacement to "Lumina Global — UNESCO Digital Learning Initiative", futuristic glassmorphic UI design tokens, decoupled API services, and route protection. |
| ⚙️ **Backend Workflow** | [BACKEND_WORKFLOW.md](file:///D:/PROJECT_S/Coursify/workflows/BACKEND_WORKFLOW.md) | Node.js & Express REST API, JWT authentication pipeline, role-based middlewares (`adminAuthentication`, `userAuthentication`), complete endpoint catalog, and dual header/body parameter resolution. |
| 🗄️ **Database Workflow** | [DATABASE_WORKFLOW.md](file:///D:/PROJECT_S/Coursify/workflows/DATABASE_WORKFLOW.md) | Data schemas (`admins`, `users`, `courses`), Entity Relationship (ER) diagram, 24-character hexadecimal ObjectId strategy, persistent JSON fallback engine (`data/db.json`), seed datasets, and MongoDB Atlas migration guidelines. |

---

## 🏗️ End-to-End System Topology

```mermaid
flowchart LR
    subgraph ClientTier ["Frontend Client (:5173)"]
        ReactApp["Vite + React 18 SPA"]
        MUI["Material UI Theme Layer"]
        LocalStore["localStorage (access_token, token)"]
    end

    subgraph ServerTier ["Server Engine (:3000)"]
        Express["Express 4 Application"]
        JWT["JWT Security Engine"]
        Router["Admin & User REST Router"]
    end

    subgraph DataTier ["Data Persistence Layer"]
        DBFile[("backend/data/db.json")]
        MongoCloud[("MongoDB Atlas Cloud (Optional)")]
    end

    ReactApp -->|HTTP REST with Bearer Token| Express
    Express --> JWT
    JWT --> Router
    Router --> DBFile
    Router -.-> MongoCloud
```

---

## ⚡ Quick Operational Commands

### 1. Launch Backend API Server (Port 3000)
```bash
cd D:\PROJECT_S\Coursify\backend
node server.js
```
* Status & Health: [http://localhost:3000/health](http://localhost:3000/health)

### 2. Launch Frontend Application (Port 5173)
```bash
cd D:\PROJECT_S\Coursify\course-selling-site
npm run dev
```
* Live Application: [http://localhost:5173/](http://localhost:5173/)

### 3. Build Production Frontend Bundle
```bash
cd D:\PROJECT_S\Coursify\course-selling-site
npm run build
```

---

## 🔑 Default Platform Credentials

| Persona | Username / Email | Password | Access Portal |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@coursify.com` | `password123` | [http://localhost:5173/courses](http://localhost:5173/courses) |
| **Student / User** | `user@coursify.com` | `password123` | [http://localhost:5173/user/courses](http://localhost:5173/user/courses) |
