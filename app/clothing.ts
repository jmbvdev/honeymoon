import rose_stitch_tee from './images/rose-stitch-tee.webp'
import midnight_palms_tee from './images/midnight-palms-tee.webp'
import cherry_ringer_tee from './images/cherry-ringer-tee.webp'
import lagoon_stripe_tee from './images/lagoon-stripe-tee.webp'
import bow_rib_tank from './images/bow-rib-tank.webp'
import marina_long_sleeve from './images/marina-long-sleeve.webp'
import rose_knit_polo from './images/rose-knit-polo.webp'
import palm_camp_shirt from './images/palm-camp-shirt.webp'
import rose_button_cardigan from './images/rose-button-cardigan.webp'
import swan_crewneck from './images/swan-crewneck.webp'
import palm_zip_hoodie from './images/palm-zip-hoodie.webp'
import oat_cable_sweater from './images/oat-cable-sweater.webp'
import rose_satin_bomber from './images/rose-satin-bomber.webp'
import ivory_chore_jacket from './images/ivory-chore-jacket.webp'
import rose_denim_jacket from './images/rose-denim-jacket.webp'
import navy_quilted_jacket from './images/navy-quilted-jacket.webp'
import cherry_gingham_dress from './images/cherry-gingham-dress.webp'
import rose_slip_dress from './images/rose-slip-dress.webp'
import lagoon_shift_dress from './images/lagoon-shift-dress.webp'
import nocturne_bow_dress from './images/nocturne-bow-dress.webp'
import type { Product } from './catalog'

const clothingSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

type ClothingEntry = {
  id: string
  gender: NonNullable<Product['gender']>
  price: number
  image: Product['image']
  en: Pick<Product, 'name' | 'alt' | 'description'>
  es: Pick<Product, 'name' | 'alt' | 'description'>
}

