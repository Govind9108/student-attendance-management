import db from './db.js';

const seedData = () => {
  try {
    // Clear existing data
    db.data.attendance = [];
    db.data.students = [];
    db.data.nextStudentId = 1;
    db.data.nextAttendanceId = 1;

    const students = [
      { name: 'Alice Johnson', email: 'alice@example.com', phone: '555-0101' },
      { name: 'Bob Smith', email: 'bob@example.com', phone: '555-0102' },
      { name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0103' },
      { name: 'Diana Prince', email: 'diana@example.com', phone: '555-0104' },
      { name: 'Eve Wilson', email: 'eve@example.com', phone: '555-0105' },
      { name: 'Frank Miller', email: 'frank@example.com', phone: '555-0106' },
      { name: 'Grace Lee', email: 'grace@example.com', phone: '555-0107' },
      { name: 'Henry Davis', email: 'henry@example.com', phone: '555-0108' }
    ];

    const studentStmt = db.prepare('INSERT INTO students (name, email, phone) VALUES (?, ?, ?)');
    let studentIds = [];
    
    for (const student of students) {
      const result = studentStmt.run(student.name, student.email, student.phone);
      studentIds.push(result.lastInsertRowid);
    }

    console.log(`✅ Inserted ${studentIds.length} students`);

    // Generate sample attendance for last 30 days
    const attendanceStmt = db.prepare(
      'INSERT INTO attendance (student_id, date, status) VALUES (?, ?, ?)'
    );

    const today = new Date();
    let attendanceCount = 0;

    for (let daysAgo = 0; daysAgo < 30; daysAgo++) {
      const date = new Date(today);
      date.setDate(date.getDate() - daysAgo);
      
      // Skip weekends
      const dayOfWeek = date.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) continue;

      const dateStr = date.toISOString().split('T')[0];

      for (const studentId of studentIds) {
        const status = Math.random() < 0.8 ? 'Present' : 'Absent';
        try {
          attendanceStmt.run(studentId, dateStr, status);
          attendanceCount++;
        } catch (error) {
          // Ignore duplicate entries
        }
      }
    }

    console.log(`✅ Inserted ${attendanceCount} attendance records`);
    console.log('✨ Database seeding complete!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
  }
};

seedData();
