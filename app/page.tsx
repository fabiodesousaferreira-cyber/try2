import Link from 'next/link'
export default function Page(){
  return (<main className="container">
    <h1 className="text-3xl font-bold my-4">ICAM 2025</h1>
    <p>International Conference on Advanced Materials • Dec 15–19, 2025 • Da Nang, Vietnam</p>
    <div className="my-4 flex gap-3">
      <Link className="btn" href="/registration">Register</Link>
      <Link className="btn" href="/submissions">Submit Abstract</Link>
      <a className="btn" href="/ICAM2025_Brochure.pdf" download>Brochure</a>
    </div>
  </main>)
}
