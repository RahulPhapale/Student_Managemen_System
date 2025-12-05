import React, { useState } from 'react'
import { useLocalData } from '../hooks/useSWRLocal'
import { deleteStudent } from '../services/studentsService'
import StudentDrawer from '../components/students/StudentDrawer'
import GalleryView from '../components/views/GalleryView'
import KanbanView from '../components/views/KanbanView'
import TimelineView from '../components/views/TimelineView'
import CalendarView from '../components/views/CalendarView'
import { useAuth } from '../context/AuthContext'

export default function StudentManagement() {
  const { data: students } = useLocalData('students')
  const { authUser, isAdmin } = useAuth()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [drawerMode, setDrawerMode] = useState('view')
  const [currentView, setCurrentView] = useState('table')

  const handleRowClick = (student) => {
    setSelectedStudent(student)
    setDrawerMode('view')
    setDrawerOpen(true)
  }

  const handleCreateClick = () => {
    setSelectedStudent(null)
    setDrawerMode('create')
    setDrawerOpen(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return
    await deleteStudent(id)
  }

  // Filter students: admin sees all, students see only their own
  const visibleStudents = isAdmin
    ? students
    : students?.filter((s) => s.id === authUser?.id)

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-semibold">Students</h1>
        {isAdmin && (
          <button
            onClick={handleCreateClick}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Create Student
          </button>
        )}
      </div>

      {/* View Switcher */}
      <div className="flex flex-wrap gap-3 mb-6">
        {[
          { id: "table", label: "Table", icon: "📊" },
          { id: "gallery", label: "Gallery", icon: "🖼️" },
          { id: "kanban", label: "Kanban", icon: "📋" },
          { id: "timeline", label: "Timeline", icon: "⏰" },
          { id: "calendar", label: "Calendar", icon: "📅" },
        ].map((view) => (
          <button
            key={view.id}
            onClick={() => setCurrentView(view.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
              currentView === view.id
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-200"
                : "bg-white text-gray-600 hover:text-blue-600 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 shadow-sm hover:shadow-md"
            }`}
          >
            <span className="text-lg">{view.icon}</span>
            <span>{view.label}</span>
          </button>
        ))}
      </div>

      {/* Table View */}
      {currentView === "table" && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                <tr>
                  {[
                    "Name",
                    "Email",
                    "Phone",
                    "Status",
                    "Created",
                    ...(isAdmin ? ["Actions"] : []),
                  ].map((header) => (
                    <th
                      key={header}
                      className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(visibleStudents || []).map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-blue-50/50 transition-colors duration-150"
                  >
                    {/* Name Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleRowClick(s)}
                        className="flex items-center gap-3 group"
                      >
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center text-blue-700 font-medium shadow-sm">
                          {s.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                            {s.name}
                          </div>
                        </div>
                      </button>
                    </td>

                    {/* Email Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-gray-700">
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        {s.email}
                      </div>
                    </td>

                    {/* Phone Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-gray-700">
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {s.phone}
                      </div>
                    </td>

                    {/* Status Column */}
                    <td className="px-6 py-2 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${
                          s.status === "active"
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : s.status === "inactive"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : s.status === "pending"
                            ? "bg-yellow-50 text-yellow-700 border border-yellow-200"
                            : "bg-gray-50 text-gray-700 border border-gray-200"
                        }`}
                      >
                        {s.status === "active" && (
                          <svg
                            className="w-3 h-3 mr-1.5"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                        {s.status}
                      </span>
                    </td>

                    {/* Created Date Column */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {s.createdAt}
                      </div>
                    </td>

                    {/* Actions Column (Admin Only) */}
                    {isAdmin && (
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleRowClick(s)}
                            className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors duration-150 border border-blue-200 text-sm font-medium"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                            View
                          </button>
                          <button
                            onClick={() => handleDelete(s.id)}
                            className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors duration-150 border border-red-200 text-sm font-medium"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {(!visibleStudents || visibleStudents.length === 0) && (
            <div className="py-16 text-center border-t border-gray-100">
              <svg
                className="w-16 h-16 text-gray-300 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                No students found
              </h3>
              <p className="text-gray-500">
                Create your first student to get started
              </p>
            </div>
          )}
        </div>
      )}

      
      {currentView === "gallery" && <GalleryView students={visibleStudents} />}

      {currentView === "kanban" && <KanbanView students={visibleStudents} />}

      {currentView === "timeline" && (
        <TimelineView students={visibleStudents} />
      )}

      {currentView === "calendar" && (
        <CalendarView students={visibleStudents} />
      )}

      <StudentDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        student={selectedStudent}
        mode={drawerMode}
      />
    </div>
  );
}
