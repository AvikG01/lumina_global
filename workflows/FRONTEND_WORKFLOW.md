# 🖥️ Coursify Frontend Architecture & Operational Workflow

This document provides a comprehensive technical specification and workflow blueprint for the **Coursify Client Tier**, detailing its component hierarchy, routing state machines, token lifecycle, user/admin personas, and API interactions.

---

## 1. High-Level Frontend Architecture

```mermaid
graph TD
    HTML["index.html<br/>(Entry HTML)"] --> Main["src/main.jsx<br/>(React Root Mount)"]
    Main --> App["src/App.jsx<br/>(BrowserRouter & Route Matrix)"]
    
    subgraph NavigationLayer ["Persistent Navigation Shell"]
        Appbar["src/components/Appbar.jsx<br/>(Role-Aware Nav, Brand, Auth Buttons, Logout)"]
    end

    subgraph PublicRoutes ["Public Discovery Gateway"]
        Landing["src/components/Landing.jsx<br/>(/ - Hero Video BG, Mission CTA)"]
        Login["src/components/Login.jsx<br/>(/login - Dual Role Switcher)"]
        Register["src/components/Register.jsx<br/>(/register - Dual Role Signup)"]
        NoPage["src/components/NoPage.jsx<br/>(* - 404 Error State)"]
    end

    subgraph AdminExperience ["Admin Course Management Sphere"]
        ShowCourses["src/components/ShowCourses.jsx<br/>(/courses - Catalog Grid, Delete Trigger)"]
        CreateCourse["src/components/CreateCourse.jsx<br/>(/createCourse - Publishing Studio)"]
        EditCourse["src/components/EditCourse.jsx<br/>(/courses/:id - Course Modification Form)"]
    end

    subgraph UserExperience ["Student E-Learning Sphere"]
        GetCourses["src/components/user/GetCourses.jsx<br/>(/user/courses - Store Catalog & Buy Action)"]
        UserCourseCard["src/components/user/Course.jsx<br/>(Individual Purchase Card & State)"]
        ShowPurchased["src/components/user/ShowCourse.jsx<br/>(/user/purchasedcourses - My Learning Vault)"]
        EachCourse["src/components/user/EachCourse.jsx<br/>(/user/courses/:id - 12-Week Interactive Syllabus)"]
    end

    subgraph InfrastructureLayer ["Client Services & Configuration"]
        Config["src/config.js<br/>(BASE_URL: http://localhost:3000)"]
        LocalStorage["Browser LocalStorage<br/>(Tokens: access_token, token)"]
        AxiosClient["Axios HTTP Client<br/>(REST API Requests with Bearer Headers)"]
    end

    App --> Appbar
    App --> Landing
    App --> Login
    App --> Register
    App --> ShowCourses
    App --> CreateCourse
    App --> EditCourse
    App --> GetCourses
    App --> ShowPurchased
    App --> EachCourse
    App --> NoPage

    GetCourses --> UserCourseCard
    
    Login -.-> LocalStorage
    Register -.-> LocalStorage
    Appbar -.-> LocalStorage
    ShowCourses -.-> AxiosClient
    CreateCourse -.-> AxiosClient
    EditCourse -.-> AxiosClient
    GetCourses -.-> AxiosClient
    UserCourseCard -.-> AxiosClient
    ShowPurchased -.-> AxiosClient
    EachCourse -.-> AxiosClient
    AxiosClient -.-> Config
```

---

## 2. Technology Stack & Dependencies

