import { createId } from './id.js'

const KEY = 'statesync:deviceId'
let deviceId = null

// Created once per browser, then reused after every reload.
export function getDeviceId() {
  if (deviceId) return deviceId

  deviceId = localStorage.getItem(KEY)
  if (!deviceId) {
    deviceId = createId('dev')
    localStorage.setItem(KEY, deviceId)
  }
  return deviceId
}
