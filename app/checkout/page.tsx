import { Order } from '../cart/Order'

import { isSpanish } from '../language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Finalizar compra' : 'Checkout' }
}

export default function Page() {
  return <section className="section order"><Order checkout /></section>
}
