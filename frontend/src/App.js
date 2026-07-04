import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import EnhancedLoginDashboard from './pages/EnhancedLoginDashboard';
import LoginSelect from './pages/LoginSelect';
import PatientLogin from './pages/PatientLogin';
import DoctorLogin from './pages/DoctorLogin';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import BookAppointment from './pages/BookAppointment';
import ManageAppointments from './pages/ManageAppointments';
import AccessControl from './pages/AccessControl';
import AIChatbot from './pages/AIChatbot';
import Patients from './pages/Patients';
import PatientRecords from './pages/PatientRecords';
import ManageRecords from './pages/ManageRecords';

const AppRoutes = () => {
  const { user, loading } = React.useContext(AuthContext);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Routes>
      <Route 
        path="/" 
        element={user ? <Navigate to="/dashboard" /> : <EnhancedLoginDashboard />} 
      />
      <Route 
        path="/home" 
        element={user ? <Navigate to="/dashboard" /> : <Home />} 
      />
      <Route 
        path="/login-select" 
        element={user ? <Navigate to="/dashboard" /> : <LoginSelect />} 
      />
      <Route 
        path="/login/patient" 
        element={user ? <Navigate to="/dashboard" /> : <PatientLogin />} 
      />
      <Route 
        path="/login/doctor" 
        element={user ? <Navigate to="/dashboard" /> : <DoctorLogin />} 
      />
      <Route 
        path="/login" 
        element={user ? <Navigate to="/dashboard" /> : <Login />} 
      />
      <Route 
        path="/register" 
        element={user ? <Navigate to="/dashboard" /> : <Register />} 
      />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Navbar />
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/book-appointment"
        element={
          <PrivateRoute allowedRoles={['patient']}>
            <Navbar />
            <BookAppointment />
          </PrivateRoute>
        }
      />
      <Route
        path="/access"
        element={
          <PrivateRoute allowedRoles={['patient']}>
            <Navbar />
            <AccessControl />
          </PrivateRoute>
        }
      />
      <Route
        path="/ai-chatbot"
        element={
          <PrivateRoute>
            <Navbar />
            <AIChatbot />
          </PrivateRoute>
        }
      />
      <Route
        path="/manage-appointments"
        element={
          <PrivateRoute allowedRoles={['doctor']}>
            <Navbar />
            <ManageAppointments />
          </PrivateRoute>
        }
      />
      <Route
        path="/patients"
        element={
          <PrivateRoute allowedRoles={['doctor']}>
            <Navbar />
            <Patients />
          </PrivateRoute>
        }
      />
      <Route
        path="/patient-records/:patientId"
        element={
          <PrivateRoute allowedRoles={['doctor']}>
            <Navbar />
            <PatientRecords />
          </PrivateRoute>
        }
      />
      <Route
        path="/manage-records/:patientId"
        element={
          <PrivateRoute allowedRoles={['doctor']}>
            <Navbar />
            <ManageRecords />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

