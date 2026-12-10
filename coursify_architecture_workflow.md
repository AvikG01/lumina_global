# 🎓 Coursify Technical Architecture & End-to-End Workflow

This document provides a comprehensive, production-grade architectural and workflow specification for the **Coursify E-Learning Platform**, covering the **Frontend Tier (React 18 & Material UI)**, the **Backend Tier (Node.js & Express REST Engine)**, and the **Database Tier (Mongoose ODM & Resilient Persistent JSON Storage)**.

---

## 1. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientTier ["Client Tier (React 18 + Vite - Port 5173)"]
        subgraph WebClient ["Coursify Client Application"]
            WebUI["React 18 Component Tree<br/>(Appbar, Landing, Login, Register)"]
            AdminUI["Admin Management Space<br/>(ShowCourses, CreateCourse, EditCourse)"]
            UserUI["Student Learning Space<br/>(GetCourses, CourseCard, EachCourse, ShowCourse)"]
            LocalStorage["Browser LocalStorage<br/>(access_token, token, username, user)"]
            AxiosClient["Axios HTTP Client<br/>(Bearer Token Injection & Centralized BASE_URL)"]
        end
    end

    subgraph ServerTier ["Server Tier (Node.js + Express 4 - Port 3000)"]
        CORS["CORS Middleware<br/>(Cross-Origin Resource Sharing Enabled)"]
        BodyParser["express.json() Body Parser"]
        
        subgraph SecurityChain ["Authentication & Security Middleware"]
            AdminAuthFilter["adminAuthentication<br/>(JWT Signature & Role Check)"]
            UserAuthFilter["userAuthentication<br/>(JWT Signature & User Check)"]
        end

        subgraph Controllers ["REST Route Controllers"]
            AdminAuthCtrl["/admin/signup, /admin/login<br/>(Admin Credential Issuance)"]
            AdminCourseCtrl["/admin/courses (CRUD)<br/>(Catalog management, editing, deletion)"]
            UserAuthCtrl["/users/signup, /users/login<br/>(Student Credential Issuance)"]
            UserCourseCtrl["/users/courses, /users/purchasedCourses<br/>(Catalog, purchasing, curriculum access)"]
            HealthCtrl["/health, /<br/>(Liveness and system metadata)"]
        end
    end

    subgraph DataTier ["Data Persistence Tier"]
        DBEngine["Resilient Storage Engine<br/>(backend/data/db.json)"]
        MongoAtlas[("MongoDB Atlas Cloud / Local Database<br/>(course-selling-site DB)")]
    end

    WebUI --> LocalStorage
    AdminUI --> AxiosClient
    UserUI --> AxiosClient
    LocalStorage --> AxiosClient
    AxiosClient -->|HTTP REST with Bearer Token| CORS

    CORS --> BodyParser
    BodyParser --> AdminAuthCtrl
    BodyParser --> UserAuthCtrl
    BodyParser --> HealthCtrl
    BodyParser --> AdminAuthFilter --> AdminCourseCtrl
    BodyParser --> UserAuthFilter --> UserCourseCtrl

    AdminAuthCtrl --> DBEngine
    UserAuthCtrl --> DBEngine
    AdminCourseCtrl --> DBEngine
    UserCourseCtrl --> DBEngine
    DBEngine -.-> MongoAtlas
