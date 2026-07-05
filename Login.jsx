import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import StudentList from './pages/StudentList'
import AddStudent from './pages/AddStudent'
import EditStudent from './pages/EditStudent'
import StudentProfile from './pages/StudentProfile'

function HomeRedirect() {
  const { isAuthenticated } = useAuth()
  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <div className="container mt-4 mb-5">{children}</div>
      <footer className="text-center text-muted py-3 border-top app-footer">
        <small>&copy; {new Date().getFullYear()} Student Management System</small>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>
        } />
        <Route path="/students" element={
          <ProtectedRoute><Layout><StudentList /></Layout></ProtectedRoute>
        } />
        <Route path="/students/add" element={
          <ProtectedRoute><Layout><AddStudent /></Layout></ProtectedRoute>
        } />
        <Route path="/students/edit/:id" element={
          <ProtectedRoute><Layout><EditStudent /></Layout></ProtectedRoute>
        } />
        <Route path="/students/:id" element={
          <ProtectedRoute><Layout><StudentProfile /></Layout></ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}
