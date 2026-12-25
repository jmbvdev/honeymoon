'use client'

import { useState } from 'react'
import { clothingMeasurements } from '../../_catalog/clothing-measurements'
import { useDismissibleDetails } from '../../_components/useDismissibleDetails'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const measurements: Record<string, number[][]> = {
  'rose-hoodie': [[50, 64, 59], [53, 67, 60], [56, 70, 61], [59, 72, 63], [63, 74, 64], [67, 76, 65]],
  'flamingo-tee': [[46, 65, 18], [49, 68, 19], [52, 71, 20], [55, 74, 21], [59, 76, 22], [63, 78, 23]],
  drive: [[46, 65, 18], [49, 68, 19], [52, 71, 20], [55, 74, 21], [59, 76, 22], [63, 78, 23]],
  script: [[50, 63, 58], [53, 65, 59], [56, 68, 61], [59, 70, 63], [63, 72, 64], [67, 74, 65]],
  jacket: [[51, 61, 58], [54, 63, 60], [57, 65, 62], [60, 67, 63], [64, 69, 64], [68, 71, 65]],
}

export function GarmentMeasurements({ id, variant, es }: { id: string; variant: string; es: boolean }) {
  const details = useDismissibleDetails()
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')
  const rows = measurements[id] ?? clothingMeasurements(id)
  if (!rows) return null
  const labels = es ? ['Ancho de pecho', 'Largo', 'Manga'] : ['Chest width', 'Length', 'Sleeve']
  const chosen = rows[sizes.indexOf(variant)]
  const format = (value: number) => unit === 'cm' ? value : (value / 2.54).toLocaleString(es ? 'es' : 'en', {
    minimumFractionDigits: 1, maximumFractionDigits: 1,
  })

  return (
    <div className="garment-measurements">
      <dl aria-live="polite">
        {chosen && labels.map((label, index) => (
          <div key={label}><dt>{label}</dt><dd>{chosen[index] ? format(chosen[index]) + ' ' + unit : '—'}</dd></div>
        ))}
      </dl>
      <details {...details}>
        <summary>{es ? 'Guía de tallas' : 'Size guide'}</summary>
        <p>{es ? 'Medidas de la prenda en plano. Compáralas con una que te quede bien.' : 'Measured with the garment laid flat. Compare with one you already wear.'}</p>
        <label>{es ? 'Unidad' : 'Unit'} <select name="measurement-unit" value={unit} onChange={event => setUnit(event.target.value === 'in' ? 'in' : 'cm')}>
          <option value="cm">cm</option><option value="in">{es ? 'pulgadas' : 'inches'}</option>
        </select></label>
        <table>
          <thead><tr><th scope="col">{es ? 'Talla' : 'Size'}</th>{labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>{rows.map((row, index) => (
            <tr key={sizes[index]} className={variant === sizes[index] ? 'selected-size' : undefined}>
              <th scope="row">{sizes[index]}</th>{row.map((value, i) => <td key={labels[i]}>{value ? format(value) : '—'}</td>)}
            </tr>
          ))}</tbody>
        </table>
      </details>
    </div>
  )
}
