export function lsGet(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function lsSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}
