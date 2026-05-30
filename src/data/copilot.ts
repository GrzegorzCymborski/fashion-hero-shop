/**
 * Personalized smoke-test data for the Seller Copilot fake-door.
 * Numbers are grounded in the CSV analysis (questy/Q2.1) for a "Bartek-like"
 * big seller modeled on the net-negative top-GMV seller S0200:
 * GMV ~43k PLN/mc, nominal commission ~16-18%, but real net margin ~12%
 * (~6-8 pp leaking on returns/support/marketing), net contribution negative.
 */

export const demoSeller = {
  name: "UrbanEdge",
  tier: "Duzy sprzedawca - negocjowana prowizja",
} as const;

export interface MarginInsight {
  realMarginPct: number;
  assumedMarginPct: number;
  leakPpLow: number;
  leakPpHigh: number;
  monthlyLeakPln: number;
}

export const marginInsight: MarginInsight = {
  realMarginPct: 12,
  assumedMarginPct: 22,
  leakPpLow: 6,
  leakPpHigh: 8,
  monthlyLeakPln: 1900,
};

export interface ReturnHogProduct {
  rank: number;
  name: string;
  category: string;
  returnRatePct: number;
  marginDrainPln: number;
}

export const returnHogs: ReturnHogProduct[] = [
  {
    rank: 1,
    name: "Sukienka Maxi Boho",
    category: "Sukienki",
    returnRatePct: 41,
    marginDrainPln: 820,
  },
  {
    rank: 2,
    name: "Plaszcz Oversize Wool",
    category: "Outerwear",
    returnRatePct: 36,
    marginDrainPln: 610,
  },
  {
    rank: 3,
    name: "Sukienka Midi Satin",
    category: "Sukienki",
    returnRatePct: 33,
    marginDrainPln: 470,
  },
];

export interface WeeklyAction {
  id: string;
  title: string;
  detail: string;
}

export const weeklyActions: WeeklyAction[] = [
  {
    id: "price",
    title: "Podnies cene modelu „Sneaker Court Premium” o 8%",
    detail:
      "Popyt nieelastyczny - sprzedaz nie spadnie, a marza na sztuce wzrosnie o ~7 zl.",
  },
  {
    id: "ad",
    title: "Wstrzymaj reklame modelu „Plaszcz Oversize Wool”",
    detail:
      "Reklama napedza obrot, ale nie marze - przy 36% zwrotow ta kampania jest net-negatywna.",
  },
  {
    id: "supply",
    title: "Dostaw model „Kurtka Bomber Tech” przed sezonem",
    detail:
      "Dane 2,4 mln kupujacych pokazuja rosnacy popyt w Twojej kategorii - dostaw, zanim zrobi to konkurencja.",
  },
];
