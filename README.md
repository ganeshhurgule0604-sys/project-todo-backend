# 📘 React Frontend (Project Management UI)

## 🚀 Overview

This is the **frontend** of the Project Management App built using:

* React (Hooks)
* Axios
* React Router

It supports:

* Login & Signup
* JWT Authentication
* Protected routes
* Project CRUD (Create, Read, Update, Delete)

---

## 📁 Folder Structure

```
src/
 ├── api/
 │    ├── axios.js
 │    └── projectApi.js
 ├── components/
 │    ├── ProjectForm.jsx
 │    └── ProjectTable.jsx
 ├── pages/
 │    ├── Login.jsx
 │    ├── Signup.jsx
 │    └── ProjectPage.jsx
 ├── hooks/
 │    └── useAuth.js
 ├── App.js
```

---

## ⚙️ Installation

```bash
npx create-react-app project-frontend
cd project-frontend
npm install axios react-router-dom
```

---

## ▶️ Run App

```bash
npm start
```

Frontend runs on:
👉 `http://localhost:3001`

---

## 🔐 Authentication Flow

1. User logs in
2. Backend returns JWT token
3. Token stored in `localStorage`
4. Axios interceptor attaches token to every request
5. Protected routes check token before access

---

## 🔗 API Endpoints Used

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | `/auth/signup`        |
| POST   | `/auth/login`         |
| GET    | `/project/list`       |
| POST   | `/project/create`     |
| PATCH  | `/project/update/:id` |
| DELETE | `/project/delete/:id` |

---

## 🔒 Route Protection

* `/project` is protected
* If no token → redirect to `/login`

---

## ⚡ Key Features

* Axios interceptor for JWT
* PrivateRoute for security
* Reusable form & table components
* Clean modular structure

---

## 🚀 Future Improvements

* UI Framework (Tailwind / Material UI)
* Pagination & search
* Toast notifications
* Global auth context
* Dashboard layout

---

---

# 📘 NestJS Backend (API + Auth)

## 🚀 Overview

This is the **backend API** built using:

* NestJS
* TypeORM
* JWT Authentication

It provides:

* Auth (Signup/Login)
* Project CRUD APIs
* Secure endpoints using JWT

---

## 📁 Folder Structure

```
src/
 ├── auth/
 ├── user/
 ├── project/
 ├── common/
 ├── app.module.ts
```

---

## ⚙️ Installation

```bash
npm install
```

---

## 🔐 Environment Variables

Create `.env` file:

```
PORT=3000
JWT_SECRET=yourSecretKey
```

---

## ▶️ Run Server

```bash
npm run start:dev
```

Backend runs on:
👉 `http://localhost:3000`

---

## 🔐 Authentication APIs

| Method | Endpoint       |
| ------ | -------------- |
| POST   | `/auth/signup` |
| POST   | `/auth/login`  |

---

## 📁 Project APIs (Protected)

| Method | Endpoint              |
| ------ | --------------------- |
| GET    | `/project/list`       |
| POST   | `/project/create`     |
| PATCH  | `/project/update/:id` |
| DELETE | `/project/delete/:id` |

---

## 🔒 Security

* JWT-based authentication
* `AuthGuard('jwt')` used on project routes
* Password hashed using bcrypt

---

## ⚙️ Tech Stack

* NestJS
* TypeORM
* JWT
* bcrypt

---

## ⚡ Key Features

* Clean layered architecture (Controller → Service → Repository)
* DTO validation
* Type-safe queries
* Pagination support (optional)

---

## 🚀 Future Improvements

* Refresh tokens
* Role-based access (Admin/User)
* Swagger API docs
* Logging & monitoring

---

# 🎯 Summary

✔ Full-stack app with Auth + CRUD
✔ Secure JWT-based communication
✔ Clean, scalable architecture

---
