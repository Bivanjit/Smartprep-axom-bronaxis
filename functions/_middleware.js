export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Permanently consolidate the Pages project hostname onto the public domain.
  if (url.hostname === "smartprep-axom-bronaxis.pages.dev") {
    const destination = new URL(url.pathname + url.search, "https://smartprep.bronaxis.in");
    return Response.redirect(destination.toString(), 301);
  }

  const response = await context.next();
  const contentType = response.headers.get("content-type") || "";

  // Add referral attribution to every HTML page without duplicating script tags
  // in each individual article or changing canonical metadata.
  if (!contentType.includes("text/html") || typeof HTMLRewriter === "undefined") {
    return response;
  }

  return new HTMLRewriter()
    .on("body", {
      element(element) {
        element.append('<script src="/assets/js/traffic-attribution.js" defer></script>', { html: true });
      }
    })
    .transform(response);
}
