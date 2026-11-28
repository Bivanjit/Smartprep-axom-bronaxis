export async function onRequest(context) {
  const url = new URL(context.request.url);

  // Redirect only the Cloudflare Pages project hostname.
  // Keep the custom domain and any future mapped domains untouched.
  if (url.hostname === "smartprep-axom-bronaxis.pages.dev") {
    const destination = new URL(url.pathname + url.search, "https://smartprep.bronaxis.in");
    return Response.redirect(destination.toString(), 301);
  }

  return context.next();
}
