export const BUDGET_BANDS = [
  'Under $50,000',
  '$50,000–$200,000',
  '$200,000–$500,000',
  '$500,000–$2,000,000',
  'Above $2,000,000'
] as const

export type BudgetBand = (typeof BUDGET_BANDS)[number]

// Hidden at the client's request; they may reintroduce AI-assisted completion
// later. Set to true to show the form panel and dashboard tip again.
export const AI_AUTOFILL_ENABLED: boolean = false

export const MAX_COLLABORATIONS = 5

