import type { Metadata } from "next";
import { Suspense } from "react";
import { ActivateFlow } from "@/components/kine/ActivateFlow";

export const metadata: Metadata = {
  title: "Activar un equipo sin internet",
  description: "Activá Nexus Kine en una compu o tablet que no tiene internet.",
  robots: { index: false, follow: false },
};

export default function ActivarPage() {
  return (
    <Suspense>
      <ActivateFlow />
    </Suspense>
  );
}
