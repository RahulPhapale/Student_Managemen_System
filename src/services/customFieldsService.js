import { lsGet, lsSet } from '../utils/localStorage'
import { mutate } from 'swr'

const KEY = 'customFields'
const swrKey = (k) => `ls:${k}`

export function getAllCustomFields() {
  return lsGet(KEY) || []
}

export async function createCustomField(field) {
  const list = getAllCustomFields()
  const newItem = { ...field, id: field.id || `cf-${Date.now()}` }
  const next = [newItem, ...list]
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return newItem
}

export async function updateCustomField(id, patch) {
  const list = getAllCustomFields()
  const next = list.map((f) => (f.id === id ? { ...f, ...patch } : f))
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return next.find((f) => f.id === id)
}

export async function deleteCustomField(id) {
  const list = getAllCustomFields()
  const next = list.filter((f) => f.id !== id)
  lsSet(KEY, next)
  await mutate(swrKey(KEY), next, false)
  return true
}
