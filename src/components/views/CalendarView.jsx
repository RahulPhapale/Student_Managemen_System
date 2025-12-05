import React, { useState } from 'react'

export default function CalendarView({ students }) {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 11, 1))

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const parseDate = (dateStr) => {
    const [year, month, day] = dateStr.split('-').map(Number)
    return { year, month: month - 1, day }
  }

  const getStudentsForDate = (day) => {
    return (students || []).filter((s) => {
      const d = parseDate(s.createdAt)
      return (
        d.year === currentDate.getFullYear() &&
        d.month === currentDate.getMonth() &&
        d.day === day
      )
    })
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const days = []

  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          ← Prev
        </button>
        <h2 className="text-lg font-semibold">{monthName}</h2>
        <button
          onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Next →
        </button>
      </div>

      <div className="bg-white rounded shadow overflow-x-auto">
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="bg-gray-100 p-2 text-center text-sm font-semibold">
              {day}
            </div>
          ))}
          {days.map((day, idx) => (
            <div
              key={idx}
              className="min-h-24 bg-white p-2 border border-gray-200 text-sm"
            >
              {day && (
                <>
                  <p className="font-semibold text-gray-700">{day}</p>
                  <div className="space-y-1 mt-1">
                    {getStudentsForDate(day).map((s) => (
                      <div
                        key={s.id}
                        className="text-xs bg-blue-100 text-blue-700 p-1 rounded truncate"
                        title={s.name}
                      >
                        {s.name}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
