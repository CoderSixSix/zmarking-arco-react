export type QuoteItem = {
  quoteId: string
  campaignId: string
  platform: string
  itemCategory: string
  itemName: string
  unitPrice: number
  unit: string
  quantity: number
  subtotal: number
  discount: number
  tax: number
  serviceFee: number
  total: number
  notes?: string
}
