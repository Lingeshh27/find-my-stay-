# Find My Stay — Backend

REST API backend for the Find My Stay hotel listing application. Built with Node.js, Express, and PostgreSQL using native SQL queries. Supports full CRUD operations, image uploads, search, price filtering, sorting, and pagination.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express | Web framework |
| PostgreSQL | Database |
| pg | PostgreSQL client |
| Multer | Image upload handling |
| CORS | Cross-origin support |
| dotenv | Environment configuration |
| Nodemon | Development auto-restart |

---

## Features

- Create hotel with validation and image upload
- Update hotel by ID (optional image replacement)
- Delete hotel by ID and remove associated image file
- Fetch hotels with search, price filter, sort, and pagination
- Native SQL queries (no ORM)
- Local image storage on the Node.js server

---

## Prerequisites

- Node.js (v18 or higher)
- npm
- PostgreSQL (v14 or higher)

---

## Installation

```bash
cd hotel-backend
npm install
