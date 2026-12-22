import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ClinicalPhoto, articlePhoto } from "@/components/ClinicalPhoto";
import { ArticleTools, RecordView } from "@/components/pages/Tracking";
import { ARTICLES, getArticle } from "@/data/articles";
type P={params:Promise<{slug:string}>};
export const generateStaticParams=()=>ARTICLES.map(a=>({slug:a.slug}));
export async function generateMetadata({params}:P):Promise<Metadata> {
 const a=getArticle((await params).slug);return a?{title:a.title,description:a.excerpt}:{};
}
export default async function ArticlePage({params}:P) {
 const a=getArticle((await params).slug); if(!a) notFound();
 const related=ARTICLES.filter(x=>x.slug!==a.slug).slice(0,3);
 return <>
  <RecordView kind="article" slug={a.slug}/>
  <PageHeader crumbs={[{label:"Health Insights",href:"/insights"},{label:a.title}]} eyebrow={a.category+" · "+a.readMinutes+" min read"} title={a.title} lead={a.excerpt}/>
  <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
   <ArticleTools title={a.title}/>
   <ClinicalPhoto src={articlePhoto(a.slug)} alt="Healthcare editorial photograph" className="service-banner mt-6"/>
   <div className="article-body mt-8">{a.body.map(p=><p key={p}>{p}</p>)}</div>
   <aside className="service-sidebar mt-10"><h2 className="t-h2">Further reading</h2>
    {a.references.map(url=><a className="related-service" key={url} href={url} target="_blank" rel="noreferrer">Read the NHS guidance ↗</a>)}
   </aside>
   <p className="t-caption mt-6 text-muted">This information is educational. For personal health concerns, speak with a qualified healthcare professional.</p>
  </article>
  <section className="bg-bg-alt py-12"><div className="editorial-wrap"><h2 className="t-h2">Related reading</h2>
   <div className="pathway-grid">{related.map(r=><Link className="guide-item" key={r.slug} href={"/insights/"+r.slug}><strong>{r.title}</strong><span>{r.readMinutes} min read →</span></Link>)}</div>
  </div></section>
 </>;
}
