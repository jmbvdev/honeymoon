import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/bodoni-moda/latin-500.css'
import '@fontsource/bodoni-moda/latin-500-italic.css'
import './globals.css'
import './store.css'
import Link from 'next/link'
import { CartProvider, CartLink } from './CartProvider'
import { changeCurrency, changeLanguage, isSpanish, preferredCurrency } from './language'
import { NavigationMenu } from './NavigationMenu'

export async function generateMetadata() {
  return {
    title: { default: 'Honeymoon', template: '%s · Honeymoon' },
    description: await isSpanish()
      ? 'Tienda ficticia de coleccionismo inspirada en Lana Del Rey. Proyecto no oficial.'
      : 'A fictional collector’s shop inspired by Lana Del Rey. An unofficial fan project.',
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [es, currency] = await Promise.all([isSpanish(), preferredCurrency()])
  const links = (
    <>
      <Link href="/shop">{es ? 'Tienda' : 'Shop'}</Link>
      <Link href="/about">{es ? 'Sobre mí' : 'About'}</Link>
    </>
  )
  const settings = (
    <div className="shop-preferences">
      <form action={changeLanguage}>
        <span className="preference-label">{es ? 'Idioma' : 'Language'}</span>
        <button type="submit" className="plain-action" lang={es ? 'en' : 'es'} aria-label={es ? 'Switch to English' : 'Cambiar a español'}>
          {es ? 'English' : 'Español'}
        </button>
      </form>
      <form action={changeCurrency}>
        <label>{es ? 'Moneda' : 'Currency'}
          <select name="currency" defaultValue={currency} key={currency}>
            <option value="EUR">EUR (€)</option>
            <option value="USD">USD ($)</option>
          </select>
        </label>
        <button className="plain-action" type="submit">{es ? 'Guardar moneda' : 'Save currency'}</button>
        <small>{es ? 'Tipo fijo de demostración' : 'Fixed demo rate'}: €1 = $1.10</small>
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
              <h2>{es ? 'Opciones' : 'Options'}</h2>
              {settings}
            </NavigationMenu>
            <Link className="brand" href="/">Honeymoon</Link>
            <div className="tools">
              <NavigationMenu label={es ? 'Idioma y moneda' : 'Language and currency'} displayLabel={`${es ? 'ES' : 'EN'} · ${currency}`}>{settings}</NavigationMenu>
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
