'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { formatMoney, unitPrice } from '../money'
import { localize, products, variantLabel } from '../catalog'
import { StripeButton } from '../checkout/StripeButton'
import { useCart } from '../CartProvider'

export function Order({ checkout = false, stripeEnabled = false, canceled = false }) {
  const { lines, dispatch, ready, es, currency } = useCart()
  const [complete, setComplete] = useState(false)
  if (!ready) return <p role="status">{es ? 'Cargando el carrito…' : 'Loading cart…'}</p>
  if (!lines.length) return (
    <div role="status">
      <h1>{complete ? (es ? 'Pedido de prueba confirmado' : 'Sample order complete') : (es ? 'Tu carrito está vacío' : 'Your cart is empty')}</h1>
      <p>{complete ? (es ? 'No se ha realizado ningún cobro ni se enviará ningún producto.' : 'No payment was taken and nothing will be shipped.') : (es ? 'Explora la tienda y elige tus favoritos.' : 'Browse the shop to find a favourite.')}</p>
      <Link className="action" href="/shop">{es ? 'Ver todo' : 'Shop all'}</Link>
    </div>
  )
  const items = lines.map(line => ({ ...line, item: localize(products.find(p => p.id === line.id)!, es) }))
  const total = items.reduce((sum, line) => sum + line.quantity * unitPrice(line.item.price, currency), 0)
  const price = (cents: number) => formatMoney(cents, currency, es)
  return (
    <>
      <h1>{checkout ? (es ? 'Finalizar compra' : 'Checkout') : (es ? 'Tu carrito' : 'Your cart')}</h1>
      {checkout && (
        <p>{stripeEnabled
          ? (es ? 'Stripe en modo de prueba. Usa una tarjeta de prueba: no se realizará ningún cobro.' : 'Stripe test mode. Use a test card: you won’t be charged.')
          : (es ? 'Puedes completar un pedido de prueba sin cobros ni envíos.' : 'You can place a sample order without being charged or receiving a shipment.')}</p>
      )}
      {canceled && <p role="status">{es ? 'Has vuelto de Stripe. Tu carrito sigue guardado.' : 'You returned from Stripe. Your cart is still here.'}</p>}
      <ul className="lines">
        {items.map(({ id, variant, quantity, item }) => {
          const change = (delta: number) => dispatch({ id, variant, quantity: delta })
          return (
            <li key={id + variant}>
              <Image src={item.image} width={120} height={120} alt="" />
              <div>
                <Link href={'/products/' + id}>{item.name}</Link>
                <div>{variantLabel(variant, es)} · {price(unitPrice(item.price, currency))} {es ? 'por unidad' : 'each'}</div>
                {checkout ? <span>{es ? 'Cantidad' : 'Quantity'} {quantity}</span> : (
                  <div className="controls" role="group" aria-label={item.name + ', ' + variantLabel(variant, es)}>
                    <button disabled={quantity <= 1} aria-label={es ? 'Reducir cantidad' : 'Decrease quantity'} onClick={() => change(-1)}>−</button>
                    <span>{quantity}</span>
                    <button disabled={quantity >= 99} aria-label={es ? 'Aumentar cantidad' : 'Increase quantity'} onClick={() => change(1)}>+</button>
                    <button onClick={() => change(0)}>{es ? 'Eliminar' : 'Remove'}</button>
                  </div>
                )}
              </div>
              <strong>{price(quantity * unitPrice(item.price, currency))}</strong>
            </li>
          )
        })}
      </ul>
      <div className="row" aria-live="polite"><strong>Total ({currency})</strong><strong>{price(total)}</strong></div>
      <div className="row">
        <Link href={checkout ? '/cart' : '/shop'}>{checkout ? (es ? 'Editar carrito' : 'Edit cart') : (es ? 'Seguir comprando' : 'Keep shopping')}</Link>
        {checkout && stripeEnabled ? <StripeButton /> : checkout ? (
          <button className="action" onClick={() => {
            dispatch({ clear: true })
            setComplete(true)
          }}>{es ? 'Confirmar pedido de prueba' : 'Place sample order'}</button>
        ) : <Link className="action" href="/checkout">{es ? 'Finalizar compra' : 'Checkout'}</Link>}
      </div>
    </>
  )
}
