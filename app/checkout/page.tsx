import { Order } from '../cart/Order'

import { isSpanish } from '../language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Pedido de prueba' : 'Demo checkout' }
}

export default function Page() {
  return <section className="section order"><Order checkout /></section>
}
