"use client";

import { useEffect, useState } from "react";
import { X, Mail, CircleCheckBig, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { captureEvent } from "@/components/posthog-provider";
import type { Variant } from "./use-variant";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
  variant: Variant;
}

export function LeadModal({ open, onClose, variant }: LeadModalProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // reset for next open
      setSubmitted(false);
      setEmail("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Fake door: we only capture an analytics event + a transient email string.
    // No backend, no persistence beyond local component state.
    captureEvent("copilot_lead_submit", { variant });
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="copilot-modal-title"
        className="relative w-full max-w-md rounded-2xl bg-card p-7 shadow-xl"
      >
        <button
          onClick={onClose}
          aria-label="Zamknij"
          className="absolute right-4 top-4 p-1 text-warm-gray transition-opacity hover:opacity-60"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-white">
              <CircleCheckBig className="h-6 w-6" />
            </div>
            <h2
              id="copilot-modal-title"
              className="mb-2 text-xl font-medium text-charcoal"
            >
              Dziekujemy!
            </h2>
            <p className="text-sm leading-relaxed text-warm-gray">
              Jestes na liscie bety Copilot PRO+ — odezwiemy sie.
            </p>
            <Button
              onClick={onClose}
              className="mt-6 h-10 w-full rounded-full"
            >
              Zamknij
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-1 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[1px] text-warm-gray">
              <Sparkles className="h-3.5 w-3.5" />
              Copilot PRO+ · Beta
            </div>
            <h2
              id="copilot-modal-title"
              className="mb-2 text-xl font-medium text-charcoal"
            >
              Zacznij zarabiac madrzej
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-warm-gray">
              Copilot pokaze Ci realna ekonomie Twojego sklepu i co tydzien poda 3
              konkretne akcje. Zostaw e-mail, a dolaczymy Cie do zamknietej bety.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-warm-gray" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="twoj@email.pl"
                  className="w-full bg-transparent py-2.5 text-sm text-charcoal outline-none placeholder:text-warm-gray/60"
                />
              </div>
              <Button type="submit" className="h-11 w-full rounded-full text-sm">
                Zapisz mnie do bety
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
