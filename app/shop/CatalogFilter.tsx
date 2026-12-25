'use client'

import { useDismissibleDetails } from '../_components/useDismissibleDetails'

export function CatalogFilter({ label, all, name, options, initial, selected, clearLabel, multiple = false, onChange, onClear }: {
  label: string
  all: string
  name: string
  options: { value: string; label: string }[]
  initial: string[]
  selected: string[]
  clearLabel: string
  multiple?: boolean
  onChange: () => void
  onClear: () => void
}) {
  const details = useDismissibleDetails()
  const active = selected.length > 0
  const choice = options.filter(option => selected.includes(option.value)).map(option => option.label).join(', ') || all

  return (
    <div className="catalog-filter" data-active={active}>
      <span className="catalog-filter-label">{label}</span>
      <details {...details} name="shop-filter">
        <summary aria-label={label + ', ' + choice}>
          <span>{choice}</span>
          {!active && <span className="catalog-filter-chevron" aria-hidden="true" />}
        </summary>
        <fieldset className="catalog-filter-menu">
          <legend className="visually-hidden">{label}</legend>
          {options.map(option => (
            <label key={option.value}>
              <input type={multiple ? 'checkbox' : 'radio'} name={name} value={option.value}
                defaultChecked={initial.includes(option.value) || (option.value === '' && initial.length === 0)}
                onChange={() => {
                  onChange()
                  if (!multiple && details.ref.current) {
                    details.ref.current.open = false
                    details.ref.current.querySelector('summary')?.focus()
                  }
                }} />
              <span>{option.label}</span>
            </label>
          ))}
        </fieldset>
      </details>
      {active && <button type="button" className="catalog-filter-clear" aria-label={clearLabel} onClick={() => {
        onClear()
        details.ref.current?.querySelector('summary')?.focus()
      }}>×</button>}
    </div>
  )
}
