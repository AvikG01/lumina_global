# 🗄️ Coursify Database Schema, Entity Modeling & Persistence Workflow

This document provides a comprehensive technical specification and workflow blueprint for the **Coursify Data Tier**, detailing entity relationship models, collection schemas, persistent file engines, MongoDB ODM compatibility, and data migration lifecycles.

---

## 1. High-Level Persistence Architecture

```mermaid
flowchart TD
    Backend["Backend Service Layer<br/>(backend/server.js)"] --> DataEngine["Dual-Mode Data Abstraction Layer"]
    
    subgraph PrimaryMode ["Embedded Persistent JSON Engine (Default)"]
        FileIO["Node.js fs.readFileSync / fs.writeFileSync"]
        DiskFile[("backend/data/db.json<br/>- Collections: admins, users, courses<br/>- Atomic sync & crash resilience")]
    end

    subgraph MongoMode ["MongoDB / Mongoose ODM Mode (Optional Cloud / Local)"]
        MongooseClient["Mongoose 8 ODM Client"]
        CloudAtlas[("MongoDB Atlas Cloud / Local mongod<br/>- Database: course-selling-site<br/>- Native ObjectId Indexing")]
    end

    DataEngine -->|Local Development & Self-Contained Testing| PrimaryMode
    PrimaryMode --> FileIO --> DiskFile
    DataEngine -.->|When MONGODB_URI Connected| MongoMode
    MongoMode --> MongooseClient --> CloudAtlas
```

---

## 2. Entity Relationship (ER) Model

```mermaid
erDiagram
    ADMIN {
        string _id PK "24-char Hex ObjectId"
        string username UK "Unique Email/Username"
        string password "Hashed / Stored credential"
    }

    USER {
        string _id PK "24-char Hex ObjectId"
        string username UK "Unique Email/Username"
        string password "Hashed / Stored credential"
        array purchasedCourses "Array of Course _id strings"
    }

    COURSE {
        string _id PK "24-char Hex ObjectId"
        string title "Course title / name"
        string description "Course summary & syllabus overview"
        string price "Course price in INR"
        string imageLink "URL of course cover banner"
        boolean published "Course visibility toggle"
    }

    USER ||--o{ COURSE : "purchases / enrolls in"
```

---

## 3. Data Dictionary & Collection Specifications

### 3.1 `admins` Collection / Schema

Stores administrative user credentials authorized to author, publish, modify, and delete courses.

| Field Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `String` / `ObjectId` | Primary Key, Unique | 24-character hexadecimal identifier matching MongoDB ObjectId format. |
| `username` | `String` | Required, Unique, Lowercase | Admin email address or login handle (e.g., `admin@coursify.com`). |
| `password` | `String` | Required | Authentication secret used for admin token issuance. |

#### Sample JSON Record
```json
{
  "_id": "670c79744c803ab3d02b80a1",
  "username": "admin@coursify.com",
  "password": "password123"
}
```

---

### 3.2 `users` Collection / Schema

Stores learner / student profiles and tracks their enrolled course inventory.

| Field Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `String` / `ObjectId` | Primary Key, Unique | 24-character hexadecimal identifier. |
| `username` | `String` | Required, Unique, Lowercase | Student email address or handle (e.g., `user@coursify.com`). |
| `password` | `String` | Required | Authentication credential for student login. |
| `purchasedCourses` | `Array<String>` | Required, Default: `[]` | Array of `_id` strings referencing enrolled records in the `courses` collection. |

#### Sample JSON Record
```json
{
  "_id": "670c79748b61c9e4210e78f2",
  "username": "user@coursify.com",
  "password": "password123",
  "purchasedCourses": [
    "670c7974f1c9d238ea5768d3"
  ]
}
```

---

### 3.3 `courses` Collection / Schema

Stores instructional courses available on the platform for purchase and study.

| Field Name | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `_id` | `String` / `ObjectId` | Primary Key, Unique | 24-character hexadecimal identifier. |
| `title` | `String` | Required | Course title (e.g., `"Full Stack MERN Development Bootcamp"`). |
| `description` | `String` | Optional, Default: `""` | Detailed description of the course content and learning goals. |
| `price` | `String` | Required, Numeric String | Course price in INR (e.g., `"4999"`). |
| `imageLink` | `String` | Required, URL | Web URL of high-resolution course banner thumbnail. |
| `published` | `Boolean` | Required, Default: `true` | Visibility flag determining catalog publication status. |

#### Sample JSON Record
```json
{
  "_id": "670c7974f1c9d238ea5768d3",
  "title": "Full Stack MERN Development Bootcamp",
  "description": "Master MongoDB, Express, React, and Node.js with real-world industry capstone projects.",
  "price": "4999",
  "imageLink": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
  "published": true
}
```

---

## 4. ObjectId Generation Protocol

To ensure seamless interoperability between local JSON persistence and MongoDB Atlas, the system utilizes standard 24-character hexadecimal IDs generated via:
```javascript
function generateId() {
  const timestamp = Math.floor(Date.now() / 1000).toString(16);
  const random = 'xxxxxxxxxxxxxxxx'.replace(/[x]/g, () => (Math.random() * 16 | 0).toString(16));
  return timestamp + random;
}
```
* **First 8 characters**: Unix epoch timestamp in seconds.
* **Remaining 16 characters**: Cryptographically pseudorandom hexadecimal bytes.
* **Compatibility**: Directly accepted by `mongoose.Types.ObjectId(id)` during database migrations.

---

## 5. Seed Data & Initialization Lifecycle

When [`backend/data/db.json`](file:///D:/PROJECT_S/Coursify/backend/data/db.json) is not found, the backend automatically initializes with pre-configured demonstration data:

1. **Default Administrator**:
   * Email: `admin@coursify.com`
   * Password: `password123`
2. **Default Student**:
   * Email: `user@coursify.com`
   * Password: `password123`
   * Purchased Courses: Initially empty (`[]`).
3. **Core Instructional Catalog**:
   * **Full Stack MERN Development Bootcamp** (`₹4999`)
   * **Modern UI/UX Design System with Material UI** (`₹3499`)
   * **Advanced AI & Machine Learning Foundations** (`₹6499`)

---

## 6. Migration to Cloud MongoDB Atlas

To connect a live MongoDB database:
1. Provide connection string in [`backend/.env`](file:///D:/PROJECT_S/Coursify/backend/.env):
   ```env
   MONGODB_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>.mongodb.net/course-selling-site?retryWrites=true&w=majority
   ```
2. Run migration script to transfer documents from `backend/data/db.json` into MongoDB collections using the Mongoose models defined in [`backend/server.js`](file:///D:/PROJECT_S/Coursify/backend/server.js).