```

---

## 2. Tier Breakdown & Core Responsibilities

### 2.1 Frontend Tier (`course-selling-site/`) — Port 5173
* **Framework**: React 18.2.0, Vite 4.4.4, Material UI v5.14.1.
* **Routing**: React Router DOM v6.14.1 (`BrowserRouter`, `Routes`, `Route`, `useNavigate`, `useParams`).
* **Client Architecture**:
  * **Axios HTTP Client**: Centralized in [`src/config.js`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/config.js) pointing to `BASE_URL` (`http://localhost:3000`).
  * **Dual-Persona Authentication**: Supports switching between Student and Admin directly on the `/login` and `/register` views.
  * **Interactive Curriculum Player**: 12-week accordion-based curriculum player in [`EachCourse.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/user/EachCourse.jsx).

### 2.2 Backend Tier (`backend/`) — Port 3000
* **Framework**: Node.js v20 LTS, Express 4.19.2.
* **Security & Token Management**:
  * HMAC-SHA256 signing with secret key (`JWT_SECRET`).
  * 7-day token expiration lifecycle.
  * Role separation between `admin` and `user`.
  * Flexible dual-mode parameter resolution (`req.headers` or `req.body`) ensuring 100% backward compatibility.

### 2.3 Database Tier (`backend/data/db.json`)
* **Persistence Engine**: Atomic JSON file store with zero-downtime local execution.
* **Schema Standards**: Full Mongoose ODM compatibility matching MongoDB collections:
  * `admins`: Administrative accounts.
  * `users`: Student accounts with embedded `purchasedCourses` array.
  * `courses`: Course catalog items with prices, descriptions, and banner images.

---

## 3. Entity Relationship (ER) Model

```mermaid
erDiagram
    ADMIN {
        string _id PK "24-char Hex ObjectId"
        string username UK "Unique Email/Username"
        string password "Stored credential"
    }

    USER {
        string _id PK "24-char Hex ObjectId"
        string username UK "Unique Email/Username"
        string password "Stored credential"
        array purchasedCourses "Array of Course _id strings"
    }

    COURSE {
        string _id PK "24-char Hex ObjectId"
        string title "Course title"
        string description "Course description"
        string price "Course price in INR"
        string imageLink "Banner image URL"
        boolean published "Visibility status"
    }

    USER ||--o{ COURSE : "purchases / enrolls in"
```

---

## 4. End-to-End Operational Sequences

### 4.1 Admin Course Creation & Update Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as React UI (:5173)
    participant API as Express API (:3000)
    participant DB as Persistence Engine (db.json)

    Admin->>UI: Sign in at /login as Admin
    UI->>API: POST /admin/login (Credentials)
    API-->>UI: 200 OK {token: "JWT..."}
    UI->>UI: Store access_token in localStorage
    Admin->>UI: Navigate to /createCourse -> Fill form -> Submit
    UI->>API: POST /admin/courses (Bearer Token, Course Data)
    API->>DB: Insert new course with 24-char hex _id
    DB-->>API: Course Record Saved
    API-->>UI: 201 Created {message: "Course created successfully", courseId: "..."}
    UI-->>Admin: Show success message & navigate to /courses
```

### 4.2 Student Course Purchase & Learning Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student Learner
    participant UI as React UI (:5173)
    participant API as Express API (:3000)
    participant DB as Persistence Engine (db.json)

    Student->>UI: Sign in at /login as User
    UI->>API: POST /users/login (Credentials)
    API-->>UI: 200 OK {token: "JWT..."}
    UI->>UI: Store token in localStorage
    UI->>API: GET /users/courses (Bearer Token)
    API->>DB: Query courses & user.purchasedCourses
    DB-->>API: Course List & Purchased IDs
    API-->>UI: 200 OK {courses: [...], purchasedCourses: [id1, ...]}
    UI-->>Student: Display catalog with "Buy Now" or "Go to Courses" button

    Student->>UI: Click "Buy Now" on Course Card
    UI->>API: POST /users/courses/:courseId (Bearer Token)
    API->>DB: Append courseId to user.purchasedCourses array
    DB-->>API: User Updated
    API-->>UI: 200 OK {message: "Course purchased successfully"}
    UI-->>Student: Update button to "Go to Courses"

    Student->>UI: Click "Go to Courses" -> Navigate to /user/courses/:id
    UI->>API: GET /users/courses/:id (Bearer Token)
    API->>DB: Find course by _id
    DB-->>API: Course Metadata
    API-->>UI: 200 OK {Course Detail}
    UI-->>Student: Render 12-Week Interactive Syllabus Accordion
```

---

## 5. Documentation File Index

* 🖥️ **Frontend Deep-Dive**: [`workflows/FRONTEND_WORKFLOW.md`](file:///D:/PROJECT_S/Coursify/workflows/FRONTEND_WORKFLOW.md)
* ⚙️ **Backend Deep-Dive**: [`workflows/BACKEND_WORKFLOW.md`](file:///D:/PROJECT_S/Coursify/workflows/BACKEND_WORKFLOW.md)
* 🗄️ **Database Deep-Dive**: [`workflows/DATABASE_WORKFLOW.md`](file:///D:/PROJECT_S/Coursify/workflows/DATABASE_WORKFLOW.md)
* 📘 **Master Index**: [`WORKFLOW.md`](file:///D:/PROJECT_S/Coursify/WORKFLOW.md)
