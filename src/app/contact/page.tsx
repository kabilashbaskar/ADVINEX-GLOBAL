"use client";
import { startTransition, useActionState, useState } from "react";
import { send } from "./actions";
import { services } from "@/lib/services";
import { team } from "@/lib/photos";
// Add your real details here; empty ones stay hidden.
const info={Email:"merlin@aoglobecareer.com",Phone:"",Office:""};
const fields=[["name","Full name","text","name"],["email","Business email","email","email"],["phone","Phone number","tel","tel"],["company","Company name","text","organization"],["country","Country","text","country-name"]];
const faq=[["What happens after I send this?","Your enquiry reaches our team, and we reply to the email address you enter."],["Which service should I choose?","Pick the closest one. We can work out the right fit together."]];
function Form({again}:{again:()=>void}){
 const [res,action,busy]=useActionState(send,null);
 const [len,setLen]=useState(0);
 if(res?.ok)return <div className="panelbox done" role="status"><div className="tick">✓</div><h2>Message sent</h2><p>{res.text}</p><button className="btn" onClick={again}>Send another enquiry</button></div>;
 return <form className="panelbox" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);startTransition(()=>action(d))}}>
  <fieldset><legend>What do you need help with?</legend>{services.map(s=><label className="pick" key={s.slug}><input type="radio" name="service" value={s.name} required/><span>{s.name}</span></label>)}</fieldset>
  <div className="two">{fields.map(([n,l,t,a])=><label key={n}>{l}<input name={n} type={t} autoComplete={a} required minLength={n==="phone"?6:2}/></label>)}</div>
  <label>Message<textarea name="message" rows={5} required minLength={10} maxLength={3000} onChange={e=>setLen(e.target.value.length)}/><small>{len}/3000</small></label>
  <input name="website" className="!hidden" tabIndex={-1} autoComplete="off"/>
  <button className="btn" disabled={busy}>{busy?"Sending…":"Send enquiry"}</button>
  {res&&<p className="err" role="alert">{res.text}</p>}</form>}
export default function Contact(){
 const [n,setN]=useState(0);
 return <div className="wrap page"><div className="contact">
  <aside style={{backgroundImage:`linear-gradient(160deg,#0a1230f2,#3b2491d9),url(${team})`}}>
   <h1>Let’s talk</h1><p>Tell us about your hiring, technology or consulting needs.</p>
   {Object.entries(info).filter(([,v])=>v).map(([k,v])=><p key={k}><strong>{k}</strong><br/>{v}</p>)}
   <ol className="steps"><li>Understand your needs.</li><li>Agree scope and success measures.</li><li>Deliver and review together.</li></ol></aside>
  <Form key={n} again={()=>setN(n+1)}/></div>
  <section className="faq"><h2>Common questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section></div>}
