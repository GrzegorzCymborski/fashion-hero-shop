"use client";

import { useState } from "react";
import {
  TrendingDown,
  TriangleAlert,
  ListChecks,
  ChartColumn,
  Lightbulb,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { captureEvent } from "@/components/posthog-provider";
import {
  demoSeller,
  marginInsight,
  returnHogs,
  weeklyActions,
} from "@/data/copilot";
import { useVariant } from "./use-variant";
import { LeadModal } from "./lead-modal";

const PRICE_LABEL = "299 zl / mc";

function plnFormat(value: number): string {
  return `${value.toLocaleString("pl-PL")} zl`;
}

export function CopilotView() {
  const variant = useVariant();
  const [modalOpen, setModalOpen] = useState(false);

  // SSR-safe loading state until the variant resolves on the client.
  if (variant === null) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="flex items-center gap-2 text-sm text-warm-gray">
          <span className="h-2 w-2 animate-pulse rounded-full bg-charcoal" />
          Ladowanie Twojego Copilota…
        </div>
      </div>
    );
  }

  function handleActivate() {
    captureEvent("copilot_activate_click", { variant: variant ?? "unknown" });
    setModalOpen(true);
  }

  const personalized = variant === "b";

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="border-b border-cream-dark bg-cream-light">
        <div className="mx-auto max-w-5xl px-4 py-14 lg:px-8 lg:py-20">
          <div className="mb-3 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-charcoal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[1px] text-white">
              Beta
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
              FashionHero · Panel sprzedawcy
            </span>
          </div>
          <h1 className="max-w-3xl text-3xl font-light leading-tight text-charcoal md:text-4xl">
            FashionHero Seller Copilot
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-warm-gray md:text-xl">
            Zobacz, ile NAPRAWDE zarabiasz — i co z tym zrobic.
          </p>
          <p className="mt-2 text-sm text-warm-gray/80">
            Witaj, <span className="font-medium text-charcoal">{demoSeller.name}</span> · {demoSeller.tier}
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="mx-auto max-w-5xl px-4 py-14 lg:px-8">
        {personalized ? (
          <>
            <p className="mb-8 text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
              Twoj podglad — na podstawie Twoich danych z FashionHero
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {/* Card A — real net margin */}
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  Twoja realna marza netto:{" "}
                  <span className="text-destructive">
                    {marginInsight.realMarginPct}%
                  </span>{" "}
                  — nie {marginInsight.assumedMarginPct}%, jak myslisz
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                  Okolo {marginInsight.leakPpLow}–{marginInsight.leakPpHigh} pp
                  wycieka na zwrotach i supporcie. Przy Twoim obrocie to ok.{" "}
                  <span className="font-medium text-charcoal">
                    {plnFormat(marginInsight.monthlyLeakPln)}/mc
                  </span>{" "}
                  mimo czolowego GMV w kategorii.
                </p>
              </article>

              {/* Card B — return hogs */}
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
                  <TriangleAlert className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  TOP 3 produkty, ktore pozeraja Twoja marze przez zwroty
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {returnHogs.map((p) => (
                    <li
                      key={p.rank}
                      className="flex items-start justify-between gap-3 border-t border-cream-dark pt-2.5 first:border-t-0 first:pt-0"
                    >
                      <span className="text-sm text-charcoal">
                        <span className="text-warm-gray">{p.rank}.</span>{" "}
                        {p.name}
                        <span className="block text-xs text-warm-gray">
                          {p.category}
                        </span>
                      </span>
                      <span className="flex-shrink-0 text-right">
                        <span className="block text-sm font-medium text-destructive">
                          {p.returnRatePct}%
                        </span>
                        <span className="block text-xs text-warm-gray">
                          −{plnFormat(p.marginDrainPln)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Card C — weekly actions */}
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
                  <ListChecks className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  3 akcje na ten tydzien
                </h3>
                <ol className="mt-3 space-y-3">
                  {weeklyActions.map((a) => (
                    <li key={a.id} className="text-sm">
                      <span className="font-medium text-charcoal">
                        {a.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-warm-gray">
                        {a.detail}
                      </span>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          </>
        ) : (
          <>
            <p className="mb-8 text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
              Analityka i rekomendacje AI dla sprzedawcow
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
                  <ChartColumn className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  Realna ekonomia sklepu
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                  Zobacz marze netto po zwrotach, supporcie i marketingu — nie
                  tylko sam obrot.
                </p>
              </article>
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
                  <RotateCcw className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  Analiza zwrotow
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                  Dowiedz sie, ktore produkty generuja najwiecej zwrotow i ile to
                  realnie kosztuje.
                </p>
              </article>
              <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <h3 className="text-base font-medium leading-snug text-charcoal">
                  Rekomendacje AI
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                  Cotygodniowe sugestie, co dostawic, jak wycenic i co promowac na
                  podstawie danych platformy.
                </p>
              </article>
            </div>
          </>
        )}

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center rounded-2xl bg-charcoal px-6 py-12 text-center text-white">
          <h2 className="max-w-xl text-2xl font-light leading-snug md:text-3xl">
            {personalized
              ? "Odzyskaj marze, ktora dzis wycieka."
              : "Zacznij podejmowac decyzje na danych, nie na intuicji."}
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/60">
            Pelny Copilot PRO+ — realna ekonomia i 3 akcje co tydzien.
          </p>
          <Button
            onClick={handleActivate}
            className="mt-7 h-12 rounded-full bg-white px-8 text-sm font-medium text-charcoal hover:bg-white/90"
          >
            Aktywuj Copilot PRO+ — {PRICE_LABEL}
          </Button>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/40">
            <ShieldCheck className="h-3.5 w-3.5" />
            Bez zobowiazan · anuluj w kazdej chwili
          </p>
        </div>
      </section>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        variant={variant}
      />
    </div>
  );
}
