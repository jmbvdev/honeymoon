'use server'

import { randomBytes } from 'node:crypto'
import { localize, products, variantLabel } from '../catalog'
import { isSpanish, preferredCurrency } from '../language'
import { formatMoney, unitPrice, type Currency } from '../money'
import type { Receipt } from './receipt'
import { findReceipt, saveReceipt } from './receipt-store'

type Selection = { id: string; variant: string; quantity: number }

function buildReceipt(number: string, method: string, selections: Selection[], currency: Currency, es: boolean): Receipt | null {
  if (!['Visa', 'Apple Pay', 'PayPal'].includes(method) ||
      !Array.isArray(selections) || !selections.length || selections.length > 50) return null
  const items = []
  const seen = new Set<string>()
  let total = 0
  for (const line of selections) {
    if (!line || typeof line.id !== 'string' || typeof line.variant !== 'string' ||
        !Number.isSafeInteger(line.quantity) || line.quantity < 1 || line.quantity > 99) return null
    const product = products.find(item => item.id === line.id)
    if (!product || !product.variants.includes(line.variant) || product.unavailable === line.variant) return null
    const key = product.id + ':' + line.variant
    if (seen.has(key)) return null
    seen.add(key)
    const subtotal = unitPrice(product.price, currency) * line.quantity
    total += subtotal
    items.push({
      id: product.id,
      variant: line.variant,
      name: localize(product, es).name,
      option: variantLabel(line.variant, es),
      isSize: product.category === 'clothing',
      quantity: line.quantity,
      subtotal: formatMoney(subtotal, currency, es),
    })
  }
  return { number, method, total: formatMoney(total, currency, es), items }
}

export async function createDemoOrder(method: string, selections: Selection[]) {
  const [currency, es] = await Promise.all([preferredCurrency(), isSpanish()])
  const receipt = buildReceipt('HM-' + randomBytes(16).toString('hex').toUpperCase(), method, selections, currency, es)
  if (!receipt) return null
  try {
    await saveReceipt(receipt)
    return receipt
  } catch {
    return null
  }
}

export async function recoverDemoOrder(legacy: Receipt) {
  if (!legacy || typeof legacy.number !== 'string' || !/^HM-[A-F0-9]{12}$/.test(legacy.number)) return false
  try {
    if (await findReceipt(legacy.number)) return true
    for (const currency of ['EUR', 'USD'] as const) {
      for (const es of [false, true]) {
        const receipt = buildReceipt(legacy.number, legacy.method, legacy.items, currency, es)
        if (!receipt || receipt.total !== legacy.total ||
            !receipt.items.every((item, index) => {
              const old = legacy.items[index]
              return item.name === old.name && item.option === old.option && item.subtotal === old.subtotal
            })) continue
        await saveReceipt(receipt)
        return true
      }
    }
  } catch {
    return false
  }
  return false
}
