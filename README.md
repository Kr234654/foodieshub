# 🍽️ FoodiesHub

A full-stack food ordering app built with React, TypeScript, Node.js and Express.

**Live Demo:** https://magnificent-kataifi-3b0819.netlify.app

## Features
- Real-time search across menu items
- Category filters
- Cart with quantity controls
- Menu served by a REST API
- Order total calculated and validated on the server
- Responsive design

## Tech Stack
- **Frontend:** React, TypeScript, Vite, CSS3
- **Backend:** Node.js, Express, TypeScript
- **Deployment:** Netlify (frontend), Render (backend)

## API
| Method | Route | Description |
|---|---|---|
| GET | `/api/menu` | Returns the menu |
| POST | `/api/orders` | Body: `{ "items": [{ "id": 1, "qty": 2 }] }`; returns `orderId` and `total` |

## Run Locally
Backend (terminal 1):
```
cd server
npm install
npm run dev
```
Frontend (terminal 2, project root):
```
npm install
npm run dev
```
Open http://localhost:5173

## Made by Kajal Rani
