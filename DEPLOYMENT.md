
# 🚀 Ultimate Beginner's Deployment Guide

> [!TIP]
> **Use the screenshots you see on your screen:**
> 1.  **For RENDER (The Internet)**: You need the "Drivers" connection string.
> 2.  **For COMPASS (Your Laptop)**: You need the "Compass" connection instructions.

---

## 🛠️ Part 1: Get the Connection String (MongoDB Atlas)

### 🔑 Forgot your Password?
If you forgot the password you created, you cannot see it. You must create a new one:
1.  On the left sidebar, click **Database Access** (under Data Services, Security).
2.  You will see your user (e.g., `admin`).
3.  Click **Edit** on the right side.
4.  Click **Edit Password** button.
5.  Click **Autogenerate Secure Password**.
6.  **COPY IT NOW** and paste it into a notepad.
7.  Click **Update User**.

### Get the Connection String
1.  Go back to **Database** on the left sidebar.
2.  Click **Connect** on your Cluster.
3.  **Click on "Drivers"** (The first option).
    *   **Copy the connection string** that appears (starts with `mongodb+srv://...`).
    *   **Replace `<password>`** with the NEW password you just copied.
    *   **SAVE THIS STRING.** This is your `MONGO_URI`. You will give this to **Render**.

---

## 🐙 Part 2: Put Code on GitHub

1.  **Create a Repo**: Go to [github.com/new](https://github.com/new).
2.  **Push Code**:
    ```bash
    git init
    git add .
    git commit -m "Deploying app"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
    git push -u origin main
    ```

---

## ☁️ Part 3: Deploy Backend (Render)

1.  **Go to [render.com](https://render.com/)**.
2.  **New Web Service** -> Connect GitHub Repo.
3.  **Settings**:
    *   **Root Directory**: `server` (Important!)
    *   **Build Command**: `npm install`
    *   **Start Command**: `npm start`
4.  **Environment Variables**:
    *   `MONGO_URI`: (Paste the "Drivers" string from Part 1)
    *   `JWT_SECRET`: `secret123`
    *   `PORT`: `5000`
5.  **Deploy**. Copy the URL (e.g., `https://safestream-api.onrender.com`).

---

## ⚡ Part 4: Deploy Frontend (Vercel)

1.  **Go to [vercel.com](https://vercel.com/)**.
2.  **Add New Project** -> Import GitHub Repo.
3.  **Settings**:
    *   **Root Directory**: Edit -> Select `client`.
4.  **Environment Variables**:
    *   `VITE_API_URL`: (Paste your **Render** URL, e.g., `https://safestream-api.onrender.com`)
    *   *NO trailing slash `/` at the end!*
5.  **Deploy**.

**Success!**
