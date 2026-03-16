import { useState } from 'react'
import './App.css'

function App() {
  const [role, setRole] = useState(null)

  if (!role) {
    return (
      <div className="role-selector">
        <h1>E-Learning Dashboard</h1>
        <p>Select your role:</p>
        <button onClick={() => setRole('student')}>Student</button>
        <button onClick={() => setRole('teacher')}>Teacher</button>
        <button onClick={() => setRole('admin')}>Admin</button>
      </div>
    )
  }

  return (
    <div className="app">
      <header>
        <h1>E-Learning Dashboard - {role.charAt(0).toUpperCase() + role.slice(1)}</h1>
        <button onClick={() => setRole(null)}>Logout</button>
      </header>
      <main>
        {role === 'student' && <StudentView />}
        {role === 'teacher' && <TeacherView />}
        {role === 'admin' && <AdminView />}
      </main>
    </div>
  )
}

function StudentView() {
  const courses = [
    { id: 1, name: 'React Basics', progress: 75 },
    { id: 2, name: 'JavaScript Fundamentals', progress: 50 },
    { id: 3, name: 'CSS Styling', progress: 90 }
  ]

  return (
    <div>
      <h2>My Courses</h2>
      <ul>
        {courses.map(course => (
          <li key={course.id}>
            {course.name} - Progress: {course.progress}%
          </li>
        ))}
      </ul>
    </div>
  )
}

function TeacherView() {
  const courses = [
    { id: 1, name: 'React Basics', students: 25 },
    { id: 2, name: 'JavaScript Fundamentals', students: 30 },
    { id: 3, name: 'CSS Styling', students: 20 }
  ]

  return (
    <div>
      <h2>My Courses</h2>
      <ul>
        {courses.map(course => (
          <li key={course.id}>
            {course.name} - Enrolled Students: {course.students}
          </li>
        ))}
      </ul>
    </div>
  )
}

function AdminView() {
  const stats = {
    totalUsers: 150,
    totalCourses: 10,
    activeSessions: 45
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="stats">
        <div>Total Users: {stats.totalUsers}</div>
        <div>Total Courses: {stats.totalCourses}</div>
        <div>Active Sessions: {stats.activeSessions}</div>
      </div>
    </div>
  )
}

export default App