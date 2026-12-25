import rose_stitch_tee from '../images/rose-stitch-tee.webp'
import midnight_palms_tee from '../images/midnight-palms-tee.webp'
import cherry_ringer_tee from '../images/cherry-ringer-tee.webp'
import lagoon_stripe_tee from '../images/lagoon-stripe-tee.webp'
import bow_rib_tank from '../images/bow-rib-tank.webp'
import marina_long_sleeve from '../images/marina-long-sleeve.webp'
import rose_knit_polo from '../images/rose-knit-polo.webp'
import palm_camp_shirt from '../images/palm-camp-shirt.webp'
import rose_button_cardigan from '../images/rose-button-cardigan.webp'
import swan_crewneck from '../images/swan-crewneck.webp'
import palm_zip_hoodie from '../images/palm-zip-hoodie.webp'
import oat_cable_sweater from '../images/oat-cable-sweater.webp'
import rose_satin_bomber from '../images/rose-satin-bomber.webp'
import ivory_chore_jacket from '../images/ivory-chore-jacket.webp'
import rose_denim_jacket from '../images/rose-denim-jacket.webp'
import navy_quilted_jacket from '../images/navy-quilted-jacket.webp'
import cherry_gingham_dress from '../images/cherry-gingham-dress.webp'
import rose_slip_dress from '../images/rose-slip-dress.webp'
import lagoon_shift_dress from '../images/lagoon-shift-dress.webp'
import nocturne_bow_dress from '../images/nocturne-bow-dress.webp'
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
    en: { name: "Marina Long Sleeve", alt: "Navy long-sleeve tee with fine ivory stripes", description: "Heavy cotton jersey in a straight cut, with a ribbed crew neck." },
    es: { name: "Camiseta Manga Larga Marina", alt: "Camiseta azul marino de manga larga con rayas finas en marfil", description: "Camiseta de corte recto en algodón grueso y cuello de canalé." },
  },
  {
    id: 'rose-knit-polo', gender: 'men', price: 64, image: rose_knit_polo,
    en: { name: "Riviera Knit Polo", alt: "Burgundy knit polo with ivory stripes near the placket", description: "Straight-cut burgundy polo with a solid collar and dark matte buttons." },
    es: { name: "Polo de Punto Riviera", alt: "Polo burdeos con rayas marfil junto a la botonera", description: "Polo burdeos de corte recto, cuello liso y botones oscuros mate." },
  },
  {
    id: 'palm-camp-shirt', gender: 'men', price: 65, image: palm_camp_shirt,
    en: { name: "Palm Camp Shirt", alt: "Slate-blue camp shirt with a square chest pocket", description: "Slate-blue shirt with an open collar, a straight hem and a tonal palm on the pocket." },
    es: { name: "Camisa Cuello Cubano Palmeras", alt: "Camisa azul pizarra de cuello cubano y bolsillo cuadrado", description: "Camisa azul pizarra de bajo recto y cuello abierto, con una palmera al tono en el bolsillo." },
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
    en: { name: "Palm Zip Hoodie", alt: "Charcoal zip hoodie with a small olive palm", description: "Heavy charcoal fleece with dropped shoulders, a metal zip and front pockets." },
    es: { name: "Sudadera Cremallera Palmeras", alt: "Sudadera gris carbón con cremallera y una palmera verde oliva", description: "Felpa gruesa gris carbón, hombros caídos, cremallera metálica y bolsillos delanteros." },
  },
  {
    id: 'oat-cable-sweater', gender: 'men', price: 78, image: oat_cable_sweater,
    en: { name: "Oat Cable Sweater", alt: "Natural oat fisherman sweater with thick cables", description: "A roomy fisherman knit with a straight body and wide ribbed cuffs." },
    es: { name: "Jersey de Ochos Avena", alt: "Jersey marinero color avena con ochos gruesos", description: "Jersey marinero holgado, de cuerpo recto y puños anchos de canalé." },
  },
  {
    id: 'rose-satin-bomber', gender: 'unisex', price: 104, image: rose_satin_bomber,
    en: { name: "Rose Satin Bomber", alt: "Pink satin bomber with burgundy striped ribbing", description: "A lined satin bomber with a zip and striped ribbing." },
    es: { name: "Bómber Satén Rosa", alt: "Bómber rosa de satén con canalé de rayas burdeos", description: "Bómber de satén con forro, cremallera y canalé de rayas." },
  },
  {
    id: 'ivory-chore-jacket', gender: 'men', price: 96, image: ivory_chore_jacket,
    en: { name: "Ivory Chore Jacket", alt: "Ecru work jacket with three square patch pockets", description: "Structured canvas cut to the hip with a pointed collar and three roomy pockets." },
    es: { name: "Chaqueta de Trabajo Marfil", alt: "Chaqueta de trabajo cruda con tres bolsillos cuadrados", description: "Lona estructurada con largo a la cadera, cuello en punta y tres bolsillos amplios." },
  },
  {
    id: 'rose-denim-jacket', gender: 'men', price: 98, image: rose_denim_jacket,
    en: { name: "Indigo Denim Jacket", alt: "Dark indigo trucker jacket with copper buttons", description: "Straight-cut indigo denim with contrast stitching and angular flap pockets." },
    es: { name: "Chaqueta Vaquera Índigo", alt: "Chaqueta vaquera índigo oscuro con botones cobrizos", description: "Vaquero índigo de corte recto con costuras en contraste y bolsillos con solapa." },
  },
  {
    id: 'navy-quilted-jacket', gender: 'men', price: 108, image: navy_quilted_jacket,
    en: { name: "Navy Quilted Jacket", alt: "Navy diamond-quilted field jacket with a corduroy collar", description: "Hip-length field jacket with a pointed corduroy collar and brass-tone snaps." },
    es: { name: "Chaqueta Acolchada Marino", alt: "Chaqueta azul marino con rombos acolchados y cuello de pana", description: "Chaqueta recta hasta la cadera con cuello de pana en punta y broches en tono latón." },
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
