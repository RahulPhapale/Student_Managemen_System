import React, { useState } from 'react'
import { useLocalData } from '../hooks/useSWRLocal'
import { createCustomField, deleteCustomField } from '../services/customFieldsService'

export default function CustomFieldBuilder() {
  const { data: customFields } = useLocalData('customFields')
  const [label, setLabel] = useState('')
  const [key, setKey] = useState('')
  const [type, setType] = useState('text')
  const [required, setRequired] = useState(false)
  const [optionsInput, setOptionsInput] = useState('')

  const add = async (e) => {
    e.preventDefault()
    if (!label || !key) {
      alert('Label and Key are required')
      return
    }

    const options =
      type === 'dropdown'
        ? optionsInput
            .split(',')
            .map((o) => o.trim())
            .filter((o) => o)
        : []

    if (type === 'dropdown' && options.length === 0) {
      alert('Please add at least one option for dropdown type')
      return
    }

    const payload = {
      label,
      key,
      type,
      required,
    }

    if (options.length > 0) {
      payload.options = options
    }

    await createCustomField(payload)
    setLabel('')
    setKey('')
    setType('text')
    setRequired(false)
    setOptionsInput('')
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this field?')) return
    await deleteCustomField(id)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Custom Fields</h1>

      <div className="bg-white rounded shadow p-4 mb-6">
        <form onSubmit={add} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="Label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="border p-2 rounded"
            />
            <input
              placeholder="Key (e.g. gender)"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="border p-2 rounded"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="border p-2 rounded"
            >
              <option value="text">Text</option>
              <option value="textarea">Textarea</option>
              <option value="dropdown">Dropdown</option>
              <option value="checkbox">Checkbox</option>
              <option value="date">Date</option>
              <option value="time">Time</option>
            </select>

            <label className="flex items-center">
              <input
                type="checkbox"
                checked={required}
                onChange={(e) => setRequired(e.target.checked)}
                className="mr-2"
              />
              <span className="text-sm">Required</span>
            </label>
          </div>

          {type === "dropdown" && (
            <input
              placeholder="Options (comma-separated, e.g. Male, Female, Other)"
              value={optionsInput}
              onChange={(e) => setOptionsInput(e.target.value)}
              className="w-full border p-2 rounded"
            />
          )}

          <button className="w-full px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Add Field
          </button>
        </form>
      </div>

      <div className="bg-white rounded shadow">
        <ul>
          {(customFields || []).map((f) => (
            <li
              key={f.id}
              className="p-4 border-b flex items-center justify-between"
            >
              <div>
                <div className="font-medium">{f.label}</div>
                <div className="text-sm text-gray-500">
                  Key: <code className="bg-gray-100 px-1">{f.key}</code> — Type:{" "}
                  <span className="font-medium">{f.type}</span>
                  {f.required && (
                    <span className="ml-2 text-red-500">Required</span>
                  )}
                </div>
                {f.options && (
                  <div className="text-xs text-gray-400 mt-1">
                    Options: {f.options.join(", ")}
                  </div>
                )}
              </div>
              <button
                onClick={() => handleDelete(f.id)}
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
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
