import React from 'react'

export default function DynamicFormField({ field, value, onChange, readOnly = false }) {
  const { label, key, type, required, options } = field

  const commonProps = {
    value: value || '',
    onChange: (e) => onChange(key, e.target.value),
    disabled: readOnly,
    className: `w-full p-2 border rounded ${readOnly ? 'bg-gray-100' : ''}`,
  }

  if (type === 'text') {
    return (
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input type="text" {...commonProps} />
      </div>
    )
  }

  if (type === 'textarea') {
    return (
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <textarea rows="4" {...commonProps} />
      </div>
    )
  }

  if (type === 'dropdown') {
    return (
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <select {...commonProps}>
          <option value="">Select {label}</option>
          {(options || []).map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    )
  }

  if (type === 'checkbox') {
    return (
      <div className="mb-3">
        <label className="flex items-center text-sm font-medium">
          <input
            type="checkbox"
            checked={value || false}
            onChange={(e) => onChange(key, e.target.checked)}
            disabled={readOnly}
            className="mr-2"
          />
          {label}
        </label>
      </div>
    )
  }

  if (type === 'date') {
    return (
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input type="date" {...commonProps} />
      </div>
    )
  }

  if (type === 'time') {
    return (
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input type="time" {...commonProps} />
      </div>
    )
  }

  return null
}
