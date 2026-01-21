import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getCurrentUser: () => api.get('/auth/me')
};

// Records API
export const recordsAPI = {
  create: (data) => api.post('/records', data),
  getPatientRecords: (patientId) => api.get(`/records/patient/${patientId || ''}`),
  getRecord: (id) => api.get(`/records/${id}`),
  update: (id, data) => api.put(`/records/${id}`, data),
  getHealthSummary: (patientId) => api.get(`/records/summary/${patientId || ''}`)
};

// Appointments API
export const appointmentsAPI = {
  create: (data) => api.post('/appointments', data),
  getAll: (patientId) => patientId ? api.get(`/appointments/patient/${patientId}`) : api.get('/appointments'),
  getUpcoming: () => api.get('/appointments/upcoming'),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  delete: (id) => api.delete(`/appointments/${id}`)
};

// Access API
export const accessAPI = {
  grantAccess: (data) => api.post('/access/grant', data),
  revokeAccess: (doctorId) => api.delete(`/access/revoke/${doctorId}`),
  getAccessGrants: () => api.get('/access/grants'),
  getDoctorAccesses: () => api.get('/access/doctor/accesses'),
  searchDoctors: (search) => api.get(`/access/doctors/search?search=${search}`)
};

// QR Code API
export const qrAPI = {
  generate: (patientId) => api.get(`/qr/generate/${patientId || ''}`),
  get: (patientId) => api.get(`/qr/${patientId || ''}`),
  scan: (qrData) => api.post('/qr/scan', { qrData })
};

// Alerts API
export const alertsAPI = {
  getHealthAlerts: (patientId) => api.get(`/alerts/${patientId || ''}`)
};

export default api;

