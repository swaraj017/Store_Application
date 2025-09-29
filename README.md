Store Rating Platform (React + Express + postgres)
Full-stack store rating application where users can register, log in, browse stores, and submit ratings (1–5). Supports role-based authentication for Admins, Normal Users, and Store Owners, with dashboards and CRUD functionalities.



What is Store Rating Platform?
The Store Rating Platform is a web app that allows users to browse stores and submit ratings (1–5).

Admins can manage users and stores with a dashboard view of key stats.
Normal Users can register, log in, browse/search stores, and leave ratings.
Store Owners can view ratings for their stores and track average performance.

Features
🔑 Role-based authentication (Admin, User, Store Owner)
👤 User registration & login (JWT-based auth)
🏪 Store management (CRUD operations)
⭐ Rating system (1–5, add/modify ratings)
📊 Admin dashboard with stats (users, stores, ratings)
🔍 Search & filtering by name, email, address
🔐 Secure password hashing (bcrypt)
✅ Form validations (name length, password rules, etc.)

Tech stack
Frontend: React.js (frontend folder)
Backend: Node.js + Express (backend folder)
Database: Postgres
Authentication: JWT + bcrypt
Prerequisites
Node.js (16+)
npm or Yarn
Git
Folder structure

Setup & Run — Backend
cd backend
npm install
Import schema:
 
PORT=5000
DB_HOST=localhost
DB_USER=
DB_PASS=yourpassword
DB_NAME=store_rating
JWT_SECRET=your_jwt_secret
Run backend:

npm run dev
# or
npm start# 🏬 Store Rating Platform (React + Express + Postgres)

A **full-stack store rating application** where users can **register, log in, browse stores, and submit ratings (1–5)**.  
Supports **role-based authentication** for **Admins, Normal Users, and Store Owners**, with dashboards and CRUD functionalities.

---

## ❓ What is Store Rating Platform?

The **Store Rating Platform** is a web app that enables users to explore stores and leave ratings (1–5).  

- **Admins** → Manage users & stores, view dashboards with key stats.  
- **Normal Users** → Register, log in, browse/search stores, and leave ratings.  
- **Store Owners** → View ratings for their stores and track average performance.  

---

## ✨ Features

- 🔑 **Role-based authentication** (Admin, User, Store Owner)  
- 👤 **User registration & login** (JWT-based authentication)  
- 🏪 **Store management** (CRUD operations for Admin/Store Owners)  
- ⭐ **Rating system** (1–5 stars, add/modify ratings)  
- 📊 **Admin dashboard** with stats (users, stores, ratings)  
- 🔍 **Search & filtering** (by name, email, address)  
- 🔐 **Secure password hashing** (bcrypt)  
- ✅ **Form validations** (name length, password rules, etc.)  

---

## 🛠 Tech Stack

- **Frontend:** React.js (`frontend` folder)  
- **Backend:** Node.js + Express (`backend` folder)  
- **Database:** PostgreSQL  
- **Authentication:** JWT + bcrypt  

---

## 📋 Prerequisites

- Node.js (v16+)  
- npm or Yarn  
- PostgreSQL (local or hosted)  
- Git  

---

## 📂 Folder Structure


Setup & Run — Frontend
cd frontend
npm install
npm start
Frontend runs at 👉 http://localhost:3000

Environment variables
Backend — backend/.env

PORT=5000
DB_HOST=localhost
DB_USER=
DB_PASS=yourpassword
DB_NAME=store_rating
JWT_SECRET=your_jwt_secret
Frontend — frontend/.env (optional)

