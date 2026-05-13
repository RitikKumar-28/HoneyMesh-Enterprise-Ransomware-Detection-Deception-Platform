/**
 * POST /api/canary-hit
 * Receives webhook callbacks from real canary tokens (canarytokens.org)
 * or from your own canary file server.
 *
 * Expected body (canarytokens.org format):
 * {
 *   "token": "abc123",
 *   "memo": "exec_salary_list_2024.pdf",
 *   "src_ip": "192.168.10.88",
 *   "useragent": "...",
 *   "time": "..."
 * }
 */
import { pushEvent } from '../../lib/eventStore';

export async function POST(request) {
  try {
    const body = await request.json();

    // Map canarytokens.org payload → HoneyMesh alert format
    const event = pushEvent({
      type: 'canary_hit',
      severity: 'medium',
      title: `Canary File Accessed — ${body.memo || body.token || 'Unknown file'}`,
      host: body.src_ip || body.geo_info?.ip || 'Unknown',
      user: body.useragent ? body.useragent.slice(0, 40) : 'Unknown',
      stage: 'Stage 1 — Recon',
      family: 'Unknown',
      details: `Canary token triggered. Source IP: ${body.src_ip || 'unknown'}. Memo: ${body.memo || body.token}`,
      source: 'canarytoken',
      raw: body,
    });

    console.log('[HoneyMesh] Canary hit received:', event.title);
    return Response.json({ ok: true, event });
  } catch (err) {
    console.error('[HoneyMesh] canary-hit error:', err);
    return Response.json({ ok: false, error: err.message }, { status: 400 });
  }
}
