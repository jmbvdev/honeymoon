export type Receipt = {
  number: string
  method: string
  total: string
  items: {
    id: string
    variant: string
    name: string
    option: string
    isSize: boolean
    quantity: number
    subtotal: string
  }[]
}

export const receiptNumber = /^HM-(?:[A-F0-9]{12}|[A-F0-9]{32})$/
