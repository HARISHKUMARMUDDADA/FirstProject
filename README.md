# Candidate Management System

## 🚀 Project Description
This is a full-stack Candidate Management System that helps recruiters manage candidate applications in one place.  
It allows recruiters to track candidate details, application status, and manage resumes via a simple user interface.

---

## ⚙️ Technology Stack

### Backend
- Java Spring Boot
- MySQL Database
- Maven for dependency management
- Swagger for API documentation

### Frontend
- ReactJS
- Axios for HTTP requests
- CSS for styling

---

## 🛠️ Setup Instructions

### Backend Setup
1. Clone the repository:
    ```bash
    git clone https://github.com/username/project-1.git
    ```
2. Navigate to the backend folder:
    ```bash
    cd project-1/backend
    ```
3. Configure database connection in `src/main/resources/application.properties`.
4. Build and run the Spring Boot application:
    ```bash
    mvn clean install
    mvn spring-boot:run
    ```
5. Access API documentation at:  
   `http://localhost:8080/swagger-ui.html`

---

### Frontend Setup
1. Navigate to the frontend folder:
    ```bash
    cd project-1/frontend
    ```
2. Install dependencies:
    ```bash
    npm install
    ```
3. Run the frontend development server:
    ```bash
    npm start
    ```
4. Access the app at:  
   `http://localhost:3000`

---

## 📚 API Overview

### Example Endpoints:
- `GET /api/candidates` – List all candidates
- `POST /api/candidates` – Add a new candidate
- `GET /api/candidates/{id}` – Get candidate by ID
- `PUT /api/candidates/{id}` – Update candidate
- `DELETE /api/candidates/{id}` – Delete candidate

_For detailed API documentation, visit:_  
`http://localhost:8080/swagger-ui.html`

---

## ✅ Notes
- Ensure the backend is running before starting the frontend.
- Database should be properly configured and running (MySQL).

---

## 📄 License
This project is licensed under the MIT License.
