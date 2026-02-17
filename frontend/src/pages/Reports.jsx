import { useState, useEffect } from 'react';
import api from '../services/api';

function Reports() {
  const [reportType, setReportType] = useState('monthly');
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [students, setStudents] = useState([]);
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await api.getStudents();
      if (response.success) {
        setStudents(response.data);
      }
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      if (reportType === 'monthly') {
        const response = await api.getMonthlySummary(selectedMonth);
        if (response.success) {
          setReportData(response.data);
        }
      } else if (reportType === 'date') {
        const response = await api.getAttendanceByDate(selectedDate);
        if (response.success) {
          setReportData(response.data);
        }
      } else if (reportType === 'student' && selectedStudent) {
        const response = await api.getAttendanceByStudent(selectedStudent);
        if (response.success) {
          setReportData(response.data);
        }
      }
    } catch (error) {
      console.error('Error generating report:', error);
      setReportData([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const getStudentName = (studentId) => {
    const student = students.find(s => s.id === studentId);
    return student ? student.name : `Student ${studentId}`;
  };

  return (
    <div>
      <h1>Reports & Analytics</h1>

      <div className="card">
        <h2>Generate Report</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label><strong>Report Type:</strong></label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
            >
              <option value="monthly">Monthly Summary</option>
              <option value="date">Attendance by Date</option>
              <option value="student">Attendance by Student</option>
            </select>
          </div>

          {reportType === 'monthly' && (
            <div>
              <label><strong>Select Month:</strong></label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
          )}

          {reportType === 'date' && (
            <div>
              <label><strong>Select Date:</strong></label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
              />
            </div>
          )}

          {reportType === 'student' && (
            <div>
              <label><strong>Select Student:</strong></label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
              >
                <option value="">-- Select a Student --</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              onClick={generateReport}
              disabled={loading || (reportType === 'student' && !selectedStudent)}
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              {loading ? 'Loading...' : 'Generate Report'}
            </button>
          </div>
        </div>
      </div>

      {reportData.length > 0 && (
        <div className="card">
          <h2>Report Results</h2>
          {reportType === 'monthly' ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Present</th>
                  <th>Absent</th>
                  <th>Total Days</th>
                  <th>Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map(row => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.present_count || 0}</td>
                    <td>{row.absent_count || 0}</td>
                    <td>{row.total_days || 0}</td>
                    <td>
                      <strong>
                        {row.total_days > 0 ? row.percentage : 'N/A'}%
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : reportType === 'date' ? (
            <table className="table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map(row => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.email || '-'}</td>
                    <td>
                      <span
                        style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontWeight: 'bold',
                          backgroundColor: row.status === 'Present' ? '#d4edda' : '#f8d7da',
                          color: row.status === 'Present' ? '#155724' : '#721c24'
                        }}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map(row => (
                  <tr key={row.id}>
                    <td>{formatDate(row.date)}</td>
                    <td>
                      <span
                        style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '4px',
                          fontWeight: 'bold',
                          backgroundColor: row.status === 'Present' ? '#d4edda' : '#f8d7da',
                          color: row.status === 'Present' ? '#155724' : '#721c24'
                        }}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {reportData.length === 0 && !loading && (
        <div className="card" style={{ textAlign: 'center', color: '#666' }}>
          <p>No data available. Try generating a report.</p>
        </div>
      )}
    </div>
  );
}

export default Reports;
