import type { Metadata } from "next";
import DispensaClient from "@/components/DispensaClient";

export const metadata: Metadata = {
  title: "Sicilian jams, pestos and preserves | Agrumea Farm",
};

export default function DispensaPage() {
  return <DispensaClient />;
}
