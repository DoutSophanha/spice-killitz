import type { Metadata } from "next";
import ChiSiamoClient from "@/components/ChiSiamoClient";

export const metadata: Metadata = {
  title: "Agrumea Farm – The history, land and flavours of Sicily",
};

export default function ChiSiamoPage() {
  return <ChiSiamoClient />;
}
