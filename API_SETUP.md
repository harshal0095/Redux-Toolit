# API Setup with db.json & JSON-Server

## 📋 Project Overview
This Student Admission Management System now uses **json-server** to manage student data with persistent storage in `db.json`.

## 🚀 Running the Project

### Option 1: Full Development Mode (Both Server & App)
Run both the React dev server and JSON-Server simultaneously:

```bash
npm run dev:full
```

This will start:
- **React App**: http://localhost:5173 (or next available port)
- **JSON-Server API**: http://localhost:3000

### Option 2: Run Separately (If you prefer)

**Terminal 1 - Start JSON-Server:**
```bash
npm run server
```
JSON-Server will run on: `http://localhost:3000`

**Terminal 2 - Start React Dev Server:**
```bash
npm run dev
```
React app will run on: `http://localhost:5173` (or next available)

## 📁 Database Structure

### db.json
Contains a `students` array with the following structure:
```json
{
  "students": [
    {
      "id": 1,
      "name": "Student Name",
      "course": "B.Tech - Computer Science",
      "email": "student@example.com",
      "mobileNumber": "9876543210",
      "admissionDate": "2024-01-15"
    }
  ]
}
```

## 🔌 API Endpoints

All requests go to: `http://localhost:3000/students`

### GET - Fetch All Students
```
GET /students
```
Returns array of all students

### POST - Add New Student
```
POST /students
Content-Type: application/json

{
  "name": "John Doe",
  "course": "B.Tech - Computer Science",
  "email": "john@example.com",
  "mobileNumber": "9876543210",
  "admissionDate": "2024-01-15"
}
```

### PUT - Update Student
```
PUT /students/:id
Content-Type: application/json

{
  "id": 1,
  "name": "Updated Name",
  "course": "B.Tech - Computer Science",
  "email": "updated@example.com",
  "mobileNumber": "9876543210",
  "admissionDate": "2024-01-15"
}
```

### DELETE - Delete Student
```
DELETE /students/:id
```

## 🔄 Redux Integration

### Available Actions (studentSlice.js)
- `fetchStudentsAsync()` - Load all students on app start
- `addStudentAsync(student)` - Add new student
- `updateStudentAsync(student)` - Update existing student
- `deleteStudentAsync(id)` - Delete student by ID

### State Structure
```javascript
{
  students: {
    list: [],        // Array of students
    loading: false,  // Loading state
    error: null      // Error message
  }
}
```

## 📦 Dependencies
- **axios** - HTTP client for API calls
- **json-server** - REST API for db.json
- **concurrently** - Run multiple npm scripts simultaneously
- **Redux Toolkit** - State management
- **React Redux** - React binding for Redux

## ⚙️ Configuration

### Change API Port
Edit `studentSlice.js` and modify:
```javascript
const API_URL = 'http://localhost:3000/students';
```

### Change DB File Location
In `package.json`, modify the server script:
```bash
"server": "json-server --watch db.json --port 3000"
```

## 💾 Data Persistence

All changes made through the app are automatically saved to `db.json`:
- Add student → Written to db.json
- Update student → Updated in db.json
- Delete student → Removed from db.json

The file is watched by json-server, so changes persist between sessions.

## 🧪 Testing with curl

### Get all students
```bash
curl http://localhost:3000/students
```

### Add student
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","course":"B.Tech - Computer Science","email":"test@example.com","mobileNumber":"1234567890","admissionDate":"2024-01-01"}'
```

### Update student
```bash
curl -X PUT http://localhost:3000/students/1 \
  -H "Content-Type: application/json" \
  -d '{"id":1,"name":"Updated","course":"B.Tech - Computer Science","email":"updated@example.com","mobileNumber":"1234567890","admissionDate":"2024-01-01"}'
```

### Delete student
```bash
curl -X DELETE http://localhost:3000/students/1
```

## 📝 Sample Data

The project includes 5 sample students in `db.json`:
1. Rahul Kumar (Computer Science)
2. Priya Sharma (Electronics)
3. Amit Patel (Economics)
4. Neha Singh (Management)
5. Vikram Das (Mechanical)

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, modify `package.json`:
```bash
"server": "json-server --watch db.json --port 3001"
```
Then update `API_URL` in `studentSlice.js` to `http://localhost:3001/students`

### API Connection Failed
- Ensure json-server is running: `npm run server`
- Check that `db.json` exists in project root
- Verify API_URL in `studentSlice.js` matches the server port

### Data Not Persisting
- Check that `db.json` is writable
- Verify json-server is watching the file (should show in logs)
- Restart json-server to reload db.json

## 📚 For Production

For production deployment:
1. Set up a real backend API (Node.js, Python, etc.)
2. Update `API_URL` in `studentSlice.js` to your production API
3. Remove json-server from dependencies
4. Build: `npm run build`
