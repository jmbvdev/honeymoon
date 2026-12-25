'use client'

import { useState } from 'react'
import { useCart } from '../cart/CartProvider'
import { beginCheckout } from './actions'

export function StripeButton() {
  const { lines, es } = useCart()
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)

  async function pay() {
    setPending(true)
    setFailed(false)
    try {
      const session = await beginCheckout(lines)
      if (!session) throw new Error('Checkout session unavailable')
      try {
        sessionStorage.setItem('honeymoon.checkout.' + session.id, JSON.stringify(lines))
      } catch {
        // Checkout still works when browser storage is blocked.
      }
      window.location.assign(session.url)
    } catch {
      setPending(false)
      setFailed(true)
    }
  }

  return (
    <div className="stripe-payment">
      <button type="button" className="action" disabled={pending} onClick={pay}>
        {pending ? (es ? 'Abriendo Stripe…' : 'Opening Stripe…') : (es ? 'Pagar con Stripe' : 'Pay with Stripe')}
      </button>
      {failed && <p role="alert">{es ? 'No se pudo abrir Stripe. Vuelve a intentarlo.' : 'Stripe couldn’t open. Please try again.'}</p>}
    </div>
  )
}
