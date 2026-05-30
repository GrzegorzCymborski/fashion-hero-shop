"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com";

let initialized = false;

/**
 * Initializes PostHog on the client. No-op (never throws, never crashes the
 * build/runtime) when NEXT_PUBLIC_POSTHOG_KEY is absent, so the app works
 * without analytics keys configured. Autocapture + $pageview are on by default.
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (initialized || typeof window === "undefined") return;
    if (!POSTHOG_KEY) return; // no key -> stay a no-op

    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_HOST,
      capture_pageview: true,
      autocapture: true,
      person_profiles: "always",
    });
    initialized = true;
  }, []);

  return <>{children}</>;
}

/**
 * Safe capture wrapper. Does nothing when PostHog was never initialized
 * (e.g. no key present), so analytics calls are always safe to make.
 */
export function captureEvent(
  event: string,
  properties?: Record<string, string | number | boolean>,
): void {
  if (!POSTHOG_KEY || typeof window === "undefined") return;
  posthog.capture(event, properties);
}

/** Resolves a boolean PostHog feature flag, or undefined if PostHog is off. */
export function getFeatureFlag(flag: string): boolean | undefined {
  if (!POSTHOG_KEY || typeof window === "undefined") return undefined;
  const value = posthog.isFeatureEnabled(flag);
  return value;
}
