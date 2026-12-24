import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { collections, products } from '../../catalog'
import { Options } from './Options'

type Props = { params: Promise<{ id: string }> }

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  return { title: products.find(p => p.id === id)?.name }
}

export default async function Detail({ params }: Props) {
  const { id } = await params
  const item = products.find(p => p.id === id)
  if (!item) notFound()
  return (
    <article className="section split">
      <Image src={'/' + id + '.png'} alt={item.alt} width={627} height={627}
        sizes="(min-width: 760px) 46vw, 92vw" />
      <div>
        <Link href={'/shop/' + item.collection}>← {collections[item.collection]}</Link>
        <h1>{item.name}</h1>
        <strong>${item.price}</strong>
        <p>{item.description}</p>
        <Options item={item} />
      </div>
    </article>
  )
}
