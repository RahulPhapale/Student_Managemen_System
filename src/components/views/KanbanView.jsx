import React from 'react'

export default function KanbanView({ students }) {
  const statuses = ['active', 'inactive']

  const groupedByStatus = {}
  statuses.forEach((s) => {
    groupedByStatus[s] = (students || []).filter((st) => st.status === s)
  })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {statuses.map((status) => (
        <div key={status} className="bg-gray-100 rounded p-4">
          <h3 className="font-semibold text-lg mb-4 capitalize">
            {status} ({groupedByStatus[status].length})
          </h3>
          <div className="space-y-2">
            {groupedByStatus[status].map((s) => (
              <div key={s.id} className="bg-white rounded p-3 shadow-sm hover:shadow-md transition">
                <p className="font-medium">{s.name}</p>
                <p className="text-sm text-gray-600">{s.email}</p>
                <p className="text-xs text-gray-400 mt-1">{s.phone}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
