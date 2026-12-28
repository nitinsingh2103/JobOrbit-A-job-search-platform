# 🚀 JobOrbit – Full Stack Job Portal

**Connecting Talent with Opportunities.**

JobOrbit is a full-stack job portal designed to simplify the job search and recruitment process. It provides a platform where candidates can explore job opportunities, search and filter listings, and save jobs for later, while employers can access job-posting functionality.

Built using **React, FastAPI, and PostgreSQL**, JobOrbit demonstrates practical full-stack development, REST API integration, database management, authentication, and role-based access control.

---

## ✨ Features

### 👤 Authentication & User Management
- User registration and login.
- Secure password hashing using Argon2.
- JWT-based authentication.
- Role-based access control.
- Candidate, Employer, and Admin roles.

### 💼 Job Management
- Browse available job listings.
- View individual job information.
- Employers can post new jobs.
- Employers can update and delete their own job listings.
- Search jobs by title, company, and location.
- Filter jobs by category and job type.
- Pagination for job search results.

### 🔖 Saved Jobs
- Candidates can save interesting job opportunities.
- View all saved jobs in a dedicated page.
- Remove jobs from saved listings.
- Saved jobs are stored in PostgreSQL.

### 🛡️ Backend & Security
- RESTful APIs using FastAPI.
- Protected endpoints using JWT.
- Password hashing and verification.
- SQLAlchemy ORM for database operations.
- Alembic database migrations.
- Environment variables for sensitive configuration.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT, PyJWT |
| Password Hashing | Argon2 |
| Database Migrations | Alembic |
| API Testing | Swagger UI |
| Version Control | Git, GitHub |

---

## 📁 Project Structure

```text
JobOrbit/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   ├── security.py
│   │   └── dependencies.py
│   │
│   ├── alembic/
│   │   └── versions/
│   │
│   ├── alembic.ini
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run JobOrbit locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/JobOrbit.git
cd JobOrbit
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=joborbit_db

JWT_SECRET_KEY=your_secret_key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

**Important:** Never commit your `.env` file or expose your database credentials and JWT secret.

### 4. Database Setup

Create a PostgreSQL database named:

```sql
CREATE DATABASE joborbit_db;
```

Run database migrations:

```bash
alembic upgrade head
```

### 5. Start the Backend Server

From the backend directory:

```bash
uvicorn app.main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### 6. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

---

## 🔐 Authentication & Authorization

JobOrbit uses JWT-based authentication to secure user-specific operations.

- **Candidate:** Browse jobs, search opportunities, and save jobs.
- **Employer:** Post, update, and delete owned job listings.
- **Admin:** Access admin-protected functionality.

Passwords are securely hashed using Argon2 before being stored in the database.

---

## 🗄️ Database Design

The application uses PostgreSQL with SQLAlchemy ORM.

Core database entities:

- **Users:** Stores user details, credentials, and roles.
- **Jobs:** Stores job listings and employer relationships.
- **SavedJobs:** Maintains candidate-to-job saved relationships.
- **Applications:** Stores job application records as part of the database model.

Alembic is used to manage database schema migrations.

---

## 🔮 Future Enhancements

- Job application workflow with cover letters.
- Candidate application tracking dashboard.
- Employer applicant management dashboard.
- Application status updates.
- Detailed job description pages.
- Email notifications.
- Resume upload functionality.
- Deployment and production configuration.

