export const collections = { pacific: 'Pacific Drive', poolside: 'Poolside' }
export type Product = {
  id: string
  name: string
  price: number
  collection: keyof typeof collections
  alt: string
  description: string
  variants: string[]
  unavailable?: string
}

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const products: Product[] = [
  {
    id: 'drive', name: 'Pacific Drive Tee', price: 38, collection: 'pacific',
    alt: 'Ivory tee with a red convertible on the coast under a Honeymoon script',
    description: 'A sun-faded coastal road trip on soft ivory cotton. Relaxed unisex fit with a ribbed collar.',
    variants: sizes, unavailable: 'XL',
  },
  {
    id: 'palms', name: 'Sunset Palms Print', price: 24, collection: 'pacific',
    alt: 'Pink sunset over the Pacific framed by tall palms',
    description: 'The last light over the bay, printed on heavyweight matte paper with an ivory border. Unframed.',
    variants: ['12 × 18 in'],
  },
  {
    id: 'script', name: 'Honeymoon Crewneck', price: 68, collection: 'poolside',
    alt: 'Burgundy sweatshirt embroidered with Honeymoon in cream',
    description: 'A brushed cotton fleece layer for cool evenings by the pool. Loose fit with cream embroidery and ribbed cuffs.',
    variants: sizes, unavailable: 'XS',
  },
  {
    id: 'pool', name: 'Poolside Postcards', price: 14, collection: 'poolside',
    alt: 'Three vintage postcards with a striped parasol, a sunset and palm trees',
    description: 'Three views from a California summer. Each 4 × 6 inch card has a blank back for a handwritten note.',
    variants: ['Set of 3'],
  },
]
