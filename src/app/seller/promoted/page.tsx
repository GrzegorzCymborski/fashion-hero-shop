import type { Metadata } from "next";
import { PromotedView } from "@/components/seller-promoted/promoted-view";

export const metadata: Metadata = {
  title: "Promoted Listings (BETA) — FashionHero",
  description:
    "Promuj swoje produkty — wskocz na gore wynikow wyszukiwania i kategorii. Platna widocznosc (CPC) dla sprzedawcow FashionHero.",
};

export default function SellerPromotedPage() {
  return <PromotedView />;
}
