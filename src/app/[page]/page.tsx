import { notFound } from "next/navigation";
const pages:Record<string,[string,string]>={about:["About us","ADVINEX GLOBAL is positioned as a business solutions company spanning staffing, technology, consulting and workforce services. [Add confirmed history, mission, vision, values and leadership.]"],privacy:["Privacy Policy","[Draft for legal review.] The contact form collects the details you enter so that we can respond to your enquiry. [Add retention period, data rights and privacy contact.]"],terms:["Terms & Conditions","[Add terms approved by your legal adviser.]"]};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(pages).map(page=>({page}));
export async function generateMetadata({params}:{params:Promise<{page:string}>}){const {page}=await params;return {title:pages[page]?.[0]}}
export default async function Page({params}:{params:Promise<{page:string}>}){const {page}=await params;const c=pages[page];if(!c)notFound();return <div className="wrap page"><h1>{c[0]}</h1><p className="mt-6 max-w-2xl">{c[1]}</p></div>}
