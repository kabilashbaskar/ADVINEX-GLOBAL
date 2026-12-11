import Link from "next/link";
import { services, industries } from "@/lib/services";
import { hero, team, photos } from "@/lib/photos";
export default function Home(){return <>
<section className="hero"><div className="bg" style={{backgroundImage:`url(${hero})`}}/><div className="wrap">
 <h1><span>Connecting Talent.</span><span>Empowering Business.</span><span>Driving Innovation.</span></h1>
 <p>ADVINEX GLOBAL offers staffing, recruitment, technology and business consulting solutions to help organizations build stronger teams and grow.</p>
 <Link href="/#services" className="btn">Explore our services</Link> <Link href="/contact" className="btn ghost">Contact us</Link></div></section>
<section id="services" className="wrap"><h2 data-r>Our core services</h2><div className="grid2">{services.map(s=><Link data-r key={s.slug} href={`/services/${s.slug}`} className="card">
 <div className="shot"><img src={photos[s.slug]} alt="" loading="lazy"/></div><div className="body"><h3>{s.name}</h3><p>{s.intro}</p><span>Learn more</span></div></Link>)}</div></section>
<section className="wrap split"><img data-r src={team} alt="A team working together around a table" loading="lazy"/><div data-r><h2>How we work with you</h2><ol className="steps"><li>Understand your needs.</li><li>Agree scope and success measures.</li><li>Deliver and review together.</li></ol></div></section>
<section id="industries" className="dark"><div className="wrap"><h2 data-r>Industries we serve</h2></div>
 <div className="marquee"><ul>{[...industries,...industries].map((i,n)=><li key={n} aria-hidden={n>=industries.length}>{i}</li>)}</ul></div></section></>}
