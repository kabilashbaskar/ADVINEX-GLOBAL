"use server";
import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";
import { z } from "zod";
const text=z.string().trim().min(2).max(150);
const schema=z.object({name:text,email:z.email().max(200),phone:z.string().trim().min(6).max(30),company:text,country:text,service:text,message:z.string().trim().min(10).max(3000)});
// Global per-instance limit; use Redis for multi-instance production.
let hits:number[]=[];
export type Result={ok:boolean;text:string}|null;
export async function send(_:Result,form:FormData):Promise<Result>{
 const fail=(text:string)=>({ok:false,text});
 if(form.get("website"))return fail("Unable to send this enquiry.");
 const r=schema.safeParse(Object.fromEntries(form));
 if(!r.success)return fail(`Check these fields: ${r.error.issues.map(i=>i.path[0]).join(", ")}.`);
 const now=Date.now();hits=hits.filter(t=>now-t<60000);
 if(hits.length>=20)return fail("Too many requests. Try again in a minute.");
 hits.push(now);
 const d=r.data,{SMTP_USER:user,SMTP_PASS:pass,MAIL_TO,DATABASE_URL}=process.env;
 let mailed=false,saved=false;
 if(user&&pass)try{
  await nodemailer.createTransport({service:"gmail",auth:{user,pass}}).sendMail({from:`"ADVINEX Website" <${user}>`,to:MAIL_TO||"merlin@aoglobecareer.com",replyTo:d.email,subject:`New enquiry: ${d.service} (${d.company})`,text:Object.entries(d).map(([k,v])=>`${k}: ${v}`).join("\n")});
  mailed=true}catch(e){console.error("Mail failed:",e)}
 else console.error("SMTP_USER / SMTP_PASS missing in .env");
 if(DATABASE_URL)try{await new PrismaClient().$transaction(async db=>{await db.contactEnquiry.create({data:d})});saved=true}catch(e){console.error("Database save failed:",e)}
 return mailed||saved?{ok:true,text:"Enquiry received. Thank you."}:fail("Your enquiry was not sent. Please try again later.");
}
