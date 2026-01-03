
# Video Upload & Streaming Application - Beginner's Guide

This guide will walk you through setting up the project from scratch, explaining every configuration detail.

## 1. Prerequisites

Before starting, ensure you have these installed:
- **Node.js**: Download and install from [nodejs.org](https://nodejs.org/). This allows you to run JavaScript outside the browser.
- **MongoDB**: You have two options:
    - **Option A (Easier for local dev)**: Install [MongoDB Community Server](https://www.mongodb.com/try/download/community) locally.
    - **Option B (Cloud)**: Create a free account on [MongoDB Atlas](https://www.mongodb.com/atlas) (covered in Deployment Guide).

## 2. Setting up the Backend (Server)

The backend handles the data, authentication, and file processing.

1.  **Navigate to the server folder**:
    Open your terminal/command prompt and run:
    ```bash
    cd server
    ```

2.  **Install Dependencies**:
    Download the necessary libraries (like express, mongoose) defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Configure Environment Variables (.env)**:
    - Create a new file inside the `server` folder named exactly `.env`.
    - Open `.env` in a text editor (Notepad, VS Code) and paste the following:

    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/videostreamapp
    JWT_SECRET=my_super_secure_secret_key_123
    ```

    **Explanation of variables:**
    - `PORT=5000`: The backend will run on this port (localhost:5000).
    - `MONGO_URI`: This is the address of your database.
        - `mongodb://localhost:27017`: The standard address for a local MongoDB installation.
        - `/videostreamapp`: This is the **Database Name**. You do **not** need to create this manually. MongoDB will create it automatically when the app first attempts to save data.
    - `JWT_SECRET`: This is a "password" used to encrypt user sessions (tokens).
        - **What to put?**: You can put ANY random string here. A long, random mix of letters and numbers is best for security.
        - **Example**: `cool_app_secret_998877`

    **Note on Collections**:
        - You do **not** need to create "Collections" (tables) manually.
        - The code uses `Mongoose` schemas. It will automatically create collections named `users` and `videos` inside the `videostreamapp` database when you run the app.

4.  **Start the Server**:
    ```bash
    npm start
    ```
    You should see: `Server started on port 5000` and `MongoDB Connected`.

## 3. Setting up the Frontend (Client)

The frontend is the user interface (React).

1.  **Open a NEW terminal window** (keep the server running in the first one).

2.  **Navigate to the client folder**:
    ```bash
    cd client
    ```

3.  **Install Dependencies**:
    ```bash
    npm install
    ```

4.  **Start the Frontend**:
    ```bash
    npm run dev
    ```
    You will see a link like `http://localhost:5173`. Open this in your browser.

## 4. How to Use the App

1.  **Register**: Click "Register".
    - **Username**: Any name.
    - **Email**: Any email (doesn't need to be real for this demo).
    - **Password**: Any password.
    - **Role**: Select **Editor** or **Admin** if you want to upload videos. "Viewer" can only watch.
2.  **Login**: Use the details you just created.
3.  **Upload**:
    - If you are an Editor/Admin, you will see a blue "Upload" button in the navbar.
    - Select an MP4 video file.
    - **Wait**: You will see a progress bar. After upload, the video will appear in the list.
4.  **Processing (Simulation)**:
    - The status will say `PROCESSING`.
    - **Wait 10 seconds**: The server simulates an AI check.
    - Ideally, it turns green (`SAFE`). Occasionally (20% chance), it turns red (`FLAGGED`) to demonstrate the safety feature.
5.  **Watch**: Click the card to open the player.

## 5. Troubleshooting

- **"MongoDB connection error"**: Make sure your MongoDB service is running. On Windows, open "Services" and check if "MongoDB Server" is Running.
- **"Upload failed"**: Ensure the `server/uploads` folder exists. (The code creates it, but good to check).
- **"Network Error"**: Ensure the Backend server is running on port 5000.
