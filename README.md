# MediVault: Smart Medical Records Management System

A secure, blockchain-inspired platform for managing medical records with role-based access control, appointment management, and AI-powered health assistant.

## Features

- 🔐 Secure authentication for patients and doctors (separate login portals)
- 📊 Personalized health dashboards
- 📅 Appointment booking and management system
- 🏥 Patient-doctor appointment workflow (request → approve → complete)
- ⏱️ Time-based access control for doctor access
- 🤖 AI Chatbot powered by Google Gemini for health assistance
- 💡 AI-generated health insights based on medical records
- 🔄 Real-time health alerts and notifications
- 👥 Patient access control management

## Tech Stack

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **AI**: Google Gemini API for intelligent health assistance

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install frontend dependencies:
```bash
cd frontend && npm install
```

Or use the combined command:
```bash
npm run install-all
```

3. Create a `.env` file in the `backend` directory:
```
MONGODB_URI=mongodb://localhost:27017/medivault
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
GEMINI_API_KEY=your-gemini-api-key-here
```

   **Get Gemini API Key**: Visit https://makersuite.google.com/app/apikey to get your free API key
   
   **Note**: For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/medivault`

4. Start the backend server (from root directory):
```bash
npm run dev
```

   Or from the backend directory:
```bash
cd backend && npm run dev
```

5. In a new terminal, start the frontend:
```bash
npm run client
```

   Or from the frontend directory:
```bash
cd frontend && npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
MediVault/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── public/
└── package.json
```

## Usage

### Patient Features
- Register/Login via dedicated patient portal
- View personalized health dashboard
- Book appointments with doctors
- View past visits and upcoming appointments
- Manage access grants for doctors
- View health alerts and notifications
- Chat with AI assistant for health queries
- Get AI-generated health insights

### Doctor Features
- Register/Login via dedicated doctor portal
- Manage appointment requests (approve/reject)
- View patient records (with granted access)
- View patient health summaries
- Chat with AI assistant for medical information
- View list of patients with granted access

## License

ISC

