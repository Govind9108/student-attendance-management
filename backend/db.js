import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = join(__dirname, 'attendance_data.json');

// Simple in-memory database with file persistence
class SimpleDB {
  constructor() {
    this.data = {
      students: [],
      attendance: [],
      nextStudentId: 1,
      nextAttendanceId: 1
    };
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(dbPath)) {
        const content = fs.readFileSync(dbPath, 'utf8');
        this.data = JSON.parse(content);
      } else {
        this.save();
      }
      console.log('✅ Database initialized');
    } catch (error) {
      console.error('Error loading database:', error);
      this.save();
    }
  }

  save() {
    try {
      fs.writeFileSync(dbPath, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (error) {
      console.error('Error saving database:', error);
    }
  }

  prepare(sql) {
    return {
      run: (...params) => {
        try {
          const result = this.executeInsert(sql, params);
          this.save();
          return result;
        } catch (error) {
          throw error;
        }
      },
      get: (...params) => {
        try {
          return this.executeSelect(sql, params)[0] || null;
        } catch (error) {
          throw error;
        }
      },
      all: (...params) => {
        try {
          return this.executeSelect(sql, params);
        } catch (error) {
          throw error;
        }
      }
    };
  }

  transaction(fn) {
    return (records) => {
      try {
        fn(records);
        this.save();
      } catch (error) {
        console.error('Transaction error:', error);
        throw error;
      }
    };
  }

  executeInsert(sql, params) {
    if (sql.includes('INSERT INTO students')) {
      const [name, email, phone] = params;
      const student = {
        id: this.data.nextStudentId++,
        name,
        email,
        phone,
        created_at: new Date().toISOString()
      };
      this.data.students.push(student);
      return { lastInsertRowid: student.id };
    } else if (sql.includes('INSERT INTO attendance') || sql.includes('ON CONFLICT')) {
      const [student_id, date, status] = params;
      const existing = this.data.attendance.find(a => a.student_id === student_id && a.date === date);
      if (existing) {
        existing.status = status;
      } else {
        this.data.attendance.push({
          id: this.data.nextAttendanceId++,
          student_id,
          date,
          status
        });
      }
      return { lastInsertRowid: this.data.nextAttendanceId - 1 };
    } else if (sql.includes('UPDATE students')) {
      const [name, email, phone, id] = params;
      const student = this.data.students.find(s => s.id === parseInt(id));
      if (student) {
        student.name = name;
        student.email = email;
        student.phone = phone;
      }
      return { changes: student ? 1 : 0 };
    } else if (sql.includes('DELETE FROM students')) {
      const [id] = params;
      const index = this.data.students.findIndex(s => s.id === parseInt(id));
      if (index !== -1) {
        this.data.students.splice(index, 1);
        // Also delete attendance records
        this.data.attendance = this.data.attendance.filter(a => a.student_id !== parseInt(id));
      }
      return { changes: index !== -1 ? 1 : 0 };
    } else if (sql.includes('DELETE FROM attendance')) {
      this.data.attendance = [];
      return { changes: this.data.attendance.length };
    }
    return { lastInsertRowid: 0 };
  }

  executeSelect(sql, params) {
    if (sql.includes('SELECT COUNT(*)')) {
      const count = sql.includes('FROM students') 
        ? this.data.students.length
        : this.data.attendance.length;
      return [{ count }];
    }

    if (sql.includes('COUNT(CASE WHEN status')) {
      // Dashboard stats
      const date = params[0];
      const present = this.data.attendance.filter(a => a.date === date && a.status === 'Present').length;
      const absent = this.data.attendance.filter(a => a.date === date && a.status === 'Absent').length;
      return [{ present, absent }];
    }

    if (sql.includes('SELECT * FROM students ORDER BY name')) {
      return this.data.students.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sql.includes('SELECT a.*, s.name') && sql.includes('WHERE a.date =')) {
      // Attendance by date with student names
      const date = params[0];
      return this.data.attendance
        .filter(a => a.date === date)
        .map(a => {
          const student = this.data.students.find(s => s.id === a.student_id);
          return {
            ...a,
            name: student ? student.name : 'Unknown',
            email: student ? student.email : null
          };
        })
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sql.includes('SELECT * FROM attendance') && sql.includes('WHERE student_id =')) {
      // Attendance by student
      const studentId = params[0];
      return this.data.attendance
        .filter(a => a.student_id === parseInt(studentId))
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    if (sql.includes('WHERE a.date LIKE')) {
      // Monthly summary
      const monthPattern = params[0];
      const month = monthPattern.split('%')[0];
      
      const summary = this.data.students.map(student => {
        const records = this.data.attendance.filter(a => 
          a.student_id === student.id && 
          a.date.startsWith(month)
        );
        const present = records.filter(r => r.status === 'Present').length;
        const absent = records.filter(r => r.status === 'Absent').length;
        const total = records.length;
        const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;
        
        return {
          id: student.id,
          name: student.name,
          present_count: present,
          absent_count: absent,
          total_days: total,
          percentage: parseFloat(percentage)
        };
      });
      
      return summary.sort((a, b) => a.name.localeCompare(b.name));
    }

    return [];
  }
}

const db = new SimpleDB();

export default db;
