# API Documentation - Attendance Management System

## Base URL

```
http://localhost:5000/api
```

## Authentication

No authentication required in Phase 1.

---

## Response Format

All responses return JSON with this structure:

```json
{
  "success": true,
  "data": { /* response data */ }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message"
}
```

---

## Students API

### Get All Students

Get a list of all students, sorted alphabetically.

**Request**
```
GET /api/students
```

**Response**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "phone": "555-0101",
      "created_at": "2026-02-11T10:00:00Z"
    }
  ]
}
```

### Create Student

Add a new student to the system.

**Request**
```
POST /api/students
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234"
}
```

**Parameters**
- `name` (required): Student name
- `email` (optional): Email address
- `phone` (optional): Phone number

**Response**
```json
{
  "success": true,
  "data": {
    "id": 9
  }
}
```

### Update Student

Update an existing student's information.

**Request**
```
PUT /api/students/:id
Content-Type: application/json

{
  "name": "John Doe Updated",
  "email": "john.updated@example.com",
  "phone": "555-9999"
}
```

**Parameters**
- `id` (path, required): Student ID
- `name` (required): Updated name
- `email` (optional): Updated email
- `phone` (optional): Updated phone

**Response**
```json
{
  "success": true
}
```

### Delete Student

Remove a student from the system. Also removes all their attendance records.

**Request**
```
DELETE /api/students/:id
```

**Parameters**
- `id` (path, required): Student ID

**Response**
```json
{
  "success": true
}
```

---

## Attendance API

### Submit or Update Attendance

Submit or update attendance records for multiple students. Uses INSERT OR REPLACE logic to handle duplicates.

**Request**
```
POST /api/attendance
Content-Type: application/json

{
  "records": [
    {
      "student_id": 1,
      "date": "2026-02-11",
      "status": "Present"
    },
    {
      "student_id": 2,
      "date": "2026-02-11",
      "status": "Absent"
    }
  ]
}
```

**Parameters**
- `records` (array, required): Array of attendance records
  - `student_id` (integer, required): ID of student
  - `date` (string, required): Date in YYYY-MM-DD format
  - `status` (string, required): Either "Present" or "Absent"

**Response**
```json
{
  "success": true
}
```

**Note**: If a record with the same student_id and date already exists, it will be updated.

### Get Attendance by Date

Get all attendance records for a specific date.

**Request**
```
GET /api/attendance/date/2026-02-11
```

**Parameters**
- `date` (path, required): Date in YYYY-MM-DD format

**Response**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "student_id": 1,
      "date": "2026-02-11",
      "status": "Present",
      "name": "Alice Johnson",
      "email": "alice@example.com"
    },
    {
      "id": 2,
      "student_id": 2,
      "date": "2026-02-11",
      "status": "Absent",
      "name": "Bob Smith",
      "email": "bob@example.com"
    }
  ]
}
```

### Get Attendance by Student

Get attendance history for a specific student (most recent first).

**Request**
```
GET /api/attendance/student/1
```

**Parameters**
- `id` (path, required): Student ID

**Response**
```json
{
  "success": true,
  "data": [
    {
      "id": 156,
      "student_id": 1,
      "date": "2026-02-11",
      "status": "Present"
    },
    {
      "id": 155,
      "student_id": 1,
      "date": "2026-02-10",
      "status": "Absent"
    }
  ]
}
```

### Get Monthly Attendance Summary

Get attendance summary for a specific month with percentages.

**Request**
```
GET /api/attendance/summary/2026-02
```

**Parameters**
- `month` (path, required): Month in YYYY-MM format

**Response**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "present_count": 15,
      "absent_count": 3,
      "total_days": 18,
      "percentage": 83.33
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "present_count": 14,
      "absent_count": 4,
      "total_days": 18,
      "percentage": 77.78
    }
  ]
}
```

---

## Dashboard API

### Get Dashboard Statistics

Get today's attendance statistics.

**Request**
```
GET /api/dashboard
```

**Response**
```json
{
  "success": true,
  "data": {
    "totalStudents": 8,
    "presentToday": 7,
    "absentToday": 1,
    "attendancePercentage": 87.5
  }
}
```

---

## Usage Examples

### Using curl

```bash
# Get all students
curl http://localhost:5000/api/students

# Create a student
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","phone":"555-5678"}'

# Get attendance for a date
curl http://localhost:5000/api/attendance/date/2026-02-11

# Submit attendance
curl -X POST http://localhost:5000/api/attendance \
  -H "Content-Type: application/json" \
  -d '{
    "records": [
      {"student_id": 1, "date": "2026-02-11", "status": "Present"},
      {"student_id": 2, "date": "2026-02-11", "status": "Absent"}
    ]
  }'

# Get monthly summary
curl http://localhost:5000/api/attendance/summary/2026-02
```

### Using JavaScript/Fetch

```javascript
// Get all students
const response = await fetch('http://localhost:5000/api/students');
const data = await response.json();
console.log(data.data);

// Create student
const createResponse = await fetch('http://localhost:5000/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '555-5678'
  })
});
const createData = await createResponse.json();
console.log(createData);

// Submit attendance
const attendResponse = await fetch('http://localhost:5000/api/attendance', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    records: [
      { student_id: 1, date: '2026-02-11', status: 'Present' },
      { student_id: 2, date: '2026-02-11', status: 'Absent' }
    ]
  })
});
const attData = await attendResponse.json();
console.log(attData);
```

### Using Postman

1. Create a collection called "Attendance API"
2. Add requests:

**GET /api/students**
- Method: GET
- URL: `http://localhost:5000/api/students`

**POST /api/students**
- Method: POST
- URL: `http://localhost:5000/api/students`
- Body (JSON):
  ```json
  {
    "name": "New Student",
    "email": "email@example.com",
    "phone": "555-1234"
  }
  ```

**POST /api/attendance**
- Method: POST
- URL: `http://localhost:5000/api/attendance`
- Body (JSON):
  ```json
  {
    "records": [
      { "student_id": 1, "date": "2026-02-11", "status": "Present" },
      { "student_id": 2, "date": "2026-02-11", "status": "Absent" }
    ]
  }
  ```

---

## Error Handling

### Common Errors

**400 Bad Request - Invalid Data**
```json
{
  "success": false,
  "error": "Invalid attendance status. Use 'Present' or 'Absent'"
}
```

**404 Not Found - Student Not Found**
```json
{
  "success": false,
  "error": "Student not found"
}
```

**500 Internal Server Error**
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Rate Limiting

No rate limiting in Phase 1. Add as needed.

---

## CORS

CORS is enabled for all origins. In production, restrict to specific domains:

```javascript
// In server.js
app.use(cors({
  origin: ['http://localhost:3000', 'https://yourdomain.com'],
  credentials: true
}));
```

---

## Data Validation

Current validation:
- Student `name` is required
- Attendance `status` must be "Present" or "Absent"
- Attendance `date` must be in YYYY-MM-DD format
- Duplicate attendance records are replaced

---

## Future Enhancements

- [ ] Add pagination for large datasets
- [ ] Add search/filter parameters
- [ ] Add sorting options
- [ ] Add API versioning (/v1/api)
- [ ] Add request logging
- [ ] Add rate limiting
- [ ] Add authentication tokens
- [ ] Add input sanitization
- [ ] Add data validation middleware

---

## Support

For issues or questions, refer to:
- [README.md](./README.md) - Main documentation
- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Setup instructions
- View source code in `backend/routes/`

