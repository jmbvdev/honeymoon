import Link from 'next/link'
import { isSpanish } from '../_lib/language'

export const metadata = { title: 'Demo' }

export default async function Demo() {
  const es = await isSpanish()
  const steps = es ? [
    ['Busca una prenda', 'Abre Ropa con Hombre y talla M ya seleccionados. Cambia cualquier filtro y comprueba que la URL se actualiza.'],
    ['Revisa el producto', 'Abre la camisa de cuello cubano, amplía la foto y elige una talla para ver las medidas. Añádela al carrito.'],
    ['Prueba un rechazo', 'En el checkout, elige PayPal y activa «Rechazar el próximo pago» en Opciones de prueba. Confirma para ver el error. Vuelve a los métodos, elige Apple Pay y completa el pedido.'],
    ['Vuelve al recibo', 'Abre Pedidos y busca el producto. El recibo se abre en un modal y puedes volver a añadir sus prendas al carrito.'],
  ] : [
    ['Find a garment', 'Open Clothing with Men and size M already selected. Change a filter and watch the URL update.'],
    ['Review the product', 'Open the Palm Camp Shirt, zoom into the photo, and select a size to see its measurements. Add it to the cart.'],
    ['Try a decline', 'At checkout, select PayPal and turn on “Decline the next payment” under Test options. Confirm to see the error. Go back to payment methods, choose Apple Pay and complete the order.'],
    ['Find the receipt', 'Open Orders and search for the product. The receipt opens in a dialog, and you can add its items back to the cart.'],
  ]

  return (
    <section className="section demo-page">
      <h1>{es ? 'Recorrido de la demo' : 'Demo walkthrough'}</h1>
      <p>{es ? 'De la ropa al recibo, con un pago de prueba.' : 'From the clothing catalog to a sample receipt.'}</p>
      <Link href="/shop/clothing?gender=men&size=M&q=Palm" className="action">
        {es ? 'Empezar en Ropa' : 'Start in Clothing'}
      </Link>
      <ol>
        {steps.map(([title, detail]) => (
          <li key={title}>
            <h2>{title}</h2>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
