import React from 'react'

export default function TimelineView({ students }) {
  const sorted = [...(students || [])].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )

  return (
    <div className="max-w-2xl">
      {sorted.map((s, idx) => (
        <div key={s.id} className="flex gap-4 pb-8 relative">
          {/* Timeline line */}
          {idx < sorted.length - 1 && (
            <div className="absolute left-5 top-12 w-0.5 h-12 bg-blue-300" />
          )}

          {/* Timeline dot */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              {s.name.charAt(0)}
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded shadow p-4 flex-1">
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-sm text-gray-600">{s.email}</p>
            <p className="text-sm text-gray-600">{s.phone}</p>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`text-xs px-2 py-1 rounded ${
                  s.status === 'active'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {s.status}
              </span>
              <span className="text-xs text-gray-400">Created: {s.createdAt}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
