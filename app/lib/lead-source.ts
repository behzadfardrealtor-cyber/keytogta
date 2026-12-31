const siteOrigin = "https://www.keytogta.ca";

const rentalTopics: Readonly<Record<string, string>> = {
  "proof-of-funds": "/proof-of-funds-rental-application-ontario",
  "credit-score": "/credit-score-rental-application-gta",
  "rental-timing": "/blog/when-to-start-looking-for-a-rental-toronto",
  "rental-cost": "/gta-rental-cost-calculator",
};

const rentalAreas = new Set([
  "north-york", "toronto", "vaughan", "richmond-hill", "markham", "scarborough",
]);

const stationAreas: Readonly<Record<string, string>> = {
  vmc: "vaughan",
  willowdale: "north-york",
  "bayview-village": "north-york",
};

function parseSitePage(value: unknown, requestOrigin: string) {
  if (typeof value !== "string" || !value || value.length > 2000) return null;

  try {
    const page = new URL(value);
    const allowed = page.origin === requestOrigin || page.origin === siteOrigin;
    return allowed && /^\/(?:[a-z0-9-]+\/?)*$/.test(page.pathname) ? page : null;
  } catch {
    return null;
  }
}

export function leadSourceUrl(
  kind: string,
  referer: string | null,
  submittedSource: unknown,
  requestOrigin: string,
) {
  const page = parseSitePage(referer, requestOrigin) ??
    parseSitePage(submittedSource, requestOrigin);
  let path = page?.pathname ?? "/";
  if (kind === "buyer_inquiry") path = "/buy";
  if (kind === "seller_inquiry") path = "/sell";

  if (kind === "rental_inquiry" && path === "/" && page) {
    const area = page.searchParams.get("area") ?? "";
    const station = page.searchParams.get("near") ?? "";
    const topic = page.searchParams.get("topic") ?? "";

    if (station && Object.hasOwn(stationAreas, station) && stationAreas[station] === area) {
      path = "/rent/near/" + station;
    } else if (rentalAreas.has(area)) {
      path = "/rent/" + area;
    } else if (Object.hasOwn(rentalTopics, topic)) {
      path = rentalTopics[topic];
    }
  }

  const source = new URL(path, siteOrigin);
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = page?.searchParams.get(key);
    if (value && /^[a-z0-9._-]{1,80}$/i.test(value)) source.searchParams.set(key, value);
  }

  return source.href;
}
