import { ProductPhoto } from './ProductPhoto'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatMoney, unitPrice } from '../../money'
import { isSpanish, preferredCurrency } from '../../language'
import { categories, products, localize } from '../../catalog'
import { Options } from './Options'

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const item = products.find(p => p.id === id)
  return { title: item && localize(item, await isSpanish()).name }
}

export default async function Detail({ params }: Props) {
  const { id } = await params
  const product = products.find(p => p.id === id)
  if (!product) notFound()
  const [es, currency] = await Promise.all([isSpanish(), preferredCurrency()])
  const item = localize(product, es)
  return (
    <article className="section split">
      <ProductPhoto src={item.image} alt={item.alt} es={es} />
      <div>
        <Link href={item.category ? '/shop/' + item.category : '/shop'}>← {item.category ? categories[item.category][es ? 1 : 0] : es ? 'Tienda' : 'Shop'}</Link>
        <h1>{item.name}</h1>
        <strong>{formatMoney(unitPrice(item.price, currency), currency, es)}</strong>
        <p>{item.description}</p>
        <Options item={item} />
      </div>
    </article>
  )
}
