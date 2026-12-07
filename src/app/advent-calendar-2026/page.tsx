import type { Metadata } from "next";
import { AdventClient } from "@/components/sites/bambuk/AdventClient";

export const metadata: Metadata = {
  title: "Seasonal Travel Calendar | Bambuk Travel",
  description:
    "Unwrap seasonal travel secrets, hidden destinations, and expedition perks with Bambuk Travel.",
};

export default function AdventCalendarPage() {
  return <AdventClient />;
}
