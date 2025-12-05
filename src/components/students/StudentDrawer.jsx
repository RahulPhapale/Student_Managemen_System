import React, { useState, useEffect } from 'react'
import DynamicFormField from '../fields/DynamicFormField'
import { useLocalData } from '../../hooks/useSWRLocal'
import * as studentSvc from '../../services/studentsService'
import { useAuth } from '../../context/AuthContext'

export default function StudentDrawer({ open, onClose, student = null, mode = 'view' }) {
  const { data: customFields } = useLocalData('customFields')
  const [formData, setFormData] = useState({})
  const [currentMode, setCurrentMode] = useState(mode)
  const { isAdmin } = useAuth()

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        email: student.email || '',
        phone: student.phone || '',
        status: student.status || 'active',
        ...(student.customFields || {}),
      })
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        status: 'active',
      })
    }
    setCurrentMode(mode)
  }, [student, mode, open])

  const handleFieldChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    console.log('handleSave invoked', { currentMode, formData })
    if (!isAdmin) {
      alert('You are not authorized to perform this action')
      return
    }
    // basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in Name, Email, and Phone')
      console.warn('validation failed', { formData })
      return
    }

    const customFieldsObj = {};

    // Extract custom fields
    (customFields || []).forEach((f) => {
      if (formData[f.key] !== undefined) {
        customFieldsObj[f.key] = formData[f.key]
      }
    })

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      status: formData.status,
      customFields: customFieldsObj,
    }

    try {
      const mod = await import('../../services/studentsService')
      console.log('studentsService module', mod)
      const createFn = mod.createStudent ?? mod.default?.createStudent
      const updateFn = mod.updateStudent ?? mod.default?.updateStudent

      if (typeof createFn !== 'function' || typeof updateFn !== 'function') {
        console.error('studentsService functions not found', { createFn, updateFn })
        throw new Error('studentsService functions are not available')
      }

      if (currentMode === 'create') {
        const created = await createFn({
          ...payload,
          id: `student-${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
        })
        console.log('student created', created)
      } else if (currentMode === 'edit' && student) {
        const updated = await updateFn(student.id, payload)
        console.log('student updated', updated)
      }

      setTimeout(() => onClose?.(), 50)
    } catch (err) {
      console.error(err)
      alert('Error saving student')
    }
  }

  const isReadOnly = currentMode === 'view' || !isAdmin

  return (
    <>
  <div
    className={`fixed inset-0 z-40 bg-black/50 transition-opacity ${
      open ? "opacity-100" : "opacity-0 pointer-events-none"
    }`}
    onClick={onClose}
  />

  <div
    className={`fixed inset-0 z-50 flex items-center justify-center transition-all ${
      open ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
    }`}
  >
    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
      <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between rounded-t-xl">
        <h2 className="text-lg font-semibold">
          {currentMode === "view" && "View Student"}
          {currentMode === "edit" && "Edit Student"}
          {currentMode === "create" && "Create Student"}
        </h2>
        <button onClick={onClose} className="text-gray-500 font-bold text-lg">
          ✕
        </button>
      </div>

      <div className="flex flex-col h-full p-4 gap-4">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 overflow-y-auto">
    <DynamicFormField
      field={{ label: "Name", key: "name", type: "text", required: true }}
      value={formData.name}
      onChange={handleFieldChange}
      readOnly={isReadOnly}
    />
    <DynamicFormField
      field={{ label: "Email", key: "email", type: "text", required: true }}
      value={formData.email}
      onChange={handleFieldChange}
      readOnly={isReadOnly}
    />
    <DynamicFormField
      field={{ label: "Phone", key: "phone", type: "text", required: true }}
      value={formData.phone}
      onChange={handleFieldChange}
      readOnly={isReadOnly}
    />
    <DynamicFormField
      field={{
        label: "Status",
        key: "status",
        type: "dropdown",
        required: true,
        options: ["active", "inactive"],
      }}
      value={formData.status}
      onChange={handleFieldChange}
      readOnly={isReadOnly}
    />

    {(customFields || []).map((f) => (
      <DynamicFormField
        key={f.id}
        field={f}
        value={formData[f.key]}
        onChange={handleFieldChange}
        readOnly={isReadOnly}
      />
    ))}
  </div>

  <div className="mt-auto flex gap-2">
    {currentMode === "create" && (
      <>
        <button
          onClick={handleSave}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save
        </button>
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </>
    )}

    {isReadOnly && (
      <>
        {isAdmin && (
          <button
            onClick={() => setCurrentMode("edit")}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Edit
          </button>
        )}
        <button
          onClick={onClose}
          className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
        >
          Close
        </button>
      </>
    )}

    {currentMode === "edit" && !isReadOnly && (
      <>
        <button
          onClick={handleSave}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Update
        </button>
        <button
          onClick={() => setCurrentMode("view")}
          className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </>
    )}
  </div>
</div>

    </div>
  </div>
</>

  )
}
