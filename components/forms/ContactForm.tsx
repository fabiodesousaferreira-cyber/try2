'use client'
import { useState } from 'react'
export default function ContactForm(){
  const [msg,setMsg]=useState<string|null>(null)
  const submit=async(e:React.FormEvent)=>{e.preventDefault();const f=e.target as HTMLFormElement;const data=Object.fromEntries(new FormData(f).entries());const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json();setMsg(j.ok?'Thanks! We will get back to you shortly.':'Something went wrong.');f.reset()}
  return (<form className="card space-y-3" onSubmit={submit}>
    <div className="form-row"><div><label>Name</label><input name="name" required/></div><div><label>Email</label><input type="email" name="email" required/></div></div>
    <div><label>Message</label><textarea name="message" rows={5} required/></div>
    <button className="btn" type="submit">Send Message</button>{msg && <div className="alert alert-ok">{msg}</div>}
  </form>)
}
