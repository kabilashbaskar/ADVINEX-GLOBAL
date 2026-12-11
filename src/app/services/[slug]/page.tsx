import Link from "next/link";
import { notFound } from "next/navigation";
import { services, industries } from "@/lib/services";
import { photos } from "@/lib/photos";
type P={params:Promise<{slug:string}>};
const find=async(p:P["params"])=>{const {slug}=await p;return services.find(s=>s.slug===slug)};
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
export async function generateMetadata({params}:P){const s=await find(params);return s?{title:s.name,description:s.intro,alternates:{canonical:`/services/${s.slug}`}}:{}}
export default async function Page({params}:P){const s=await find(params);if(!s)notFound();return <>
<section className="hero short"><div className="bg" style={{backgroundImage:`url(${photos[s.slug]})`}}/><div className="wrap"><h1>{s.name}</h1><p>{s.intro}</p><Link href="/contact" className="btn">Discuss your needs</Link></div></section>
<div className="wrap"><h2 data-r>What we offer</h2><ul className="grid3">{s.items.map(i=><li data-r className="tile" key={i}>{i}</li>)}</ul>
<div data-r className="block"><h2>Benefit</h2><p>{s.benefit}</p></div>
<div data-r className="block"><h2>Our approach</h2><ol className="steps"><li>Understand your needs.</li><li>Agree scope and success measures.</li><li>Deliver and review together.</li></ol></div>
<div data-r className="block"><h2>Industries</h2><p>{industries.join(", ")}.</p></div>
<div data-r className="block"><h2>Related services</h2>{services.filter(x=>x!==s).map(x=><Link className="chip" key={x.slug} href={`/services/${x.slug}`}>{x.name}</Link>)}</div></div></>}
