import express from 'express';
import db from '../db.js';

const router = express.Router();

// POST bulk attendance (insert or update)
router.post('/', (req, res) => {
  try {
    const { records } = req.body; // [{ student_id, date, status }]
    
    const insertOrUpdate = db.transaction((records) => {
      const stmt = db.prepare(`
        INSERT INTO attendance (student_id, date, status) 
        VALUES (?, ?, ?)
        ON CONFLICT(student_id, date) 
        DO UPDATE SET status = excluded.status
      `);
      
      for (const record of records) {
        stmt.run(record.student_id, record.date, record.status);
      }
    });

    insertOrUpdate(records);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET attendance by date
router.get('/date/:date', (req, res) => {
  try {
    const attendance = db.prepare(`
      SELECT a.*, s.name, s.email 
      FROM attendance a
      JOIN students s ON a.student_id = s.id
      WHERE a.date = ?
      ORDER BY s.name
    `).all(req.params.date);
    
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET attendance by student
router.get('/student/:id', (req, res) => {
  try {
    const attendance = db.prepare(`
      SELECT * FROM attendance 
      WHERE student_id = ? 
      ORDER BY date DESC
    `).all(req.params.id);
    
    res.json({ success: true, data: attendance });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET monthly summary
router.get('/summary/:month', (req, res) => {
  try {
    const month = req.params.month; // YYYY-MM
    
    const summary = db.prepare(`
      SELECT 
        s.id,
        s.name,
        COUNT(CASE WHEN a.status = 'Present' THEN 1 END) as present_count,
        COUNT(CASE WHEN a.status = 'Absent' THEN 1 END) as absent_count,
        COUNT(*) as total_days,
        ROUND(COUNT(CASE WHEN a.status = 'Present' THEN 1 END) * 100.0 / COUNT(*), 2) as percentage
      FROM students s
      LEFT JOIN attendance a ON s.id = a.student_id AND a.date LIKE ?
      GROUP BY s.id, s.name
      ORDER BY s.name
    `).all(`${month}%`);
    
    res.json({ success: true, data: summary });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
