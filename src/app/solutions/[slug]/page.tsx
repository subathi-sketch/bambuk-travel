import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionDetailClient } from "@/components/sites/bambuk/SolutionDetailClient";
import { SOLUTIONS } from "@/components/sites/bambuk/data";
import { SOLUTION_DETAILS } from "@/components/sites/bambuk/subpageData";

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = SOLUTIONS.find((s) => s.id === slug);
  if (!sol) return { title: "Experiences | Bambuk Travel" };
  return {
    title: `${sol.title} | Bambuk Travel`,
    description: `Explore Bambuk Travel's ${sol.title} journeys: ${sol.subservices.join(", ")}.`,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = SOLUTIONS.some((s) => s.id === slug);
  if (!exists) notFound();

  const sections = SOLUTION_DETAILS[slug] ?? [];
  return <SolutionDetailClient slug={slug} sections={sections} />;
}
