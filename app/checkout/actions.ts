'use server'

import { localize, products, variantLabel } from '../_catalog/catalog'
import { isSpanish, preferredCurrency } from '../_lib/language'
import { unitPrice } from '../_lib/money'
import { stripeSandbox } from './stripe'

type Selection = { id: string; variant: string; quantity: number }

export async function beginCheckout(selections: Selection[]) {
  const stripe = stripeSandbox()
  if (!stripe || !Array.isArray(selections) || !selections.length || selections.length > 50) return null

  const [currency, es] = await Promise.all([preferredCurrency(), isSpanish()])
  const seen = new Set<string>()
  const lineItems = []
  for (const selection of selections) {
    if (!selection || typeof selection.id !== 'string' || typeof selection.variant !== 'string' ||
        !Number.isInteger(selection.quantity) || selection.quantity < 1 || selection.quantity > 99) return null
    const product = products.find(item => item.id === selection.id)
    if (!product || !product.variants.includes(selection.variant) || product.unavailable === selection.variant) return null
    const key = JSON.stringify([product.id, selection.variant])
    if (seen.has(key)) return null
    seen.add(key)
    lineItems.push({
      price_data: {
        currency: currency.toLowerCase(),
        unit_amount: unitPrice(product.price, currency),
        product_data: { name: localize(product, es).name + ' / ' + variantLabel(selection.variant, es) },
      },
      quantity: selection.quantity,
    })
  }

  try {
    const origin = new URL(process.env.HONEYMOON_ORIGIN ?? 'http://127.0.0.1:3000').origin
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: es ? 'es' : 'en',
      allowed_payment_method_types: ['card'],
      adaptive_pricing: { enabled: false },
      line_items: lineItems,
      success_url: origin + '/checkout/return?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: origin + '/checkout?canceled=1',
      metadata: { storefront: 'honeymoon' },
    })
    if (session.livemode || !session.url) return null
    return { id: session.id, url: session.url }
  } catch {
    return null
  }
}
