import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { hero, team, photos } from "@/lib/photos";
const pages:Record<string,[string,string]>={about:["About us","ADVINEX GLOBAL is a business solutions company spanning staffing, technology, consulting and workforce services."],privacy:["Privacy Policy","[Draft for legal review.] The contact form collects the details you enter so that we can respond to your enquiry. [Add retention period, data rights and privacy contact.]"],terms:["Terms & Conditions","[Add terms approved by your legal adviser.]"]};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(page=>({page}));
export async function generateMetadata({params}:{params:Promise<{page:string}>}){const {page}=await params;return {title:pages[page]?.[0]}}
export default async function Page({params}:{params:Promise<{page:string}>}){
 const {page}=await params;const c=pages[page];if(!c)notFound();const about=page==="about";
 return <>
  <section className="hero short"><div className="bg" style={{backgroundImage:`url(${about?team:hero})`}}/><div className="wrap"><h1>{c[0]}</h1>{about&&<p>{c[1]}</p>}</div></section>
  {about?<>
   <section className="wrap split"><img data-r src={photos["business-consulting"]} alt="" loading="lazy"/><div data-r><h2>How we work</h2><ol className="steps"><li>Understand your needs.</li><li>Agree scope and success measures.</li><li>Deliver and review together.</li></ol></div></section>
   <section className="wrap"><h2 data-r>What we do</h2><div className="grid2">{services.map(s=><Link data-r key={s.slug} href={`/services/${s.slug}`} className="card"><div className="body"><h3>{s.name}</h3><p>{s.intro}</p><span>Learn more</span></div></Link>)}</div></section>
  </>:<div className="wrap"><div data-r className="doc"><p>{c[1]}</p></div></div>}
 </>}
