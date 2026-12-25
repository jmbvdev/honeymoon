import Image from 'next/image'
import { preferredCurrency } from '../_lib/language'
import { formatMoney, unitPrice } from '../_lib/money'
import Link from 'next/link'
import { localize, type Product } from './catalog'

export async function Grid({ items, es, catalogQuery }: { items: Product[]; es: boolean; catalogQuery?: string }) {
  const catalog = catalogQuery !== undefined
  const currency = await preferredCurrency()
  return (
    <div className="grid">
      {items.map(p => localize(p, es)).map((item, index) => (
        <Link key={item.id} href={'/products/' + item.id + (catalogQuery ?? '')} prefetch={catalog ? false : undefined}>
          <Image src={item.image} width={627} height={627}
            sizes="(min-width: 900px) 31vw, 46vw" alt={item.alt}
            loading={catalog && index === 0 ? 'eager' : undefined}
            fetchPriority={catalog && index === 0 ? 'high' : undefined} />
          <div className="caption"><strong>{item.name}</strong> <span>{formatMoney(unitPrice(item.price, currency), currency, es)}</span></div>
        </Link>
      ))}
    </div>
  )
}