* **Library & UI Framework**: [React 18.2.0](https://react.dev/)
* **Build System**: [Vite 4.4.4](https://vitejs.dev/) with Fast Refresh
* **Component System & Design Tokens**: [Material UI (MUI) v5.14.1](https://mui.com/)
  * `@mui/material`: Core components (`AppBar`, `Card`, `Typography`, `Button`, `TextField`, `CircularProgress`, `Switch`, `Snackbar`, `Accordion`).
  * `@mui/icons-material`: Standard system iconography.
  * `@emotion/react` & `@emotion/styled`: CSS-in-JS theming engine.
* **Routing**: [React Router DOM v6.14.1](https://reactrouter.com/) (`BrowserRouter`, `Routes`, `Route`, `useNavigate`, `useParams`).
* **HTTP Client**: [Axios 1.4.0](https://axios-http.com/) for authenticated REST requests.
* **Iconography**: [FontAwesome SVG Core v6.4.0](https://fontawesome.com/) (`@fortawesome/free-solid-svg-icons`, `@fortawesome/react-fontawesome`).
* **Media Assets**: Integrated video background (`src/assets/vid.mp4`) and photography assets.

---

## 3. Client Directory Hierarchy

```
course-selling-site/
├── index.html                   # HTML entry point with viewport & font imports
├── vite.config.js               # Vite bundler configuration (Host & Port: 5173)
├── package.json                 # Dependency definitions and lifecycle scripts
└── src/
    ├── main.jsx                 # Mounts App component to DOM root (#root)
    ├── App.jsx                  # Master React Router v6 route configuration
    ├── App.css / index.css      # Core global stylesheet & layout foundations
    ├── config.js                # Centralized BASE_URL environment configuration
    ├── assets/                  # Hero video (vid.mp4) & graphics
    └── components/
        ├── Appbar.jsx           # Top sticky navigation bar with session state
        ├── Bottombar.jsx        # Footer information bar
        ├── Landing.jsx          # Cinematic hero landing view with call-to-action
        ├── Login.jsx            # Dual-persona (Student/Admin) authentication form
        ├── Register.jsx         # Dual-persona registration form
        ├── ShowCourses.jsx      # Admin dashboard course management grid
        ├── CreateCourse.jsx     # Admin form to author and publish new courses
        ├── EditCourse.jsx       # Admin course editor with live preview card
        ├── NoPage.jsx           # 404 Route Not Found page
        ├── style/
        │   └── style.css        # Responsive card and grid CSS rules
        └── user/
            ├── GetCourses.jsx   # Public course catalog for students
            ├── Course.jsx       # Course card with "Buy Now" / "Go to Courses" state
            ├── ShowCourse.jsx   # Student dashboard for enrolled/purchased courses
            └── EachCourse.jsx   # 12-Week interactive syllabus curriculum player
```

---

## 4. Route Matrix & Component Specifications

| Route Path | Component File | Auth Persona | Primary Capabilities & API Calls |
| :--- | :--- | :--- | :--- |
| `/` | [`Landing.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/Landing.jsx) | Public | Cinematic hero video showcase, platform value proposition, and instant enrollment navigation CTA. |
| `/login` | [`Login.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/Login.jsx) | Public | Toggle switch between **User** and **Admin**. Authenticates via `POST ${BASE_URL}/users/login` or `POST ${BASE_URL}/admin/login`. Persists JWT token to `localStorage`. |
| `/register` | [`Register.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/Register.jsx) | Public | Toggle between **User** and **Admin**. Dispatches `POST ${BASE_URL}/users/signup` or `POST ${BASE_URL}/admin/signup`. Provides auto-dismissing `Snackbar` feedback. |
| `/courses` | [`ShowCourses.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/ShowCourses.jsx) | Admin | Admin course management dashboard. Fetches course catalog via `GET ${BASE_URL}/admin/courses` with Bearer token. Triggers `DELETE ${BASE_URL}/admin/courses/:id`. |
| `/createCourse` | [`CreateCourse.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/CreateCourse.jsx) | Admin | Course authoring studio. Validates Title, Description, Price, Image Link, and Published status. Submits payload via `POST ${BASE_URL}/admin/courses`. |
| `/courses/:id` | [`EditCourse.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/EditCourse.jsx) | Admin | Real-time course update studio with live preview card. Retrieves course data via `GET ${BASE_URL}/admin/courses/:id` and writes updates with `PUT ${BASE_URL}/admin/courses/:id`. |
| `/user/courses` | [`GetCourses.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/user/GetCourses.jsx) | User / Student | Learner marketplace. Queries available courses and user purchase state via `GET ${BASE_URL}/users/courses`. Injects dynamic purchase status flags. |
| `/user/courses/:id` | [`EachCourse.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/user/EachCourse.jsx) | User / Student | Enrolled course learning environment. Pulls course meta via `GET ${BASE_URL}/users/courses/:id`. Renders an interactive 12-week accordion curriculum. |
| `/user/purchasedcourses` | [`ShowCourse.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/user/ShowCourse.jsx) | User / Student | Student personal vault. Retrieves owned courses via `GET ${BASE_URL}/users/purchasedCourses`. Displays enrolled course grid with direct "Learn" links. |
| `*` | [`NoPage.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/NoPage.jsx) | Public | Catch-all 404 handler for invalid routes with recovery button. |

---

## 5. Client State & Token Storage Strategy

The frontend implements a dual-persona authentication strategy utilizing browser `localStorage`:

```mermaid
flowchart LR
    subgraph StorageScheme ["Browser LocalStorage Key Protocol"]
        subgraph AdminKeys ["Admin Authentication"]
            AT["access_token<br/>(JWT Bearer String)"]
            AU["username<br/>(Admin Email / Display Name)"]
        end
        subgraph UserKeys ["Student / User Authentication"]
            UT["token<br/>(JWT Bearer String)"]
            UU["user<br/>(User Email String)"]
        end
    end

    LoginAction["Login / Signup Form"] -->|Admin Persona| AdminKeys
    LoginAction -->|User Persona| UserKeys
    LogoutAction["Appbar Logout Button"] -->|Flushes All| StorageScheme
```

* **Authorization Headers**:
  * Admin requests attach: `Authorization: Bearer ${JSON.parse(localStorage.getItem('access_token'))}`.
  * Student requests attach: `Authorization: Bearer ${JSON.parse(localStorage.getItem('token'))}`.
* **Unified Logout**:
  * [`Appbar.jsx`](file:///D:/PROJECT_S/Coursify/course-selling-site/src/components/Appbar.jsx) flushes both `access_token`, `username`, `token`, and `user` keys simultaneously upon user sign-out to prevent credential collisions.

---

## 6. End-to-End User Interaction Workflows

### 6.1 Administrator Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Admin as Administrator
    participant UI as React Admin Client
    participant Store as Browser LocalStorage
    participant API as Backend Server (:3000)

    Admin->>UI: Navigate to /login (Toggle to Admin)
    UI->>API: POST /admin/login (Header: username, password)
    API-->>UI: 200 OK {token: "JWT..."}
    UI->>Store: setItem('access_token', token), setItem('username', email)
    UI->>UI: navigate('/courses')
    UI->>API: GET /admin/courses (Auth: Bearer token)
    API-->>UI: 200 OK {courses: [...]}
    UI-->>Admin: Render Admin Course Grid (Edit/Remove buttons)

    Admin->>UI: Click "Add Course" -> Fill form -> Submit
    UI->>API: POST /admin/courses (Auth: Bearer, Body: Course Data)
    API-->>UI: 201 Created {courseId: "..."}
    UI->>UI: navigate('/courses') with refreshed list
```

### 6.2 Student Enrollment & Learning Workflow

```mermaid
sequenceDiagram
    autonumber
    actor Student as Student Learner
    participant UI as React Client
    participant Store as Browser LocalStorage
    participant API as Backend Server (:3000)

    Student->>UI: Register at /register or Login at /login (User Mode)
    UI->>API: POST /users/login (Header: username, password)
    API-->>UI: 200 OK {token: "JWT..."}
    UI->>Store: setItem('token', token), setItem('user', email)
    UI->>UI: navigate('/user/courses')
    UI->>API: GET /users/courses (Auth: Bearer token)
    API-->>UI: 200 OK {courses: [...], purchasedCourses: [id1, id2]}
    UI-->>Student: Display Course Marketplace with "Buy Now" or "Go to Courses"

    Student->>UI: Click "Buy Now" on Course Card
    UI->>API: POST /users/courses/:courseId (Auth: Bearer)
    API-->>UI: 200 OK {message: "Course purchased successfully"}
    UI->>UI: Update card status to "Go to Courses" & show success Snackbar
    Student->>UI: Click "Go to Courses" or navigate to /user/purchasedcourses
    UI->>API: GET /users/purchasedCourses (Auth: Bearer)
    API-->>UI: 200 OK {purchasedCourses: [Full Course Objects]}
    UI-->>Student: Display owned courses with "Learn" access
    Student->>UI: Click "Learn" -> Opens /user/courses/:id
    UI->>API: GET /users/courses/:id (Auth: Bearer)
    API-->>UI: 200 OK {Course Detail Object}
    UI-->>Student: Render 12-Week Interactive Syllabus Accordion
```
