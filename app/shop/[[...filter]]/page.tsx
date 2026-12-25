import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { categories, localize, products } from '../../catalog'
import { clothingGenders } from '../../clothing-genders'
import { Grid } from '../../Grid'
import { isSpanish } from '../../language'
import { CatalogControls } from '../CatalogControls'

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
  if (['honeymoon', 'poolside', 'posters'].includes(path)) redirect('/shop')
  if (path !== 'all' && !Object.hasOwn(categories, path)) notFound()

  const search = typeof query.q === 'string' ? query.q : ''
  const sort = query.sort === 'low' || query.sort === 'high' ? query.sort : ''
  const showSize = path === 'all' || path === 'clothing'
  const size = showSize && typeof query.size === 'string' ? query.size : ''
  const gender = showSize && typeof query.gender === 'string' && Object.hasOwn(clothingGenders, query.gender)
    ? query.gender : ''
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const term = normalize(search)
  const matching = products.filter(product =>
    product.category && (path === 'all' || product.category === path)
    && (!gender || (product.category === 'clothing' && (product.gender ?? 'unisex') === gender))
    && (!size || (product.category === 'clothing' && product.variants.includes(size) && product.unavailable !== size))
    && normalize(localize(product, es).name).includes(term)
  )
  if (sort) matching.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const origin = new URLSearchParams({ from: path })
  if (search) origin.set('q', search)
  if (sort) origin.set('sort', sort)
  if (gender) origin.set('gender', gender)
  if (size) origin.set('size', size)
  const action = path === 'all' ? '/shop' : '/shop/' + path

  return (
    <section className="section shop-catalog">
      <h1>{es ? 'Tienda' : 'Shop'}</h1>
      <nav className="filters catalog-tabs" aria-label={es ? 'Categorías' : 'Categories'}>
        <Link href="/shop" aria-current={path === 'all' ? 'page' : undefined}>{es ? 'Todo' : 'All'}</Link>
        {Object.entries(categories).map(([id, names]) => (
          <Link key={id} href={'/shop/' + id} aria-current={path === id ? 'page' : undefined}>{names[es ? 1 : 0]}</Link>
        ))}
      </nav>
      <CatalogControls key={action} path={action} search={search} sort={sort} size={size} gender={gender} showSize={showSize} es={es} resultCount={matching.length} />
      {matching.length ? <Grid es={es} items={matching} catalogQuery={'?' + origin} /> : (
        <div className="catalog-empty">
          <h2>{es ? 'No encontramos productos' : 'No matching products'}</h2>
          <p>{es ? 'Prueba otro nombre o quita algún filtro.' : 'Try another product name or clear the filters.'}</p>
        </div>
      )}
    </section>
  )
}
