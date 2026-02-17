# Attendance Management System

A complete full-stack attendance tracking application built with React (Vite), Node.js + Express, and SQLite. Perfect for demo projects and team portability.

## 🎯 Features

- **Dashboard**: View real-time attendance statistics
- **Student Management**: Add, edit, and delete students
- **Attendance Marking**: Mark attendance (Present/Absent) for students
- **Reports & Analytics**: 
  - Monthly summary with attendance percentages
  - Attendance by date
  - Individual student attendance records
- **No Authentication**: Simplified for demo purposes
- **Clean, Modular Code**: Production-style structure
- **Lightweight Dependencies**: No heavy frameworks or ORMs

## 🏗 Tech Stack

- **Frontend**: React 18 + Vite 5
- **Backend**: Express 4 + Node.js
- **Database**: SQLite3 (file-based, no server needed)
- **Styling**: Plain CSS (no Material UI or Bootstrap)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git (optional)

## 🚀 Installation & Setup

### 1. Clone or Download the Project

```bash
cd attendence-test-project
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Seed the database with sample data (optional)
node seed.js

# Start the backend server
npm run dev
```

The backend server will run on `http://localhost:5000`

**Backend Output:**
```
✅ Database initialized
🚀 Server running on http://localhost:5000
```

### 3. Frontend Setup (in a new terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

**Frontend Output:**
```
Local:   http://localhost:3000/
```

## 📂 Project Structure

```
attendence-test-project/
├── backend/
│   ├── server.js              # Express app setup
│   ├── db.js                  # SQLite database initialization
│   ├── seed.js                # Sample data seeder
│   ├── package.json           # Backend dependencies
│   ├── attendance.db          # SQLite database file (auto-created)
│   ├── routes/
│   │   ├── students.js        # Student CRUD endpoints
│   │   └── attendance.js      # Attendance endpoints
│   ├── controllers/           # (For future use)
│   └── models/                # (For future use)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main app component with routing
│   │   ├── main.jsx           # React entry point
│   │   ├── index.css          # Global styles
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx  # Dashboard with statistics
│   │   │   ├── Students.jsx   # Student management
│   │   │   ├── Attendance.jsx # Mark attendance
│   │   │   └── Reports.jsx    # Reports & analytics
│   │   ├── components/        # (For future use)
│   │   └── services/
│   │       └── api.js         # API service client
│   ├── index.html             # HTML entry point
│   ├── vite.config.js         # Vite configuration
│   └── package.json           # Frontend dependencies
│
└── README.md                  # This file
```

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api`

#### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

#### Attendance
- `POST /api/attendance` - Submit/update attendance records
- `GET /api/attendance/date/:date` - Get attendance for a specific date
- `GET /api/attendance/student/:id` - Get attendance history of a student
- `GET /api/attendance/summary/:month` - Get monthly attendance summary

#### Dashboard
- `GET /api/dashboard` - Get today's attendance statistics

## 🗄 Database Schema

### Students Table
```sql
CREATE TABLE students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
```

### Attendance Table
```sql
CREATE TABLE attendance (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  date TEXT NOT NULL (YYYY-MM-DD format),
  status TEXT CHECK(status IN ('Present','Absent')),
  UNIQUE(student_id, date),
  FOREIGN KEY(student_id) REFERENCES students(id) ON DELETE CASCADE
);
```

## 🖥 Frontend Pages

### 1. Dashboard
- Total students count
- Present today
- Absent today
- Today's attendance percentage
- Real-time stats from API

### 2. Students
- Add new student form
- Students list table
- Edit student inline
- Delete student with confirmation

### 3. Attendance
- Date picker (defaults to today)
- List of all students with toggle buttons
- Mark/unmark as Present or Absent
- Quick actions: Mark All Present, Mark All Absent
- Submit all records at once

### 4. Reports
- **Monthly Summary**: View attendance percentage by student
- **Attendance by Date**: See who was present/absent on a specific date
- **Attendance by Student**: View individual student's attendance history

## 🛠 Development

### Backend Development
The backend uses:
- **better-sqlite3**: For synchronous SQLite operations
- **Express**: For HTTP server and routing
- **CORS**: For cross-origin requests

```bash
# Terminal 1: Run backend
cd backend
npm run dev
```

### Frontend Development
The frontend uses:
- **React 18**: With hooks for state management
- **React Router**: For navigation
- **Vite**: For fast development and bundling

```bash
# Terminal 2: Run frontend
cd frontend
npm run dev
```

## 🔧 Environment Variables (Optional)

### Backend (.env or process.env)
```
PORT=5000
```

### Frontend (hardcoded in services/api.js)
```
VITE_API_BASE=http://localhost:5000/api
```

## 📊 Sample Data

Run the seeder to populate the database with 8 sample students and 30 days of attendance records:

```bash
cd backend
node seed.js
```

**Output:**
```
✅ Inserted 8 students
✅ Inserted 160 attendance records
✨ Database seeding complete!
```

## 🧪 Testing the Application

1. **Add Students**: Navigate to Students page → Fill form → Add New Student
2. **Mark Attendance**: Go to Attendance page → Select date → Toggle Present/Absent → Submit
3. **View Dashboard**: Dashboard shows real-time statistics
4. **Generate Reports**: Reports page → Select filter → Generate Report

## 🚢 Production Build

### Frontend
```bash
cd frontend
npm run build
# Output: dist/ folder
```

### Backend
Already production-ready. Just run `npm start` (or configure as needed).

## 📝 Notes

- **No Authentication**: Phase 1 is public. Add authentication in Phase 2 if needed.
- **SQLite**: File-based database (attendance.db) - no external database server required
- **CORS Enabled**: Frontend and backend can run on different ports
- **Date Format**: All dates use ISO format (YYYY-MM-DD)
- **Attendance Status**: Only 'Present' or 'Absent' allowed
- **Duplicate Prevention**: Using UNIQUE constraint on (student_id, date)

## 🐛 Troubleshooting

### Backend won't start
```bash
# Clear database and reseed
cd backend
rm attendance.db
node seed.js
npm run dev
```

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check CORS is enabled (it is by default)
- Verify API_BASE URL in frontend/src/services/api.js

### Port already in use
```bash
# Change backend port in server.js (update PORT variable)
# Change frontend port in vite.config.js
```

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [SQLite3 Documentation](https://www.sqlite.org)
- [Vite Guide](https://vitejs.dev)

## 📄 License

MIT - Feel free to use this project for your team or learning purposes.

## ✨ Future Enhancements (Phase 2+)

- [ ] User authentication and authorization
- [ ] Role-based access (Admin, Teacher, Parent)
- [ ] Email notifications
- [ ] SMS attendance alerts
- [ ] Parents portal
- [ ] Holiday management
- [ ] Late arrival tracking
- [ ] Data export to CSV/PDF
- [ ] Mobile app version
- [ ] Cloud deployment

## 🤝 Contributing

Feel free to fork, modify, and customize this project for your needs!

---

**Built with ❤️ for easy project portability and team collaboration**
