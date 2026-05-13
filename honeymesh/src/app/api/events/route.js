/**
 * GET /api/events
 * Server-Sent Events stream — pushes live alerts to the dashboard.
 */
import { subscribe, getRecentEvents } from '../../lib/eventStore';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      // Send all recent events immediately on connect (hydration)
      const recent = getRecentEvents();
      if (recent.length > 0) {
        const hydration = `data: ${JSON.stringify({ type: 'hydrate', events: recent })}\n\n`;
        controller.enqueue(encoder.encode(hydration));
      }

      // Send a heartbeat comment every 15s to keep connection alive
      const heartbeat = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(': heartbeat\n\n'));
        } catch {
          clearInterval(heartbeat);
        }
      }, 15000);

      // Writer object the store will call
      const writer = {
        write(payload) {
          controller.enqueue(encoder.encode(payload));
        },
      };

      const unsubscribe = subscribe(writer);

      // Cleanup when client disconnects
      return () => {
        clearInterval(heartbeat);
        unsubscribe();
      };
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  });
}
