"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function Effects(){
 const path=usePathname();
 useEffect(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const io=new IntersectionObserver(es=>es.forEach((e,i)=>{if(!e.isIntersecting)return;const el=e.target as HTMLElement;io.unobserve(el);el.style.opacity="";
   el.animate([{opacity:0,translate:"0 40px"},{opacity:1,translate:"0 0"}],{duration:750,delay:i*90,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"})}),{threshold:.12});
  const els=document.querySelectorAll<HTMLElement>("[data-r]");els.forEach(el=>{el.style.opacity="0";io.observe(el)});
  return()=>{io.disconnect();els.forEach(el=>el.style.opacity="")}},[path]);
 useEffect(()=>{
  if(!matchMedia("(pointer: fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const ring=document.createElement("div");ring.className="cursor";document.body.append(ring);
  const move=(e:PointerEvent)=>{ring.style.opacity="1";ring.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.toggle("big",!!(e.target as Element).closest("a,button,select"))};
  const down=(e:PointerEvent)=>{const r=document.createElement("span");r.className="ripple";r.style.left=e.clientX+"px";r.style.top=e.clientY+"px";document.body.append(r);setTimeout(()=>r.remove(),600)};
  addEventListener("pointermove",move);addEventListener("pointerdown",down);
  return()=>{ring.remove();removeEventListener("pointermove",move);removeEventListener("pointerdown",down)}},[]);
 return <div className="progress" aria-hidden/>}
