# ⚙️ Coursify Backend Architecture & REST API Workflow Specification

This document provides a comprehensive technical specification and workflow blueprint for the **Coursify Server Tier**, detailing its Express architecture, authentication pipelines, request lifecycles, and complete REST API contract specifications.

---

## 1. High-Level Backend Architecture

```mermaid
flowchart TD
    Client["Client Layer<br/>(React Web App :5173 / Mobile / API Testers)"] -->|HTTP REST Requests| App["Express 4 Application Layer<br/>(backend/server.js - Port 3000)"]
    
    subgraph Middlewares ["Inbound Processing & Security Middleware"]
        CORS["CORS Middleware<br/>(Cross-Origin Resource Sharing Enabled)"]
        BodyParser["express.json()<br/>(JSON Request Body Parser)"]
        AdminAuth["adminAuthentication Middleware<br/>(JWT Signature & Role Verification)"]
        UserAuth["userAuthentication Middleware<br/>(JWT Signature & User Verification)"]
    end

    subgraph Controllers ["Endpoint Route Controllers"]
        subgraph AdminEndpoints ["Admin Domain (/admin)"]
            AdminSignup["POST /admin/signup<br/>(Admin Registration)"]
            AdminLogin["POST /admin/login<br/>(Admin Authentication & Token Issuance)"]
            AdminCreateCourse["POST /admin/courses<br/>(Course Authoring & Publishing)"]
            AdminListCourses["GET /admin/courses<br/>(Full Course Inventory)"]
            AdminGetCourse["GET /admin/courses/:id<br/>(Single Course Detail)"]
            AdminUpdateCourse["PUT /admin/courses/:id<br/>(Course Modification)"]
            AdminDeleteCourse["DELETE /admin/courses/:id<br/>(Course Removal)"]
        end

        subgraph UserEndpoints ["Student / User Domain (/users)"]
            UserSignup["POST /users/signup<br/>(Student Registration)"]
            UserLogin["POST /users/login<br/>(Student Authentication & Token Issuance)"]
            UserListCourses["GET /users/courses<br/>(Catalog & Enrolled Status)"]
            UserBuyCourse["POST /users/courses/:courseId<br/>(Course Purchase Transaction)"]
            UserGetCourse["GET /users/courses/:courseId<br/>(Curriculum Access)"]
            UserPurchased["GET /users/purchasedCourses<br/>(Enrolled Courses Collection)"]
        end

        subgraph SystemEndpoints ["System & Health (/health, /)"]
            HealthCheck["GET /health & GET /<br/>(Uptime & Service Status)"]
        end
    end

    subgraph DataStorage ["Data Persistence Layer"]
        DBStore["Persistent File Storage Engine<br/>(backend/data/db.json)"]
        MongoCompat["Mongoose / MongoDB Schema Model<br/>(Optional MongoDB Atlas Connector)"]
    end

    App --> CORS --> BodyParser
    BodyParser --> AdminEndpoints
    BodyParser --> UserEndpoints
    BodyParser --> SystemEndpoints

    AdminCreateCourse -.-> AdminAuth
    AdminListCourses -.-> AdminAuth
    AdminGetCourse -.-> AdminAuth
    AdminUpdateCourse -.-> AdminAuth
    AdminDeleteCourse -.-> AdminAuth

    UserListCourses -.-> UserAuth
    UserBuyCourse -.-> UserAuth
    UserGetCourse -.-> UserAuth
    UserPurchased -.-> UserAuth

    AdminEndpoints --> DBStore
    UserEndpoints --> DBStore
    DBStore -.-> MongoCompat
```

---

## 2. Technology Stack & Key Dependencies

