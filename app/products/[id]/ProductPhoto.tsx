'use client'

import Image, { type StaticImageData } from 'next/image'
import { useRef, useState } from 'react'

export function ProductPhoto({ src, alt, es }: { src: StaticImageData; alt: string; es: boolean }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [zoomed, setZoomed] = useState(false)
  const label = es ? 'Ampliar foto' : 'Enlarge photo'

  function toggleZoom() {
    const area = frame.current
    if (!area) return
    setZoomed(!zoomed)
    requestAnimationFrame(() => {
      area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2
      area.scrollTop = (area.scrollHeight - area.clientHeight) / 2
    })
  }

  return (
    <div className="product-photo">
      <button type="button" aria-label={label} aria-haspopup="dialog" onClick={() => viewer.current?.showModal()}>
        <Image src={src} alt={alt} sizes="(min-width: 760px) 46vw, 92vw" loading="eager" fetchPriority="high" />
        <span aria-hidden>{label} +</span>
      </button>
      <dialog ref={viewer} className="product-viewer" aria-label={alt} onClose={() => {
        setZoomed(false)
        frame.current?.scrollTo(0, 0)
      }} onClick={event => {
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.target === event.currentTarget &&
            (event.clientX < bounds.left || event.clientX > bounds.right ||
             event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.current?.close()
      }}>
        <button type="button" className="viewer-close" aria-label={es ? 'Cerrar' : 'Close'} onClick={() => viewer.current?.close()}>×</button>
        <div ref={frame} className="viewer-image" data-zoomed={zoomed}
          onPointerMove={event => {
            if (!zoomed || event.pointerType !== 'mouse') return
            const area = event.currentTarget
            const bounds = area.getBoundingClientRect()
            area.scrollLeft = (event.clientX - bounds.left) / bounds.width * (area.scrollWidth - area.clientWidth)
            area.scrollTop = (event.clientY - bounds.top) / bounds.height * (area.scrollHeight - area.clientHeight)
          }}
          onKeyDown={event => {
            if (!zoomed) return
            const directions: Record<string, [number, number]> = { ArrowLeft: [-70, 0], ArrowRight: [70, 0], ArrowUp: [0, -70], ArrowDown: [0, 70] }
            const direction = directions[event.key]
            if (!direction) return
            event.preventDefault()
            event.currentTarget.scrollBy(...direction)
          }}>
          <button type="button" className="viewer-zoom" aria-pressed={zoomed} aria-label={es ? 'Zoom de la foto' : 'Zoom photo'} onClick={toggleZoom}>
            <Image src={src} alt={alt} sizes={zoomed ? '1200px' : '660px'} />
          </button>
        </div>
      </dialog>
    </div>
  )
}
