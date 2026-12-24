import Link from "next/link";

export default function StationLinks({ area }: { area?: string }) {
  const stations = [
    ["vaughan", "vmc", "Vaughan Metropolitan Centre", "Line 1"],
    ["north-york", "willowdale", "Willowdale", "Lines 1 & 4"],
    ["north-york", "bayview-village", "Bayview Village", "Line 4"],
  ].filter(([city]) => !area || city === area);
  if (!stations.length) return null;
  return (
    <section className="mx-auto max-w-7xl py-7">
      <h2 className="text-2xl font-bold tracking-tight">
        Condo rentals near the subway
      </h2>
      <div className="mt-4 flex flex-wrap gap-3">
        {stations.map(([, slug, name, line]) => (
          <Link
            key={slug}
            href={`/rent/near/${slug}`}
            className="flex min-w-0 grow basis-64 items-center justify-between gap-3 rounded-xl border border-[#C4D6CF] bg-white px-5 py-4 hover:bg-[#EDF4EF]"
          >
            <span>
              <span className="block text-xs font-semibold text-[#215E56]">
                {line}
              </span>
              <strong>{name}</strong>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
