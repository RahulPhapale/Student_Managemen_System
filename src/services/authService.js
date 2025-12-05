import { lsGet } from '../utils/localStorage'

export function findUserByEmail(email) {
  const users = lsGet('users') || []
  return users.find((u) => u.email === email) || null
}

export function validateCredentials(email, password) {
  const user = findUserByEmail(email)
  if (!user) return null
  if (user.password === password) return { ...user }
  return null
}
