# 🎨 Pixel Grid

A full-stack interactive pixel grid application where users can select colors and paint individual cells.  
Built with a modern React frontend and an Express + SQLite backend.

---

## 🚀 Features

- 🎯 Clickable pixel grid
- 🎨 Color selection toolbar
- 🔄 Real-time updates via API
- 💾 Persistent storage with SQLite
- ⚡ Fast development setup with Vite

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- JavaScript (ES6+)
- CSS

### Backend
- Node.js
- Express
- better-sqlite3

---

## 📂 Project Structure
pixel-grid/
├── client/ # React frontend (Vite)
│ ├── src/
│ │ ├── components/
│ │ ├── styles/
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── public/
│ ├── index.html
│ └── .env
│
├── server/ # Express backend
│ ├── database/
│ │ ├── db.js
│ │ └── grid.db
│ ├── server.js
│ └── package.json
│
└── README.md


---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/sonic1944/pixel-grid.git
cd pixel-grid
```

### 2. install depencies

## Frontend
cd client
npm install

## Backend
cd ../server
npm install

## Configure environment variables

Configure environment variables

Create a .env file inside the client/ directory:

VITE_BACKEND_URL=http://localhost:3000

⚠️ Important: Vite requires environment variables to start with VITE_

## ▶️ Running the Application

You need to run **backend and frontend simultaneously**.

---

### Start the backend (Express)

```bash
cd server
npm run dev
```

### Start the frontend

```bash
cd client
npm run dev
```

---

### Open the application

Once both servers are running, open:

http://localhost:5173

---
### 🧠 How It Works

Frontend fetches grid data from the backend on load
Grid is rendered dynamically in React
User selects a color from the toolbar
Clicking a cell sends a POST request
Backend updates the SQLite database
Updated grid is returned and re-rendered

---

## 👤 Author

**Nicolas Edeni**  
GitHub: https://github.com/sonic1944

---

## 📄 License

This project is licensed under the MIT License.