import { useEffect, useState } from 'react';

// Counts one visit per browser session, then shows the running total.
// Renders nothing until /api/views answers (it is not available under `npm run dev`).
export default function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let counted = false;
    try { counted = sessionStorage.getItem('visit-counted') === '1'; } catch { /* storage blocked */ }
    fetch('/api/views', { method: counted ? 'GET' : 'POST' })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { views: number }) => {
        setViews(d.views);
        try { sessionStorage.setItem('visit-counted', '1'); } catch { /* ignore */ }
      })
      .catch(() => {});
  }, []);

  if (views === null) return null;
  return <span>{views.toLocaleString()} visits</span>;
}
