import Stripe from 'stripe'

export function stripeSandbox() {
  const key = process.env.STRIPE_SECRET_KEY?.trim()
  if (!key || !/^(sk|rk)_test_/.test(key)) return null
  return new Stripe(key, { timeout: 10000, maxNetworkRetries: 1 })
}
