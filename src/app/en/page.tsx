import type { Metadata } from "next";
import HomeJarSlider from "@/components/HomeJarSlider";

export const metadata: Metadata = {
  title: "Agrumea Farm | Jams, pestos and flavours of Sicily",
};

export default function HomePage() {
  return <HomeJarSlider />;
}
