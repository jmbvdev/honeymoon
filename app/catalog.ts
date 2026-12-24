import jacket from './images/jacket.png'
import vinyl from './images/vinyl.png'
import script from './images/script.png'
import pool from './images/pool.png'
import palms from './images/palms.png'
import drive from './images/drive.png'
import hearts from './images/hearts.webp'
import sunhat from './images/sunhat.webp'
import villa_poster from './images/villa-poster.webp'
import cherry_vinyl from './images/cherry-vinyl.webp'

export const categories = {
  vinyl: ['Vinyl', 'Vinilos'],
  posters: ['Posters & prints', 'Pósteres y láminas'],
  accessories: ['Accessories', 'Accesorios'],
  clothing: ['Clothing', 'Ropa'],
}
export const collections = { honeymoon: 'Honeymoon', poolside: 'Poolside' }
export type Product = {
  id: string
  image: typeof drive
  name: string
  price: number
  collection: keyof typeof collections
  category: keyof typeof categories
  alt: string
  description: string
  variants: string[]
  unavailable?: string
}

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

export const products: Product[] = [
  {
    id: 'hearts', category: 'accessories', image: hearts, name: 'Heart Sunglasses', price: 26, collection: 'poolside',
    alt: 'Cherry-red heart-shaped frames', description: 'Translucent red frames with dark lenses.', variants: ['Cherry red'],
  },
  {
    id: 'sunhat', category: 'accessories', image: sunhat, name: 'Cherry Sunhat', price: 36, collection: 'poolside',
    alt: 'Red wide-brim straw hat with a bow', description: 'Woven straw hat with a wide brim and matching ribbon.', variants: ['One size'],
  },
  {
    id: 'villa-poster', category: 'posters', image: villa_poster, name: 'Villa Poster', price: 28, collection: 'poolside',
    alt: 'Coastal villa balcony with bougainvillea', description: 'A sunny balcony above the sea on matte paper. Unframed.', variants: ['18 × 24 in'],
  },
  {
    id: 'cherry-vinyl', category: 'vinyl', image: cherry_vinyl, name: 'Honeymoon Cherry Vinyl', price: 36, collection: 'poolside',
    alt: 'Red vinyl in an ivory sleeve with roses', description: 'Fictional 12-inch cherry pressing with a rose sleeve. No audio included.', variants: ['12-inch cherry vinyl'],
  },
  {
    id: 'jacket', category: 'clothing', image: jacket, name: 'Honeymoon Racing Jacket', price: 98, collection: 'honeymoon',
    alt: 'Navy zip jacket with palm trees on the sleeves and a red rose on the chest',
    description: 'A relaxed zip jacket with ivory and cherry stripes, embroidered palms and a single rose.',
    variants: sizes, unavailable: 'XXL',
  },
  {
    id: 'vinyl', category: 'vinyl', image: vinyl, name: 'Honeymoon Vinyl', price: 32, collection: 'honeymoon',
    alt: 'Black vinyl in a Honeymoon sleeve with red roses and palms against a blue sky',
    description: 'An imaginary collector’s edition with a sun-faded sleeve designed for display. No audio is included.',
    variants: ['12-inch black vinyl'],
  },
  {
    id: 'drive', category: 'clothing', image: drive, name: 'Honeymoon Tee', price: 38, collection: 'honeymoon',
    alt: 'Ivory tee with a white convertible on the coast under a Honeymoon script',
    description: 'A sun-faded coastal road trip on soft ivory cotton. Relaxed unisex fit with a ribbed collar.',
    variants: sizes, unavailable: 'XL',
  },
  {
    id: 'palms', category: 'posters', image: palms, name: 'Coastal Palms Print', price: 24, collection: 'honeymoon',
    alt: 'Red hat on an ivory convertible beneath tall palms',
    description: 'A clear afternoon on the coast, printed on heavyweight matte paper with an ivory border. Unframed.',
    variants: ['12 × 18 in'],
  },
  {
    id: 'script', category: 'clothing', image: script, name: 'Honeymoon Crewneck', price: 68, collection: 'poolside',
    alt: 'Burgundy sweatshirt embroidered with Honeymoon in cream above a red rose',
    description: 'A brushed cotton fleece layer for cool evenings by the pool. Loose fit with cream embroidery and ribbed cuffs.',
    variants: sizes, unavailable: 'XS',
  },
  {
    id: 'pool', category: 'posters', image: pool, name: 'Poolside Postcards', price: 14, collection: 'poolside',
    alt: 'Three vintage postcards with a striped parasol, roses and palm trees',
    description: 'Three views from a California summer. Each 4 × 6 inch card has a blank back for a handwritten note.',
    variants: ['Set of 3'],
  },
]

