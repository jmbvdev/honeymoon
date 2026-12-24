'use client'

import Link from 'next/link'
import { createContext, useContext, useState, useSyncExternalStore } from 'react'
import { products } from './catalog'

const storageKey = 'honeymoon.cart.v1'
type Line = { id: string; variant: string; quantity: number }
type Change = { clear: true } | Line

function valid(line: Line) {
  const item = products.find(p => p.id === line?.id)
  return item && item.variants.includes(line.variant) && item.unavailable !== line.variant
    && Number.isSafeInteger(line.quantity) && line.quantity > 0 && line.quantity <= 99
}

function update(lines: Line[], action: Change): Line[] {

  if ('clear' in action) return []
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

export function CartProvider({ children, es }: { children: React.ReactNode; es: boolean }) {
  const ready = useSyncExternalStore(subscribe, client, server)
  const [cart, setCart] = useState(() => typeof window === 'undefined'
    ? { lines: [], offline: false } : readCart())
  const lines = ready ? cart.lines : []
  const offline = ready && cart.offline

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
    <Cart.Provider value={{ lines, dispatch, ready, es }}>
      {offline && <div role="status">{es ? 'No se ha podido guardar el carrito. Se vaciará al recargar la página.' : 'Cart storage unavailable. Your items will reset on reload.'}</div>}
      {children}
    </Cart.Provider>
  )
}

export function CartLink() {
  const { lines, es } = useCart()
  return (
    <Link href="/cart" className="bag">
      <svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M3 7h14l2 14H1L3 7ZM6 10V5a4 4 0 0 1 8 0v5" />
      </svg>
      <span>{es ? 'Carrito' : 'Cart'}</span> ({lines.reduce((n, l) => n + l.quantity, 0)})
    </Link>
  )
}
