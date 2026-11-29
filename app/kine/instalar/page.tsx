import type { Metadata } from "next";
import { Suspense } from "react";
import { InstallFlow } from "@/components/kine/InstallFlow";

export const metadata: Metadata = {
  title: "Instalar",
  description: "Instalá Nexus Kine en la compu o en la tablet con el código que te pasamos.",
  robots: { index: false, follow: false },
};

export default function InstalarPage() {
  return (
    <Suspense>
      <InstallFlow />
    </Suspense>
  );
}
