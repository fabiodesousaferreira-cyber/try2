'use client'
import { useState } from 'react'
export default function RegistrationForm(){
  const [msg,setMsg]=useState<string|null>(null)
  const submit=async(e:React.FormEvent)=>{e.preventDefault();const f=e.target as HTMLFormElement;const data=Object.fromEntries(new FormData(f).entries());const r=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json();setMsg(j.ok?'Thank you! We received your registration.':'Something went wrong.');f.reset()}
  return (<form className="card space-y-3" onSubmit={submit}>
    <div className="form-row"><div><label>First Name</label><input name="firstName" required/></div><div><label>Last Name</label><input name="lastName" required/></div></div>
    <div className="form-row"><div><label>Email</label><input type="email" name="email" required/></div><div><label>Affiliation</label><input name="affiliation" required/></div></div>
    <div className="form-row"><div><label>Country</label><input name="country"/></div><div><label>Category</label><select name="category"><option>Academic</option><option>Student</option><option>Industry</option></select></div></div>
    <div><label>Notes</label><textarea name="notes" rows={3}/></div>
    <button className="btn" type="submit">Submit Registration</button>{msg && <div className="alert alert-ok">{msg}</div>}
  </form>)
}
