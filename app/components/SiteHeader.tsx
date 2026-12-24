import HeaderCall from "./HeaderCall";
import Image from "next/image";
import Link from "next/link";

export default function SiteHeader({
  active,
}: {
  active?: "buy" | "sell" | "rent";
}) {
  return (
    <header className="bg-white text-[#17313A] border-b border-[#17313A]/10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 px-4 py-3 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <svg
            width="32"
            height="36"
            viewBox="0 0 32 36"
            fill="none"
            stroke="#21655F"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M3 31V13L16 3l13 10v18H3Z" />
            <circle cx="16" cy="17" r="3.5" />
            <path d="M16 20v11" />
          </svg>
          Key to GTA
        </Link>
        <nav
          aria-label="Real estate services"
          className="order-last mt-2 flex w-full justify-between border-t border-black/10 pt-1 text-sm font-bold md:order-none md:mt-0 md:w-auto md:gap-7 md:border-0 md:pt-0"
        >
          {(
            [
              ["rent", "/#rental-inquiry", "Rent"],
              ["buy", "/buy", "Buy"],
              ["sell", "/sell", "Sell"],
              ["guides", "/rental-guides", "Guides"],
              ["about", "/about", "About"],
            ] as const
          ).map(([id, href, label]) => (
            <Link
              key={id}
              href={href}
              aria-current={id === active ? "page" : undefined}
              className="flex min-h-11 items-center border-b-2 border-transparent px-1 hover:text-[#21655F] aria-[current=page]:border-[#21655F]"
            >
              {label}
            </Link>
          ))}
        </nav>
        <HeaderCall />
      </div>
    </header>
  );
}

export function Agent() {
  return (
    <div className="flex items-center gap-3">
      <Image
        src="/behzad.jpg"
        width={56}
        height={56}
        className="size-14 rounded-full object-cover object-top"
        alt="Behzad Fard"
      />
      <div className="text-sm leading-5">
        <Link href="/about" className="font-bold hover:underline">
          Behzad Fard
        </Link>{" "}
        · Real Estate Agent
        <p className="font-semibold">Property.ca Inc., Brokerage</p>
      </div>
    </div>
  );
}
