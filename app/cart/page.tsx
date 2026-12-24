import { Order } from '../cart/Order'

export const metadata = { title: 'Cart' }

export default function Page() {
  return <section className="section order"><Order /></section>
}
