import type { Metadata } from "next";
import { PanelApp } from "@/components/kine/panel/PanelApp";

export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

export default function PanelPage() {
  return <PanelApp />;
}
