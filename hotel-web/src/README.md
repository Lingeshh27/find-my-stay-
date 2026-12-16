# Find My Stay — Frontend

A modern, responsive hotel listing frontend built with ReactJS, Redux Toolkit, and Tailwind CSS. This is the client-side of the Find My Stay full-stack application.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| ReactJS (Vite) | UI framework |
| Redux Toolkit | State management |
| Tailwind CSS | Styling |
| React Router DOM | Routing (SPA) |
| React Helmet Async | SEO meta tags |
| Fetch API | Backend communication |

---

## Features

- Add / Edit hotel with a single reusable form
- Form validation (title, description, latitude, longitude, price, image)
- Image upload with live preview
- Card-based responsive hotel listing
- Search by title
- Filter by price range
- Sort by price (low to high / high to low)
- Pagination
- Delete with confirmation and success toast
- Hotel detail page with full information
- Location map using OpenStreetMap
- SEO meta tags via React Helmet
- Alt tags on all images
- Fully responsive (mobile, tablet, desktop)

---

## Prerequisites

- Node.js (v18 or higher)
- npm
- Backend server running on `http://localhost:5000`

---

## Installation

```bash
cd hotel-web
npm install