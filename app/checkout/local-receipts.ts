import { receiptNumber, type Receipt } from './receipt'

const prefix = 'honeymoon.receipt.v1.'
export type LocalReceipt = Receipt & { placedAt?: string }

export function readLocalReceipt(number?: string) {
  if (!number || !receiptNumber.test(number)) return null
  const key = prefix + number
  try {
    const persisted = localStorage.getItem(key)
    if (persisted !== null) return persisted
  } catch {
    // Older receipts can still be available in the original tab.
  }
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}

export function parseReceipt(raw: string | null, number?: string): LocalReceipt | null {
  if (!raw) return null
  try {
    const receipt: LocalReceipt = JSON.parse(raw)
    if (receipt?.number === number && typeof receipt.method === 'string' && typeof receipt.total === 'string' &&
        Array.isArray(receipt.items) && receipt.items.length > 0 && receipt.items.every(item =>
          item && typeof item.id === 'string' && typeof item.variant === 'string' &&
          typeof item.name === 'string' && typeof item.option === 'string' && typeof item.subtotal === 'string' &&
          typeof item.isSize === 'boolean' && Number.isSafeInteger(item.quantity) && item.quantity > 0
        )) return receipt
  } catch {
    // Invalid browser data should leave the checkout usable.
  }
  return null
}

export function saveLocalReceipt(receipt: LocalReceipt) {
  const key = prefix + receipt.number
  const snapshot = JSON.stringify(receipt)
  try {
    localStorage.setItem(key, snapshot)
    window.dispatchEvent(new Event('honeymoon-receipts'))
    return true
  } catch {
    try {
      sessionStorage.setItem(key, snapshot)
      window.dispatchEvent(new Event('honeymoon-receipts'))
      return true
    } catch {
      return false
    }
  }
}

export function receiptHistorySnapshot() {
  const receipts: LocalReceipt[] = []
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index)
      if (!key?.startsWith(prefix)) continue
      const number = key.slice(prefix.length)
      if (!receiptNumber.test(number)) continue
      const receipt = parseReceipt(localStorage.getItem(key), number)
      if (receipt) receipts.push(receipt)
    }
  } catch {
    return '[]'
  }
  return JSON.stringify(receipts.sort((a, b) => (b.placedAt ?? '').localeCompare(a.placedAt ?? '') ||
    b.number.localeCompare(a.number)))
}

export function subscribeToReceipts(notify: () => void) {
  window.addEventListener('storage', notify)
  window.addEventListener('honeymoon-receipts', notify)
  return () => {
    window.removeEventListener('storage', notify)
    window.removeEventListener('honeymoon-receipts', notify)
  }
}
