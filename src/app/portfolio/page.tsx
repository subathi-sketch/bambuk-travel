import type { Metadata } from "next";
import { PortfolioClient } from "@/components/sites/bambuk/PortfolioClient";

export const metadata: Metadata = {
  title: "Destinations & Expeditions | Bambuk Travel",
  description:
    "Explore curated eco-expeditions, mountain treks, wellness retreats, and cultural itineraries designed by Bambuk Travel.",
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
