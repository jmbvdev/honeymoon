'use client'

import { useEffect } from 'react'
import { useCart } from '../../cart/CartProvider'

export function ClearPaidCart({ sessionId }: { sessionId: string }) {
  const { dispatch, lines, ready } = useCart()
  useEffect(() => {
    if (!ready) return
    const key = 'honeymoon.checkout.' + sessionId
    try {
      const previous = sessionStorage.getItem(key)
      sessionStorage.removeItem(key)
      if (previous === JSON.stringify(lines)) dispatch({ clear: true })
    } catch {
      // The cart remains available when browser storage is blocked.
    }
  }, [sessionId, dispatch, lines, ready])
  return null
}
