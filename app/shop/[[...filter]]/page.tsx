import Link from 'next/link'
import { notFound } from 'next/navigation'
import { collections, products } from '../../catalog'
import { Grid } from '../../Grid'

export const metadata = { title: 'Shop' }
const filters = { all: 'Shop all', ...collections }

export default async function Shop({ params }: { params: Promise<{ filter?: string[] }> }) {
  const { filter } = await params
  const key = filter?.join('/') ?? 'all'
  if (!Object.hasOwn(filters, key)) notFound()
  return (
    <section className="section">
      <h1>{filters[key as keyof typeof filters]}</h1>
      <nav className="filters" aria-label="Collections">
        {Object.entries(filters).map(([id, name]) => (
          <Link key={id} href={id === 'all' ? '/shop' : '/shop/' + id}
            aria-current={key === id ? 'page' : undefined}>{name}</Link>
        ))}
      </nav>
      <Grid items={products.filter(p => key === 'all' || p.collection === key)} />
    </section>
  )
}
