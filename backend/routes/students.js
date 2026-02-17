import express from 'express';
import db from '../db.js';

const router = express.Router();

// GET all students
router.get('/', (req, res) => {
  try {
    const students = db.prepare('SELECT * FROM students ORDER BY name').all();
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST create student
router.post('/', (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const stmt = db.prepare('INSERT INTO students (name, email, phone) VALUES (?, ?, ?)');
    const result = stmt.run(name, email, phone);
    res.json({ success: true, data: { id: result.lastInsertRowid } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT update student
router.put('/:id', (req, res) => {
  try {
    const { name, email, phone } = req.body;
    const stmt = db.prepare('UPDATE students SET name = ?, email = ?, phone = ? WHERE id = ?');
    stmt.run(name, email, phone, req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE student
router.delete('/:id', (req, res) => {
  try {
    const stmt = db.prepare('DELETE FROM students WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
