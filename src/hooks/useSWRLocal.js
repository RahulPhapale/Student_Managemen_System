import useSWR, { mutate } from 'swr'
import { lsGet, lsSet } from '../utils/localStorage'

const swrKey = (key) => `ls:${key}`

export function useLocalData(key, options = {}) {
  const keyName = swrKey(key)
  const { data, error, isValidating } = useSWR(keyName, () => lsGet(key), options)
  return { data, error, isValidating }
}

export async function setLocalData(key, value) {
  lsSet(key, value)
  // update SWR cache
  await mutate(swrKey(key), value, false)
}

export async function updateLocalData(key, updater) {
  const current = lsGet(key) || []
  const next = typeof updater === 'function' ? updater(current) : updater
  lsSet(key, next)
  await mutate(swrKey(key), next, false)
  return next
}

export async function mutateLocal(key) {
  await mutate(swrKey(key))
}
