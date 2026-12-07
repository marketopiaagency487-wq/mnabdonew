"use client";
import { useEffect } from "react";
import { trackForm } from "@/lib/track";

export function FireConversion() {
  useEffect(() => {
    // gtag بيتحمّل afterInteractive — نستنى لحد ما يجهز
    let n = 0;
    const t = setInterval(() => {
      if (window.gtag || ++n > 20) {
        clearInterval(t);
        trackForm();
      }
    }, 250);
    return () => clearInterval(t);
  }, []);
  return null;
}
