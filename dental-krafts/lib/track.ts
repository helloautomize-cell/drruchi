declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** GA4 event helper — no-ops when gtag is not loaded. */
export const track = (event: string, params?: Record<string, unknown>) => {
  try {
    window.gtag?.("event", event, params);
  } catch {
    /* analytics must never break the UI */
  }
};