* **Runtime**: [Node.js (v20+ LTS)](https://nodejs.org/)
* **HTTP Framework**: [Express 4.19.2](https://expressjs.com/)
* **Authentication**: [JSON Web Token (jsonwebtoken v9.0.2)](https://github.com/auth0/node-jsonwebtoken) with HMAC-SHA256 signature verification.
* **Security & Routing**:
  * [CORS 2.8.5](https://expressjs.com/en/resources/middleware/cors.html) for cross-origin client interaction.
  * Stateless Bearer token extraction and validation middleware.
* **Persistence & Schema Validation**:
  * Persistent JSON database engine ([`backend/data/db.json`](file:///D:/PROJECT_S/Coursify/backend/data/db.json)) guaranteeing zero-downtime local execution.
  * Mongoose 8.3 ODM compatibility layer ready for MongoDB connectivity.
* **Configuration Management**: [dotenv 16.4.5](https://github.com/motdotla/dotenv) for environment isolation.

---

## 3. Authentication & Authorization Middleware Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Client as HTTP Client
    participant MW as Authentication Middleware
    participant JWT as jsonwebtoken Library
    participant Endpoint as Protected Route Handler

    Client->>MW: Request with Header: Authorization: Bearer <TOKEN>
    alt Authorization Header Missing
        MW-->>Client: 403 Forbidden {message: "Token not found"}
    else Header Present
        MW->>MW: Extract token string (handles 'Bearer <token>' or raw token)
        MW->>JWT: jwt.verify(token, secretKey)
        alt Signature Invalid or Expired
            JWT-->>MW: Verification Error
            MW-->>Client: 403 Forbidden {message: "Invalid token"}
        else Valid Signature & Payload
            JWT-->>MW: Decoded Token Payload ({username, role, iat, exp})
            MW->>MW: Attach req.admin = decoded / req.user = decoded
            MW->>Endpoint: next() -> Invoke Controller
            Endpoint-->>Client: 200/201 Success Response
        end
    end
```

### Compatibility Enhancement (Dual Header & Body Credential Parsing)
To support both legacy client implementations (passing `username`/`password` in HTTP request headers) and modern REST standards (passing JSON in `req.body`), the authentication controllers implement fallback credential resolution:
```javascript
const username = req.headers.username || req.body.username;
const password = req.headers.password || req.body.password;
```

---

## 4. Complete REST API Endpoint Specification

### 4.1 System & Health Endpoints

| Method | Endpoint | Access Level | Description | Response Schema |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Service identity and API root status | `200 OK`: `{ status: 'ok', service: 'Coursify Backend API', version: '1.0.0' }` |
| `GET` | `/health` | Public | Liveness probe and timestamp verification | `200 OK`: `{ status: 'ok', time: 'ISO-8601' }` |

---

### 4.2 Administrator Endpoints (`/admin`)

#### 1. Admin Registration (`POST /admin/signup`)
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "username": "admin@coursify.com",
    "password": "password123"
  }
  ```
* **Success Response** (`200 OK`):
  ```json
  {
    "message": "admin created successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
* **Error Response** (`403 Forbidden`):
  ```json
  {
    "message": "Admin already exists"
  }
  ```

#### 2. Admin Authentication (`POST /admin/login`)
* **Credentials**: Passed via headers or request body (`username`, `password`).
* **Success Response** (`200 OK`):
  ```json
  {
    "message": "Logged in successfully",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
* **Error Response** (`403 Forbidden`):
  ```json
  {
    "message": "Invalid credentials"
  }
  ```

#### 3. Course Authoring & Publishing (`POST /admin/courses`)
* **Headers**: `Authorization: Bearer <token>`, `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "title": "Machine Learning Fundamentals",
    "description": "Comprehensive course covering supervised and unsupervised learning algorithms.",
    "price": "4999",
    "imageLink": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "published": true
  }
  ```
* **Success Response** (`201 Created`):
  ```json
  {
    "message": "Course created successfully",
    "courseId": "660c1d5f8a9e2b0012345678"
  }
  ```

#### 4. Fetch All Admin Courses (`GET /admin/courses`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`):
  ```json
  {
    "courses": [
      {
        "_id": "660c1d5f8a9e2b0012345678",
        "title": "Full Stack MERN Development Bootcamp",
        "description": "Master MongoDB, Express, React, and Node.js.",
        "price": "4999",
        "imageLink": "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
        "published": true
      }
    ]
  }
  ```

#### 5. Fetch Single Course (`GET /admin/courses/:id`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`): Single course JSON object.

#### 6. Update Course (`PUT /admin/courses/:id`)
* **Headers**: `Authorization: Bearer <token>`, `Content-Type: application/json`
* **Success Response** (`200 OK`):
  ```json
  {
    "message": "Course updated successfully",
    "course": { /* Updated Course Object */ }
  }
  ```

#### 7. Delete Course (`DELETE /admin/courses/:id`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`):
  ```json
  {
    "message": "Course deleted successfully"
  }
  ```

---

### 4.3 Learner / Student Endpoints (`/users`)

#### 1. User Registration (`POST /users/signup`)
* **Request Body**: `{ "username": "student@coursify.com", "password": "password123" }`
* **Success Response** (`200 OK`): `{ "message": "User created successfully", "token": "..." }`
* **Error Response** (`403 Forbidden`): `{ "message": "User already exists" }`

#### 2. User Authentication (`POST /users/login`)
* **Credentials**: Passed via headers or body (`username`, `password`).
* **Success Response** (`200 OK`): `{ "message": "Logged in successfully", "token": "..." }`
* **Error Response** (`403 Forbidden`): `{ "message": "Invalid credentials" }`

#### 3. Course Store Catalog & Purchase State (`GET /users/courses`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`):
  ```json
  {
    "courses": [
      {
        "_id": "660c1d5f8a9e2b0012345678",
        "title": "Full Stack MERN Development Bootcamp",
        "description": "Master MongoDB, Express, React, and Node.js.",
        "price": "4999",
        "imageLink": "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
        "published": true
      }
    ],
    "purchasedCourses": ["660c1d5f8a9e2b0012345678"]
  }
  ```

#### 4. Purchase Course (`POST /users/courses/:courseId`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`):
  ```json
  {
    "message": "Course purchased successfully",
    "courseId": "660c1d5f8a9e2b0012345678"
  }
  ```
* **Conflict / Duplicate Error** (`400 Bad Request`):
  ```json
  {
    "message": "Course is already Purchased"
  }
  ```

#### 5. Get Enrolled Course Detail (`GET /users/courses/:courseId`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`): Full course detail object including title, description, and preview image.

#### 6. Get Purchased Courses Vault (`GET /users/purchasedCourses`)
* **Headers**: `Authorization: Bearer <token>`
* **Success Response** (`200 OK`):
  ```json
  {
    "purchasedCourses": [
      {
        "_id": "660c1d5f8a9e2b0012345678",
        "title": "Full Stack MERN Development Bootcamp",
        "description": "Master MongoDB, Express, React, and Node.js.",
        "price": "4999",
        "imageLink": "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
        "published": true
      }
    ]
  }
  ```

---

## 5. Operational Commands & Environment Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start production server (Port 3000)
node server.js

# Start development mode with hot-reloading (Node 18+)
node --watch server.js
```

### Environment Variables (`.env`)
```env
PORT=3000
JWT_SECRET=coursify-super-secret-key-2024
MONGODB_URI=mongodb://localhost:27017/course-selling-site
```
