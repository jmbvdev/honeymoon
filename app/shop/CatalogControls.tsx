'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { CatalogFilter } from './CatalogFilter'
import { clothingGenders } from '../_catalog/clothing-genders'

export function CatalogControls({ path, search, sort, sizes, genders, showSize, es, resultCount }: {
  path: string
  search: string
  sort: string
  sizes: string[]
  genders: string[]
  showSize: boolean
  es: boolean
  resultCount: number
}) {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)
  const [values, setValues] = useState({ sort: sort ? [sort] : [], gender: genders, size: sizes })
  const activeCount = Object.values(values).filter(value => value.length > 0).length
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
      if (typeof value === 'string' && value.trim()) params.append(name, value.trim())
    }
    setValues({ sort: params.getAll('sort'), gender: params.getAll('gender'), size: params.getAll('size') })
    const query = params.toString()
    timer.current = setTimeout(() => {
      router.replace(query ? path + '?' + query : path, { scroll: false })
    }, delay)
  }

  function resetControl(name: string) {
    for (const field of form.current?.querySelectorAll<HTMLInputElement>('input') ?? []) {
      if (field.name !== name) continue
      if (field.type === 'checkbox' || field.type === 'radio') field.checked = field.value === ''
      else field.value = ''
    }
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
          <span className="catalog-filter-chevron" aria-hidden="true" />
        </button>
        <div id="catalog-options">
          <CatalogFilter name="sort" label={es ? 'Ordenar' : 'Sort'} all={es ? 'Destacados' : 'Featured'}
            clearLabel={es ? 'Quitar orden' : 'Clear sort'} initial={sort ? [sort] : []} selected={values.sort}
            options={[
              { value: '', label: es ? 'Destacados' : 'Featured' },
              { value: 'low', label: es ? 'Precio ascendente' : 'Price low to high' },
              { value: 'high', label: es ? 'Precio descendente' : 'Price high to low' },
            ]} onChange={() => apply()} onClear={() => { resetControl('sort'); apply() }} />
          {showSize && (
            <>
              <CatalogFilter name="gender" label={es ? 'Género' : 'Gender'} all={es ? 'Todos' : 'All genders'}
                clearLabel={es ? 'Quitar géneros' : 'Clear genders'} initial={genders} selected={values.gender} multiple
                options={Object.entries(clothingGenders).map(([value, names]) => ({ value, label: names[es ? 1 : 0] }))}
                onChange={() => apply()} onClear={() => { resetControl('gender'); apply() }} />
              <CatalogFilter name="size" label={es ? 'Talla disponible' : 'Available size'} all={es ? 'Todas las tallas' : 'All sizes'}
                clearLabel={es ? 'Quitar tallas' : 'Clear sizes'} initial={sizes} selected={values.size} multiple
                options={['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(value => ({ value, label: value }))}
                onChange={() => apply()} onClear={() => { resetControl('size'); apply() }} />
            </>
          )}
        </div>
      </div>
      <div className="catalog-results">
        <p className="result-count" role="status">
          {resultCount} {es ? (resultCount === 1 ? 'producto' : 'productos') : (resultCount === 1 ? 'product' : 'products')}
        </p>
        {(search || activeCount > 0) && <Link className="plain-action" href={path} scroll={false} onClick={() => {
          if (timer.current) clearTimeout(timer.current)
          for (const name of ['q', 'sort', 'gender', 'size']) resetControl(name)
          setValues({ sort: [], gender: [], size: [] })
        }}>{es ? 'Quitar filtros' : 'Clear filters'}</Link>}
      </div>
      <noscript><button className="action" type="submit">{es ? 'Aplicar filtros' : 'Apply filters'}</button></noscript>
    </form>
  )
}
