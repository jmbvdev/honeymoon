import Image from 'next/image'
import Link from 'next/link'
import { localize, type Product } from './catalog'

export function Grid({ items, es }: { items: Product[]; es: boolean }) {
  return (
    <div className="grid">
      {items.map(p => localize(p, es)).map(item => (
        <Link key={item.id} href={'/products/' + item.id}>
          <Image src={item.image} width={627} height={627}
            sizes="(min-width: 900px) 31vw, 46vw" alt={item.alt} />
          <div className="caption"><strong>{item.name}</strong> <span>${item.price}</span></div>
        </Link>
      ))}
    </div>
  )
}
