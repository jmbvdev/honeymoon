export const emptyCard = { holder: '', number: '', expiry: '', cvc: '' }
export type DemoCard = typeof emptyCard
type Field = keyof DemoCard
export type CardErrors = Partial<Record<Field, string>>

const demoNumber = '4242424242424242'
const digits = (value: string) => value.replace(/\D/g, '')

export function sampleCard(): DemoCard {
  const expiryYear = String(new Date().getFullYear() + 2).slice(-2)
  return { holder: 'Alex Sample', number: '4242 4242 4242 4242', expiry: '12/' + expiryYear, cvc: '123' }
}

export function validateCard(card: DemoCard, es: boolean): CardErrors {
  const errors: CardErrors = {}
  if (!/\p{L}/u.test(card.holder) || card.holder.trim().length < 2) {
    errors.holder = es ? 'Escribe un nombre de ejemplo.' : 'Enter a sample cardholder name.'
  }
  if (digits(card.number).length !== 16) {
    errors.number = es ? 'Introduce los 16 dígitos de la tarjeta de ejemplo.' : 'Enter all 16 digits of the sample card.'
  } else if (digits(card.number) !== demoNumber) {
    errors.number = es ? 'Este formulario solo admite la tarjeta de ejemplo.' : 'This form only accepts the sample card.'
  }

  const [month, year] = card.expiry.split('/').map(Number)
  const now = new Date()
  const expired = 2000 + year < now.getFullYear() ||
    (2000 + year === now.getFullYear() && month < now.getMonth() + 1)
  if (!/^\d{2}\/\d{2}$/.test(card.expiry) || month < 1 || month > 12 || expired) {
    errors.expiry = es ? 'Introduce una fecha vigente en formato MM/AA.' : 'Enter a future expiry in MM/YY format.'
  }
  if (!/^\d{3}$/.test(card.cvc)) {
    errors.cvc = es ? 'Introduce un CVC de tres dígitos.' : 'Enter a three-digit CVC.'
  }
  return errors
}

export function DemoCardFields({ es, card, errors, onChange, onFill }: {
  es: boolean
  card: DemoCard
  errors: CardErrors
  onChange: (field: Field, value: string) => void
  onFill: () => void
}) {
  const fields: { key: Field; label: string; placeholder?: string }[] = [
    { key: 'holder', label: es ? 'Titular de la tarjeta' : 'Cardholder name' },
    { key: 'number', label: es ? 'Número de tarjeta' : 'Card number' },
    { key: 'expiry', label: es ? 'Caducidad' : 'Expiry date', placeholder: es ? 'MM/AA' : 'MM/YY' },
    { key: 'cvc', label: 'CVC', placeholder: '•••' },
  ]

  function format(field: Field, input: string) {
    if (field === 'holder') return input.slice(0, 80)
    if (field === 'number') return digits(input).slice(0, 16).match(/.{1,4}/g)?.join(' ') ?? ''
    if (field === 'cvc') return digits(input).slice(0, 3)
    const value = digits(input).slice(0, 4)
    return value.length > 2 ? value.slice(0, 2) + '/' + value.slice(2) : value
  }

  return (
    <fieldset className="demo-card" aria-describedby="card-demo-note">
      <legend>{es ? 'Datos de la tarjeta' : 'Card details'}</legend>
      <small id="card-demo-note">{es
        ? 'Solo para la demo. Usa datos de ejemplo. No se envían ni se guardan.'
        : 'Demo only. Use sample details. They are never sent or saved.'}</small>
      <button className="card-sample" type="button" onClick={onFill}>{es ? 'Usar datos de ejemplo' : 'Use sample details'}</button>
      <div className="demo-card-grid">
        {fields.map(({ key, label, placeholder }) => (
          <div className={'demo-card-field card-' + key} key={key}>
            <label htmlFor={'demo-card-' + key}>{label}</label>
            <input id={'demo-card-' + key} type={key === 'cvc' ? 'password' : 'text'}
              inputMode={key === 'holder' ? 'text' : 'numeric'} autoComplete="off"
              value={card[key]} placeholder={placeholder} required
              aria-invalid={Boolean(errors[key])}
              aria-describedby={errors[key] ? 'demo-error-' + key : undefined}
              onChange={event => onChange(key, format(key, event.target.value))} />
            {errors[key] && <small className="card-error" id={'demo-error-' + key}>{errors[key]}</small>}
          </div>
        ))}
      </div>
    </fieldset>
  )
}
