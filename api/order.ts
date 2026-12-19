// CONTRACT — owner: shop agent. Vercel serverless function: POST /api/order
import { handleOrder } from './_lib/handleOrder.ts'

export async function POST(request: Request): Promise<Response> {
  let payload: unknown = null
  try { payload = await request.json() } catch { /* invalid json handled by handleOrder */ }
  const { status, body } = await handleOrder(payload, process.env)
  return Response.json(body, { status })
}
