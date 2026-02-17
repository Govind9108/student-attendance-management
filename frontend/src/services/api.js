const API_BASE = 'http://localhost:5000/api';

const api = {
  // Students
  getStudents: () => fetch(`${API_BASE}/students`).then(res => res.json()),
  createStudent: (data) => fetch(`${API_BASE}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  updateStudent: (id, data) => fetch(`${API_BASE}/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json()),
  deleteStudent: (id) => fetch(`${API_BASE}/students/${id}`, {
    method: 'DELETE'
  }).then(res => res.json()),

  // Attendance
  submitAttendance: (records) => fetch(`${API_BASE}/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ records })
  }).then(res => res.json()),
  getAttendanceByDate: (date) => fetch(`${API_BASE}/attendance/date/${date}`).then(res => res.json()),
  getAttendanceByStudent: (id) => fetch(`${API_BASE}/attendance/student/${id}`).then(res => res.json()),
  getMonthlySummary: (month) => fetch(`${API_BASE}/attendance/summary/${month}`).then(res => res.json()),

  // Dashboard
  getDashboardStats: () => fetch(`${API_BASE}/dashboard`).then(res => res.json())
};

export default api;