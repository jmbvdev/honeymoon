import Image from 'next/image'
import Link from 'next/link'
import type { Product } from './catalog'

export function Grid({ items }: { items: Product[] }) {
  return (
    <div className="grid">
      {items.map(item => (
        <Link key={item.id} href={'/products/' + item.id}>
          <Image src={'/' + item.id + '.png'} width={627} height={627}
            sizes="(min-width: 900px) 23vw, 46vw" alt={item.alt} />
          <div className="caption"><strong>{item.name}</strong> <span>${item.price}</span></div>
        </Link>
      ))}
    </div>
  )
}
