import Logo from "@/components/Logo";
import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/services";
import Navbar from "@/components/Navbar";
import Effects from "@/components/Effects";
import "./globals.css";
export const metadata: Metadata = {metadataBase:new URL(process.env.SITE_URL ?? "http://localhost:3000"),title:{default:"ADVINEX GLOBAL",template:"%s | ADVINEX GLOBAL"},description:"Staffing, recruitment, IT and business consulting solutions."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" data-scroll-behavior="smooth"><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Sora:wght@600;800&display=swap"/></head><body>
<Navbar/><Effects/><main>{children}</main>
<footer><div className="ft">
<div className="ft-cta"><h2>Let’s build something great together.</h2><Link href="/contact" className="btn">Get in touch</Link></div>
<div className="ft-grid">
 <div className="ft-brand"><Link href="/" className="logo"><Logo/></Link><p>Connecting talent. Empowering business. Driving innovation.</p><p><a href="mailto:merlin@aoglobecareer.com">merlin@aoglobecareer.com</a></p></div>
 <div><h3>Services</h3>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
 <div><h3>Company</h3><Link href="/about">About us</Link><Link href="/#industries">Industries</Link><Link href="/contact">Contact</Link></div>
</div>
<div className="ft-bottom"><span>© {new Date().getFullYear()} ADVINEX GLOBAL</span><span><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="#">Back to top ↑</a></span></div>
</div></footer>
</body></html>}
