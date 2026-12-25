export type Currency = 'EUR' | 'USD'

// Fixed rate for the demo catalog. Round the unit price before multiplying.
export function unitPrice(euros: number, currency: Currency) {
  return Math.round(euros * (currency === 'EUR' ? 100 : 110))
}

export function formatMoney(cents: number, currency: Currency, es: boolean) {
  return new Intl.NumberFormat(es ? 'es-ES' : 'en-US', {
    style: 'currency',
    currency,
    trailingZeroDisplay: 'stripIfInteger',
  }).format(cents / 100)
}
