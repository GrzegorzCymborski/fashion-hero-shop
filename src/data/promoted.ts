/**
 * Mock data for the Promoted Listings smoke-test fake-door.
 * This is the "obvious" comparison arm in the OST (paid visibility / CPC),
 * intentionally lighter than the Seller Copilot prototype. No real backend,
 * no real auction — all numbers are illustrative.
 */

export const demoSeller = {
  name: "UrbanEdge",
  tier: "Duzy sprzedawca - negocjowana prowizja",
} as const;

export interface PromotedExample {
  product: string;
  category: string;
  positionFrom: number;
  positionTo: number;
  extraImpressionsPerDay: number;
}

export const promotedExample: PromotedExample = {
  product: "Sneaker Court Premium",
  category: "Sneakersy",
  positionFrom: 18,
  positionTo: 2,
  extraImpressionsPerDay: 120,
};

export interface BudgetOption {
  amountPln: number;
  /** Illustrative estimated clicks per day at this budget. */
  estClicksPerDay: number;
}

export const budgetOptions: BudgetOption[] = [
  { amountPln: 50, estClicksPerDay: 14 },
  { amountPln: 100, estClicksPerDay: 30 },
  { amountPln: 200, estClicksPerDay: 65 },
];