const garments: ClothingEntry[] = [
  {
    id: 'rose-stitch-tee', gender: 'unisex', price: 42, image: rose_stitch_tee,
    en: { name: "Rose Stitch Tee", alt: "Ivory tee with a red rose on the chest", description: "Heavy cotton with a small embroidered rose." },
    es: { name: "Camiseta Rosa Bordada", alt: "Camiseta marfil con una rosa roja en el pecho", description: "Algodón de gramaje alto con una rosa bordada." },
  },
  {
    id: 'midnight-palms-tee', gender: 'unisex', price: 42, image: midnight_palms_tee,
    en: { name: "Midnight Palms Tee", alt: "Washed black tee with a moon and palms", description: "Washed black jersey with a faded blue print." },
    es: { name: "Camiseta Palmeras de Medianoche", alt: "Camiseta negra lavada con una luna y palmeras", description: "Punto negro lavado con estampado azul desvaído." },
  },
  {
    id: 'cherry-ringer-tee', gender: 'unisex', price: 39, image: cherry_ringer_tee,
    en: { name: "Cherry Ringer Tee", alt: "Red tee with ivory neck and sleeve bands", description: "Cotton jersey with contrast ribbing at the collar and cuffs." },
    es: { name: "Camiseta Ringer Cereza", alt: "Camiseta roja con ribetes marfil en cuello y mangas", description: "Punto de algodón con canalé en contraste en cuello y puños." },
  },
  {
    id: 'lagoon-stripe-tee', gender: 'unisex', price: 40, image: lagoon_stripe_tee,
    en: { name: "Lagoon Stripe Tee", alt: "Powder-blue and ivory striped tee", description: "A light striped jersey with an ivory crew neck." },
    es: { name: "Camiseta Rayas Laguna", alt: "Camiseta de rayas azul claro y marfil", description: "Punto ligero de rayas con cuello redondo marfil." },
  },
  {
    id: 'bow-rib-tank', gender: 'unisex', price: 32, image: bow_rib_tank,
    en: { name: "Bow Rib Tank", alt: "Ivory ribbed tank with a red bow", description: "Stretch ribbed cotton with scalloped trim." },
    es: { name: "Camiseta de Tirantes Lazo", alt: "Camiseta de tirantes marfil de canalé con lazo rojo", description: "Algodón de canalé elástico con bordes ondulados." },
  },
  {
    id: 'marina-long-sleeve', gender: 'men', price: 49, image: marina_long_sleeve,
    en: { name: "Marina Long Sleeve", alt: "Ivory long sleeve with burgundy stripes", description: "A straight-fit Breton stripe in soft cotton." },
    es: { name: "Camiseta Manga Larga Marina", alt: "Camiseta marfil de manga larga con rayas burdeos", description: "Corte recto de inspiración marinera en algodón suave." },
  },
  {
    id: 'rose-knit-polo', gender: 'men', price: 64, image: rose_knit_polo,
    en: { name: "Rose Knit Polo", alt: "Pink knit polo with an ivory collar", description: "Open-knit cotton with a contrast collar and pearl-style buttons." },
    es: { name: "Polo de Punto Rosa", alt: "Polo rosa de punto con cuello marfil", description: "Punto abierto de algodón con cuello en contraste y botones nacarados." },
  },
  {
    id: 'palm-camp-shirt', gender: 'men', price: 65, image: palm_camp_shirt,
    en: { name: "Palm Camp Shirt", alt: "Blue camp shirt with palms near the hem", description: "Lightweight camp shirt with embroidered palms." },
    es: { name: "Camisa Cuello Cubano Palmeras", alt: "Camisa azul de cuello cubano con palmeras cerca del bajo", description: "Camisa ligera de cuello cubano con palmeras bordadas." },
  },
  {
    id: 'rose-button-cardigan', gender: 'unisex', price: 78, image: rose_button_cardigan,
    en: { name: "Rose Button Cardigan", alt: "Ivory cardigan with burgundy trim and rose buttons", description: "Soft knit with contrast edges and rose-shaped buttons." },
    es: { name: "Cárdigan Botones Rosa", alt: "Cárdigan marfil con borde burdeos y botones de rosa", description: "Punto suave con bordes en contraste y botones en forma de rosa." },
  },
  {
    id: 'swan-crewneck', gender: 'unisex', price: 69, image: swan_crewneck,
    en: { name: "Swan Crewneck", alt: "Dusty pink sweatshirt with a small embroidered swan", description: "Brushed fleece with ribbed cuffs and a stitched swan." },
    es: { name: "Sudadera Cisne", alt: "Sudadera rosa empolvado con un cisne bordado", description: "Tejido afelpado con puños de canalé y un cisne bordado." },
  },
  {
    id: 'palm-zip-hoodie', gender: 'men', price: 82, image: palm_zip_hoodie,
    en: { name: "Palm Zip Hoodie", alt: "Burgundy zip hoodie with a palm patch", description: "Cotton fleece with ivory cords, a zip and two front pockets." },
    es: { name: "Sudadera Cremallera Palmeras", alt: "Sudadera burdeos con cremallera y parche de palmera", description: "Felpa de algodón con cordones marfil, cremallera y dos bolsillos delanteros." },
  },
  {
    id: 'oat-cable-sweater', gender: 'men', price: 78, image: oat_cable_sweater,
    en: { name: "Oat Cable Sweater", alt: "Oatmeal cable-knit crewneck sweater", description: "Midweight cable knit with ribbed cuffs and hem." },
    es: { name: "Jersey de Ochos Avena", alt: "Jersey de ochos color avena con cuello redondo", description: "Punto de ochos de grosor medio con puños y bajo de canalé." },
  },
  {
    id: 'rose-satin-bomber', gender: 'unisex', price: 104, image: rose_satin_bomber,
    en: { name: "Rose Satin Bomber", alt: "Pink satin bomber with burgundy striped ribbing", description: "A lined satin bomber with a zip and striped ribbing." },
    es: { name: "Bómber Satén Rosa", alt: "Bómber rosa de satén con canalé de rayas burdeos", description: "Bómber de satén con forro, cremallera y canalé de rayas." },
  },
  {
    id: 'ivory-chore-jacket', gender: 'men', price: 96, image: ivory_chore_jacket,
    en: { name: "Ivory Chore Jacket", alt: "Ivory canvas jacket with navy buttons and patch pockets", description: "Cotton canvas with three patch pockets and contrast buttons." },
    es: { name: "Chaqueta de Trabajo Marfil", alt: "Chaqueta de lona marfil con botones azul marino y bolsillos de parche", description: "Lona de algodón con tres bolsillos de parche y botones en contraste." },
  },
  {
    id: 'rose-denim-jacket', gender: 'men', price: 98, image: rose_denim_jacket,
    en: { name: "Rose Denim Jacket", alt: "Washed denim jacket with a rose on one pocket", description: "Light-wash denim with a small embroidered rose." },
    es: { name: "Chaqueta Vaquera Rosa", alt: "Chaqueta vaquera lavada con una rosa en un bolsillo", description: "Vaquero de lavado claro con una pequeña rosa bordada." },
  },
  {
    id: 'navy-quilted-jacket', gender: 'men', price: 108, image: navy_quilted_jacket,
    en: { name: "Navy Quilted Jacket", alt: "Navy quilted jacket with fine red piping", description: "Light quilted jacket with red piping and brass-tone buttons." },
    es: { name: "Chaqueta Acolchada Marino", alt: "Chaqueta acolchada azul marino con ribete rojo fino", description: "Chaqueta acolchada ligera con ribetes rojos y botones en tono latón." },
  },
  {
    id: 'cherry-gingham-dress', gender: 'women', price: 86, image: cherry_gingham_dress,
    en: { name: "Cherry Gingham Dress", alt: "Red-and-ivory gingham sundress with a square neckline", description: "Cotton gingham with a fitted bodice and a midi skirt." },
    es: { name: "Vestido Vichy Cereza", alt: "Vestido de cuadros vichy rojo y marfil con escote cuadrado", description: "Algodón vichy con cuerpo entallado y falda midi." },
  },
  {
    id: 'rose-slip-dress', gender: 'women', price: 89, image: rose_slip_dress,
    en: { name: "Rose Slip Dress", alt: "Ivory sleeveless slip dress with a red rose print", description: "A fluid slip dress with a scattered rose print." },
    es: { name: "Vestido Lencero Rosas", alt: "Vestido lencero marfil sin mangas con estampado de rosas rojas", description: "Vestido lencero fluido con estampado de rosas dispersas." },
  },
  {
    id: 'lagoon-shift-dress', gender: 'women', price: 82, image: lagoon_shift_dress,
    en: { name: "Lagoon Shift Dress", alt: "Powder-blue sleeveless shift dress with cream piping", description: "A straight-cut dress with contrast piping and side pockets." },
    es: { name: "Vestido Recto Laguna", alt: "Vestido recto azul claro sin mangas con ribete crema", description: "Vestido de corte recto con ribete en contraste y bolsillos laterales." },
  },
  {
    id: 'nocturne-bow-dress', gender: 'women', price: 94, image: nocturne_bow_dress,
    en: { name: "Nocturne Bow Dress", alt: "Black square-neck midi dress with puff sleeves and a red bow", description: "Square neckline, puff sleeves and a detachable bow." },
    es: { name: "Vestido Nocturno con Lazo", alt: "Vestido midi negro de escote cuadrado, mangas abullonadas y lazo rojo", description: "Escote cuadrado, mangas abullonadas y lazo desmontable." },
  },
]

export const clothingProducts: Product[] = garments.map(({ id, gender, price, image, en }) => ({
  id, gender, price, image, category: 'clothing', variants: clothingSizes, ...en,
}))

export const clothingTranslations = Object.fromEntries(garments.map(({ id, es }) => [id, es]))
