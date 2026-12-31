import Link from "next/link";
import Image from "next/image";
import GuideInquiryLink from "../../components/GuideInquiryLink";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/SiteHeader";
import FooterSection from "../../components/FooterSection";
import { socialMetadata } from "../../lib/social-metadata";
import { posts } from "../posts";

const site = "https://www.keytogta.ca";
type Props = {params: Promise<{slug:string}>};
export function generateStaticParams() {
  return posts.map(({slug})=>({slug}));
}
async function article({params}:Props) {
  const {slug} = await params;
  const post = posts.find(item=>item.slug===slug);
  if (!post) notFound();
  return {...post, canonical: site+"/blog/"+slug};
}
export async function generateMetadata(props:Props) {
  const {title,intro:description,canonical:url,image,datePublished} = await article(props);
  const social = socialMetadata({title,description,url,type:"article"});
  return {title,description,alternates:{canonical:url},
    openGraph:{...social.openGraph,publishedTime:datePublished,images:[site+image]},
    twitter:{...social.twitter,images:[site+image]}};
}
export default async function Post(props:Props) {
  const post = await article(props);
  const schema = {
    "@context":"https://schema.org","@type":"BlogPosting",headline:post.title,
    description:post.intro,mainEntityOfPage:post.canonical,image:site+post.image,
    datePublished:post.datePublished,author:{"@type":"Organization",name:"Key to GTA",url:site+"/about"},
  };
  return <>
    <SiteHeader active="blog" />
    <main className="mx-auto max-w-3xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
      <article>
        <Link className="underline" href="/blog">Toronto real estate blog</Link>
        <p className="kicker mt-8">{post.category} · {post.displayDate}</p>
        <h1 className="mt-5 text-4xl md:text-6xl">{post.title}</h1>
        <p className="my-6 text-xl leading-8">{post.intro}</p>
        {post.timingInquiry && <figure className="my-8">
          <div className="relative aspect-[3/2] overflow-hidden"><Image src={post.image} alt="Illustrative condo interior overlooking the city at sunset" fill sizes="(min-width: 768px) 728px, 92vw" className="object-cover" /></div>
          <figcaption className="mt-2 text-xs text-[#5f6258]">Illustrative interior · Not a listing</figcaption>
        </figure>}
        <Link className="inline-block rounded bg-[#132f2a] px-5 py-4 text-white" href={post.tool}>{post.action} →</Link>
        {post.sections.map(([heading,...paragraphs])=><section key={heading} className="mt-10">
          <h2 className="text-3xl">{heading}</h2>
          {paragraphs.map(p=><p className="mt-4 text-lg leading-8" key={p}>{p}</p>)}
        </section>)}
        <p className="my-7"><a href={post.url} className="underline">{post.source} ↗</a></p>
        <div className="border-y border-[#d9d3c5] py-6">
          {post.timingInquiry
            ? <GuideInquiryLink topic="rental-timing" placement="article_end" className="text-lg font-bold underline">{post.label} →</GuideInquiryLink>
            : <Link className="text-lg font-bold underline" href={post.contact}>{post.label} →</Link>}
          <p className="mt-2">Behzad Fard · Real Estate Agent · Property.ca Inc., Brokerage</p>
        </div>
        {post.related && <nav aria-label="Related rental guides" className="mt-8 space-y-3">
          <h2 className="text-2xl">Keep preparing for your move</h2>
          {post.related.map(item => <Link key={item.href} className="block underline underline-offset-4" href={item.href}>{item.label} →</Link>)}
        </nav>}
      </article>
      <Link className="mt-8 block underline" href="/rent-vs-buy-calculator">Compare renting and buying in Toronto →</Link>
    </main>
    <FooterSection variant="light" />
  </>;
}
