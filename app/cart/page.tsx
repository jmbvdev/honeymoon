import { Order } from './Order'

import { isSpanish } from '../_lib/language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Carrito' : 'Cart' }
}

export default function Page() {
  return <section className="section order"><Order /></section>
}
