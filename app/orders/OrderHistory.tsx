'use client'

import Link from 'next/link'
import { useState, useSyncExternalStore } from 'react'
import { receiptHistorySnapshot, subscribeToReceipts, type LocalReceipt } from '../checkout/local-receipts'

const serverHistory = () => '[]'

export function OrderHistory({ es }: { es: boolean }) {
  const history = useSyncExternalStore(subscribeToReceipts, receiptHistorySnapshot, serverHistory)
  const orders: LocalReceipt[] = JSON.parse(history)
  const [query, setQuery] = useState('')
  const term = query.toLowerCase().trim()
  const matching = orders.filter(order => [order.number, ...order.items.map(item => item.name)]
    .some(value => value.toLowerCase().includes(term)))
  const formatDate = new Intl.DateTimeFormat(es ? 'es-ES' : 'en-GB', { dateStyle: 'medium' })

  return (
    <>
      <h1>{es ? 'Tus pedidos' : 'Your orders'}</h1>
      <p>{es ? 'Los recibos se guardan en este navegador.' : 'Receipts are saved in this browser.'}</p>
      {!orders.length ? (
        <div className="account-empty">
          <h2>{es ? 'Aún no tienes pedidos' : 'No orders yet'}</h2>
          <Link href="/shop" className="action">{es ? 'Ver la tienda' : 'Browse the shop'}</Link>
        </div>
      ) : (
        <>
          <label className="order-search">
            {es ? 'Buscar pedidos' : 'Search orders'}
            <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
          </label>
          <ul className="order-history">
            {matching.map(order => {
              const date = order.placedAt ? new Date(order.placedAt) : null
              return (
                <li key={order.number}>
                  <div>
                    <strong>{order.number}</strong>
                    {date && Number.isFinite(date.getTime()) && <time dateTime={order.placedAt}>{formatDate.format(date)}</time>}
                    <p>{order.items.map(item => item.name).join(', ')}</p>
                  </div>
                  <div>
                    <strong>{order.total}</strong>
                    <Link href={'/checkout?order=' + order.number} aria-label={(es ? 'Ver recibo de ' : 'View receipt for ') + order.number}>
                      {es ? 'Ver recibo' : 'View receipt'}
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
          {!matching.length && <p role="status">{es ? 'No hay pedidos con esa búsqueda.' : 'No orders match that search.'}</p>}
        </>
      )}
    </>
  )
}
