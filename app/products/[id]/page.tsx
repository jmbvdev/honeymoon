import { ProductPhoto } from './ProductPhoto'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatMoney, unitPrice } from '../../_lib/money'
import { isSpanish, preferredCurrency } from '../../_lib/language'
import { categories, products, localize } from '../../_catalog/catalog'
import { Options } from './Options'

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const item = products.find(p => p.id === id)
  return { title: item && localize(item, await isSpanish()).name }
}

export default async function Detail({ params, searchParams }: Props) {
  const { id } = await params
  const product = products.find(p => p.id === id)
  if (!product) notFound()
  const [es, currency] = await Promise.all([isSpanish(), preferredCurrency()])
  const item = localize(product, es)
  const query = await searchParams
  const category = query.from === 'all' ? undefined : item.category
  const path = category ? '/shop/' + category : '/shop'
  const filters = new URLSearchParams()
  if (query.from === 'all' || query.from === item.category) {
    for (const key of ['q', 'sort', 'gender', 'size']) {
      const value = query[key]
      for (const entry of Array.isArray(value) ? value : [value]) {
        if (entry) filters.append(key, entry)
      }
    }
  }

  return (
    <article className="section split product-detail">
      <div className="product-heading">
        <Link href={filters.size ? path + '?' + filters : path}>← {category ? categories[category][es ? 1 : 0] : es ? 'Tienda' : 'Shop'}</Link>
        <h1>{item.name}</h1>
        <strong>{formatMoney(unitPrice(item.price, currency), currency, es)}</strong>
      </div>
      <ProductPhoto src={item.image} alt={item.alt} es={es} />
      <div className="product-purchase">
        <Options item={item} />
        <p>{item.description}</p>
      </div>
    </article>
  )
}
