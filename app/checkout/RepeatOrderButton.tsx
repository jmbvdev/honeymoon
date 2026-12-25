'use client'

import { useCart } from '../cart/CartProvider'
import { products } from '../_catalog/catalog'
import type { Receipt } from './receipt'

export function RepeatOrderButton({ receipt, beforeAdd }: { receipt: Receipt; beforeAdd?: () => void }) {
  const { dispatch, es, ready, showCart } = useCart()
  const available = receipt.items.filter(line => products.some(item =>
    item.id === line.id && item.variants.includes(line.variant) && item.unavailable !== line.variant
  ))
  if (!available.length) return null
  return (
    <button type="button" className="action" disabled={!ready} onClick={() => {
      beforeAdd?.()
      dispatch({ add: available.map(({ id, variant, quantity }) => ({ id, variant, quantity })) })
      showCart()
    }}>{es ? 'Volver a añadir al carrito' : 'Add to cart again'}</button>
  )
}
