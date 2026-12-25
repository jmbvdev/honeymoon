'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import hearts from '../images/hearts.webp'

const invitationKey = 'honeymoon-demo-invitation'

export function DemoInvitation({ es }: { es: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(invitationKey)) return
      sessionStorage.setItem(invitationKey, 'seen')
    } catch {
      // Avoid repeated interruptions when browser storage is blocked.
      return
    }
    dialog.current?.showModal()
  }, [])

  function dismiss() {
    dialog.current?.close()
  }

  return (
    <dialog ref={dialog} className="demo-invitation" aria-labelledby="invitation-title"
      aria-describedby="invitation-intro"
      onClose={() => document.getElementById('shop-collection')?.focus({ preventScroll: true })}
      onClick={event => {
        if (event.target === event.currentTarget) dismiss()
      }}>
      <section>
        <button type="button" className="invite-close" aria-label={es ? 'Cerrar' : 'Close'} onClick={dismiss}>×</button>
        <Image src={hearts} alt="" sizes="(max-width: 500px) 100vw, 440px" loading="eager" />
        <h2 id="invitation-title">{es ? '¿Quieres probar la demo?' : 'Want to try the demo?'}</h2>
        <p id="invitation-intro">{es
          ? 'Te enseño mi tienda de merch de Lana Del Rey en cuatro pasos, desde elegir una prenda hasta simular el pago.'
          : 'Explore my Lana Del Rey merch shop in four steps, from picking an outfit to trying the simulated checkout.'}</p>
        <Link className="action" href="/demo">{es ? 'Empezar la demo' : 'Start the demo'}</Link>
        <button type="button" className="plain-action" onClick={dismiss}>{es ? 'Explorar por mi cuenta' : 'Browse on my own'}</button>
      </section>
    </dialog>
  )
}
