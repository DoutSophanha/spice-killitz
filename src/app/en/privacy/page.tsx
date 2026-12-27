import type { Metadata } from "next";
import PrivacyClient from "@/components/PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy | Agrumea Farm",
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
