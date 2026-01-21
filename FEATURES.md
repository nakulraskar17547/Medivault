# MediVault Features Documentation

## Overview

MediVault is a comprehensive medical records management system built with the MERN stack (MongoDB, Express, React, Node.js). It provides secure, role-based access to medical records with AI-powered insights and QR code emergency access.

## Core Features

### 1. Authentication & Authorization

- **User Registration**: Separate registration flows for patients and doctors
- **Secure Login**: JWT-based authentication
- **Role-Based Access Control**: Different permissions for patients and doctors
- **Session Management**: Persistent login sessions with token storage

### 2. Patient Features

#### Dashboard
- **Health Summary**: Overview of total visits, active medications, and latest vital signs
- **Recent Visits**: Quick view of the last 5 medical visits
- **Upcoming Appointments**: List of scheduled appointments
- **Health Alerts**: AI-powered alerts and reminders

#### Medical Records
- View complete medical history
- See diagnosis, symptoms, vital signs, medications, and lab results
- Track visit dates and doctor information

#### Access Control
- **Grant Access**: Patients can grant time-limited access to doctors
- **Duration Control**: Set access duration in hours (1-720 hours)
- **Revoke Access**: Instantly revoke doctor access at any time
- **Access History**: View all active access grants with expiration times
- **Doctor Search**: Search doctors by name, specialization, or hospital

#### QR Code
- **Generate QR Code**: Create a unique QR code for emergency access
- **Download QR Code**: Save QR code as an image file
- **Regenerate**: Create a new QR code at any time
- **Emergency Access**: QR code contains patient ID for quick access

### 3. Doctor Features

#### Dashboard
- View upcoming appointments
- Access patient records (with time-based permissions)
- View health alerts for patients

#### Patient Management
- **View Patients**: List all patients who have granted access
- **Access Status**: See expiration times and remaining access hours
- **Patient Records**: Full access to medical records when permission is granted
- **Health Summaries**: Quick overview of patient health status

#### QR Code Scanner
- **Scan QR Codes**: Use camera to scan patient QR codes
- **Emergency Access**: Access basic patient info even without granted access
- **Full Access**: View complete records if access is granted
- **Quick Lookup**: Instant access to patient information

### 4. Medical Records Management

#### Record Creation
- **Visit Types**: Consultation, checkup, emergency, surgery, lab, other
- **Diagnosis**: Record primary diagnosis
- **Symptoms**: List multiple symptoms
- **Vital Signs**: Blood pressure, heart rate, temperature, weight, height, oxygen saturation
- **Medications**: Name, dosage, frequency, duration, start/end dates
- **Lab Results**: Test name, result, unit, normal range, date
- **Notes**: Additional doctor notes
- **Attachments**: Support for file attachments (structure ready)

#### Record Access
- **Patient Access**: Patients can view all their records
- **Doctor Access**: Doctors can view records only with granted access
- **Time-Based Access**: Access automatically expires based on patient settings
- **Access Verification**: System checks access grants before allowing record access

### 5. Appointment Management

#### Features
- **Create Appointments**: Schedule new appointments
- **View Appointments**: See all appointments (past and upcoming)
- **Update Appointments**: Modify appointment details
- **Cancel Appointments**: Delete or cancel appointments
- **Status Tracking**: Scheduled, completed, cancelled, rescheduled

#### Filtering
- **Upcoming Appointments**: Filter to show only future appointments
- **Patient-Specific**: View appointments for specific patients (doctors)
- **Date Sorting**: Appointments sorted by date and time

### 6. AI-Powered Health Alerts

#### Alert Types

**Vital Signs Alerts:**
- High blood pressure detection (>140/90)
- Elevated heart rate (>100 bpm)
- Low oxygen saturation (<95%)
- Fever detection (>100.4°F)

**Lab Results Alerts:**
- Abnormal test results (outside normal range)
- Severity classification (high/medium/low)

**Medication Reminders:**
- Medications ending soon (within 7 days)
- Active medication tracking

**Appointment Reminders:**
- Upcoming appointments (within 3 days)

**Care Gap Alerts:**
- Long time since last visit (>6 months)
- Recommendations for routine check-ups

#### Alert Features
- **Severity Levels**: High, medium, low
- **Categorization**: Vital signs, lab results, medications, appointments, care gaps
- **Recommendations**: Actionable recommendations for each alert
- **Recent Alerts**: Focus on alerts from the last 30 days
- **Sorting**: Alerts sorted by severity and date

### 7. Data Synchronization

- **Real-Time Updates**: Changes reflect immediately across the system
- **Consistent Data**: MongoDB ensures data consistency
- **Automatic Expiration**: Access grants automatically expire based on time
- **Status Updates**: Appointment and access status updates in real-time

### 8. Security Features

- **Password Hashing**: Bcrypt encryption for passwords
- **JWT Tokens**: Secure token-based authentication
- **Access Control**: Time-based access grants
- **Role-Based Permissions**: Different access levels for patients and doctors
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Configured CORS for API security

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Medical Records
- `POST /api/records` - Create medical record
- `GET /api/records/patient/:patientId` - Get patient records
- `GET /api/records/:id` - Get single record
- `PUT /api/records/:id` - Update record
- `GET /api/records/summary/:patientId` - Get health summary

### Appointments
- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - Get all appointments
- `GET /api/appointments/upcoming` - Get upcoming appointments
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Delete appointment

### Access Control
- `POST /api/access/grant` - Grant doctor access
- `DELETE /api/access/revoke/:doctorId` - Revoke access
- `GET /api/access/grants` - Get patient's access grants
- `GET /api/access/doctor/accesses` - Get doctor's patient accesses
- `GET /api/access/doctors/search` - Search doctors

### QR Codes
- `GET /api/qr/generate/:patientId` - Generate QR code
- `GET /api/qr/:patientId` - Get QR code
- `POST /api/qr/scan` - Scan QR code

### Health Alerts
- `GET /api/alerts/:patientId` - Get health alerts

## Database Models

### User
- Patient and doctor profiles
- Authentication credentials
- Role-based fields
- QR code storage

### MedicalRecord
- Patient and doctor references
- Visit information
- Diagnosis and symptoms
- Vital signs
- Medications
- Lab results
- Notes and attachments

### Appointment
- Patient and doctor references
- Date and time
- Reason and status
- Notes

### AccessGrant
- Patient and doctor references
- Grant and expiration timestamps
- Active status
- Access type

## Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **MongoDB**: Database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication tokens
- **Bcrypt**: Password hashing
- **QRCode**: QR code generation

### Frontend
- **React**: UI library
- **React Router**: Routing
- **Axios**: HTTP client
- **QRCode.react**: QR code display
- **react-qr-reader**: QR code scanning
- **date-fns**: Date formatting

## Future Enhancements

Potential features for future versions:
- File upload for medical documents
- Email notifications for appointments and alerts
- SMS reminders
- Advanced AI/ML for health predictions
- Integration with lab systems
- Mobile app (React Native)
- Multi-language support
- Advanced analytics and reporting
- Telemedicine features
- Prescription management
- Insurance integration

