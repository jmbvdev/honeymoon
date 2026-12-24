import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { categories, localize, products } from '../../catalog'
import { Grid } from '../../Grid'
import { isSpanish } from '../../language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Tienda' : 'Shop' }
}

type Query = Record<string, string | string[] | undefined>

export default async function Shop({ params, searchParams }: {
  params: Promise<{ filter?: string[] }>
  searchParams: Promise<Query>
}) {
  const [es, { filter }, query] = await Promise.all([isSpanish(), params, searchParams])
  const path = filter?.join('/') ?? 'all'
  const sections = Object.entries(categories)
  if (['honeymoon', 'poolside', 'posters'].includes(path)) redirect('/shop')
  if (path === 'all') return (
    <section className="section shop-index">
      <h1>{es ? 'Tienda' : 'Shop'}</h1>
      {sections.map(([id, names]) => {
        const name = names[es ? 1 : 0]
        return (
          <section key={id} aria-labelledby={'category-' + id}>
            <div className="row">
              <h2 id={'category-' + id}>{name}</h2>
              <Link href={'/shop/' + id} aria-label={es ? 'Ver ' + name : 'See ' + name}>{es ? 'Ver sección' : 'Shop section'}</Link>
            </div>
            <Grid es={es} items={products.filter(product => product.category === id)} />
          </section>
        )
      })}
    </section>
  )
  if (!Object.hasOwn(categories, path)) notFound()
  const category = path as keyof typeof categories

  const search = typeof query.q === 'string' ? query.q : ''
  const sort = query.sort === 'low' || query.sort === 'high' ? query.sort : ''
  const size = typeof query.size === 'string' ? query.size : ''
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const matching = products.filter(product =>
    product.category === category
    && (!size || (product.variants.includes(size) && product.unavailable !== size))
    && normalize(localize(product, es).name).includes(normalize(search))
  )
  if (sort) matching.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const action = '/shop/' + category

  return (
    <section className="section">
      <h1>{categories[category][es ? 1 : 0]}</h1>
      <nav className="filters" aria-label={es ? 'Categorías' : 'Categories'}>
        <Link href="/shop">{es ? 'Toda la tienda' : 'All categories'}</Link>
        {sections.map(([id, names]) => (
          <Link key={id} href={'/shop/' + id}
            aria-current={path === id ? 'page' : undefined}>{names[es ? 1 : 0]}</Link>
        ))}
      </nav>
      <form className="catalog-controls" action={action} key={JSON.stringify([path, search, sort, size])}>
        <label>{es ? 'Buscar' : 'Search'}<input name="q" type="search" defaultValue={search} /></label>
        <label>{es ? 'Ordenar' : 'Sort'}<select name="sort" defaultValue={sort}>
          <option value="">{es ? 'Destacados' : 'Featured'}</option>
          <option value="low">{es ? 'Precio ascendente' : 'Price low to high'}</option>
          <option value="high">{es ? 'Precio descendente' : 'Price high to low'}</option>
        </select></label>
        {category === 'clothing' && (
          <label>{es ? 'Talla disponible' : 'Available size'}<select name="size" defaultValue={size}>
            <option value="">{es ? 'Todas las tallas' : 'All sizes'}</option>
            {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(value => <option key={value}>{value}</option>)}
          </select></label>
        )}
        <button className="action" type="submit">{es ? 'Aplicar filtros' : 'Apply filters'}</button>
        {(search || sort || size) && <Link className="plain-action" href={action}>{es ? 'Quitar filtros' : 'Clear filters'}</Link>}
      </form>
      <p className="result-count">{matching.length} {es ? (matching.length === 1 ? 'producto' : 'productos') : (matching.length === 1 ? 'product' : 'products')}</p>
      {matching.length ? <Grid es={es} items={matching} /> : <p>{es ? 'Prueba otra búsqueda o quita algún filtro.' : 'Try a different search or clear a filter.'}</p>}
    </section>
  )
}
