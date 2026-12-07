import type { Metadata } from "next";
import { Suspense } from "react";
import { BlogClient } from "@/components/sites/bambuk/BlogClient";

export const metadata: Metadata = {
  title: "Travel Journal | Destination Guides & Slow Travel Stories",
  description:
    "Field notes from Bambuk Travel on slow travel, eco-expeditions, mountain routes, cultural immersion, and packing tips.",
};

export default function BlogPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--light1-100)" }} />}>
      <BlogClient />
    </Suspense>
  );
}
