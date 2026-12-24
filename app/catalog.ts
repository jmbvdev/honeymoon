import jacket from './images/jacket.png'
import vinyl from './images/vinyl.png'
import script from './images/script.png'
import pool from './images/pool.png'
import palms from './images/palms.png'
import drive from './images/drive.png'
export const collections = { honeymoon: 'Honeymoon', poolside: 'Poolside' }
export type Product = {
  id: string
  image: typeof drive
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
    id: 'jacket', image: jacket, name: 'Honeymoon Racing Jacket', price: 98, collection: 'honeymoon',
    alt: 'Navy zip jacket with palm trees on the sleeves and a red rose on the chest',
    description: 'A relaxed zip jacket with ivory and cherry stripes, embroidered palms and a single rose.',
    variants: sizes, unavailable: 'XXL',
  },
  {
    id: 'vinyl', image: vinyl, name: 'Honeymoon Vinyl', price: 32, collection: 'honeymoon',
    alt: 'Black vinyl in a Honeymoon sleeve with red roses and palms against a blue sky',
    description: 'An imaginary collector’s edition with a sun-faded sleeve designed for display. No audio is included.',
    variants: ['12-inch black vinyl'],
  },
  {
    id: 'drive', image: drive, name: 'Honeymoon Tee', price: 38, collection: 'honeymoon',
    alt: 'Ivory tee with a white convertible on the coast under a Honeymoon script',
    description: 'A sun-faded coastal road trip on soft ivory cotton. Relaxed unisex fit with a ribbed collar.',
    variants: sizes, unavailable: 'XL',
  },
  {
    id: 'palms', image: palms, name: 'Coastal Palms Print', price: 24, collection: 'honeymoon',
    alt: 'Red hat on an ivory convertible beneath tall palms',
    description: 'A clear afternoon on the coast, printed on heavyweight matte paper with an ivory border. Unframed.',
    variants: ['12 × 18 in'],
  },
  {
    id: 'script', image: script, name: 'Honeymoon Crewneck', price: 68, collection: 'poolside',
    alt: 'Burgundy sweatshirt embroidered with Honeymoon in cream above a red rose',
    description: 'A brushed cotton fleece layer for cool evenings by the pool. Loose fit with cream embroidery and ribbed cuffs.',
    variants: sizes, unavailable: 'XS',
  },
  {
    id: 'pool', image: pool, name: 'Poolside Postcards', price: 14, collection: 'poolside',
    alt: 'Three vintage postcards with a striped parasol, roses and palm trees',
    description: 'Three views from a California summer. Each 4 × 6 inch card has a blank back for a handwritten note.',
    variants: ['Set of 3'],
  },
]
