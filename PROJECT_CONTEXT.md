# DB Lab 8: Justice League Pakistan - Heroes Unite
**Project Context Document**

---

## 1. Project Overview

**Name:** Justice League Pakistan: Heroes Unite  
**Type:** Full-stack web application (React Frontend + Node.js/Express Backend + SQL Server Database)  
**Purpose:** A hero authentication and management system where users can sign up, sign in, and view their alliance information, superpowers, and teams.  
**Location:** `c:\Users\MSi\DB Lab 8\`

---

## 2. Technology Stack

### Frontend
- **Framework:** React 19.2.4 with React Router DOM 7.13.2
- **Build Tool:** Vite 8.0.1
- **Language:** JavaScript (JSX)
- **Styling:** CSS
- **Package Manager:** npm

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js 5.2.1
- **CORS:** Enabled via cors 2.8.6
- **Language:** JavaScript (CommonJS)
- **Package Manager:** npm

### Database
- **Type:** SQL Server (based on l242501.sql schema)
- **Connection:** Not yet implemented in backend

---

## 3. Project Structure

```
c:\Users\MSi\DB Lab 8\
├── frontend/                          # React application
│   ├── src/
│   │   ├── App.jsx                   # Main app, routes, API_BASE config
│   │   ├── App.css
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── components/
│   │       └── Pages/
│   │           ├── homepage.jsx      # Protected route, displays hero data
│   │           ├── login.jsx         # Sign in form
│   │           └── signup.jsx        # Sign up form
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── README.md
│   └── index.html
│
├── backend/                           # Express server
│   ├── src/
│   │   ├── server.js                 # Main entry point, routes setup
│   │   ├── sample.routes.js          # API routes (currently only /sample)
│   │   └── sample.controller.js      # Route handlers (only sampleStatus)
│   └── package.json
│
├── l242501.sql                        # SQL schema and sample data
├── lab8_requirements.txt              # Lab manual with requirements
└── _docx_extract/                     # Extracted Word doc content
```

---

## 4. Frontend Architecture

### Current State: ✅ Partially Implemented

#### API Configuration
- **File:** [frontend/src/App.jsx](frontend/src/App.jsx#L8)
- **Base URL:** `http://localhost:5000/api`
- **Status:** Configured, ready for backend calls

#### Routes
| Route | Component | Purpose | Protected |
|-------|-----------|---------|-----------|
| `/` | HomePage | Dashboard with hero info | ✅ Yes |
| `/signin` | Login | User authentication | ❌ No |
| `/signup` | SignUp | User registration | ❌ No |
| `*` | Redirect to `/` | Catch-all | N/A |

#### Components

**App.jsx**
- Manages authentication state via `currentHero` (localStorage: `jlpk_hero`)
- Implements `ProtectedRoute` component for route protection
- Navigation bar with conditional links

**HomePage** ([frontend/src/components/Pages/homepage.jsx](frontend/src/components/Pages/homepage.jsx))
- Calls: `GET /api/heroes/home?email={email}`
- Expected response structure:
  ```json
  {
    "hero": { "name": "string" },
    "alliance": { "name": "string", "city": "string", "headquarters": "string" },
    "superpowers": ["string"],
    "teams": ["string"]
  }
  ```

**Login** ([frontend/src/components/Pages/login.jsx](frontend/src/components/Pages/login.jsx))
- Calls: `POST /api/auth/signin`
- Payload: `{ "email": "string", "password": "string" }`
- Expected response: `{ "hero": { "email": "string", ... } }`

**SignUp** ([frontend/src/components/Pages/signup.jsx](frontend/src/components/Pages/signup.jsx))
- Calls: `POST /api/auth/signup`
- Payload: `{ "name": "string", "email": "string", "password": "string" }`
- Expected response: `{ "message": "success message" }`

---

## 5. Backend Architecture

### Current State: ⚠️ Incomplete

#### Server Setup
- **File:** [backend/src/server.js](backend/src/server.js)
- **Port:** 5000 (default, configurable via `PORT` env var)
- **CORS:** Enabled globally
- **Middleware:** Express JSON parser enabled

