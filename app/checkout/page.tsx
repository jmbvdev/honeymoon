import { stripeSandbox } from './stripe'
import { Order } from '../cart/Order'

import { isSpanish } from '../language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Finalizar compra' : 'Checkout' }
}

export default async function Page({ searchParams }: {
  searchParams: Promise<{ canceled?: string }>
}) {
  const { canceled } = await searchParams
  return <section className="section order"><Order checkout stripeEnabled={Boolean(stripeSandbox())} canceled={canceled === '1'} /></section>
}
