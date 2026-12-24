import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/bodoni-moda/latin-500.css'
import '@fontsource/bodoni-moda/latin-500-italic.css'
import './globals.css'
import './store.css'
import Link from 'next/link'
import { CartProvider, CartLink } from './CartProvider'

export const metadata = {
  title: { default: 'Honeymoon', template: '%s · Honeymoon' },
  description: 'A fictional collector’s shop inspired by Lana Del Rey. An unofficial fan project.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <a className="skip" href="#main">Skip to content</a>
          <header>
            <nav aria-label="Main">
              <Link href="/shop">Shop</Link>
              <Link href="/about">About</Link>
            </nav>
            <Link className="brand" href="/">Honeymoon</Link>
            <CartLink />
          </header>
          <main id="main">{children}</main>
          <footer>Honeymoon · Independent, unofficial fan project. Demo store only.</footer>
        </CartProvider>
      </body>
    </html>
  )
}
