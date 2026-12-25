'use client'

import Link from 'next/link'
import Image from 'next/image'
import { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { formatMoney, unitPrice, type Currency } from '../_lib/money'
import { localize, products, variantLabel } from '../_catalog/catalog'

const storageKey = 'honeymoon.cart.v1'
type Line = { id: string; variant: string; quantity: number }
type Change = { clear: true } | { add: Line[] } | Line

function valid(line: Line) {
  const item = products.find(p => p.id === line?.id)
  return item && item.variants.includes(line.variant) && item.unavailable !== line.variant
    && Number.isSafeInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99
}

function update(lines: Line[], action: Change): Line[] {

  if ('clear' in action) return []
  if ('add' in action) return action.add.reduce((cart, line) => valid(line) ? update(cart, line) : cart, lines)
  const current = lines.find(l => l.id === action.id && l.variant === action.variant)
  if (!current) return valid(action) ? [...lines, action] : lines
  if (!action.quantity) return lines.filter(l => l !== current)
  return lines.map(l => l === current ? { ...l, quantity: Math.min(99, l.quantity + action.quantity) } : l)
}

const Cart = createContext<{
  lines: Line[]
  dispatch: React.Dispatch<Change>
  ready: boolean
  es: boolean
  currency: Currency
  showCart: () => void
} | null>(null)

export function useCart() {
  const cart = useContext(Cart)
  if (!cart) throw new Error('Missing CartProvider')
  return cart
}

const subscribe = () => () => {}
const server = () => false
const client = () => true

function readCart(): { lines: Line[]; offline: boolean } {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return { lines: Array.isArray(saved) ? saved.filter(valid) : [], offline: false }
  } catch {
    return { lines: [], offline: true }
  }
}

export function CartProvider({ children, es, currency }: { children: React.ReactNode; es: boolean; currency: Currency }) {
  const ready = useSyncExternalStore(subscribe, client, server)
  const [cart, setCart] = useState(() => typeof window === 'undefined'
    ? { lines: [], offline: false } : readCart())
  const lines = ready ? cart.lines : []
  const offline = ready && cart.offline
  const drawer = useRef<HTMLDialogElement>(null)
  const price = (cents: number) => formatMoney(cents, currency, es)
  const showCart = () => drawer.current?.showModal()

  function dispatch(action: Change) {
    const next = update(lines, action)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setCart({ lines: next, offline: false })
    } catch {
      setCart({ lines: next, offline: true })
    }
  }
  return (
    <Cart.Provider value={{ lines, dispatch, ready, es, currency, showCart }}>
      {offline && <div role="status">{es ? 'No se ha podido guardar el carrito. Se vaciará al recargar la página.' : 'Cart storage unavailable. Your items will reset on reload.'}</div>}
      {children}
      <dialog ref={drawer} className="cart-drawer" aria-labelledby="drawer-title"
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) {
            event.currentTarget.close()
          }
        }}>
        <div className="drawer-heading">
          <h2 id="drawer-title">{es ? 'Tu carrito' : 'Your cart'}</h2>
          <button type="button" className="plain-action" onClick={() => drawer.current?.close()}>{es ? 'Cerrar' : 'Close'}</button>
        </div>
        {lines.length ? (
          <>
            <ul className="drawer-lines">
              {lines.map(line => {
                const item = localize(products.find(p => p.id === line.id)!, es)
                return (
                  <li key={line.id + ':' + line.variant}>
                    <Image src={item.image} alt="" width={72} height={72} />
                    <div className="drawer-item">
                      <strong>{item.name}</strong>
                      <span>{variantLabel(line.variant, es)}</span>
                      <span>{es ? 'Cantidad' : 'Quantity'} {line.quantity}</span>
                    </div>
                    <strong>{price(unitPrice(item.price, currency) * line.quantity)}</strong>
                  </li>
                )
              })}
            </ul>
            <p className="drawer-total"><span>Subtotal ({currency})</span>
              <strong>{price(lines.reduce((sum, line) => sum + line.quantity * unitPrice(products.find(p => p.id === line.id)!.price, currency), 0))}</strong></p>
            <Link href="/checkout" className="action" onClick={() => drawer.current?.close()}>
              {es ? 'Finalizar compra' : 'Checkout'}
            </Link>
            <Link href="/cart" className="plain-action" onClick={() => drawer.current?.close()}>
              {es ? 'Ver carrito' : 'View cart'}
            </Link>
          </>
        ) : <p>{es ? 'Tu carrito está vacío.' : 'Your cart is empty.'}</p>}
      </dialog>
    </Cart.Provider>
  )
}

export function CartLink() {
  const { lines, es, showCart } = useCart()
  const button = useRef<HTMLButtonElement>(null)
  const [floating, setFloating] = useState(false)

  useEffect(() => {
    const header = button.current?.closest('header')
    if (!header) return
    const observer = new IntersectionObserver(([entry]) => {
      setFloating(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <button ref={button} type="button" className="bag" data-floating={floating} aria-haspopup="dialog" onClick={showCart}>
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M3 7h14l2 14H1L3 7ZM6 10V5a4 4 0 0 1 8 0v5" />
      </svg>
      <span>{es ? 'Carrito' : 'Cart'}</span> ({lines.reduce((n, l) => n + l.quantity, 0)})
    </button>
  )
}
