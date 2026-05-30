import type { Metadata } from "next";
import { CopilotView } from "@/components/seller-copilot/copilot-view";

export const metadata: Metadata = {
  title: "Seller Copilot (BETA) — FashionHero",
  description:
    "Zobacz, ile naprawde zarabiasz — i co z tym zrobic. Plytny AI-asystent dla sprzedawcow FashionHero.",
};

export default function SellerCopilotPage() {
  return <CopilotView />;
}
