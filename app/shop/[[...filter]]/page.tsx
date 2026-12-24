import Link from 'next/link'
import { notFound } from 'next/navigation'
import { categories, collections, localize, products } from '../../catalog'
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
  const sections: Record<string, string> = { all: es ? 'Ver todo' : 'Shop all', ...collections, ...Object.fromEntries(
    Object.entries(categories).map(([id, names]) => [id, names[es ? 1 : 0]])
  ) }
  if (!Object.hasOwn(sections, path)) notFound()

  const search = typeof query.q === 'string' ? query.q : ''
  const sort = query.sort === 'low' || query.sort === 'high' ? query.sort : ''
  const size = typeof query.size === 'string' ? query.size : ''
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const matching = products.filter(product =>
    (path === 'all' || product.collection === path || product.category === path)
    && (!size || (product.variants.includes(size) && product.unavailable !== size))
    && normalize(localize(product, es).name).includes(normalize(search))
  )
  if (sort) matching.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const action = path === 'all' ? '/shop' : '/shop/' + path

  return (
    <section className="section">
      <h1>{sections[path]}</h1>
      <nav className="filters" aria-label={es ? 'Categorías y colecciones' : 'Categories and collections'}>
        {Object.entries(sections).map(([id, name]) => (
          <Link key={id} href={id === 'all' ? '/shop' : '/shop/' + id}
            aria-current={path === id ? 'page' : undefined}>{name}</Link>
        ))}
      </nav>
      <form className="catalog-controls" action={action} key={JSON.stringify([path, search, sort, size])}>
        <label>{es ? 'Buscar' : 'Search'}<input name="q" type="search" defaultValue={search} /></label>
        <label>{es ? 'Ordenar' : 'Sort'}<select name="sort" defaultValue={sort}>
          <option value="">{es ? 'Destacados' : 'Featured'}</option>
          <option value="low">{es ? 'Precio ascendente' : 'Price low to high'}</option>
          <option value="high">{es ? 'Precio descendente' : 'Price high to low'}</option>
        </select></label>
        {(path === 'all' || path === 'clothing' || Object.hasOwn(collections, path)) && (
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
