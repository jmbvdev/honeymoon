'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { clothingGenders } from '../clothing-genders'

export function CatalogControls({ path, search, sort, size, gender, showSize, es, resultCount }: {
  path: string
  search: string
  sort: string
  size: string
  gender: string
  showSize: boolean
  es: boolean
  resultCount: number
}) {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)
  const activeCount = [sort, gender, size].filter(Boolean).length
  const form = useRef<HTMLFormElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  function apply(delay = 0) {
    if (timer.current) clearTimeout(timer.current)
    if (!form.current) return
    const params = new URLSearchParams()
    for (const [name, value] of new FormData(form.current)) {
      if (typeof value === 'string' && value.trim()) params.set(name, value.trim())
    }
    const query = params.toString()
    timer.current = setTimeout(() => {
      router.replace(query ? path + '?' + query : path, { scroll: false })
    }, delay)
  }

  return (
    <form className="catalog-controls" ref={form} action={path} onSubmit={event => {
      event.preventDefault()
      apply()
    }}>
      <div className="catalog-fields" data-clothing={showSize} data-expanded={expanded}>
        <label>{es ? 'Buscar' : 'Search'}<input name="q" type="search" defaultValue={search} onChange={() => apply(240)} /></label>
        <button type="button" className="filter-toggle" aria-expanded={expanded}
          aria-controls="catalog-options" onClick={() => setExpanded(!expanded)}>
          {es ? 'Filtros' : 'Filters'}{activeCount > 0 && ' (' + activeCount + ')'}
          <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <div id="catalog-options">
          <label>{es ? 'Ordenar' : 'Sort'}<select name="sort" defaultValue={sort} onChange={() => apply()}>
            <option value="">{es ? 'Destacados' : 'Featured'}</option>
            <option value="low">{es ? 'Precio ascendente' : 'Price low to high'}</option>
            <option value="high">{es ? 'Precio descendente' : 'Price high to low'}</option>
          </select></label>
          {showSize && (
            <label>{es ? 'Género' : 'Gender'}<select name="gender" defaultValue={gender} onChange={() => apply()}>
              <option value="">{es ? 'Todos' : 'All genders'}</option>
              {Object.entries(clothingGenders).map(([id, names]) => <option key={id} value={id}>{names[es ? 1 : 0]}</option>)}
            </select></label>
          )}
          {showSize && (
            <label>{es ? 'Talla disponible' : 'Available size'}<select name="size" defaultValue={size} onChange={() => apply()}>
              <option value="">{es ? 'Todas las tallas' : 'All sizes'}</option>
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(value => <option key={value}>{value}</option>)}
            </select></label>
          )}
        </div>
      </div>
      <div className="catalog-results">
        <p className="result-count" role="status">
          {resultCount} {es ? (resultCount === 1 ? 'producto' : 'productos') : (resultCount === 1 ? 'product' : 'products')}
        </p>
        {(search || sort || size || gender) && <Link className="plain-action" href={path} scroll={false} onClick={() => {
          if (timer.current) clearTimeout(timer.current)
          for (const field of form.current?.querySelectorAll('input, select') ?? []) {
            (field as HTMLInputElement | HTMLSelectElement).value = ''
          }
        }}>{es ? 'Quitar filtros' : 'Clear filters'}</Link>}
      </div>
      <noscript><button className="action" type="submit">{es ? 'Aplicar filtros' : 'Apply filters'}</button></noscript>
    </form>
  )
}
