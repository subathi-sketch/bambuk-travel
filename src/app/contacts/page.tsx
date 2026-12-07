import type { Metadata } from "next";
import { ContactsClient } from "@/components/sites/bambuk/ContactsClient";

export const metadata: Metadata = {
  title: "Contacts | Bambuk Travel",
  description:
    "Tell us where you dream of traveling and our expedition curators will design a custom eco-tourism or cultural itinerary.",
};

export default function ContactsPage() {
  return <ContactsClient />;
}
