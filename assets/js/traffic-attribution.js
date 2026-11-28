/* Bronaxis -> SmartPrep Axom attribution helper.
   Adds campaign tags to main-site links and exposes a GA4-ready outbound event.
   If gtag is configured on this page, the event is sent automatically.
*/
(() => {
  const MAIN_HOST = "smartprep-axom.pages.dev";
  const params = {
    utm_source: "bronaxis",
    utm_medium: "referral",
    utm_campaign: "assam_cee_seo"
  };

  document.querySelectorAll('a[href]').forEach((anchor) => {
    try {
      const url = new URL(anchor.href, window.location.href);
      if (url.hostname !== MAIN_HOST) return;
      for (const [key, value] of Object.entries(params)) {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
      }
      anchor.href = url.toString();
      anchor.addEventListener("click", () => {
        const payload = {
          event_category: "referral",
          event_label: url.pathname,
          destination: url.href,
          link_domain: MAIN_HOST
        };
        if (typeof window.gtag === "function") {
          window.gtag("event", "bronaxis_outbound_click", payload);
        } else {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: "bronaxis_outbound_click", ...payload });
        }
      }, { passive: true });
    } catch (_) {
      // Ignore malformed or non-HTTP links.
    }
  });
})();
