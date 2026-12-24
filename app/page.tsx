import { Gallery } from './Gallery'
import coast from './images/coast.png'
import Image from 'next/image'
import Link from 'next/link'
import { Grid } from './Grid'
import { products } from './catalog'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image src={coast} fill preload sizes="100vw" alt="Cherry red sunhat, white sunglasses and roses in a convertible by the Pacific" />
        <div>
          <h1>Honeymoon</h1>
          <Link className="action" href="/shop/honeymoon">Shop the collection <span aria-hidden>→</span></Link>
        </div>
      </section>
      <section className="section">
        <div className="row"><h2>New arrivals</h2><Link href="/shop">Shop all ↗</Link></div>
        <Grid items={products} />
      </section>
      <Gallery />
    </>
  )
}
