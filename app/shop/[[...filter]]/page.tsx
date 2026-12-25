import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { categories, localize, products } from '../../_catalog/catalog'
import { clothingGenders } from '../../_catalog/clothing-genders'
import { Grid } from '../../_catalog/Grid'
import { isSpanish } from '../../_lib/language'
import { CatalogControls } from '../CatalogControls'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Tienda' : 'Shop' }
}

type Query = Record<string, string | string[] | undefined>

function selectedValues(value: Query[string], allowed: string[]) {
  const values = Array.isArray(value) ? value : [value]
  return allowed.filter(option => values.includes(option))
}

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
  const sizes = showSize ? selectedValues(query.size, ['XS', 'S', 'M', 'L', 'XL', 'XXL']) : []
  const genders = showSize ? selectedValues(query.gender, Object.keys(clothingGenders)) : []
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
  const term = normalize(search)
  const matching = products.filter(product =>
    product.category && (path === 'all' || product.category === path)
    && (!genders.length || (product.category === 'clothing' && genders.includes(product.gender ?? 'unisex')))
    && (!sizes.length || (product.category === 'clothing' && sizes.some(size => product.variants.includes(size) && product.unavailable !== size)))
    && normalize(localize(product, es).name).includes(term)
  )
  if (sort) matching.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const origin = new URLSearchParams({ from: path })
  if (search) origin.set('q', search)
  if (sort) origin.set('sort', sort)
  for (const gender of genders) origin.append('gender', gender)
  for (const size of sizes) origin.append('size', size)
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
      <CatalogControls key={action} path={action} search={search} sort={sort} sizes={sizes} genders={genders} showSize={showSize} es={es} resultCount={matching.length} />
      {matching.length ? <Grid es={es} items={matching} catalogQuery={'?' + origin} /> : (
        <div className="catalog-empty">
          <h2>{es ? 'No encontramos productos' : 'No matching products'}</h2>
          <p>{es ? 'Prueba otro nombre o quita algún filtro.' : 'Try another product name or clear the filters.'}</p>
        </div>
      )}
    </section>
  )
}
