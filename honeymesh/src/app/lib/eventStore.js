/**
 * Global in-memory event store + SSE broadcaster.
 * Shared between /api/events (stream) and /api/canary-hit (ingest).
 *
 * In production you'd replace this with Redis pub/sub or a DB.
 */

// All connected SSE clients
const clients = new Set();

// Circular buffer — last 50 events
const MAX_EVENTS = 50;
const recentEvents = [];

/**
 * Add a new event and broadcast to all connected clients.
 * @param {object} event
 */
export function pushEvent(event) {
  const stamped = {
    ...event,
    id: Date.now() + Math.random().toString(36).slice(2),
    timestamp: new Date().toISOString(),
    time: new Date().toLocaleTimeString('en-US', { hour12: false }),
  };

  recentEvents.push(stamped);
  if (recentEvents.length > MAX_EVENTS) recentEvents.shift();

  const payload = `data: ${JSON.stringify(stamped)}\n\n`;
  for (const client of clients) {
    try { client.write(payload); } catch { clients.delete(client); }
  }

  return stamped;
}

/** Register a new SSE client writer. Returns unsubscribe fn. */
export function subscribe(writer) {
  clients.add(writer);
  return () => clients.delete(writer);
}

/** Get recent events (for initial hydration on connect). */
export function getRecentEvents() {
  return [...recentEvents];
}

/** How many clients are connected right now. */
export function clientCount() {
  return clients.size;
}
