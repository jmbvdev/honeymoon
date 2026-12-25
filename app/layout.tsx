import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/bodoni-moda/latin-500.css'
import '@fontsource/bodoni-moda/latin-500-italic.css'
import './_styles/globals.css'
import './_styles/store.css'
import Link from 'next/link'
import { author } from './_lib/author'
import { CartProvider, CartLink } from './cart/CartProvider'
import { changeCurrency, changeLanguage, isSpanish, preferredCurrency } from './_lib/language'
import { NavigationMenu } from './_components/NavigationMenu'

export async function generateMetadata() {
  return {
    title: { default: 'Honeymoon', template: '%s · Honeymoon' },
    description: await isSpanish()
      ? 'Tienda de merch de Lana Del Rey. Proyecto ficticio y no oficial.'
      : 'Lana Del Rey merch shop. A fictional, unofficial fan project.',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [es, currency] = await Promise.all([isSpanish(), preferredCurrency()])
  const links = (
    <>
      <Link href="/shop">{es ? 'Tienda' : 'Shop'}</Link>
      <Link href="/about">{es ? 'Sobre mí' : 'About'}</Link>
      <Link href="/orders">{es ? 'Pedidos' : 'Orders'}</Link>
    </>
  )
  const settings = (
    <div className="shop-preferences">
      <form action={changeLanguage}>
        <fieldset>
          <legend>{es ? 'Idioma' : 'Language'}</legend>
          <div className="preference-options">
            <button type="submit" name="language" value="es" lang="es" aria-pressed={es}>Español</button>
            <button type="submit" name="language" value="en" lang="en" aria-pressed={!es}>English</button>
          </div>
        </fieldset>
      </form>
      <form action={changeCurrency}>
        <fieldset>
          <legend>{es ? 'Moneda' : 'Currency'}</legend>
          <div className="preference-options">
            <button type="submit" name="currency" value="EUR" aria-pressed={currency === 'EUR'}>€ EUR</button>
            <button type="submit" name="currency" value="USD" aria-pressed={currency === 'USD'}>$ USD</button>
          </div>
        </fieldset>
      </form>
    </div>
  )
  return (
    <html lang={es ? 'es' : 'en'}>
      <body>
        <CartProvider es={es} currency={currency}>
          <a className="skip" href="#main">{es ? 'Saltar al contenido' : 'Skip to content'}</a>
          <header>
            <nav className="desktop-nav" aria-label={es ? 'Principal' : 'Main'}>{links}</nav>
            <NavigationMenu label={es ? 'Menú' : 'Menu'} mobile>
              <nav aria-label={es ? 'Principal' : 'Main'}>{links}</nav>
              {settings}
            </NavigationMenu>
            <Link className="brand" href="/">Honeymoon</Link>
            <div className="tools">
              <NavigationMenu label={es ? 'Idioma y moneda' : 'Language and currency'} displayLabel={`${es ? 'ES' : 'EN'} · ${currency}`}>{settings}</NavigationMenu>
              <CartLink />
            </div>
          </header>
          <main id="main">{children}</main>
          <footer>Honeymoon · {es ? 'Proyecto independiente y no oficial. Tienda de demostración.' : 'Independent, unofficial fan project. Demo store only.'}<small className="author-credit">{es ? 'Diseño y desarrollo de' : 'Designed and built by'} <a href={author.github}>{author.name}</a></small></footer>
        </CartProvider>
      </body>
    </html>
  )
}
