import Link from "next/link";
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
  const {title,intro:description,canonical:url,image} = await article(props);
  const social = socialMetadata({title,description,url,type:"article"});
  return {title,description,alternates:{canonical:url},
    openGraph:{...social.openGraph,images:[site+image]},
    twitter:{...social.twitter,images:[site+image]}};
}
export default async function Post(props:Props) {
  const post = await article(props);
  const schema = {
    "@context":"https://schema.org","@type":"BlogPosting",headline:post.title,
    description:post.intro,mainEntityOfPage:post.canonical,image:site+post.image,
    datePublished:"2026-12-25",author:{"@type":"Organization",name:"Key to GTA",url:site+"/about"},
  };
  return <>
    <SiteHeader active="blog" />
    <main className="mx-auto max-w-3xl px-5 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
      <article>
        <Link className="underline" href="/blog">Toronto real estate blog</Link>
        <p className="kicker mt-8">{post.category} · December 25, 2026</p>
        <h1 className="mt-5 text-4xl md:text-6xl">{post.title}</h1>
        <p className="my-6 text-xl leading-8">{post.intro}</p>
        <Link className="inline-block rounded bg-[#132f2a] px-5 py-4 text-white" href={post.tool}>{post.action} →</Link>
        {post.sections.map(([heading,...paragraphs])=><section key={heading} className="mt-10">
          <h2 className="text-3xl">{heading}</h2>
          {paragraphs.map(p=><p className="mt-4 text-lg leading-8" key={p}>{p}</p>)}
        </section>)}
        <p className="my-7"><a href={post.url} className="underline">{post.source} ↗</a></p>
        <div className="border-y border-[#d9d3c5] py-6">
          <Link className="text-lg font-bold underline" href={post.contact}>{post.label} →</Link>
          <p className="mt-2">Behzad Fard · Real Estate Agent · Property.ca Inc., Brokerage</p>
        </div>
      </article>
      <Link className="mt-8 block underline" href="/rent-vs-buy-calculator">Compare renting and buying in Toronto →</Link>
    </main>
    <FooterSection variant="light" />
  </>;
}
