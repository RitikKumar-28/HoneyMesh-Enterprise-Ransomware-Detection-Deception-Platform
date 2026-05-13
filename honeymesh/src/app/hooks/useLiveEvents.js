'use client';
import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * useLiveEvents — subscribes to /api/events SSE stream.
 *
 * Returns:
 *   liveEvents   — array of all received events (newest first)
 *   isConnected  — SSE connection status
 *   isRunning    — demo is currently playing
 *   clearEvents  — wipe the list locally
 *   startDemo    — start the incident replay
 *   stopDemo     — stop mid-run
 *   resetDemo    — stop + clear all events
 */
export function useLiveEvents() {
  const [liveEvents, setLiveEvents] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const esRef = useRef(null);

  useEffect(() => {
    const es = new EventSource('/api/events');
    esRef.current = es;

    es.onopen = () => setIsConnected(true);

    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);

        if (data.type === 'hydrate') {
          setLiveEvents(data.events.slice().reverse());
          return;
        }

        if (data.type === 'demo_reset') {
          setLiveEvents([]);
          setIsRunning(false);
          return;
        }

        if (data.type === 'demo_stopped') {
          setIsRunning(false);
          setLiveEvents(prev => [data, ...prev].slice(0, 50));
          return;
        }

        // Mark running when incident events arrive
        if (data.type === 'incident') {
          setIsRunning(true);
          // If the last step arrives, mark as done
          if (data.stage === 'Stage 4 — Contained') {
            setTimeout(() => setIsRunning(false), 500);
          }
        }

        setLiveEvents(prev => [data, ...prev].slice(0, 50));
      } catch {
        // ignore parse errors
      }
    };

    es.onerror = () => setIsConnected(false);

    return () => {
      es.close();
      setIsConnected(false);
    };
  }, []);

  const clearEvents = useCallback(() => setLiveEvents([]), []);

  const startDemo = useCallback(async () => {
    setIsRunning(true);
    await fetch('/api/demo', { method: 'POST' });
  }, []);

  const stopDemo = useCallback(async () => {
    setIsRunning(false);
    await fetch('/api/demo?stop', { method: 'POST' });
  }, []);

  const resetDemo = useCallback(async () => {
    setIsRunning(false);
    setLiveEvents([]);
    await fetch('/api/demo?reset', { method: 'POST' });
  }, []);

  return { liveEvents, isConnected, isRunning, clearEvents, startDemo, stopDemo, resetDemo };
}
