'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import overlook from './images/overlook.png'
import flamingos from './images/flamingos.png'
import map from './images/map.png'
import villa from './images/villa.png'
import lakeside from './images/lakeside.png'
import telephone from './images/telephone.png'

const photos = [
  { src: overlook, spanish: 'Sombrero rojo frente a la costa bordeada de palmeras', alt: 'A red sunhat above the palm-lined coast' },
  { src: flamingos, spanish: 'Flamencos rosados en una laguna', alt: 'Pink flamingos wading in a lagoon' },
  { src: map, spanish: 'Mapa de carreteras y gafas de sol sobre un asiento de cuero rojo', alt: 'A road map and sunglasses on a red leather seat' },
  { src: villa, spanish: 'Buganvillas en el balcón de una villa junto al mar', alt: 'Bougainvillea spilling over a seaside balcony' },
  { src: lakeside, spanish: 'Una mujer con vestido de cuadros lee junto al lago', alt: 'Reading by the lake in a gingham dress' },
  { src: telephone, spanish: 'Teléfono rojo y rosa junto a la ventana', alt: 'A red telephone and a rose by the window' },
]

export function Gallery({ es }: { es: boolean }) {
  const title = es ? 'El álbum de Honeymoon' : 'The Honeymoon album'
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length)

  return (
    <section className="section" aria-labelledby="gallery-title">
      <h2 id="gallery-title">{title}</h2>
      <div className="photos">
        {photos.map((photo, i) => (
          <button key={photo.src.src} aria-haspopup="dialog" onClick={() => {
            setIndex(i)
            dialog.current?.showModal()
          }}>
            <Image src={photo.src} alt={es ? photo.spanish : photo.alt} sizes="(min-width: 900px) 15vw, 46vw" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={title} onKeyDown={event => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}>
        <Image src={photos[index].src} alt={es ? photos[index].spanish : photos[index].alt} sizes="(min-width: 800px) 720px, 90vw" />
        <div>
          <button onClick={() => move(-1)} aria-label={es ? 'Foto anterior' : 'Previous photo'}>←</button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button onClick={() => move(1)} aria-label={es ? 'Foto siguiente' : 'Next photo'}>→</button>
          <button onClick={() => dialog.current?.close()}>{es ? 'Cerrar' : 'Close'}</button>
        </div>
      </dialog>
    </section>
  )
}
