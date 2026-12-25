import { findReceipt } from './receipt-store'
import { stripeSandbox } from './stripe'
import { Order } from '../cart/Order'

import { isSpanish } from '../_lib/language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Finalizar compra' : 'Checkout' }
}

export default async function Page({ searchParams }: {
  searchParams: Promise<{ canceled?: string; order?: string | string[] }>
}) {
  const { canceled, order } = await searchParams
  const orderNumber = typeof order === 'string' ? order : undefined
  const receipt = orderNumber ? await findReceipt(orderNumber) : null
  return <section className="section order checkout-page"><Order checkout orderNumber={orderNumber} serverReceipt={receipt} stripeEnabled={Boolean(stripeSandbox())} canceled={canceled === '1'} /></section>
}
