import express from 'express';
import cors from 'cors';
import studentsRouter from './routes/students.js';
import attendanceRouter from './routes/attendance.js';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentsRouter);
app.use('/api/attendance', attendanceRouter);

// Dashboard stats endpoint
app.get('/api/dashboard', (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    const totalStudents = db.prepare('SELECT COUNT(*) as count FROM students').get().count;
    
    const todayStats = db.prepare(`
      SELECT 
        COUNT(CASE WHEN status = 'Present' THEN 1 END) as present,
        COUNT(CASE WHEN status = 'Absent' THEN 1 END) as absent
      FROM attendance 
      WHERE date = ?
    `).get(today);
    
    const percentage = totalStudents > 0 && (todayStats.present + todayStats.absent) > 0
      ? ((todayStats.present / (todayStats.present + todayStats.absent)) * 100).toFixed(2)
      : 0;
    
    res.json({
      success: true,
      data: {
        totalStudents,
        presentToday: todayStats.present || 0,
        absentToday: todayStats.absent || 0,
        attendancePercentage: parseFloat(percentage)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