const spanish: Record<string, Pick<Product, 'name' | 'alt' | 'description'>> = {
  'hearts': { name: 'Gafas de corazón', alt: 'Montura roja con forma de corazón', description: 'Montura roja translúcida con lentes oscuras.' },
  'sunhat': { name: 'Sombrero rojo', alt: 'Sombrero rojo de ala ancha con lazo', description: 'Sombrero de paja trenzada con ala ancha y cinta a juego.' },
  'villa-poster': { name: 'Póster Villa', alt: 'Balcón junto al mar cubierto de buganvillas', description: 'Un balcón al sol junto al mar, impreso en papel mate. Sin marco.' },
  'cherry-vinyl': { name: 'Vinilo Honeymoon rojo cereza', alt: 'Vinilo rojo con una portada marfil de rosas', description: 'Edición ficticia de 12 pulgadas en rojo cereza con portada de rosas. No incluye audio.' },
  jacket: {
    name: 'Chaqueta Honeymoon',
    alt: 'Chaqueta azul marino con palmeras en las mangas y una rosa roja en el pecho',
    description: 'Chaqueta holgada con cremallera, franjas en marfil y rojo cereza, palmeras bordadas y una rosa.',
  },
  vinyl: {
    name: 'Vinilo Honeymoon',
    alt: 'Vinilo negro con una portada de rosas y palmeras sobre el cielo azul',
    description: 'Edición ficticia de coleccionista con una portada de aire vintage pensada para exponer. No incluye audio.',
  },
  drive: {
    name: 'Camiseta Honeymoon',
    alt: 'Camiseta marfil con un descapotable blanco en la costa y el nombre Honeymoon',
    description: 'Un viaje por la costa estampado sobre algodón suave de color marfil. Corte unisex holgado y cuello de canalé.',
  },
  palms: {
    name: 'Lámina Coastal Palms',
    alt: 'Sombrero rojo en un descapotable marfil bajo las palmeras',
    description: 'Una tarde despejada en la costa, impresa sobre papel mate de alto gramaje con borde marfil. Sin marco.',
  },
  script: {
    name: 'Sudadera Honeymoon',
    alt: 'Sudadera burdeos con el nombre Honeymoon bordado en crema sobre una rosa roja',
    description: 'Sudadera holgada de algodón afelpado para las tardes frescas junto a la piscina. Bordado en crema y puños de canalé.',
  },
  pool: {
    name: 'Postales Poolside',
    alt: 'Tres postales con una sombrilla de rayas, rosas y palmeras',
    description: 'Tres escenas de un verano en California. Cada postal mide 4 × 6 pulgadas y tiene el reverso en blanco para escribir a mano.',
  },
}

export function localize(item: Product, es: boolean): Product {
  return es ? { ...item, ...spanish[item.id] } : item
}

export function variantLabel(value: string, es: boolean) {
  if (!es) return value
  const labels: Record<string, string> = {
    '12-inch black vinyl': 'Vinilo negro de 12 pulgadas',
    '12 × 18 in': '12 × 18 pulgadas',
    'Cherry red': 'Rojo cereza',
    'One size': 'Talla única',
    '18 × 24 in': '18 × 24 pulgadas',
    '12-inch cherry vinyl': 'Vinilo rojo cereza de 12 pulgadas',
    'Set of 3': 'Juego de 3',
  }
  return labels[value] ?? value
}
