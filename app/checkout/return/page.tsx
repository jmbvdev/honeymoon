import Link from 'next/link'
import { isSpanish } from '../../_lib/language'
import { stripeSandbox } from '../stripe'
import { ClearPaidCart } from './ClearPaidCart'

async function verifyPayment(id: string) {
  const stripe = stripeSandbox()
  if (!stripe || !/^cs_test_[a-zA-Z0-9_]{5,200}$/.test(id)) return false
  try {
    const session = await stripe.checkout.sessions.retrieve(id)
    return !session.livemode && session.metadata?.storefront === 'honeymoon' &&
      session.status === 'complete' && session.payment_status === 'paid'
  } catch {
    return false
  }
}

export default async function PaymentReturn({ searchParams }: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const [es, query] = await Promise.all([isSpanish(), searchParams])
  const id = typeof query.session_id === 'string' ? query.session_id : ''
  const paid = await verifyPayment(id)

  return (
    <section className="section order">
      {paid && <ClearPaidCart sessionId={id} />}
      <h1>{paid ? (es ? 'Pago de prueba confirmado' : 'Test payment confirmed') : (es ? 'Pago sin confirmar' : 'Payment unconfirmed')}</h1>
      <p>{paid
        ? (es ? 'Stripe ha confirmado el pago de prueba. No se realizará ningún envío.' : 'Stripe confirmed the test payment. Nothing will be shipped.')
        : (es ? 'Stripe no ha confirmado este pago. Puedes volver al checkout.' : 'Stripe hasn’t confirmed this payment. You can return to checkout.')}</p>
      <Link className="action" href={paid ? '/shop' : '/checkout'}>
        {paid ? (es ? 'Volver a la tienda' : 'Back to shop') : (es ? 'Volver al checkout' : 'Back to checkout')}
      </Link>
    </section>
  )
}
