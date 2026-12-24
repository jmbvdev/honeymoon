'use client'

import { useState } from 'react'
import { useCart } from '../../CartProvider'
import { useRouter } from 'next/navigation'
import type { Product } from '../../catalog'

export function Options({ item }: { item: Product }) {
  const { ready, dispatch } = useCart()
  const router = useRouter()
  const [variant, select] = useState(item.variants.length === 1 ? item.variants[0] : '')
  return (
    <div>
      {item.variants.length === 1 ? <p>{variant}</p> : (
        <fieldset>
          <legend>Size {variant && ' · ' + variant}</legend>
          {item.variants.map(size => (
            <button type="button" key={size} disabled={size === item.unavailable}
              aria-pressed={variant === size} onClick={() => select(size)}>{size}</button>
          ))}
          <p>{item.unavailable} sold out</p>
        </fieldset>
      )}
      <button className="action" disabled={!ready || !variant} onClick={() => {
        dispatch({ id: item.id, variant, quantity: 1 })
        router.push('/cart')
      }}>Add to cart</button>
    </div>
  )
}
