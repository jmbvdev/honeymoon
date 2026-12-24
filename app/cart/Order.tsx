'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { localize, products, variantLabel } from '../catalog'
import { useCart } from '../CartProvider'

export function Order({ checkout = false }) {
  const { lines, dispatch, ready, es } = useCart()
  const [complete, setComplete] = useState(false)
  if (!ready) return <p role="status">{es ? 'Cargando el carrito…' : 'Loading cart…'}</p>
  if (!lines.length) return (
    <div role="status">
      <h1>{complete ? (es ? 'Pedido de prueba confirmado' : 'Sample order complete') : (es ? 'Tu carrito está vacío' : 'Your cart is empty')}</h1>
      <p>{complete ? (es ? 'No se ha realizado ningún cobro ni se enviará ningún producto.' : 'No payment was taken and nothing will be shipped.') : (es ? 'Descubre las dos colecciones y elige tus favoritos.' : 'Explore both collections to find a favourite.')}</p>
      <Link className="action" href="/shop">{es ? 'Ver todo' : 'Shop all'}</Link>
    </div>
  )
  const items = lines.map(line => ({ ...line, item: localize(products.find(p => p.id === line.id)!, es) }))
  const total = items.reduce((sum, line) => sum + line.quantity * line.item.price, 0)
  return (
    <>
      <h1>{checkout ? (es ? 'Pedido de prueba' : 'Demo checkout') : (es ? 'Tu carrito' : 'Your cart')}</h1>
      {checkout && <p>{es ? 'Es un pedido de prueba. No necesitas dar tus datos y no habrá cobros ni envíos.' : 'This sample order won’t charge you or ship anything. No personal details needed.'}</p>}
      <ul className="lines">
        {items.map(({ id, variant, quantity, item }) => {
          const change = (delta: number) => dispatch({ id, variant, quantity: delta })
          return (
            <li key={id + variant}>
              <Image src={item.image} width={120} height={120} alt="" />
              <div>
                <Link href={'/products/' + id}>{item.name}</Link>
                <div>{variantLabel(variant, es)} · ${item.price} {es ? 'por unidad' : 'each'}</div>
                {checkout ? <span>{es ? 'Cantidad' : 'Quantity'} {quantity}</span> : (
                  <div className="controls" role="group" aria-label={item.name + ', ' + variantLabel(variant, es)}>
                    <button disabled={quantity <= 1} aria-label={es ? 'Reducir cantidad' : 'Decrease quantity'} onClick={() => change(-1)}>−</button>
                    <span>{quantity}</span>
                    <button disabled={quantity >= 99} aria-label={es ? 'Aumentar cantidad' : 'Increase quantity'} onClick={() => change(1)}>+</button>
                    <button onClick={() => change(0)}>{es ? 'Eliminar' : 'Remove'}</button>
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
        <Link href={checkout ? '/cart' : '/shop'}>{checkout ? (es ? 'Editar carrito' : 'Edit cart') : (es ? 'Seguir comprando' : 'Keep shopping')}</Link>
        {checkout ? (
          <button className="action" onClick={() => {
            dispatch({ clear: true })
            setComplete(true)
          }}>{es ? 'Confirmar pedido de prueba' : 'Place sample order'}</button>
        ) : <Link className="action" href="/checkout">{es ? 'Pedido de prueba' : (es ? 'Pedido de prueba' : 'Demo checkout')}</Link>}
      </div>
    </>
  )
}
