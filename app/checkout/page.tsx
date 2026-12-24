import { Order } from '../cart/Order'

export const metadata = { title: 'Demo checkout' }

export default function Page() {
  return <section className="section order"><Order checkout /></section>
}
