'use client'

import { useRef, type ReactNode } from 'react'

export function NavigationMenu({ label, mobile = false, children }: {
  label: string
  mobile?: boolean
  children: ReactNode
}) {
  const menu = useRef<HTMLDetailsElement>(null)
  return (
    <details ref={menu} className={mobile ? 'header-menu mobile-menu' : 'header-menu desktop-options'}
      onKeyDown={event => {
        if (event.key === 'Escape' && menu.current?.open) {
          menu.current.open = false
          menu.current.querySelector('summary')?.focus()
        }
      }}
      onClick={event => {
        if (event.target instanceof Element && event.target.closest('a') && menu.current) {
          menu.current.open = false
        }
      }}>
      <summary aria-label={label}>{mobile ? <span className="hamburger" aria-hidden /> : label}</summary>
      <div className="header-menu-panel">{children}</div>
    </details>
  )
}