#### Routes
| Path | Method | Handler | Status |
|------|--------|---------|--------|
| `/` | GET | Returns static text | ✅ Implemented |
| `/api/health` | GET | Returns `{ status: 'ok' }` | ✅ Implemented |
| `/api/sample` | GET | Returns sample message | ✅ Implemented |
| `/api/auth/signin` | POST | ❌ **NOT IMPLEMENTED** | ❌ Missing |
| `/api/auth/signup` | POST | ❌ **NOT IMPLEMENTED** | ❌ Missing |
| `/api/heroes/home` | GET | ❌ **NOT IMPLEMENTED** | ❌ Missing |

#### Current Code
- **Routes File:** [backend/src/sample.routes.js](backend/src/sample.routes.js) - Only defines `/sample` endpoint
- **Controller File:** [backend/src/sample.controller.js](backend/src/sample.controller.js) - Only `sampleStatus` function

#### Database Connection
- **Status:** ❌ No SQL Server connection implemented
- **Missing:** mssql driver, connection pool, query functions

---

## 6. Database Schema

### Source: l242501.sql

#### Tables (Inferred from SQL queries)
- **Characters** - Hero/Character profiles
  - CharacterID (PK)
  - CharacterName
  
- **Superpowers** - Superpower definitions
  - PowerID (PK)
  - (other fields)

- **CharacterSuperpowers** - Many-to-many relationship
  - CharacterID (FK)
  - PowerID (FK)

- **Artifacts** - Items/artifacts
  - ArtifactID (PK)
  - CurrentHolderID (FK to Characters)

- **Teams** - Team definitions
  - TeamID (PK)
  - TeamName

- **CharacterTeams** - Many-to-many relationship
  - CharacterID (FK)
  - TeamID (FK)

- **CharacterAlliances** - Alliance relationships
  - CharacterID1, CharacterID2 (FKs)
  - AllianceType

### SQL Queries Provided (in l242501.sql)

**q1:** List all alliances and superpower count for each alliance
```sql
SELECT ca.CharacterID1, ca.CharacterID2, ca.AllianceType,
  (SELECT COUNT(*) FROM CharacterSuperpowers WHERE CharacterID = ca.CharacterID1) +
  (SELECT COUNT(*) FROM CharacterSuperpowers WHERE CharacterID = ca.CharacterID2) 
  AS TotalSuperpowersInAlliance
FROM CharacterAlliances ca;
```

**q2:** List all teams having more than one Artifact owner
```sql
SELECT t.TeamName, COUNT(DISTINCT a.CurrentHolderID) as ArtifactOwnerCount
FROM Teams t
JOIN CharacterTeams ct ON t.TeamID = ct.TeamID
JOIN Artifacts a ON ct.CharacterID = a.CurrentHolderID
GROUP BY t.TeamName
HAVING COUNT(DISTINCT a.CurrentHolderID) > 1;
```

**q3:** Characters with more than one artifact AND more than average superpower count
```sql
WITH PowerCounts AS (
  SELECT CharacterID, COUNT(PowerID) as TotalPowers
  FROM CharacterSuperpowers
  GROUP BY CharacterID
)
SELECT c.CharacterName, COUNT(a.ArtifactID) as ArtifactsOwned, pc.TotalPowers
FROM Characters c
JOIN Artifacts a ON c.CharacterID = a.CurrentHolderID
JOIN PowerCounts pc ON c.CharacterID = pc.CharacterID
GROUP BY c.CharacterName, pc.TotalPowers
HAVING COUNT(a.ArtifactID) > 1 
  AND pc.TotalPowers > (SELECT AVG(CAST(TotalPowers AS FLOAT)) FROM PowerCounts);
```

---

## 7. Connection Status

### Frontend → Backend: ✅ **Ready**
- Frontend configured to call `http://localhost:5000/api`
- Routes and endpoints defined in frontend code
- **Blocker:** Backend doesn't implement the expected routes yet

### Backend → Database: ❌ **Not Connected**
- No SQL Server driver installed (mssql, tedious, etc.)
- No connection string configured
- No query functions implemented
- **Action Required:** Install mssql driver and implement database queries

### Overall Flow: ⚠️ **Incomplete**
```
Frontend (React)
    ↓ (fetch calls)
Backend (Express)
    ↓ (NOT YET CONNECTED)
SQL Server (Database)
```

---

## 8. Running the Application

