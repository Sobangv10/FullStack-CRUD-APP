# Product Manager — Full Stack CRUD Application

A full stack inventory/product management app built with **React**, **Spring Boot**, and **MySQL**. Supports full Create, Read, Update, and Delete operations through a RESTful API, with a layered backend architecture and a responsive React frontend.

## Tech Stack

**Frontend:** React, Axios, CSS
**Backend:** Java, Spring Boot, Spring Data JPA, Hibernate
**Database:** MySQL
**Architecture:** RESTful API, Controller–Service–Repository pattern

## Features

- Full CRUD functionality for managing products (name, description, price, quantity)
- RESTful API with 5 endpoints following standard HTTP conventions
- Server-side validation with centralized exception handling
- Layered backend architecture (Controller → Service → Repository) for clean separation of concerns
- Auto-generated database schema via Hibernate/JPA — no manual SQL required
- Responsive React UI with client-side form validation and real-time table updates

## API Endpoints

| Method | Endpoint             | Description         |
|--------|-----------------------|----------------------|
| GET    | `/api/products`       | Get all products    |
| GET    | `/api/products/{id}`  | Get a single product |
| POST   | `/api/products`       | Create a product    |
| PUT    | `/api/products/{id}`  | Update a product    |
| DELETE | `/api/products/{id}`  | Delete a product    |

## Project Structure

```
fullstack-crud/
├── backend/     # Spring Boot REST API
│   └── src/main/java/com/crud/demo/
│       ├── controller/    # REST endpoints
│       ├── service/       # Business logic
│       ├── repository/    # Spring Data JPA repositories
│       ├── model/         # Entity classes
│       └── exception/     # Centralized exception handling
└── frontend/    # React application
    └── src/
        ├── components/    # ProductForm, ProductList
        └── services/      # Axios API layer
```

## Getting Started

### Prerequisites
- Java 17+
- Node.js 18+ and npm
- MySQL 8.x

### Backend Setup
```bash
cd backend
# Set your MySQL password in src/main/resources/application.properties
mvn spring-boot:run
```
Backend runs on `http://localhost:8080`. MySQL database and tables are created automatically on first run.

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`.

## Roadmap
- Authentication with Spring Security + JWT
- Search and pagination
- Unit tests (JUnit, Jest)
- Deployment (Render/Vercel)
