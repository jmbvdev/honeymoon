import { isSpanish } from './language'
import flamingos from './images/flamingo-hero.webp'
import Image from 'next/image'
import Link from 'next/link'
import { Grid } from './Grid'
import { categories, products } from './catalog'

export default async function Home() {
  const es = await isSpanish()
  return (
    <>
      <section className="hero">
        <Image src={flamingos} fill preload sizes="100vw" alt={es ? 'Flamencos rosados en una laguna azul' : 'Pink flamingos wading in a blue lagoon'} />
        <div>
          <h1>Honeymoon</h1>
          <p className="hero-credit">
            {es ? 'Desarrollado con amor por jmbv.dev' : 'Built with love by jmbv.dev'}
            <a href="https://github.com/jmbvdev/honeymoon" aria-label={es ? 'Ver repositorio en GitHub' : 'View repository on GitHub'}>
              GitHub <span aria-hidden>↗</span>
            </a>
          </p>
          <Link className="action" href="/shop">{es ? 'Ver la colección' : 'Shop the collection'} <span aria-hidden>→</span></Link>
        </div>
      </section>
      <nav className="section category-strip" aria-label={es ? 'Comprar por categoría' : 'Shop by category'}>
        {Object.entries(categories).map(([id, names]) => (
          <Link key={id} href={'/shop/' + id}>{names[es ? 1 : 0]}</Link>
        ))}
      </nav>
      <section className="section">
        <div className="row"><h2>{es ? 'Novedades' : 'New arrivals'}</h2><Link href="/shop">{es ? 'Ver todo' : 'Shop all'} ↗</Link></div>
        <Grid es={es} items={products.slice(0, 6)} />
      </section>
    </>
  )
}
