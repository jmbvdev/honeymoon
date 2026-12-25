'use client'

import { useEffect, useRef, useState } from 'react'
import { DemoCardFields, emptyCard, sampleCard, validateCard, type CardErrors, type DemoCard } from './DemoCardFields'
import { StripeButton } from './StripeButton'

const methods = ['Visa', 'Apple Pay', 'PayPal'] as const
type Method = typeof methods[number]

function PaymentMark({ method }: { method: Method }) {
  return (
    <span className="payment-mark" aria-hidden="true">
      {method === 'Visa' ? (
        <span className="visa-mark">VISA</span>
      ) : method === 'Apple Pay' ? (
        <svg width="20" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.3 12.5c0-1.6.7-2.8 2.2-3.7-.8-1.2-2-1.9-3.6-2-1.5-.1-2.9.9-3.4.9-.6 0-1.8-.9-3-.9C7 6.8 4 8.7 4 12.9c0 2.1.8 4.3 1.8 5.8.8 1.1 1.5 2.2 2.6 2.2 1.1 0 1.5-.7 2.9-.7 1.5 0 1.8.7 3 .7 1.2 0 1.9-1.1 2.6-2 1-1.4 1.4-2.7 1.5-2.8-.1 0-3.1-1.2-3.1-3.6h2Zm-3-7.1c.7-.8 1.2-1.9 1.1-3-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.8-1.1 2.9 1.1.1 2.2-.5 2.9-1.4Z" />
        </svg>
      ) : (
        <svg width="22" height="23" viewBox="0 0 24 24" fill="currentColor">
          <path fill="#009cde" d="M9.6 22h3l.9-5h1.7c4 0 6.1-2.6 6.1-5.7 0-2.1-1.6-3.3-3.7-3.3h-5.2z" />
          <path fill="#003087" d="M3 19h4.2l1-5.5h2.5c4.4 0 7.4-2.8 7.4-6.5 0-2.8-2.3-4-5.1-4H6zM9.4 7h3c1.1 0 1.6.6 1.6 1.4 0 1.2-1 2-2.4 2H8.8z" />
        </svg>
      )}
    </span>
  )
}

