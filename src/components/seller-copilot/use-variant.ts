"use client";

import { useEffect, useState } from "react";
import { getFeatureFlag } from "@/components/posthog-provider";

export type Variant = "a" | "b";

const FLAG = "copilot_personalized";
const STORAGE_KEY = "copilot_variant";

/**
 * Resolves the A/B variant for the Copilot smoke test.
 *
 * Resolution order (SSR-safe: starts null on the server + first paint, then
 * resolves on the client to avoid hydration mismatches):
 *   1. `?variant=a|b` query-param override (also persisted to localStorage)
 *   2. PostHog feature flag `copilot_personalized` (B = on = personalized)
 *   3. Stable 50/50 split stored in localStorage
 *
 * Variant A (flag off) = generic feature description.
 * Variant B (flag on)  = personalized real-margin numbers.
 */
export function useVariant(): Variant | null {
  const [variant, setVariant] = useState<Variant | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Query-param override.
    const param = new URLSearchParams(window.location.search)
      .get("variant")
      ?.toLowerCase();
    if (param === "a" || param === "b") {
      window.localStorage.setItem(STORAGE_KEY, param);
      setVariant(param);
      return;
    }

    // 2. PostHog feature flag, if PostHog is configured.
    const flag = getFeatureFlag(FLAG);
    if (flag === true) {
      setVariant("b");
      return;
    }
    if (flag === false) {
      setVariant("a");
      return;
    }

    // 3. Stable localStorage 50/50 split.
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "a" || stored === "b") {
      setVariant(stored);
      return;
    }
    const assigned: Variant = Math.random() < 0.5 ? "a" : "b";
    window.localStorage.setItem(STORAGE_KEY, assigned);
    setVariant(assigned);
  }, []);

  return variant;
}
