'use client'

import { useEffect, useRef, type KeyboardEvent } from 'react'

export function useDismissibleDetails() {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const details = ref.current
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false
      }
    }
    document.addEventListener('pointerdown', closeOutside, true)
    return () => document.removeEventListener('pointerdown', closeOutside, true)
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key !== 'Escape' || !event.currentTarget.open) return
    const details = event.currentTarget
    details.open = false
    details.querySelector('summary')?.focus()
  }

  return { ref, onKeyDown }
}
