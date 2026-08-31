# Employee Management System

A full-stack Employee Management System built with ASP.NET Core Web API, React, PostgreSQL, Entity Framework Core, and Docker.

## Tech Stack

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- PostgreSQL
- REST API

### Frontend
- React
- JavaScript
- Vite
- Nginx

### DevOps / Tools
- Docker
- Docker Compose
- Git
- GitHub
- Postman

## Features

- Create employees
- View employees
- Update employees
- Delete employees
- RESTful API
- PostgreSQL database
- Entity Framework Core migrations
- React frontend
- Dockerized backend, frontend, and database
- CORS configuration
- API testing with Postman

## Project Structure

```text
EmployeeManagementSystem/
├── backend/
│   └── EmployeeManagement.Api/
│       ├── Controllers/
│       ├── Data/
│       ├── Migrations/
│       ├── Models/
│       └── Program.cs
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── database/
│   └── scripts/
│
├── docker/
│   └── Dockerfile
│
├── docker-compose.yml
└── README.md
