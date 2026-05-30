"use client";

import { useState } from "react";
import { ArrowUp, MousePointerClick, TrendingUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { captureEvent } from "@/components/posthog-provider";
import { cn } from "@/lib/utils";
import { budgetOptions, demoSeller, promotedExample } from "@/data/promoted";
import { LeadModal } from "./lead-modal";

export function PromotedView() {
  const [budgetPln, setBudgetPln] = useState(budgetOptions[1].amountPln);
  const [modalOpen, setModalOpen] = useState(false);

  const selected =
    budgetOptions.find((o) => o.amountPln === budgetPln) ?? budgetOptions[1];

  function handleActivate() {
    captureEvent("promoted_activate_click", { budget_pln: budgetPln });
    setModalOpen(true);
  }

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="border-b border-cream-dark bg-cream-light">
        <div className="mx-auto max-w-3xl px-4 py-14 lg:px-8 lg:py-20">
          <div className="mb-3 flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-charcoal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[1px] text-white">
              Beta
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
              FashionHero · Panel sprzedawcy
            </span>
          </div>
          <h1 className="max-w-2xl text-3xl font-light leading-tight text-charcoal md:text-4xl">
            Promuj swoje produkty
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-warm-gray md:text-xl">
            Wskocz na gore wynikow wyszukiwania i kategorii.
          </p>
          <p className="mt-2 text-sm text-warm-gray/80">
            Witaj,{" "}
            <span className="font-medium text-charcoal">{demoSeller.name}</span> ·{" "}
            {demoSeller.tier}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 lg:px-8">
        {/* Jak to dziala */}
        <p className="mb-8 text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
          Jak to dziala
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
              <ArrowUp className="h-5 w-5" />
            </div>
            <h3 className="text-base font-medium leading-snug text-charcoal">
              Licytujesz CPC
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-warm-gray">
              Ustalasz dzienny budzet, a Twoje produkty wskakuja wyzej w wynikach
              wyszukiwania i kategorii.
            </p>
          </article>
          <article className="flex flex-col rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
              <MousePointerClick className="h-5 w-5" />
            </div>
            <h3 className="text-base font-medium leading-snug text-charcoal">
              Placisz za klik
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-warm-gray">
              Rozliczasz sie tylko za realne klikniecia (CPC). Bez klikniec — bez
              kosztow.
            </p>
          </article>
        </div>

        {/* Mock przyklad */}
        <div className="mt-6 rounded-2xl border border-cream-dark bg-card p-6 shadow-sm">
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/5 text-charcoal">
            <TrendingUp className="h-5 w-5" />
          </div>
          <h3 className="text-base font-medium leading-snug text-charcoal">
            Przyklad: {promotedExample.product}
          </h3>
          <p className="mt-1 text-xs text-warm-gray">{promotedExample.category}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-charcoal">
            <span className="inline-flex items-center rounded-full bg-charcoal/5 px-3 py-1 font-medium">
              pozycja #{promotedExample.positionFrom}
            </span>
            <ArrowUp className="h-4 w-4 text-warm-gray" />
            <span className="inline-flex items-center rounded-full bg-charcoal px-3 py-1 font-medium text-white">
              pozycja #{promotedExample.positionTo}
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-warm-gray">
            Szac.{" "}
            <span className="font-medium text-charcoal">
              +{promotedExample.extraImpressionsPerDay} wyswietlen/dzien
            </span>{" "}
            dla tego produktu.
          </p>
        </div>

        {/* Budget picker */}
        <div className="mt-10">
          <h3 className="text-sm font-medium text-charcoal">
            Wybierz dzienny budzet
          </h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {budgetOptions.map((o) => {
              const active = o.amountPln === budgetPln;
              return (
                <button
                  key={o.amountPln}
                  type="button"
                  onClick={() => setBudgetPln(o.amountPln)}
                  aria-pressed={active}
                  className={cn(
                    "flex flex-col items-center rounded-xl border px-4 py-4 text-center transition-colors",
                    active
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-cream-dark bg-card text-charcoal hover:border-warm-gray/40",
                  )}
                >
                  <span className="text-lg font-medium">{o.amountPln} zl</span>
                  <span
                    className={cn(
                      "mt-1 text-xs",
                      active ? "text-white/60" : "text-warm-gray",
                    )}
                  >
                    ~{o.estClicksPerDay} klikniec/dzien
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center rounded-2xl bg-charcoal px-6 py-12 text-center text-white">
          <h2 className="max-w-xl text-2xl font-light leading-snug md:text-3xl">
            Wiecej wyswietlen tam, gdzie kupujacy szukaja.
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/60">
            Budzet {selected.amountPln} zl/mc · szac. ~{selected.estClicksPerDay}{" "}
            klikniec dziennie. Placisz tylko za klik.
          </p>
          <Button
            onClick={handleActivate}
            className="mt-7 h-12 rounded-full bg-white px-8 text-sm font-medium text-charcoal hover:bg-white/90"
          >
            Uruchom kampanie Promoted Listings
          </Button>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-white/40">
            <ShieldCheck className="h-3.5 w-3.5" />
            Bez zobowiazan · zatrzymaj kampanie w kazdej chwili
          </p>
        </div>
      </section>

      <LeadModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        budgetPln={budgetPln}
      />
    </div>
  );
}
