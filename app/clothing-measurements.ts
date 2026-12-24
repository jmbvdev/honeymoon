const baseMeasurements: Record<string, [number, number, number]> = {
  'rose-stitch-tee': [46, 65, 18],
  'midnight-palms-tee': [47, 65, 18],
  'cherry-ringer-tee': [45, 64, 18],
  'lagoon-stripe-tee': [46, 65, 19],
  'bow-rib-tank': [39, 52, 0],
  'marina-long-sleeve': [50, 67, 58],
  'rose-knit-polo': [49, 66, 21],
  'palm-camp-shirt': [51, 68, 22],
  'rose-button-cardigan': [47, 57, 55],
  'swan-crewneck': [50, 63, 58],
  'palm-zip-hoodie': [52, 66, 59],
  'oat-cable-sweater': [51, 65, 58],
  'rose-satin-bomber': [51, 60, 58],
  'ivory-chore-jacket': [53, 67, 59],
  'rose-denim-jacket': [50, 62, 59],
  'navy-quilted-jacket': [53, 68, 59],
  'cherry-gingham-dress': [39, 106, 0],
  'rose-slip-dress': [40, 107, 0],
  'lagoon-shift-dress': [43, 84, 0],
  'nocturne-bow-dress': [39, 108, 24],
}

const chestSteps = [0, 3, 6, 9, 13, 17]

export function clothingMeasurements(id: string) {
  const base = baseMeasurements[id]
  if (!base) return
  const [chest, length, sleeve] = base
  return chestSteps.map((step, index) => [chest + step, length + index * 2, sleeve ? sleeve + index : 0])
}
