import type { Metadata } from "next";
import ExperienceClient from "@/components/ExperienceClient";

export const metadata: Metadata = {
  title: "Sicilian Citrus Grove Experience | Agrumea Farm",
};

export default function ExperiencePage() {
  return <ExperienceClient />;
}
