import Link from 'next/link'
import { notFound } from 'next/navigation'
import { collections, products } from '../../catalog'
import { Grid } from '../../Grid'

import { isSpanish } from '../../language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Tienda' : 'Shop' }
}

export default async function Shop({ params }: { params: Promise<{ filter?: string[] }> }) {
  const es = await isSpanish()
  const filters = { all: es ? 'Ver todo' : 'Shop all', ...collections }
  const { filter } = await params
  const key = filter?.join('/') ?? 'all'
  if (!Object.hasOwn(filters, key)) notFound()
  return (
    <section className="section">
      <h1>{filters[key as keyof typeof filters]}</h1>
      <nav className="filters" aria-label={es ? 'Colecciones' : 'Collections'}>
        {Object.entries(filters).map(([id, name]) => (
          <Link key={id} href={id === 'all' ? '/shop' : '/shop/' + id}
            aria-current={key === id ? 'page' : undefined}>{name}</Link>
        ))}
      </nav>
      <Grid es={es} items={products.filter(p => key === 'all' || p.collection === key)} />
    </section>
  )
}
