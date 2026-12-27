import type { Metadata } from "next";
import ContattiClient from "@/components/ContattiClient";

export const metadata: Metadata = {
  title: "Contact | Agrumea Farm",
};

export default function ContattiPage() {
  return <ContattiClient />;
}
