import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/bodoni-moda/latin-500.css'
import '@fontsource/bodoni-moda/latin-500-italic.css'
import './globals.css'
import './store.css'
import Link from 'next/link'
import { CartProvider, CartLink } from './CartProvider'
import { changeLanguage, isSpanish } from './language'

export async function generateMetadata() {
  return {
    title: { default: 'Honeymoon', template: '%s · Honeymoon' },
    description: await isSpanish()
      ? 'Tienda ficticia de coleccionismo inspirada en Lana Del Rey. Proyecto no oficial.'
      : 'A fictional collector’s shop inspired by Lana Del Rey. An unofficial fan project.',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const es = await isSpanish()
  return (
    <html lang={es ? 'es' : 'en'}>
      <body>
        <CartProvider es={es}>
          <a className="skip" href="#main">{es ? 'Saltar al contenido' : 'Skip to content'}</a>
          <header>
            <nav aria-label={es ? 'Principal' : 'Main'}>
              <Link href="/shop">{es ? 'Tienda' : 'Shop'}</Link>
              <Link href="/about">{es ? 'Sobre mí' : 'About'}</Link>
            </nav>
            <Link className="brand" href="/">Honeymoon</Link>
            <div className="tools">
              <form action={changeLanguage}>
                <button lang={es ? 'en' : 'es'} aria-label={es ? 'Switch to English' : 'Cambiar a español'}>
                  {es ? 'EN' : 'ES'}
                </button>
              </form>
              <CartLink />
            </div>
          </header>
          <main id="main">{children}</main>
          <footer>Honeymoon · {es ? 'Proyecto independiente y no oficial. Tienda de demostración.' : 'Independent, unofficial fan project. Demo store only.'}<small className="author-credit">{es ? 'Diseño y desarrollo de' : 'Designed and built by'} <Link href="/about">Juan Manuel Blanco</Link></small></footer>
        </CartProvider>
      </body>
    </html>
  )
}
