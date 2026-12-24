'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { products } from '../catalog'
import { useCart } from '../CartProvider'

export function Order({ checkout = false }) {
  const { lines, dispatch, ready } = useCart()
  const [complete, setComplete] = useState(false)
  if (!ready) return <p role="status">Loading cart…</p>
  if (!lines.length) return (
    <div role="status">
      <h1>{complete ? 'Sample order complete' : 'Your cart is empty'}</h1>
      <p>{complete ? 'No payment was taken and nothing will be shipped.' : 'Explore both collections to find a favourite.'}</p>
      <Link className="action" href="/shop">Shop all</Link>
    </div>
  )
  const items = lines.map(line => ({ ...line, item: products.find(p => p.id === line.id)! }))
  const total = items.reduce((sum, line) => sum + line.quantity * line.item.price, 0)
  return (
    <>
      <h1>{checkout ? 'Demo checkout' : 'Your cart'}</h1>
      {checkout && <p>This sample order won’t charge you or ship anything. No personal details needed.</p>}
      <ul className="lines">
        {items.map(({ id, variant, quantity, item }) => {
          const change = (delta: number) => dispatch({ id, variant, quantity: delta })
          return (
            <li key={id + variant}>
              <Image src={'/' + id + '.png'} width={120} height={120} alt="" />
              <div>
                <Link href={'/products/' + id}>{item.name}</Link>
                <div>{variant} · ${item.price} each</div>
                {checkout ? <span>Quantity {quantity}</span> : (
                  <div className="controls" role="group" aria-label={item.name + ', ' + variant}>
                    <button disabled={quantity <= 1} aria-label="Decrease quantity" onClick={() => change(-1)}>−</button>
                    <span>{quantity}</span>
                    <button disabled={quantity >= 99} aria-label="Increase quantity" onClick={() => change(1)}>+</button>
                    <button onClick={() => change(0)}>Remove</button>
                  </div>
                )}
              </div>
              <strong>${quantity * item.price}</strong>
            </li>
          )
        })}
      </ul>
      <div className="row" aria-live="polite"><strong>Total (USD)</strong><strong>${total}</strong></div>
      <div className="row">
        <Link href={checkout ? '/cart' : '/shop'}>{checkout ? 'Edit cart' : 'Keep shopping'}</Link>
        {checkout ? (
          <button className="action" onClick={() => {
            dispatch({ clear: true })
            setComplete(true)
          }}>Place sample order</button>
        ) : <Link className="action" href="/checkout">Demo checkout</Link>}
      </div>
    </>
  )
}
