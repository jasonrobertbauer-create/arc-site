// Checklist reminders: stored in KV at signup, sent by a daily cron through Resend.
// KV layout:
//   e:<id>        -> {name, email, dates:{2w,1m,3m}, sent:{}, tok, created}
//   d:<date>:<stage>:<id> -> "" (index; deleted once sent)
//   ip:<ip>       -> count (rate limit, 1h TTL)
// Sending is skipped until the RESEND_API_KEY secret exists, so signups queue safely.

const FROM = "Steward at ARC <steward@arccontinuity.com>";
const REPLY_TO = "stewardatarc@gmail.com";
const SITE = "https://arccontinuity.com";
const STAGES = ["2w", "1m", "3m"];
const FIELD = { "2w": "arc_remind_2w", "1m": "arc_remind_1m", "3m": "arc_remind_3m" };

const EMAILS = {
  "2w": {
    subject: "The next few things, when you're ready",
    body: `Hi {name},

It's been about two weeks. Nothing below has to happen today. These are the steps most families reach around now. Skip any you've already done.

- Order 10 to 12 certified death certificates. Banks, insurers, the DMV and title companies each keep one.
- Find the will or trust and call an estate attorney. You'll learn who the executor is and whether probate is needed.
- Photograph every room exactly as it is, before anything moves. Wide shots of each wall, with closets and drawers open. This becomes your master record.
- Tell the homeowner's insurer the home may be empty. A vacant house can lose its coverage, so ask about a vacancy endorsement.
- Notify the employer, pension and benefits offices about final pay, life insurance through work and survivor benefits.
- Forward the mail to the executor. Bills and statements show accounts nobody knew about.

The full checklist is at arccontinuity.com/need, and the printable workbook is here: arccontinuity.com/arc-kit.pdf

Take care of yourself too.

Steward
ARC Continuity`,
  },
  "1m": {
    subject: "Before anything is divided",
    body: `Hi {name},

A month in, the paperwork usually starts moving. This is also the moment to protect the things in the house, before anyone starts dividing them.

- The executor gets legal authority from the court (letters testamentary or administration), or a certification of trust.
- Open an estate bank account and get an EIN, so estate money stays separate. The IRS issues EINs online.
- Catalog every physical object: tag it, photograph it, describe it. Record first, decide later. The guide is at arccontinuity.com/catalog, and the workbook has printable tags and record sheets.
- Get date-of-death values for art, jewelry, collections and anything likely worth more than a few thousand dollars. Find a credentialed appraiser at arccontinuity.com/appraisers.

If something is damaged or fragile, don't clean or glue it. arccontinuity.com/conservators explains what to do until a conservator sees it.

Steward
ARC Continuity`,
  },
  "3m": {
    subject: "Dividing things fairly",
    body: `Hi {name},

Around three months, many families turn to the hardest part: who keeps what. A few things make it fairer and kinder.

- Share the full catalog with every heir: the same list, photos and values, at the same time.
- Honor named gifts first. Anything the will, trust or a letter assigns to a specific person comes off the table.
- Let each heir say what matters and why. Stories change minds.
- Divide the rest by a written method, such as points, rotating picks or value balancing. The family table at arccontinuity.com/table gives each heir 100 points, awards each object to the strongest wish and evens out every share in money.
- Get a signed receipt for every handoff: who took what, on what date.

Also check that the remaining 90-day steps are done: notify banks and freeze credit, and claim life insurance and retirement accounts, which pass outside the will.

If you'd like help with any of it, just reply. A person reads every message.

Steward
ARC Continuity`,
  },
};

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json", "cache-control": "no-store" } });
const ymd = d => d.toISOString().slice(0, 10);
const isDate = s => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + "T12:00:00Z"));
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function idFor(email) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(email.trim().toLowerCase()));
  return [...new Uint8Array(h)].slice(0, 16).map(b => b.toString(16).padStart(2, "0")).join("");
}
function token() {
  return [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function saveReminder(r, env) {
  if (!env.REMIND) return json({ ok: false, error: "unavailable" }, 503);
  let b; try { b = await r.json(); } catch { return json({ ok: false }, 400); }
  const name = String(b.name || "").trim().slice(0, 80);
  const email = String(b.email || "").trim().slice(0, 200);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || b.website) return json({ ok: false }, 400);
  const today = new Date(); const lo = ymd(today); const hi = ymd(new Date(today.getTime() + 130 * 864e5));
  const dates = {};
  for (const s of STAGES) { const v = b[FIELD[s]]; if (isDate(v) && v >= lo && v <= hi) dates[s] = v; }
  if (!Object.keys(dates).length) return json({ ok: false }, 400);
  const ip = r.headers.get("cf-connecting-ip") || "x";
  const n = +(await env.REMIND.get("ip:" + ip) || 0);
  if (n >= 5) return json({ ok: false }, 429);
  await env.REMIND.put("ip:" + ip, String(n + 1), { expirationTtl: 3600 });
  const id = await idFor(email);
  const old = await env.REMIND.get("e:" + id, "json");
  if (old) for (const s of STAGES) if (old.dates[s] && !old.sent[s]) await env.REMIND.delete(`d:${old.dates[s]}:${s}:${id}`);
  const rec = { name, email, dates, sent: {}, tok: old?.tok || token(), created: new Date().toISOString() };
  await env.REMIND.put("e:" + id, JSON.stringify(rec));
  for (const s in dates) await env.REMIND.put(`d:${dates[s]}:${s}:${id}`, "");
  return json({ ok: true });
}

export async function unsubscribe(u, env) {
  const id = u.searchParams.get("id") || "", t = u.searchParams.get("t") || "";
  const page = msg => new Response(`<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ARC reminders</title><body style="font:17px/1.6 Georgia,serif;background:#f5f1e8;color:#1f1b16;max-width:520px;margin:12vh auto;padding:0 24px"><p style="letter-spacing:.3em;color:#7a5c2c">ARC</p><p>${msg}</p><p><a href="${SITE}/" style="color:#7a5c2c">Back to the ARC Continuity Kit</a></p></body></html>`, { headers: { "content-type": "text/html;charset=UTF-8", "cache-control": "no-store" } });
  if (!env.REMIND || !/^[0-9a-f]{32}$/.test(id)) return page("That link isn't valid.");
  const rec = await env.REMIND.get("e:" + id, "json");
  if (!rec) return page("You won't receive any more checklist reminders.");
  if (rec.tok !== t) return page("That link isn't valid.");
  for (const s of STAGES) if (rec.dates[s]) await env.REMIND.delete(`d:${rec.dates[s]}:${s}:${id}`);
  await env.REMIND.delete("e:" + id);
  return page("Done. You won't receive any more checklist reminders. Everything on the site stays free to use.");
}

function render(stage, rec, unsub) {
  const e = EMAILS[stage];
  const first = rec.name.split(/\s+/)[0];
  const text = e.body.replace("{name}", first) + `\n\n--\nYou asked arccontinuity.com for checklist reminders.\nStop these emails: ${unsub}`;
  const linkify = s => esc(s).replace(/\barccontinuity\.com(\/[a-z0-9\-.]*)?/g, m => `<a href="https://${m}" style="color:#7a5c2c">${m}</a>`);
  const paras = e.body.replace("{name}", first).split("\n\n").map(p => {
    const lines = p.split("\n");
    if (lines.every(l => l.startsWith("- "))) return `<ul style="padding-left:20px;margin:0 0 16px">${lines.map(l => `<li style="margin:0 0 8px">${linkify(l.slice(2))}</li>`).join("")}</ul>`;
    return `<p style="margin:0 0 16px">${lines.map(linkify).join("<br>")}</p>`;
  }).join("");
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f5f1e8"><div style="max-width:560px;margin:0 auto;padding:28px 22px;font:16px/1.6 Georgia,'Times New Roman',serif;color:#1f1b16"><p style="letter-spacing:.3em;color:#7a5c2c;margin:0 0 20px">ARC</p>${paras}<hr style="border:0;border-top:1px solid #d8d0c2;margin:26px 0 12px"><p style="font:12px/1.5 Arial,sans-serif;color:#8a8175;margin:0">You asked arccontinuity.com for checklist reminders. <a href="${esc(unsub)}" style="color:#8a8175">Stop these emails</a>.</p></div></body></html>`;
  return { subject: e.subject, text, html };
}

export async function sendDue(env) {
  if (!env.REMIND || !env.RESEND_API_KEY) return { skipped: true };
  const today = ymd(new Date());
  const list = await env.REMIND.list({ prefix: "d:", limit: 200 });
  let sent = 0, failed = 0;
  for (const k of list.keys) {
    const [, date, stage, id] = k.name.split(":");
    if (date > today) break; // keys are sorted by date
    if (sent + failed >= 40) break;
    const rec = await env.REMIND.get("e:" + id, "json");
    if (!rec || rec.sent[stage]) { await env.REMIND.delete(k.name); continue; }
    const unsub = `${SITE}/unsubscribe?id=${id}&t=${rec.tok}`;
    const m = render(stage, rec, unsub);
    const resp = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [rec.email], reply_to: REPLY_TO, subject: m.subject, text: m.text, html: m.html,
        headers: { "List-Unsubscribe": `<${unsub}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } }),
    });
    if (resp.ok) {
      rec.sent[stage] = today; sent++;
      await env.REMIND.put("e:" + id, JSON.stringify(rec));
      await env.REMIND.delete(k.name);
    } else { failed++; console.log("resend failed", resp.status, await resp.text()); }
  }
  console.log("reminders", { today, sent, failed });
  return { sent, failed };
}

export { render as _render };
