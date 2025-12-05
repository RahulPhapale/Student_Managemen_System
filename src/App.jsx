import React, { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import SharedLayout from './layouts/SharedLayout'
import ProtectedRoute from './routes/ProtectedRoute'

const Login = lazy(() => import('./pages/Login'))
const StudentManagement = lazy(() => import('./pages/StudentManagement'))
const CustomFieldBuilder = lazy(() => import('./pages/CustomFieldBuilder'))

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<div className="p-6">Loading...</div>}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <SharedLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<StudentManagement />} />
              <Route path="students" element={<StudentManagement />} />
              <Route
                path="fields"
                element={
                  <ProtectedRoute requireAdmin={true}>
                    <CustomFieldBuilder />
                  </ProtectedRoute>
                }
              />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  )
}