### Prerequisites
- Node.js installed
- SQL Server running with l242501.sql schema loaded
- Two separate terminals

### Start Frontend
```bash
cd c:\Users\MSi\DB Lab 8\frontend
npm install  # first time only
npm run dev
```
- Opens on `http://localhost:5173` (Vite default)

### Start Backend
```bash
cd c:\Users\MSi\DB Lab 8\backend
npm install  # first time only
npm start
```
- Runs on `http://localhost:5000`
- Check health: `http://localhost:5000/api/health`

---

## 9. What's Implemented ✅

- ✅ Frontend React components (Auth forms, HomePage)
- ✅ Frontend routing with protection
- ✅ Frontend API configuration
- ✅ Backend Express server with CORS
- ✅ Sample routes and controllers
- ✅ SQL schema and query templates
- ✅ LocalStorage-based authentication state on frontend

---

## 10. What's Missing ❌

### Backend Route Handlers (CRITICAL)
1. `POST /api/auth/signup` - Register new hero
2. `POST /api/auth/signin` - Authenticate hero
3. `GET /api/heroes/home` - Get hero dashboard data

### Database Integration (CRITICAL)
1. SQL Server driver installation (mssql)
2. Connection pool setup
3. Query functions:
   - Get hero by email & password (signin)
   - Create new hero (signup)
   - Get hero alliance info
   - Get hero superpowers
   - Get hero teams

### Environment Configuration
- Connection string for SQL Server
- Environment variables (.env file)

---

## 11. Lab Requirements Checklist

**Functional Requirements:**
- [ ] Hero can sign up through signup form
- [ ] Hero can sign in through signin form
- [ ] Hero can view alliance info on home page
- [ ] Hero can list superpowers on home page
- [ ] Hero can see teams on home page

**SQL Queries:**
- [ ] Query q1: Alliances with superpower counts
- [ ] Query q2: Teams with multiple artifact owners
- [ ] Query q3: Characters with 1+ artifacts and above-average powers

**Submission Files:**
- [ ] l242501.sql (provided)
- [ ] frontend/src/ folder
- [ ] backend/src/ folder

---

## 12. Next Steps (Priority Order)

1. **Install SQL Server driver in backend**
   ```bash
   npm install mssql
   ```

2. **Create database connection module** (backend/src/db.js)
   - Connection pool
   - Query helper functions

3. **Implement auth routes** (backend/src/auth.routes.js)
   - POST /auth/signin
   - POST /auth/signup

4. **Implement hero routes** (backend/src/heroes.routes.js)
   - GET /heroes/home

5. **Test end-to-end flow**
   - Signup → Signin → View dashboard

6. **Verify SQL queries** against database schema

---

## 13. File Reference Guide

| File | Purpose |
|------|---------|
| `frontend/src/App.jsx` | Main app, routing, auth state |
| `frontend/src/components/Pages/login.jsx` | Sign in form |
| `frontend/src/components/Pages/signup.jsx` | Sign up form |
| `frontend/src/components/Pages/homepage.jsx` | Dashboard/home page |
| `backend/src/server.js` | Express setup, middleware |
| `backend/src/sample.routes.js` | Route definitions |
| `backend/src/sample.controller.js` | Route handlers |
| `l242501.sql` | Database schema and queries |
| `lab8_requirements.txt` | Full lab manual |

---

## 14. API Contract Reference

### Authentication Endpoints

#### POST /api/auth/signup
**Request:**
```json
{ "name": "string", "email": "string", "password": "string" }
```
**Response (200):**
```json
{ "message": "Hero registered successfully" }
```

#### POST /api/auth/signin
**Request:**
```json
{ "email": "string", "password": "string" }
```
**Response (200):**
```json
{
  "hero": {
    "email": "string",
    "name": "string",
    "characterID": "number"
  }
}
```

### Hero Endpoints

#### GET /api/heroes/home?email={email}
**Response (200):**
```json
{
  "hero": { "name": "string" },
  "alliance": {
    "name": "string",
    "city": "string",
    "headquarters": "string"
  },
  "superpowers": ["string", "string"],
  "teams": ["string", "string"]
}
```

---

**Document Version:** 1.0  
**Last Updated:** 2026-04-28  
**Status:** Project initialization phase - Backend implementation in progress
