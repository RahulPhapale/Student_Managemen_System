import users from './mock/users'
import students from './mock/students'
import customFields from './mock/customFields'
import { lsGet, lsSet } from '../utils/localStorage'

export function ensureInitialData() {
  if (!lsGet('users')) lsSet('users', users)
  if (!lsGet('students')) lsSet('students', students)
  if (!lsGet('customFields')) lsSet('customFields', customFields)
  // authUser is added only after login
}
