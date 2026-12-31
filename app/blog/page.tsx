import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import FooterSection from "../components/FooterSection";
import { socialMetadata } from "../lib/social-metadata";
import { posts } from "./posts";

const title = "Toronto Real Estate Blog | Renting, Buying & Selling in the GTA";
const description = "Plan a Toronto rental search, compare condo fees and parking, or estimate sale proceeds with practical guides and free calculators.";
const url = "https://www.keytogta.ca/blog";
export const metadata = {title,description,alternates:{canonical:url},...socialMetadata({title,description,url})};

export default function Blog() {
  return <>
    <SiteHeader active="blog" />
    <main className="estate-wrap py-12 md:py-20">
      <p className="kicker">Key to GTA · Toronto real estate blog</p>
      <h1 className="mt-6 max-w-4xl text-5xl md:text-7xl">Plan your next move in the GTA.</h1>
      <div className="district-grid my-10">
        {posts.map(post => <Link className="district" href={"/blog/"+post.slug} key={post.slug}>
          <div><Image src={post.image} alt="" fill sizes="(min-width: 980px) 30vw, (min-width: 640px) 46vw, 90vw" /></div>
          <span className="mt-5 block text-sm font-semibold text-[#79592b]">{post.category} · {post.displayDate}</span>
          <h2 className="my-3 text-3xl">{post.title}</h2>
          <p>{post.intro}</p>
        </Link>)}
      </div>
      <section className="my-10 border-y border-[#d6c7ac] py-7">
        <h2 className="text-3xl">Rent going up in 2027?</h2>
        <p className="mt-3 max-w-2xl leading-7">A new apartment that saves $75 a month takes a year to cover a $900 move. Compare the new rent on your notice with the full cost of moving before you give notice.</p>
        <Link className="mt-3 inline-block py-2 font-semibold underline underline-offset-4" href="/toronto-rent-increase-2027">Check the Ontario guideline and compare staying with moving →</Link>
      </section>
      <nav className="district-foot">
        <Link href="/rent-vs-buy-calculator">Rent vs buy calculator →</Link>
        <Link href="/gta-rental-cost-calculator">Compare two rentals →</Link>
        <Link href="/rental-guides">Rental guides →</Link>
      </nav>
    </main>
    <FooterSection variant="light" />
  </>;
}
