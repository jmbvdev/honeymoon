'use client'

import { useState } from 'react'
import { useCart } from '../../cart/CartProvider'
import { GarmentMeasurements } from './GarmentMeasurements'
import { variantLabel, type Product } from '../../_catalog/catalog'

export function Options({ item }: { item: Product }) {
  const { ready, dispatch, es, showCart } = useCart()
  const [variant, select] = useState(item.variants.length === 1 ? item.variants[0] : '')
  return (
    <div>
      {item.variants.length === 1 ? <p>{variantLabel(variant, es)}</p> : (
        <fieldset className="product-sizes">
          <legend>{variant
            ? (es ? 'Talla' : 'Size') + ' · ' + variant
            : (es ? 'Elige una talla para añadir al carrito' : 'Choose a size to add to cart')}</legend>
          <div className="size-options">
            {item.variants.map(size => (
              <button type="button" key={size} disabled={size === item.unavailable}
                aria-pressed={variant === size} onClick={() => select(size)}>{size}</button>
            ))}
          </div>
          {item.unavailable && <p>{item.unavailable} {es ? 'agotada' : 'sold out'}</p>}
        </fieldset>
      )}
      <button className="action" disabled={!ready || !variant} onClick={() => {
        dispatch({ id: item.id, variant, quantity: 1 })
        showCart()
      }}>{es ? 'Añadir al carrito' : 'Add to cart'}</button>
      {item.category === 'clothing' && <GarmentMeasurements id={item.id} variant={variant} es={es} />}
    </div>
  )
}
