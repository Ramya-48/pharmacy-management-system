# Smart Pharmacy & Medicine Management System

A production-ready full stack pharmacy management application with a Java 21 Spring Boot backend, MySQL persistence, JWT authentication, role based access, and a Vite React frontend.

## Features

- ADMIN and PHARMACIST login with JWT security
- Medicine, category, supplier, inventory, invoice, sales, dashboard, and report modules
- Stock deduction after billing and prevention of unavailable stock sales
- Unique invoice number generation with automatic invoice totals
- Low stock alerts when quantity is below 10
- Expired medicine report
- Sales reports for all sales, today, and the current month
- PDF invoice download
- Seed data for 1 admin, 1 pharmacist, 10 categories, 10 suppliers, and 50 medicines

## Project Structure

```text
backend/
  src/main/java/com/pharmacy/
    config/
    controller/
    dto/
    entity/
    exception/
    repository/
    security/
    service/
    service/impl/
    util/
  src/main/resources/
frontend/
  src/
    components/
    context/
    pages/
    routes/
    services/
    utils/
```

## Database Setup

Install and start MySQL 8. The backend creates the database automatically:

```properties
medicine_management_system
```

Default connection:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/medicine_management_system?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
```

Update [application.properties](C:/Users/rafi1/OneDrive/Documents/medicine%20management%20system/backend/src/main/resources/application.properties) if your local MySQL credentials differ.

## Backend Setup

```bash
cd backend
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

## Default Login Credentials

```text
Admin
Email: admin@pharmacy.com
Password: password

Pharmacist
Email: pharmacist@pharmacy.com
Password: password
```

## API Documentation

Authentication:

```text
POST /api/auth/register
POST /api/auth/login
```

Categories:

```text
POST /api/categories
GET /api/categories
GET /api/categories/{id}
PUT /api/categories/{id}
DELETE /api/categories/{id}
```

Suppliers:

```text
POST /api/suppliers
GET /api/suppliers
GET /api/suppliers/{id}
PUT /api/suppliers/{id}
DELETE /api/suppliers/{id}
```

Medicines:

```text
POST /api/medicines
GET /api/medicines
GET /api/medicines/{id}
PUT /api/medicines/{id}
DELETE /api/medicines/{id}
GET /api/medicines/search?keyword=
GET /api/medicines/low-stock
GET /api/medicines/expired
```

Invoices:

```text
POST /api/invoices
GET /api/invoices
GET /api/invoices/{id}
```

Sales:

```text
GET /api/sales
GET /api/sales/today
GET /api/sales/monthly
```

Dashboard:

```text
GET /api/dashboard
```

## Screenshots

Add screenshots of the login page, dashboard, medicines inventory, invoice generation, and reports after running the application locally.
