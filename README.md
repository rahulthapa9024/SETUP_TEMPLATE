## 🔐 Clerk → MongoDB Authentication Flow
<p align="center"> <img src="./ThumbNail.png" alt="Clerk to MongoDB Flow" /> </p>

A modern full-stack authentication setup powered by **Clerk** and **MongoDB**, where user data from sign-up and sign-in flows is securely processed through a backend API and stored in the database.


## ✨ Features

🔑 Authentication powered by Clerk

🗄️ User data stored in MongoDB

⚡ Pre-built auth flow (Sign up / Sign in)

🧩 Clean frontend + backend project structure

🌐 API-based data synchronization

🚀 Easy local setup


## ⚙️ Local Setup Guide

## 🖥️ Frontend Setup
Create .env file inside frontend/
<p>VITE_CLERK_PUBLISHABLE_KEY= your_clerk_publishable_key</p>

🔗 Get your key from:
👉 https://clerk.com/

## 🛠️ Backend Setup
Create .env file inside backend/
<p>DB_CONNECT_STRING= your_mongodb_connection_string</p>

🔗 Get MongoDB Atlas connection string from:
👉 https://www.mongodb.com/products/platform/atlas-database

## 📦 Install Dependencies

Run these commands in both frontend and backend folders:

```env
npm install
```

## ▶️ Run the Project Locally

Start both servers simultaneously:

```env
npm run dev
```
