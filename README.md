# 🛡️ SecureCue - Cybersecurity Assistant

SecureCue is a full-stack, futuristic web application designed to monitor email-based data breaches, calculate threat levels via a custom Risk Engine, and provide users with actionable, jargon-free countermeasures to secure their digital footprint.

This project was built to demonstrate full-stack architecture, secure authentication, API integration (and mock fallbacks), and modern UI/UX design principles.

---

## ✨ Key Features & Technical Highlights

### 1. The "Have I Been Pwned" (HIBP) Integration & Dynamic Mock Engine
- **The Reality:** The HIBP API is the industry standard for breach data, but it is no longer free.
- **The Solution:** To ensure this app can be tested and demonstrated without incurring API costs, a **Dynamic Mock Data Engine** was built. 
- **How it works:** When the app detects a placeholder API key (`0000...`), it bypasses the API and generates a deterministic hash of the user's email input. This means `john@gmail.com` will always return the exact same simulated breaches, while `jane@example.com` will return a completely different set. This perfectly mimics live API behavior for demonstrations.

### 2. Custom Risk & Countermeasure Engine
- Instead of just telling a user "You were breached," the backend analyzes the specific data vectors exposed in the breach (e.g., passwords vs. geographic locations).
- A point-based algorithm calculates a **Risk Score** (Low, Medium, High).
- Based on the exposed data, the engine generates an array of **Specific Countermeasures** (e.g., "Change your password immediately" vs. "Beware of targeted phishing").

### 3. JWT Authentication & Security Architecture (`JWT_SECRET`)
- **JSON Web Tokens (JWT):** The app uses JWTs for stateless authentication. When a user logs in, the server generates a token acting as a digital ID badge.
- **The `JWT_SECRET`:** This environment variable is a critical security measure. It acts as the "invisible ink" signature the server uses to stamp the ID badge. If a hacker tries to forge a token, the server checks the signature against the `JWT_SECRET` stored safely in the `.env` file. If it doesn't match, access is denied.

### 4. Privacy-First Data Storage (SHA-256 Hashing)
- To protect user privacy, **emails are NEVER stored in plain text** in the database.
- Instead, emails are one-way hashed using the `crypto` library (SHA-256) before saving to MongoDB. This ensures that even if the database were compromised, the users' original emails remain hidden.
- Passwords are encrypted and salted using `bcryptjs`.

### 5. "Ethereal" Mock Email Alerts (No SMTP Required!)
- The app features a background cron-job (`node-cron`) designed to monitor breaches 24/7 and send email alerts.
- **The Problem:** Setting up real SMTP servers (like Gmail) for a portfolio demo is tedious and risks exposing personal credentials.
- **The Solution:** The app uses `nodemailer` paired with **Ethereal Email**. If no real SMTP credentials are provided in the `.env` file, the app automatically generates a temporary fake email account on the fly. When an alert triggers, it prints a URL to the backend terminal, allowing you to click and view the visually-rendered HTML email directly in your browser!

### 6. Futuristic Cyberpunk UI
- Built with React 19 and Tailwind CSS v4.
- Features a dark mode aesthetic (`bg-gray-950`) with neon cyan and pink accents, glowing box-shadows, glassmorphism (`backdrop-blur`), and monospaced tech typography to simulate a high-tech cybersecurity terminal.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the backend directory with the following variables:
   - `PORT=5000`
   - `MONGO_URI=mongodb+srv://<your_username>:<your_password>@cluster.mongodb.net/...` (Your MongoDB Atlas connection string)
   - `JWT_SECRET=your_super_secret_jwt_key_here` (The cryptographic signature for tokens)
   - `HIBP_API_KEY=00000000000000000000000000000000` (Leave as 0s to trigger the dynamic Mock Engine)
   - `FRONTEND_URL=http://localhost:5173`
   - *(Optional: Add `EMAIL_USER` and `EMAIL_PASS` if you want real emails instead of Ethereal test URLs)*
4. Start the backend server:
   ```bash
   npm run start
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

---

## 💻 Tech Stack
- **Frontend:** React.js, React Router, Tailwind CSS, Lucide Icons, Axios.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB & Mongoose.
- **Security:** Bcrypt, Node Crypto, JSONWebToken (JWT).
- **Utilities:** Node-Cron (automation), Nodemailer (Ethereal testing).
