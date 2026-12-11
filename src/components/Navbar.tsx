"use client";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/lib/services";
export default function Navbar(){
 const path=usePathname();
 const [menu,setMenu]=useState(false),[drop,setDrop]=useState(false),[solid,setSolid]=useState(false);
 const close=()=>{setMenu(false);setDrop(false)};
 useEffect(close,[path]);
 useEffect(()=>{const s=()=>setSolid(scrollY>20),k=(e:KeyboardEvent)=>{if(e.key==="Escape")close()},c=(e:MouseEvent)=>{if(!(e.target as Element).closest(".nav"))close()};
  s();addEventListener("scroll",s,{passive:true});addEventListener("keydown",k);addEventListener("click",c);
  return()=>{removeEventListener("scroll",s);removeEventListener("keydown",k);removeEventListener("click",c)}},[]);
 return <header className={`nav ${solid||menu?"solid":""}`}><nav>
  <Link href="/" className="logo"><Logo/></Link>
  <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"✕":"☰"}</button>
  <div className={`links ${menu?"open":""}`} onClick={e=>{if((e.target as Element).closest("a"))close()}}>
   <Link href="/about">About us</Link>
   <div className={`drop ${drop?"open":""}`} onPointerEnter={e=>{if(e.pointerType==="mouse")setDrop(true)}} onPointerLeave={e=>{if(e.pointerType==="mouse")setDrop(false)}}>
    <button aria-expanded={drop} onClick={()=>setDrop(!drop)}>Services <i>▾</i></button>
    <div className="panel">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}><strong>{s.name}</strong><small>{s.intro}</small></Link>)}</div>
   </div>
   <Link href="/#industries">Industries</Link>
   <Link href="/contact" className="btn">Get in touch</Link>
  </div></nav></header>}
