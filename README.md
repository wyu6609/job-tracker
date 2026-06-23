# Job Application Tracker - MVP Skeleton

A barebones full-stack skeleton for a Job Application Tracker with React frontend and Spring Boot Java backend.

## Tech Stack

- **Frontend**: React + Vite + Material UI
- **Backend**: Spring Boot 3.3.0 with Java 17
- **Frontend Dev Port**: 5173
- **Backend API Port**: 8080

## Project Structure

```
job-tracker/
├── backend/              # Spring Boot API
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/jobtracker/
│   │   │   │   ├── JobTrackerApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   └── HealthController.java
│   │   │   │   └── config/
│   │   │   │       └── WebConfig.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   ├── Dockerfile
│   └── .gitignore
├── frontend/             # React Vite App
│   ├── src/
│   │   ├── App.jsx       # Main App component
│   │   ├── App.css
│   │   ├── main.jsx      # Entry point
│   │   └── assets/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── .gitignore
├── docker-compose.yml    # Docker Compose configuration
└── README.md             # This file
```

## Features

### Backend API

- **Health Check Endpoint**: `GET /api/health`
  - Returns: `{ "status": "ok", "service": "job-tracker-api" }`
- **CORS Support**: Configured for frontend on `http://localhost:5173`
- **Spring Boot Framework**: Minimal setup, ready for expansion

### Frontend UI

- **Landing Page** with Material UI
  - Title: "Job Application Tracker"
  - Subtitle: "Frontend connected to backend"
  - "Check API Health" button
- **API Integration**: Calls backend health endpoint and displays response
- **Responsive Design**: Works on all screen sizes

## Getting Started

### Prerequisites

- Java 17+ (for backend)
- Node.js 18+ (for frontend)
- Maven (for backend build)
- Docker & Docker Compose (optional, for containerized deployment)

### Running Locally

#### 1. Backend Setup & Run

```bash
cd backend

# Build the application
mvn clean package -DskipTests

# Start the backend
java -jar target/job-tracker-api-0.0.1-SNAPSHOT.jar
```

Backend will be available at: **http://localhost:8080**

To verify health endpoint:
```bash
curl http://localhost:8080/api/health
```

#### 2. Frontend Setup & Run

In a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:5173**

#### 3. Test the Connection

1. Open http://localhost:5173 in your browser
2. Click the "Check API Health" button
3. You should see the backend response displayed on the page

---

## Running with Docker Compose

### Prerequisites

- Docker Desktop (includes Docker Compose)

### Steps

```bash
# From the project root directory
docker-compose up --build

# To stop
docker-compose down
```

**Accessing the services:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080
- Backend Health: http://localhost:8080/api/health

---

## Project Build & Development

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Backend

```bash
cd backend

# Build with Maven
mvn clean package -DskipTests

# Run tests
mvn test

# Build and run
mvn clean package
java -jar target/job-tracker-api-0.0.1-SNAPSHOT.jar
```

---

## CORS Configuration

The backend is configured to accept CORS requests from `http://localhost:5173` (frontend).

**File**: `backend/src/main/java/com/jobtracker/config/WebConfig.java`

To allow requests from additional origins, modify:
```java
registry.addMapping("/api/**")
    .allowedOrigins("http://localhost:5173", "YOUR_URL_HERE")
    ...
```

---

## API Endpoints

### Health Check
- **Endpoint**: `GET /api/health`
- **Response**:
  ```json
  {
    "status": "ok",
    "service": "job-tracker-api"
  }
  ```
- **CORS**: ✓ Enabled

---

## Next Steps

This is a barebones skeleton. When ready to expand, consider adding:

- **Database**: PostgreSQL with Spring Data JPA
- **Authentication**: JWT or OAuth2
- **CRUD Operations**: Job applications (Create, Read, Update, Delete)
- **Additional APIs**: Job listings, application status tracking
- **Frontend Features**: Forms, lists, pagination
- **Testing**: Unit and integration tests
- **Deployment**: CI/CD pipeline, cloud hosting

---

## File Descriptions

### Backend Key Files

- **JobTrackerApplication.java**: Spring Boot application entry point
- **HealthController.java**: REST endpoint for health checks
- **WebConfig.java**: CORS and web configuration
- **application.properties**: Spring Boot configuration (port, CORS settings)
- **pom.xml**: Maven build configuration with Spring Boot dependencies

### Frontend Key Files

- **App.jsx**: Main React component with health check button
- **main.jsx**: React app entry point
- **vite.config.js**: Vite development server configuration
- **package.json**: npm dependencies and build scripts

---

## Troubleshooting

### Frontend can't connect to backend

1. Verify backend is running on port 8080: `curl http://localhost:8080/api/health`
2. Check CORS configuration in `WebConfig.java`
3. Verify frontend is requesting the correct URL: `http://localhost:8080/api/health`
4. Check browser console for CORS errors

### Maven build fails

- Ensure Java 17 is installed: `java -version`
- Try: `mvn clean install`

### Port already in use

- Backend (8080): `lsof -i :8080` (Mac/Linux) or `netstat -ano | findstr :8080` (Windows)
- Frontend (5173): `lsof -i :5173` (Mac/Linux) or `netstat -ano | findstr :5173` (Windows)

---

## License

This is a skeleton project. Feel free to use it as a starting point for your own application.
