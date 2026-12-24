import type { Receipt } from './receipt'

export function ReceiptDetails({ receipt, es }: { receipt: Receipt; es: boolean }) {
  return (
    <section className="order-receipt" aria-label={es ? 'Resumen del pedido' : 'Order summary'}>
      <dl className="receipt-details">
        <div className="receipt-reference"><dt>{es ? 'Número de pedido' : 'Order number'}</dt><dd>{receipt.number}</dd></div>
        <div><dt>{es ? 'Método' : 'Payment method'}</dt><dd>{receipt.method}</dd></div>
      </dl>
      <ul className="receipt-items">
        {receipt.items.map(item => (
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
        <div><dt>Total</dt><dd>{receipt.total}</dd></div>
      </dl>
    </section>
  )
}
