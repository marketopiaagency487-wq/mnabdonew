import { SITE } from "./config";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const fire = (label: string) => {
  if (label && typeof window !== "undefined") window.gtag?.("event", "conversion", { send_to: label });
};

export const trackForm = () => fire(SITE.conv.form);
export const trackWA = () => fire(SITE.conv.whatsapp);
export const trackCall = () => fire(SITE.conv.call);