export function SimulatedPayment({ es, total, stripeEnabled, onComplete }: {
  es: boolean
  total: string
  stripeEnabled: boolean
  onComplete: (method: Method) => Promise<boolean>
}) {
  const [method, select] = useState<Method>('Visa')
  const [card, setCard] = useState(emptyCard)
  const [edited, setEdited] = useState<Partial<Record<keyof DemoCard, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [failure, setFailure] = useState<'declined' | 'storage' | null>(null)
  const [declineNext, setDeclineNext] = useState(false)
  const errorMessage = useRef<HTMLParagraphElement>(null)
  const approval = useRef<HTMLDialogElement>(null)
  const pendingPayment = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (pendingPayment.current !== null) clearTimeout(pendingPayment.current)
  }, [])

  useEffect(() => {
    if (failure) errorMessage.current?.focus()
  }, [failure])

  const validation = validateCard(card, es)
  const errors: CardErrors = {}
  for (const field of Object.keys(validation) as (keyof DemoCard)[]) {
    if (submitted || edited[field]) errors[field] = validation[field]
  }

  function confirmPayment() {
    if (pendingPayment.current !== null) return
    setProcessing(true)
    setFailure(null)
    pendingPayment.current = setTimeout(async () => {
      try {
        if (declineNext) {
          setDeclineNext(false)
          setFailure('declined')
        } else if (await onComplete(method)) {
          approval.current?.close()
        } else {
          setFailure('storage')
        }
      } catch {
        setFailure('storage')
      } finally {
        pendingPayment.current = null
        setProcessing(false)
      }
    }, 850)
  }
  const authorization = {
    Visa: es ? 'Autorizar con Visa' : 'Authorize with Visa',
    'Apple Pay': es ? 'Confirmar con Apple Pay' : 'Confirm with Apple Pay',
    PayPal: es ? 'Aprobar con PayPal' : 'Approve with PayPal',
  }

  return (
    <section className="payment-panel" aria-labelledby="payment-title">
      <h2 id="payment-title">{es ? 'Pago' : 'Payment'}</h2>
      <p>{es ? 'Modo de prueba. No se realizará ningún cobro.' : 'Test mode. You won’t be charged.'}</p>
      {method === 'Visa' && (
        <button className="card-sample" type="button" onClick={() => setCard(sampleCard())}>
          {es ? 'Usar datos de ejemplo' : 'Use sample details'}
        </button>
      )}
      <form noValidate onSubmit={event => {
        event.preventDefault()
        if (method === 'Visa') {
          setSubmitted(true)
          const first = Object.keys(validation)[0]
          if (first) {
            event.currentTarget.querySelector<HTMLInputElement>('#demo-card-' + first)?.focus()
            return
          }
        }
        setFailure(null)
        approval.current?.showModal()
      }}>
        <fieldset className="payment-methods">
          <legend className="visually-hidden">{es ? 'Método de pago' : 'Payment method'}</legend>
          {methods.map(name => (
            <label key={name}>
              <input type="radio" name="payment-method" checked={method === name} onChange={() => {
                select(name)
                setCard(emptyCard)
                setEdited({})
                setSubmitted(false)
              }} />
              <PaymentMark method={name} />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
        {method === 'Visa' && (
          <DemoCardFields es={es} card={card} errors={errors} onChange={(field, value) => {
            setCard(previous => ({ ...previous, [field]: value }))
            setEdited(previous => ({ ...previous, [field]: true }))
          }} />
        )}
        <details className="payment-test-options">
          <summary>{es ? 'Opciones de prueba' : 'Test options'}</summary>
          <label>
            <input type="checkbox" id="decline-next-payment" checked={declineNext} onChange={event => setDeclineNext(event.target.checked)} />
            {es ? 'Rechazar el próximo pago' : 'Decline the next payment'}
          </label>
        </details>
        <button className="action" type="submit">{es ? 'Revisar pago' : 'Review payment'} <span>{total}</span></button>
      </form>
      <dialog ref={approval} className="payment-approval" aria-labelledby="approval-title" aria-describedby="approval-demo-note"
        onCancel={event => { if (pendingPayment.current !== null) event.preventDefault() }}
        onClick={event => {
        if (pendingPayment.current !== null || event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) approval.current?.close()
      }}>
        <PaymentMark method={method} />
        <h2 id="approval-title">{authorization[method]}</h2>
        <p id="approval-demo-note">{es ? 'Pedido de prueba. No se realizará ningún cobro.' : 'Sample order. You won’t be charged.'}</p>
        <dl>
          <div><dt>{es ? 'Comercio' : 'Merchant'}</dt><dd>Honeymoon</dd></div>
          <div><dt>Total</dt><dd>{total}</dd></div>
        </dl>
        <span className="visually-hidden" role="status">{processing && (es ? 'Procesando pago de prueba' : 'Processing test payment')}</span>
        {failure && (
          <p ref={errorMessage} className="payment-error" role="alert" tabIndex={-1}>
            {failure === 'declined'
              ? (es ? 'Pago rechazado. Tu carrito sigue guardado. Reintenta o vuelve para cambiar de método.' : 'Payment declined. Your cart is still here. Try again or go back to change methods.')
              : (es ? 'No se pudo guardar el pedido. Inténtalo de nuevo.' : 'The order could not be saved. Please try again.')}
          </p>
        )}
        <button className="action" type="button" disabled={processing} onClick={confirmPayment}>
          {processing && <span className="payment-spinner" aria-hidden="true" />}
          {processing ? (es ? 'Procesando…' : 'Processing…') : failure ? (es ? 'Reintentar pago' : 'Retry payment') : (es ? 'Confirmar pedido' : 'Confirm order')}
        </button>
        <button className="plain-action" type="button" disabled={processing} onClick={() => approval.current?.close()}>{failure ? (es ? 'Volver a métodos de pago' : 'Back to payment methods') : (es ? 'Cancelar' : 'Cancel')}</button>
      </dialog>
      {stripeEnabled && <div className="payment-stripe">
        <p>{es ? 'También puedes probar el checkout alojado de Stripe.' : 'You can also try Stripe’s hosted test checkout.'}</p>
        <StripeButton />
      </div>}
    </section>
  )
}
