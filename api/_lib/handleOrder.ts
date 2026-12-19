// CONTRACT — owner: shop agent. Pure order logic shared by the Vercel function (api/order.ts)
// and the Vite dev middleware (vite.config.ts). Never import from src/.
// Reads TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID from env only. Without them → success in demo mode.
export interface OrderResult { status: number; body: Record<string, unknown> }

export async function handleOrder(payload: unknown, env: Record<string, string | undefined>): Promise<OrderResult> {
  void payload; void env
  return { status: 200, body: { ok: true, demo: true, orderId: 'OB-000000' } }
}
