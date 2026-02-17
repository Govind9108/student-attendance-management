import { useState, useEffect } from 'react';
import api from '../services/api';

function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadStudents();
    loadAttendanceForDate(selectedDate);
  }, []);

  useEffect(() => {
    loadAttendanceForDate(selectedDate);
  }, [selectedDate]);

  const loadStudents = async () => {
    try {
      const response = await api.getStudents();
      if (response.success) {
        setStudents(response.data);
        // Initialize attendance state
        const initialAttendance = {};
        response.data.forEach(student => {
          initialAttendance[student.id] = null;
        });
        setAttendance(initialAttendance);
      }
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const loadAttendanceForDate = async (date) => {
    try {
      const response = await api.getAttendanceByDate(date);
      if (response.success) {
        const attendanceMap = {};
        response.data.forEach(record => {
          attendanceMap[record.student_id] = record.status;
        });
        setAttendance(attendanceMap);
      }
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const records = Object.entries(attendance)
        .filter(([_, status]) => status !== null && status !== undefined)
        .map(([studentId, status]) => ({
          student_id: parseInt(studentId),
          date: selectedDate,
          status: status
        }));

      if (records.length === 0) {
        alert('Please mark attendance for at least one student');
        setLoading(false);
        return;
      }

      const response = await api.submitAttendance(records);
      if (response.success) {
        alert('Attendance saved successfully!');
        loadAttendanceForDate(selectedDate);
      }
    } catch (error) {
      console.error('Error saving attendance:', error);
      alert('Error saving attendance');
    } finally {
      setLoading(false);
    }
  };

  const markAllPresent = () => {
    const updated = {};
    students.forEach(student => {
      updated[student.id] = 'Present';
    });
    setAttendance(updated);
  };

  const markAllAbsent = () => {
    const updated = {};
    students.forEach(student => {
      updated[student.id] = 'Absent';
    });
    setAttendance(updated);
  };

  const presentCount = Object.values(attendance).filter(s => s === 'Present').length;
  const absentCount = Object.values(attendance).filter(s => s === 'Absent').length;

  return (
    <div>
      <h1>Mark Attendance</h1>

      <div className="card">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <label><strong>Select Date:</strong></label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
            />
          </div>
          <div>
            <span style={{ fontSize: '0.9rem', color: '#666' }}>
              Present: <strong>{presentCount}</strong> | Absent: <strong>{absentCount}</strong>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="attendance-list">
            {students.map(student => (
              <div key={student.id} className="attendance-item">
                <div>
                  <div><strong>{student.name}</strong></div>
                  <div style={{ fontSize: '0.85rem', color: '#666' }}>
                    {student.email || 'No email'}
                  </div>
                </div>
                <div className="status-toggle">
                  <button
                    type="button"
                    className={`status-btn ${
                      attendance[student.id] === 'Present' ? 'active present' : ''
                    }`}
                    onClick={() => handleStatusChange(student.id, 'Present')}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    className={`status-btn ${
                      attendance[student.id] === 'Absent' ? 'active absent' : ''
                    }`}
                    onClick={() => handleStatusChange(student.id, 'Absent')}
                  >
                    Absent
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={markAllPresent}
            >
              Mark All Present
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={markAllAbsent}
            >
              Mark All Absent
            </button>
            <button
              type="submit"
              className="btn btn-success"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Submit Attendance'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Attendance;
