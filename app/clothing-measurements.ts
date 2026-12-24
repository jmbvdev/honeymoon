const baseMeasurements: Record<string, [number, number, number]> = {
  'rose-stitch-tee': [46, 65, 18],
  'midnight-palms-tee': [47, 65, 18],
  'cherry-ringer-tee': [45, 64, 18],
  'lagoon-stripe-tee': [46, 65, 19],
  'bow-rib-tank': [39, 52, 0],
  'marina-long-sleeve': [46, 66, 57],
  'rose-knit-polo': [46, 64, 21],
  'palm-camp-shirt': [49, 66, 22],
  'rose-button-cardigan': [47, 57, 55],
  'swan-crewneck': [50, 63, 58],
  'palm-zip-hoodie': [51, 64, 59],
  'oat-cable-sweater': [48, 62, 57],
  'rose-satin-bomber': [51, 60, 58],
  'ivory-chore-jacket': [50, 64, 58],
  'rose-denim-jacket': [49, 59, 58],
  'navy-quilted-jacket': [51, 58, 58],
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
