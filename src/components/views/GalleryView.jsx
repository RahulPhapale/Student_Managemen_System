import React from 'react'
import { useAuth } from '../../context/AuthContext'

export default function GalleryView({ students }) {
  const { isAdmin } = useAuth()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {(students || []).map((s) => (
        <div key={s.id} className="bg-white rounded shadow p-4 hover:shadow-lg transition">
          <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded mb-3 flex items-center justify-center text-white text-2xl font-bold">
            {s.name.charAt(0)}
          </div>
          <h3 className="font-semibold text-lg">{s.name}</h3>
          <p className="text-sm text-gray-600">{s.email}</p>
          <p className="text-sm text-gray-600">{s.phone}</p>
          <div className="mt-2">
            <span
              className={`text-xs px-2 py-1 rounded ${
                s.status === 'active'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {s.status}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-2">Created: {s.createdAt}</p>
        </div>
      ))}
    </div>
  )
}
