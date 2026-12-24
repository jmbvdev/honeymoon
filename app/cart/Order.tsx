'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { formatMoney, unitPrice } from '../money'
import { localize, products, variantLabel } from '../catalog'
import { createDemoOrder, recoverDemoOrder } from '../checkout/demo-order'
import { receiptNumber, type Receipt } from '../checkout/receipt'
import { SimulatedPayment } from '../checkout/SimulatedPayment'
import { useCart } from '../CartProvider'

const subscribe = () => () => {}
const noLocalReceipt = () => null
const receiptKey = (number: string) => 'honeymoon.receipt.v1.' + number

function savedReceipt(number?: string) {
  if (!number || !receiptNumber.test(number)) return null
  const key = receiptKey(number)
  try {
    const persisted = localStorage.getItem(key)
    if (persisted !== null) return persisted
  } catch {
    // Older receipts can still be available in the original tab.
  }
  try {
    return sessionStorage.getItem(key)
  } catch {
    return null
  }
}

function parseReceipt(raw: string | null, number?: string): Receipt | null {
  if (!raw) return null
  try {
    const receipt: Receipt = JSON.parse(raw)
    if (receipt?.number === number && typeof receipt.method === 'string' && typeof receipt.total === 'string' &&
        Array.isArray(receipt.items) && receipt.items.length > 0 && receipt.items.every(item =>
          item && typeof item.id === 'string' && typeof item.variant === 'string' &&
          typeof item.name === 'string' && typeof item.option === 'string' && typeof item.subtotal === 'string' &&
          typeof item.isSize === 'boolean' && Number.isSafeInteger(item.quantity) && item.quantity > 0
        )) return receipt
  } catch {
    // Invalid browser data should leave the checkout usable.
  }
  return null
}

export function Order({ checkout = false, stripeEnabled = false, canceled = false, orderNumber, serverReceipt }: {
  checkout?: boolean
  stripeEnabled?: boolean
  canceled?: boolean
  orderNumber?: string
  serverReceipt?: Receipt | null
}) {
  const { lines, dispatch, ready, es, currency } = useCart()
  const router = useRouter()
  const [currentReceipt, setCurrentReceipt] = useState<Receipt | null>(null)
  const rawReceipt = useSyncExternalStore(subscribe, () => savedReceipt(orderNumber), noLocalReceipt)
  useEffect(() => {
    if (serverReceipt || !orderNumber) return
    const legacy = parseReceipt(rawReceipt, orderNumber)
    if (!legacy) return
    let active = true
    void recoverDemoOrder(legacy).then(recovered => {
      if (active && recovered) router.refresh()
    }).catch(() => {
      // The old receipt remains visible in the original browser.
    })
    return () => { active = false }
  }, [orderNumber, rawReceipt, router, serverReceipt])

  const complete = serverReceipt ?? (orderNumber
    ? parseReceipt(rawReceipt, orderNumber)
    : (checkout && !lines.length ? currentReceipt : null))

  if (!ready) return <p role="status">{es ? 'Cargando el carrito…' : 'Loading cart…'}</p>
  if (complete || !lines.length) return (
    <div role="status" className={complete ? 'order-confirmation' : undefined}>
      <div className="order-confirmation-heading">
      {complete && (
        <span className="order-success-mark" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4L19 6" />
          </svg>
        </span>
      )}
      <h1>{complete ? (es ? 'Pedido de prueba confirmado' : 'Sample order complete') : (es ? 'Tu carrito está vacío' : 'Your cart is empty')}</h1>
      </div>
      {complete && (
        <section className="order-receipt" aria-label={es ? 'Resumen del pedido' : 'Order summary'}>
          <dl className="receipt-details">
            <div><dt>{es ? 'Número de pedido' : 'Order number'}</dt><dd>{complete.number}</dd></div>
            <div><dt>{es ? 'Método' : 'Payment method'}</dt><dd>{complete.method}</dd></div>
          </dl>
          <ul className="receipt-items">
            {complete.items.map(item => (
              <li key={item.id + ':' + item.variant}>
                <div>
                  <strong>{item.name}</strong>
                  <div>{item.isSize ? (es ? 'Talla' : 'Size') + ' ' : ''}{item.option}</div>
                  <div>{es ? 'Cantidad' : 'Quantity'} {item.quantity}</div>
                </div>
                <span>{item.subtotal}</span>
              </li>
            ))}
          </ul>
          <dl className="receipt-details receipt-total">
            <div><dt>Total</dt><dd>{complete.total}</dd></div>
          </dl>
        </section>
      )}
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
      {canceled && <p role="status">{es ? 'Has vuelto de Stripe. Tu carrito sigue guardado.' : 'You returned from Stripe. Your cart is still here.'}</p>}
      <div className={checkout ? 'checkout-layout' : undefined}>
        <section className="order-summary" aria-label={es ? 'Resumen del pedido' : 'Order summary'}>
          {checkout && <h2>{es ? 'Tu pedido' : 'Your order'}</h2>}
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
            {!checkout && <Link className="action" href="/checkout">{es ? 'Finalizar compra' : 'Checkout'}</Link>}
          </div>
        </section>
        {checkout && (
          <SimulatedPayment es={es} total={price(total)} stripeEnabled={stripeEnabled} onComplete={async method => {
            const receipt = await createDemoOrder(method, lines)
            if (!receipt) return false
            setCurrentReceipt(receipt)
            dispatch({ clear: true })
            router.replace('/checkout?order=' + receipt.number)
            return true
          }} />
        )}
      </div>
    </>
  )
}
