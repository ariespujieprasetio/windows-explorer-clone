# 📁 Windows Explorer-like Web Application

This project is a Windows Explorer-like web application built as part of the Full Stack Developer technical assessment.

It simulates file system navigation with unlimited folder nesting using a scalable and clean architecture approach.

---

## Tech Stack

### Backend
- Bun Runtime
- ElysiaJS
- TypeScript
- PostgreSQL
- Drizzle ORM

### Frontend
- Vue 3 (Composition API)
- Axios
- Vite

---

## Architecture

This project follows a Hexagonal Architecture (Ports & Adapters) approach to ensure:

- Separation of concerns
- Testability
- Maintainability
- Scalability

### Backend Structure

application/
  └── services (business logic)

infrastructure/
  └── repository (database implementation)

interfaces/
  └── http (controllers)

---

## Data Structure

folders
- id
- name
- parent_id

files
- id
- name
- folder_id

This project uses an Adjacency List Model to represent hierarchical folder relationships.

Supports:
- Unlimited folder nesting
- Efficient indexing
- Scalability for millions of records

---

## Navigation Algorithm

- Single click → preview folder
- Double click → open folder
- Back button → pop navigation stack
- Breadcrumb → derived from navigation history

---

## Search

Search is implemented using reactive computed filtering on the client side:

- Filters both subfolders and files
- Avoids additional API calls
- Improves performance under high load

---

## SOLID Principles Applied

- Single Responsibility
- Dependency Inversion
- Separation of Concerns

---

## Scalability Considerations

- Lazy loading children folders
- Direct child querying
- Client-side navigation stack
- Service-repository pattern

---

## Running the Project

### Backend

cd apps/backend
bun install
bun src/main.ts

### Frontend

cd apps/frontend/vite-project
bun install
bun dev

---

## API Endpoints

GET /api/v1/folders/root  
GET /api/v1/folders/:id/children  
GET /api/v1/folders/:id/files

---

##  Features

- Recursive folder tree
- Unlimited nesting
- Direct children display
- File listing
- Windows-like navigation
- Breadcrumb support
- Back navigation
- Search functionality
- Lazy loading