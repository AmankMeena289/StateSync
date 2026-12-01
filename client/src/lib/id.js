// Short random ids such as "w_9f2c41ab07de".
// crypto.randomUUID only works on https or localhost, so we use getRandomValues,
// which also works when testing from another device on the same network.
export function createId(prefix) {
  const bytes = crypto.getRandomValues(new Uint8Array(6))
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
  return `${prefix}_${hex}`
}
