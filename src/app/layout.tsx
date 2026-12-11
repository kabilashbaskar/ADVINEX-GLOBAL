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
<footer><div className="cta wrap"><h2>Let’s build something great together.</h2><Link href="/contact" className="btn">Get in touch</Link></div>
<div className="wrap cols">
 <div><Link href="/" className="logo">ADVINE<b>X</b> GLOBAL</Link><p>Connecting talent. Empowering business. Driving innovation.</p></div>
 <div><h3>Services</h3>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>)}</div>
 <div><h3>Company</h3><Link href="/about">About us</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms & Conditions</Link></div>
 <div><h3>Reach us</h3><p>[Company email, phone and address]</p></div>
</div><p className="wrap copy">© {new Date().getFullYear()} ADVINEX GLOBAL</p></footer>
</body></html>}
