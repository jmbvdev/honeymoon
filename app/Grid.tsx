import Image from 'next/image'
import { preferredCurrency } from './language'
import { formatMoney, unitPrice } from './money'
import Link from 'next/link'
import { localize, type Product } from './catalog'

export async function Grid({ items, es }: { items: Product[]; es: boolean }) {
  const currency = await preferredCurrency()
  return (
    <div className="grid">
      {items.map(p => localize(p, es)).map(item => (
        <Link key={item.id} href={'/products/' + item.id}>
          <Image src={item.image} width={627} height={627}
            sizes="(min-width: 900px) 31vw, 46vw" alt={item.alt} />
          <div className="caption"><strong>{item.name}</strong> <span>{formatMoney(unitPrice(item.price, currency), currency, es)}</span></div>
        </Link>
      ))}
    </div>
  )
}
