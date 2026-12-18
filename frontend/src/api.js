// Backend URL comes from VITE_API_URL. If it is empty or the server is asleep,
// the site still works: it uses the bundled content and a mailto fallback.
export const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

// for formspree form
export const FORM_URL = import.meta.env.VITE_FORMSPREE_URL || "";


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
  // for formsPree
  if (FORM_URL) {
    const { website, ...fields } = body;
    if (website) return; // hidden spam field was filled, so skip silently // form's website filled is'nt visible to humans, if it filled means bot there. 
    await timed(FORM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    }, 15000);
    return;
  }
  // formsPree Part done. 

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
