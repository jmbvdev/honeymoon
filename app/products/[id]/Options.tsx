'use client'

import { useState } from 'react'
import { useCart } from '../../CartProvider'
import { useRouter } from 'next/navigation'
import { variantLabel, type Product } from '../../catalog'

export function Options({ item }: { item: Product }) {
  const { ready, dispatch, es } = useCart()
  const router = useRouter()
  const [variant, select] = useState(item.variants.length === 1 ? item.variants[0] : '')
  return (
    <div>
      {item.variants.length === 1 ? <p>{variantLabel(variant, es)}</p> : (
        <fieldset>
          <legend>{es ? 'Talla' : 'Size'} {variant && ' · ' + variant}</legend>
          {item.variants.map(size => (
            <button type="button" key={size} disabled={size === item.unavailable}
              aria-pressed={variant === size} onClick={() => select(size)}>{size}</button>
          ))}
          <p>{item.unavailable} {es ? 'agotada' : 'sold out'}</p>
        </fieldset>
      )}
      <button className="action" disabled={!ready || !variant} onClick={() => {
        dispatch({ id: item.id, variant, quantity: 1 })
        router.push('/cart')
      }}>{es ? 'Añadir al carrito' : 'Add to cart'}</button>
    </div>
  )
}
