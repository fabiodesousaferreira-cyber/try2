import './globals.css'
export const metadata = { title: 'ICAM 2025 – International Conference on Advanced Materials', description:'Dec 15–19, 2025 • Da Nang, Vietnam' }
export default function RootLayout({children}:{children:React.ReactNode}){
  return (<html lang="en"><body>{children}</body></html>)
}
