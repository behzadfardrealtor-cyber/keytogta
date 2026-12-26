import Link from "next/link";

type FooterSectionProps = {
  variant?: "dark" | "light";
};

export default function FooterSection({ variant = "dark" }: FooterSectionProps) {
  const isLight = variant === "light";
  const footerClassName = isLight
    ? "border-t border-[#E8E4DD] px-6 py-8"
    : "border-t border-white/12 px-6 py-8";
  const primaryTextClassName = isLight
    ? "mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[#17313A]/80 md:flex-row md:items-center md:justify-between"
    : "mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/75 md:flex-row md:items-center md:justify-between";
  const secondaryTextClassName = isLight
    ? "mx-auto mt-3 max-w-7xl text-sm text-[#17313A]/80"
    : "mx-auto mt-3 max-w-7xl text-sm text-white/75";
  const disclosureClassName = isLight
    ? "mx-auto mt-4 max-w-7xl text-xs leading-relaxed text-[#17313A]/62"
    : "mx-auto mt-4 max-w-7xl text-xs leading-relaxed text-white/75";
  const linkClassName = isLight
    ? "underline underline-offset-2 hover:text-[#2F6F6B]"
    : "underline underline-offset-2 hover:text-white/60";

  return (
      <footer className={`estate-footer ${footerClassName}`}>
        <div className={primaryTextClassName}>
          <p>© 2026 Key to GTA. Toronto & GTA real estate.</p>
          <nav aria-label="Footer services" className="flex flex-wrap gap-5 font-bold">
            <Link href="/#rental-inquiry" className={linkClassName}>Rent</Link>
            <Link href="/blog" className={linkClassName}>Blog</Link>
            <Link href="/rent-vs-buy-calculator" className={linkClassName}>Rent vs buy</Link>
            <Link href="/buy" className={linkClassName}>Buy a home</Link>
            <Link href="/sell" className={linkClassName}>Sell a home</Link>
          </nav>
        </div>
        <p className={secondaryTextClassName}>
          Behzad Fard, Real Estate Agent, brokered by Property.ca Inc., Brokerage.
        </p>
        <div className={disclosureClassName}>
          <p>
            I use analytics tools including Google Analytics and Microsoft Clarity to see how visitors use this site, so I can improve it. By using this site, you agree to this data collection. See my{" "}
            <Link href="/privacy" className={linkClassName}>
              Privacy Policy
            </Link>{" "}
            for details.{" "}
            <Link href="/about" className={linkClassName}>
              About Key to GTA
            </Link>
            {" | "}
            <Link href="/rental-guides" className={linkClassName}>
              Rental Guides
            </Link>
            .
          </p>
        </div>
      </footer>
  );
}
