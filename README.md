# SRMIST Research Management Portal - Project Skeleton

This repository holds the project foundation for the **SRMIST Research Management Portal**, structured as a production-ready, monorepo-style setup utilizing npm workspaces for the frontend (React + Vite) and backend (Node.js + Express).

---

## 🛠 Tech Stack & Setup

* **Frontend (`client/`)**: React, Vite, Tailwind CSS v4, Lucide React, Axios, Chart.js, React Hot Toast
* **Backend (`server/`)**: Node.js, Express, MongoDB with Mongoose, JWT authentication configuration, Multer for file processing, xlsx for spreadsheets

---

## 📂 Project Structure

```text
RD/
├── package.json               # Root monorepo configuration (with workspaces)
├── README.md                  # Project documentation & execution guide
├── client/                    # React Frontend
│   ├── package.json           # Frontend packages
│   ├── vite.config.js         # Vite dev configuration
│   ├── index.html             # HTML Entry point (Outfit + Inter Fonts)
│   └── src/
│       ├── main.jsx           # React app bootstrap
│       ├── App.jsx            # Main app shell & layouts container
│       ├── index.css          # Tailwind CSS v4 directives & custom themes
│       ├── components/        # Sidebar component
│       ├── layouts/           # Page layouts container (MainLayout.jsx)
│       ├── services/          # API & Axios instances
│       └── pages/, routes/, context/, hooks/, utils/, assets/ (Structure skeletons)
└── server/                    # Express Backend
    ├── package.json           # Backend packages
    ├── server.js              # Express server setup & startup script
    ├── .env                   # Configuration variables template
    ├── config/                # Mongoose database client config
    ├── middleware/            # Auth guards (JWT) & file uploading (Multer)
    ├── routes/                # Express routing systems
    └── controllers/, models/, uploads/ (Structure skeletons)
```

---

## 🚀 Running the Portal

### Prerequisites
* [Node.js](https://nodejs.org) (v18+ recommended)
* [MongoDB](https://www.mongodb.com) (Running locally or hosted via Atlas)

### 1. Install All Dependencies
Install dependencies for both `client` and `server` automatically with:
```bash
npm run install-all
```

### 2. Configure Environment Variables
Inside the `server/` directory, update the `.env` configuration file with your database URI and secrets:
```ini
PORT=5000
MONGO_URI=mongodb://localhost:27017/srmist_research_portal
JWT_SECRET=srmist_research_management_jwt_secret_key_change_me_in_production
CLIENT_URL=http://localhost:5173
```

### 3. Run Development Servers
Start both the Vite dev server and the Express Nodemon daemon concurrently:
```bash
npm run dev
```

* **Frontend Portal (Client)** will run on: `http://localhost:5173`
* **API Portal (Server)** will run on: `http://localhost:5000`
