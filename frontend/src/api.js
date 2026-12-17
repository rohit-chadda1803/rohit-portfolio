// Backend URL comes from VITE_API_URL. If it is empty or the server is asleep,
// the site still works: it uses the bundled content and a mailto fallback.
export const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

async function timed(url, opts = {}, ms = 6000) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  try {
    const r = await fetch(url, { ...opts, signal: c.signal });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r;
  } finally {
    clearTimeout(t);
  }
}

export async function fetchContent() {
  if (!API) throw new Error("No API configured");
  return (await timed(`${API}/api/content/`)).json();
}

export async function sendContact(body) {
  if (!API) throw new Error("No API configured");
  // Free hosts can take about a minute to wake up, so wait longer here.
  await timed(`${API}/api/contact/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }, 70000);
}

export function countResume() {
  if (!API) return;
  fetch(`${API}/api/resume-download/`, { method: "POST", keepalive: true }).catch(() => {});
}
