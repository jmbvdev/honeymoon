'use client'

import { useState } from 'react'
import { StripeButton } from './StripeButton'

const methods = ['Visa', 'Apple Pay', 'PayPal'] as const
type Method = typeof methods[number]

export function SimulatedPayment({ es, total, stripeEnabled, onComplete }: {
  es: boolean
  total: string
  stripeEnabled: boolean
  onComplete: (method: Method) => void
}) {
  const [method, select] = useState<Method>('Visa')
  const details = {
    Visa: es ? 'Tarjeta de prueba terminada en 4242' : 'Test card ending in 4242',
    'Apple Pay': es ? 'Cartera de prueba' : 'Test wallet',
    PayPal: es ? 'Cuenta de prueba' : 'Test account',
  }

  return (
    <section className="payment-panel" aria-labelledby="payment-title">
      <h2 id="payment-title">{es ? 'Pago' : 'Payment'}</h2>
      <p>{es ? 'Elige cómo quieres simular el pago. No necesitas introducir datos reales.' : 'Choose how to simulate payment. You don’t need to enter any real details.'}</p>
      <form onSubmit={event => {
        event.preventDefault()
        onComplete(method)
      }}>
        <fieldset className="payment-methods">
          <legend className="visually-hidden">{es ? 'Método de pago' : 'Payment method'}</legend>
          {methods.map(name => (
            <label key={name}>
              <input type="radio" name="payment-method" checked={method === name} onChange={() => select(name)} />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
        <p className="payment-preview" aria-live="polite">
          <strong>{method}</strong>
          <span>{details[method]}</span>
        </p>
        <button className="action" type="submit">{es ? 'Simular pago' : 'Simulate payment'} <span>{total}</span></button>
      </form>
      {stripeEnabled && <div className="payment-stripe">
        <p>{es ? 'También puedes probar el checkout alojado de Stripe.' : 'You can also try Stripe’s hosted test checkout.'}</p>
        <StripeButton />
      </div>}
    </section>
  )
}
