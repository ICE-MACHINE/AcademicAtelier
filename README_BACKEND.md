# Academic Atelier Backend Setup

This backend is built with Node.js, Express, TypeORM, and MySQL. It follows clean architecture principles with modular routes, services, and entities.

## Prerequisites

- Node.js installed
- MySQL Server installed and running

## Database Configuration

1.  **Create a Database**: Open your MySQL terminal or a tool like MySQL Workbench and run:
    ```sql
    CREATE DATABASE academic_atelier;
    ```

2.  **Configure Environment Variables**: Open the `.env` file in the root directory (copy from `.env.example` if it doesn't exist) and fill in your database credentials:
    ```env
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=your_mysql_username
    DB_PASSWORD=your_mysql_password
    DB_NAME=academic_atelier
    JWT_SECRET=your_secret_key_here
    ```

3.  **Automatic Schema Sync**: The application is configured with `synchronize: true` in `backend/data-source.ts`. This means TypeORM will automatically create the tables based on the entities when the server starts.

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Login and receive a JWT.
- `GET /getInfo`: Fetch current user information (Requires JWT).

### Courses (`/api/courses`)
- `GET /`: Get all courses.
- `GET /:id`: Get a specific course.
- `POST /`: Create a course (Teacher only).
- `PUT /:id`: Update a course (Teacher only).
- `DELETE /:id`: Delete a course (Teacher only).
- `POST /:id/enroll`: Enroll in a course (Student only).
- `POST /:id/favorite`: Toggle favorite status.

## Security Features

- **JWT Authentication**: Secure token-based access.
- **Role-Based Access Control (RBAC)**: Guards for teacher-only and student-only actions.
- **Data Validation (Pipes)**: Custom validation middleware to ensure data integrity.
- **Password Hashing**: Bcrypt is used to securely store passwords.
