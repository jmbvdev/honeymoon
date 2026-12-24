'use client'

import Image, { type StaticImageData } from 'next/image'
import { useRef, useState } from 'react'

export function ProductPhoto({ src, alt, es }: { src: StaticImageData; alt: string; es: boolean }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = useState(false)
  const label = es ? 'Ampliar foto' : 'Enlarge photo'
  return (
    <div className="product-photo">
      <button type="button" aria-label={label} aria-haspopup="dialog" onClick={() => viewer.current?.showModal()}>
        <Image src={src} alt={alt} sizes="(min-width: 760px) 46vw, 92vw" />
        <span aria-hidden>{label} +</span>
      </button>
      <dialog ref={viewer} className="product-viewer" aria-label={alt} onClose={() => setZoomed(false)}
        onClick={event => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
              event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.current?.close()
        }}>
        <div className="viewer-controls">
          <button type="button" onClick={() => setZoomed(!zoomed)}>
            {zoomed ? (es ? 'Reducir' : 'Zoom out') : (es ? 'Acercar' : 'Zoom in')}
          </button>
          <button type="button" onClick={() => viewer.current?.close()}>{es ? 'Cerrar' : 'Close'}</button>
        </div>
        <div className="viewer-image" data-zoomed={zoomed} tabIndex={zoomed ? 0 : undefined} aria-label={alt}>
          <Image src={src} alt={alt} sizes={zoomed ? '1400px' : '780px'} />
        </div>
      </dialog>
    </div>
  )
}
