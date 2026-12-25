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
        <Image src={flamingos} preload sizes="100vw" alt={es ? 'Flamencos rosados en una laguna azul' : 'Pink flamingos wading in a blue lagoon'} />
        <div>
          <h1>Honeymoon</h1>
          <p className="hero-context">
            {es ? 'Tienda de fans de Lana Del Rey' : 'A Lana Del Rey fan shop'}
            <Link href="/demo">{es ? 'Guía de la demo' : 'Demo walkthrough'}</Link>
          </p>
          <span className="hero-actions">
            <Link className="action" href="/shop">{es ? 'Ver la colección' : 'Shop the collection'}</Link>
            <a className="hero-repository" href="https://github.com/jmbvdev/honeymoon" aria-label={es ? 'Ver repositorio en GitHub' : 'View repository on GitHub'}>
              <svg width="28" height="28" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </a>
          </span>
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
