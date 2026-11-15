"use client";

import { MotionConfig } from "motion/react";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user": si la persona pidió "reducir movimiento" en su sistema,
    // Motion desactiva desplazamientos y deja solo fundidos.
    <MotionConfig reducedMotion="user">
      <LanguageProvider>{children}</LanguageProvider>
    </MotionConfig>
  );
}
