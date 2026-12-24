import { isSpanish } from './language'
import { Gallery } from './Gallery'
import coast from './images/coast.png'
import Image from 'next/image'
import Link from 'next/link'
import { Grid } from './Grid'
import { products } from './catalog'

export default async function Home() {
  const es = await isSpanish()
  return (
    <>
      <section className="hero">
        <Image src={coast} fill preload sizes="100vw" alt={es ? 'Sombrero rojo, gafas blancas y rosas en un descapotable junto al Pacífico' : 'Cherry red sunhat, white sunglasses and roses in a convertible by the Pacific'} />
        <div>
          <h1>Honeymoon</h1>
          <Link className="action" href="/shop/honeymoon">{es ? 'Ver la colección' : 'Shop the collection'} <span aria-hidden>→</span></Link>
        </div>
      </section>
      <section className="section">
        <div className="row"><h2>{es ? 'Novedades' : 'New arrivals'}</h2><Link href="/shop">{es ? 'Ver todo' : 'Shop all'} ↗</Link></div>
        <Grid es={es} items={products} />
      </section>
      <Gallery es={es} />
    </>
  )
}
