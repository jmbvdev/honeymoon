import { isSpanish } from '../_lib/language'
import { OrderHistory } from './OrderHistory'

export const metadata = { robots: { index: false, follow: false } }

export default async function Orders() {
  return <section className="section account-page"><OrderHistory es={await isSpanish()} /></section>
}
