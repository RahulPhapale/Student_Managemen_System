import { lsGet, lsSet } from '../utils/localStorage'
import { mutate } from 'swr'

const KEY = 'students'
const swrKey = (k) => `ls:${k}`

export function getAllStudents() {
  return lsGet(KEY) || []
}

export function getStudentById(id) {
  const list = getAllStudents()
  return list.find((s) => s.id === id) || null
}

export async function createStudent(student) {
  const list = getAllStudents()
  const newItem = { ...student, id: student.id || `student-${Date.now()}` }
  const next = [newItem, ...list]
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return newItem
}

export async function updateStudent(id, patch) {
  const list = getAllStudents()
  const next = list.map((s) => (s.id === id ? { ...s, ...patch } : s))
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return next.find((s) => s.id === id)
}

export async function deleteStudent(id) {
  const list = getAllStudents()
  const next = list.filter((s) => s.id !== id)
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return true
}
