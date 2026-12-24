'use client'

import type { ReactNode } from 'react'
import { useDismissibleDetails } from './useDismissibleDetails'

export function NavigationMenu({ label, displayLabel, mobile = false, children }: {
  label: string
  displayLabel?: string
  mobile?: boolean
  children: ReactNode
}) {
  const { ref: menu, onKeyDown } = useDismissibleDetails()
  return (
    <details ref={menu} className={mobile ? 'header-menu mobile-menu' : 'header-menu desktop-options'}
      onKeyDown={onKeyDown}
      onSubmit={event => {
        event.currentTarget.open = false
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest('a')) {
          event.currentTarget.open = false
        }
      }}>
      <summary aria-label={displayLabel ? displayLabel + ' · ' + label : label}>{mobile ? <span className="hamburger" aria-hidden /> : <>{displayLabel} <span aria-hidden className="menu-chevron" /></>}</summary>
      <div className="header-menu-panel">{children}</div>
    </details>
  )
}
