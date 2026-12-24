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
  { src: overlook, alt: 'A red sunhat above the palm-lined coast' },
  { src: flamingos, alt: 'Pink flamingos wading in a lagoon' },
  { src: map, alt: 'A road map and sunglasses on a red leather seat' },
  { src: villa, alt: 'Bougainvillea spilling over a seaside balcony' },
  { src: lakeside, alt: 'Reading by the lake in a gingham dress' },
  { src: telephone, alt: 'A red telephone and a rose by the window' },
]

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length)

  return (
    <section className="section" aria-labelledby="gallery-title">
      <h2 id="gallery-title">The Honeymoon album</h2>
      <div className="photos">
        {photos.map((photo, i) => (
          <button key={photo.src.src} aria-haspopup="dialog" onClick={() => {
            setIndex(i)
            dialog.current?.showModal()
          }}>
            <Image {...photo} alt={photo.alt} sizes="(min-width: 900px) 15vw, 46vw" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="The Honeymoon album" onKeyDown={event => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}>
        <Image src={photos[index].src} alt={photos[index].alt} sizes="(min-width: 800px) 720px, 90vw" />
        <div>
          <button onClick={() => move(-1)} aria-label="Previous photo">←</button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button onClick={() => move(1)} aria-label="Next photo">→</button>
          <button onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </section>
  )
}
