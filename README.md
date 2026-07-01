# Secure Password Manager

A secure, full-stack password manager web application built using **React (Vite, TailwindCSS v4)** on the frontend and **Node.js (Express, MongoDB)** on the backend. This application allows users to register, verify their email with an OTP (One-Time Password) system, authenticate securely, and store their credentials safely using **AES-256-CBC encryption**.

---

## 🔒 Security & Encryption Features

Security is the core of this application. It implements several modern security practices:
- **AES-256-CBC Encryption**: All stored passwords are encrypted using a symmetric encryption key (`ENCRYPTION_KEY`) and a unique initialization vector (IV) generated per password. Decryption happens on the server before sending to authorized clients.
- **Secure Authentication**: User account passwords are hashed using **Bcrypt** before saving to the database.
- **Two-Factor OTP Verification**: Protects registrations via a secure email verification code dispatched using **Nodemailer** and Google OAuth2.
- **JWT Session Management**: Cookie-based HTTP-only session cookies protect dashboard access and API endpoints against CSRF and unauthorized requests.

---

## 🚀 Key Features

- **Email Registration & OTP Verification**: Ensures users register with valid email addresses.
- **Secure User Login/Logout**: Manages sessions using JWT stored in cookies.
- **Interactive Dashboard**: Search, filter, and view saved website details, usernames, and passwords.
- **Credential Storage**: Add credentials with website names, usernames, and passwords.
- **Preloader & Modern UI**: Smooth UI micro-interactions, clean glassmorphic panels, and responsive layout built with TailwindCSS v4.

---

## 🛠️ Technology Stack

### Frontend
- **React 19** & **Vite** (Rapid development and Fast Refresh)
- **TailwindCSS v4** (Modern utilities and fluid sizing)
- **React Router v7** (Declarative page routing)
- **Axios** (Promise-based HTTP client for API consumption)
- **Lucide React** (Crisp vector icons)

### Backend
- **Node.js** & **Express** (Robust API development)
- **MongoDB** & **Mongoose** (NoSQL schema-based database modeling)
- **Nodemailer** (Email dispatch with Google OAuth2 credentials)
- **Bcrypt** (Secure password hashing)
- **JSON Web Tokens (JWT)** (Secure stateless cookie authorization)
- **Crypto (Node standard library)** (For secure cryptographic functions)

---

## 📁 Directory Structure

```text
Password Manager/
├── Backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Route logic handlers (Register, Login, OTP, Dashboard, etc.)
│   │   ├── middlewares/     # JWT authentication and request validation
│   │   ├── models/          # Mongoose Schemas (User, Password)
│   │   ├── routes/          # Express API route endpoints
│   │   ├── services/        # Nodemailer email dispatch service
│   │   └── utils/           # AES-256 Encryption/Decryption helpers
│   ├── .env                 # Environment variables (private)
│   ├── server.js            # Express server entry point
│   └── package.json
│
└── Frontend/
    ├── src/
    │   ├── assets/          # Static assets & icons
    │   ├── components/      # Shared React components
    │   ├── pages/           # Page views (Landing, Login, Register, OTP, Dashboard)
    │   ├── App.jsx          # Main App routing setup
    │   └── main.jsx         # App mounting point
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚡ Getting Started

Follow these steps to run the application locally on your machine.

### Prerequisites
- **Node.js** (v16.x or higher)
- **MongoDB** (A local database instance or a MongoDB Atlas cloud connection URI)
- A **Google Cloud Project** with Gmail API enabled (for sending OTPs via Gmail OAuth2)

---

### 1. Backend Setup

1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the `Backend` root directory and populate it with the following configuration:
   ```env
   # Database connection
   MONGODB_URI=your_mongodb_connection_uri

   # JWT secret for signing auth tokens
   JWT_SECRET=your_32_byte_jwt_secret

   # AES-256 encryption key for credentials
   ENCRYPTION_KEY=your_32_byte_encryption_key

   # Nodemailer Gmail OAuth2 configuration
   EMAIL_USER=your_email@gmail.com
   CLIENT_ID=your_google_client_id
   CLIENT_SECRET=your_google_client_secret
   REFRESH_TOKEN=your_google_oauth2_refresh_token
   ```

4. Start the backend server:
   ```bash
   node server.js
   ```
   *The server runs on [http://localhost:3000](http://localhost:3000) by default.*

---

### 2. Frontend Setup

1. Navigate to the `Frontend` directory:
   ```bash
   cd ../Frontend
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The web app runs on [http://localhost:5173](http://localhost:5173).*

---

## 🔌 API Reference

### Authentication Routes (`/auth`)
* `POST /auth/register` - Create a new user account (takes `username`, `email`, `password`)
* `POST /auth/verification` - Verify registration OTP (takes `email`, `otp`)
* `POST /auth/login` - Authenticate user credentials and return HTTP-only auth cookie (takes `email` or `username`, and `password`)

### User Dashboard Routes (`/user`)
* `GET /user/dashboard` - Fetches all credentials stored by the authenticated user
* `POST /user/new` - Saves a new set of credentials (takes `websiteName`, `userName`, `password`)

### Utilities
* `GET /verify` - Verifies the current cookie session validity
* `GET /logout` - Clears the authentication token cookie

---

## 🛡️ License

This project is open-source and available under the [ISC License](LICENSE).
