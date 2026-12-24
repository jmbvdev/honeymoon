'use client'

import { useState } from 'react'
import type { Product } from '../../catalog'

export function Options({ item }: { item: Product }) {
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
    </div>
  )
}
