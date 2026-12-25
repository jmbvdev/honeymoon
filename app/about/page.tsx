import Image from 'next/image'
import Link from 'next/link'
import portrait from '../images/portrait.jpg'
import { ContactLinks } from './ContactLinks'
import { isSpanish } from '../_lib/language'

export async function generateMetadata() {
  return { title: await isSpanish() ? 'Sobre mí' : 'About' }
}

export default async function About() {
  const es = await isSpanish()
  return (
    <article className="section split story">
      <div>
        {es ? (
          <>
            <h1>Por qué hice Honeymoon</h1>
            <p>Soy fan de Lana Del Rey desde los 14. Cuando empecé a pensar en qué proyectos quería incluir en mi portfolio, me hizo mucha ilusión la idea de hacer algo inspirado en ella.</p>
            <p>Me puse a pensar en qué me gustaría encontrar si entrara en una tienda de Lana. Un vinilo de Honeymoon, alguna camiseta, una chaqueta con detalles bordados… Y seguro que también me llevaría unas postales.</p>
            <p>Y así acabé haciendo la tienda que me habría encantado descubrir como fan.</p>
          </>
        ) : (
          <>
            <h1>Why I Built Honeymoon</h1>
            <p>I’ve been a Lana Del Rey fan since I was 14. When I started thinking about projects for my portfolio, I got really excited about making something inspired by her.</p>
            <p>I started wondering what I’d look for in a Lana shop. Honeymoon on vinyl, a tee, maybe a jacket with a little embroidery. I’d probably end up grabbing a few postcards too.</p>
            <p>Somewhere along the way, I ended up building the shop I’d love to stumble across as a fan.</p>
          </>
        )}
        <small>{es ? 'Honeymoon es un proyecto independiente y no oficial. Todos los productos y pedidos son ficticios.' : 'Honeymoon is an independent, unofficial fan project. All products and orders are fictional.'}</small>
        <ContactLinks es={es} />
        <div className="story-actions">
          <Link href="/shop">{es ? 'Ver las colecciones' : 'Browse the collections'}</Link>
          <Link href="/demo">{es ? 'Recorrido de la demo' : 'Demo walkthrough'}</Link>
        </div>
      </div>
      <Image src={portrait} style={{ aspectRatio: portrait.width + " / " + portrait.height }} sizes="(min-width: 760px) 44vw, 92vw"
        alt={es ? 'El creador de Honeymoon junto a un autobús rojo de Londres' : 'The creator of Honeymoon beside a red London bus'} />
    </article>
  )
}
