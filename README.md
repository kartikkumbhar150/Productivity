# Productivity Dashboard

A modern, full-stack productivity dashboard featuring a sleek task manager and event calendar. 

Built as a monorepo containing a React (Vite) frontend and an Express (TypeScript) backend, connected to a Neon PostgreSQL database.

## 🏗 Project Structure

This repository contains two main projects:

- **`my-react-app/`**: The frontend application (React + Vite + TypeScript).
- **`Backend/`**: The backend API (Express + TypeScript + PostgreSQL).

---

## 🎨 Frontend (`my-react-app`)

A responsive, beautifully designed UI using a custom light-yellow color palette with dark accents.

### Features
- **Daily Tasks**: Add, complete, and delete tasks.
- **Event Calendar**: A custom 7-day view calendar to schedule and view events.
- **Premium UI**: Custom CSS variables, glassmorphism, and micro-animations (No external CSS frameworks used).

### Tech Stack
- React 18
- Vite
- TypeScript
- `lucide-react` (Icons)
- `date-fns` (Date formatting)

### Running Locally
```bash
cd my-react-app
npm install
npm run dev
```

---

## ⚙️ Backend (`Backend`)

A lightweight, serverless-ready REST API built with Express and TypeScript.

### Features
- **PostgreSQL Database**: Uses Neon DB serverless Postgres.
- **RESTful Endpoints**: Full CRUD operations for Tasks and Events.
- **Auto-migrations**: Tables are automatically created upon running locally.
- **Timezone Safe**: Configured to parse Postgres `DATE` types correctly to prevent timezone shifting.

### Tech Stack
- Node.js & Express
- TypeScript
- `pg` (node-postgres)
- `dotenv` & `cors`

### Running Locally
1. Navigate to the backend directory:
   ```bash
   cd Backend
   npm install
   ```
2. Create a `.env` file in the `Backend/` directory and add your Neon DB connection string:
   ```env
   DATABASE_URL=postgresql://<user>:<password>@<host>/<database>?sslmode=require
   PORT=3001
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

---

## 🚀 Deployment (Vercel)

This monorepo is configured to be deployed as two separate projects on Vercel.

### 1. Deploying the Backend
- Import this repository into Vercel.
- Set the **Root Directory** to `Backend`.
- Set the Framework Preset to **Other** (it will use `vercel.json`).
- Add the `DATABASE_URL` environment variable.
- Deploy.

### 2. Deploying the Frontend
- Import this repository into Vercel again as a new project.
- Set the **Root Directory** to `my-react-app`.
- Set the Framework Preset to **Vite**.
- Add a `VITE_API_URL` environment variable pointing to your deployed backend (e.g., `https://your-backend.vercel.app/api`).
- Deploy.
