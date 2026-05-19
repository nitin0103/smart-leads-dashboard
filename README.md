# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript. Designed for sales teams to manage, track, and export leads efficiently — with role-based access control, real-time search, and a clean responsive UI.

---

## Live Demo

> Frontend: `http://localhost:5173`  
> Backend API: `http://localhost:5000/api`

---

## Features

### Core
- **JWT Authentication** — secure register/login with bcrypt password hashing and token-based sessions
- **Lead Management (CRUD)** — create, view, update, and delete leads with full validation
- **Advanced Filtering** — filter by status, source, and sort order simultaneously
- **Debounced Search** — real-time search by name or email with 400ms debounce for performance
- **Backend Pagination** — 10 records per page with metadata (total, hasNextPage, hasPrevPage)
- **CSV Export** — one-click export of all leads to a downloadable CSV file
- **Role-Based Access Control** — Admin and Sales roles with different permissions
- **Responsive UI** — works on desktop, tablet, and mobile

### Role Permissions

| Feature | Admin | Sales |
|---|---|---|
| View all leads | ✅ | Own leads only |
| Create leads | ✅ | ✅ |
| Edit leads | ✅ | Own leads only |
| Delete leads | ✅ | Own leads only |
| Export CSV | ✅ | ✅ |

### Lead Data Model

| Field | Values |
|---|---|
| Name | string |
| Email | string |
| Status | New · Contacted · Qualified · Lost |
| Source | Website · Instagram · Referral |
| Created At | timestamp |

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| TailwindCSS | Styling |
| React Router v6 | Client-side routing |
| Axios | HTTP client |
| React Hot Toast | Notifications |
| Vite | Build tool |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | Web framework |
| TypeScript | Type safety |
| MongoDB + Mongoose | Database + ODM |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| express-validator | Request validation |
| json2csv | CSV generation |

### DevOps
| Technology | Purpose |
|---|---|
| Docker | Containerization |
| Docker Compose | Multi-service orchestration |

---

## Project Structure

```
smart-leads-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts               # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.ts   # Register, login, getMe
│   │   │   └── leadsController.ts  # CRUD + CSV export
│   │   ├── middleware/
│   │   │   ├── auth.ts             # JWT protect + adminOnly
│   │   │   └── errorHandler.ts     # Centralized error handling
│   │   ├── models/
│   │   │   ├── User.ts             # User schema
│   │   │   └── Lead.ts             # Lead schema
│   │   ├── routes/
│   │   │   ├── auth.ts             # Auth routes
│   │   │   └── leads.ts            # Lead routes
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript interfaces
│   │   └── index.ts                # Express app entry point
│   ├── .env.example
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.ts            # Axios instance + interceptors
│   │   │   └── services.ts         # API service functions
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── leads/
│   │   │   │   ├── LeadForm.tsx    # Create/edit modal
│   │   │   │   └── LeadsTable.tsx  # Data table
│   │   │   └── ui/
│   │   │       ├── Pagination.tsx
│   │   │       └── StatusBadge.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx     # Global auth state
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts      # Debounce hook
│   │   │   └── useLeads.ts         # Leads data hook
│   │   ├── pages/
│   │   │   ├── DashboardPage.tsx   # Main dashboard
│   │   │   ├── LoginPage.tsx
│   │   │   └── RegisterPage.tsx
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript interfaces
│   │   ├── App.tsx                 # Router setup
│   │   ├── main.tsx                # React entry point
│   │   └── index.css               # Tailwind base
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── docker-compose.yml
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local) or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nitin0103/smart-leads-dashboard.git
cd smart-leads-dashboard
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-leads
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open your browser at **http://localhost:5173**

---

## Docker Setup

Run the entire stack (MongoDB + Backend + Frontend) with one command:

```bash
# Copy and fill in environment variables
cp backend/.env.example backend/.env

# Start all services
docker-compose up --build
```

Services:
- Frontend → http://localhost:5173
- Backend API → http://localhost:5000
- MongoDB → localhost:27017

Stop all services:

```bash
docker-compose down
```

---

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Auth Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Register new user |
| POST | `/auth/login` | Public | Login and get token |
| GET | `/auth/me` | Private | Get current user |

#### POST `/auth/register`
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "admin"
}
```

#### POST `/auth/login`
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "64abc...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin"
    }
  }
}
```

---

### Leads Endpoints

All leads endpoints require `Authorization: Bearer <token>` header.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/leads` | Private | Get all leads (with filters) |
| GET | `/leads/:id` | Private | Get single lead |
| POST | `/leads` | Private | Create new lead |
| PUT | `/leads/:id` | Private | Update lead |
| DELETE | `/leads/:id` | Private | Delete lead |
| GET | `/leads/export/csv` | Private | Export leads as CSV |

#### GET `/leads` — Query Parameters

| Parameter | Type | Example | Description |
|---|---|---|---|
| status | string | `Qualified` | Filter by status |
| source | string | `Instagram` | Filter by source |
| search | string | `john` | Search name or email |
| sort | string | `latest` / `oldest` | Sort order |
| page | number | `1` | Page number |
| limit | number | `10` | Records per page |

**Example:** `/api/leads?status=Qualified&source=Instagram&search=rahul&sort=latest&page=1`

**Response:**
```json
{
  "success": true,
  "data": [...],
  "meta": {
    "total": 42,
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

#### POST `/leads`
```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "New",
  "source": "Instagram"
}
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `PORT` | Yes | Server port (default: 5000) |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret key for signing JWT tokens |
| `JWT_EXPIRES_IN` | Yes | Token expiry (e.g. `7d`) |
| `NODE_ENV` | Yes | `development` or `production` |
| `CLIENT_URL` | Yes | Frontend URL for CORS |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | Yes | Backend API base URL |

---

## Scripts

### Backend
```bash
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Run compiled production build
```

### Frontend
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## Author

**Nitin Kailas Munde**  
B.E. Electronics & Telecommunication Engineering  
JSPM NTC, Pune — 2025

- Email: nitinmunde1605@gmail.com  
- LinkedIn: https://www.linkedin.com/in/nitin-munde-831b6b2b6/  
- GitHub: https://github.com/nitin0103

---

## Submission

Submitted for: **Full Stack Internship Assignment — ServiceHive**  
Contact: ritik.yadav@servicehive.tech