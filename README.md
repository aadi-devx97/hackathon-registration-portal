# HackathonHub — Hackathon Registration Portal

A full-stack MERN application that allows participants to create accounts, verify their email addresses using OTP, log in securely, and register for a hackathon.

## Features

### Authentication & Security
- User signup with input validation
- Secure password hashing using bcrypt
- Six-digit email OTP verification
- OTP expiration after 10 minutes
- Resend verification OTP functionality
- JWT-based authentication
- Protected routes and API endpoints
- Rate limiting for authentication endpoints

### Hackathon Registration
- Participant information and academic details
- College selection with a custom "Other" option
- Project details and submission links
- Dynamic team member fields
- Registration confirmation email
- Dashboard displaying participant and registration details

### Email System
- Gmail API integration using Google OAuth2
- Automated OTP verification emails
- Registration confirmation emails
- Contact form email notifications
- No SMTP configuration required

### Additional Features
- Responsive user interface
- Protected dashboard and registration pages
- Frontend and backend input validation
- MongoDB database integration

##  Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Google APIs (Gmail API)
- Zod
- Express Rate Limit

##  Project Structure

```text
hackathon-registration-portal/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── config/
│       ├── pages/
│       └── App.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   │   ├── generate-gmail-token.js
│   │   └── test-gmail.js
│   ├── services/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   └── server.js
│
└── README.md
```

##  Getting Started

### Prerequisites

- Node.js and npm
- MongoDB database
- Google account
- Google Cloud project with Gmail API enabled

### 1. Clone the Repository

```bash
git clone https://github.com/aadi-devx97/hackathon-registration-portal.git

cd hackathon-registration-portal
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret

FRONTEND_URL=http://localhost:5173

# Google OAuth2 Configuration
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=your_google_redirect_uri
GOOGLE_REFRESH_TOKEN=your_google_refresh_token

# Email Sender Configuration
EMAIL_FROM_NAME=HackathonHub
EMAIL_FROM_ADDRESS=your_authorized_gmail_address
```

### 3. Configure Gmail API

HackathonHub uses the Gmail API with OAuth2 authentication to send emails.

To configure it:

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a Google Cloud project.
3. Enable the Gmail API.
4. Configure OAuth consent screen and create OAuth 2.0 credentials.
5. Add the required OAuth redirect URI.
6. Configure the Google OAuth variables in your backend `.env` file.
7. Run the token-generation script:

```bash
node scripts/generate-gmail-token.js
```

8. Open the authorization URL printed in the terminal.
9. Authorize the application using the Gmail account that will send emails.
10. Copy the generated refresh token into `GOOGLE_REFRESH_TOKEN` in your backend `.env` file.

**Important:** Keep your Google OAuth credentials and refresh token private. Never commit them to GitHub.

### 4. Start the Backend

From the backend directory:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at:

`http://localhost:5173`

##  Email & OTP Workflow

The application uses the following email workflow:

1. A participant signs up with their name, email, and password.
2. The backend hashes the password and generates a six-digit OTP.
3. The OTP is hashed before being stored in MongoDB.
4. The Gmail API sends the OTP to the participant.
5. The OTP expires after 10 minutes.
6. After successful verification, the OTP data is invalidated.
7. The verified participant can log in.
8. After successful hackathon registration, a confirmation email is sent.
9. Contact form submissions are delivered to the configured project-owner email address.

The Gmail API handles email delivery through HTTPS requests, avoiding SMTP port restrictions on hosting platforms such as Render.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/verify-otp` | Verify email OTP |
| POST | `/api/auth/resend-otp` | Resend verification OTP |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/user/me` | Get current user |
| POST | `/api/hackathon/register` | Submit hackathon registration |
| GET | `/api/hackathon/my-entry` | Get participant registration |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/health` | Check backend status |

##  Security

- Passwords are hashed using bcrypt before database storage.
- OTPs are hashed before being stored.
- OTPs expire after 10 minutes.
- OTP data is invalidated after successful verification.
- JWT authentication protects private routes.
- Backend input validation is implemented using Zod.
- Authentication and OTP endpoints use rate limiting.
- Sensitive credentials are stored in environment variables.

## 🌐 Deployment

**Frontend:**  
https://hackathon-registration-portal-six.vercel.app

**Backend API:**  
https://hackathon-registration-portal-5k8h.onrender.com

**GitHub Repository:**  
https://github.com/aadi-devx97/hackathon-registration-portal

## Project Status

HackathonHub is a full-stack hackathon registration platform built using the MERN stack, featuring authentication, email OTP verification, participant registration, and a protected dashboard.

---

Built as a full-stack development project.