export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}))
  console.log("[NEWSLETTER]", data)
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } })
}
