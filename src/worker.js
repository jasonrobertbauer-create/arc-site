// ARC Continuity Kit worker. Built 2026-12-03.
const META = {
"/": [
"ARC Continuity Kit: what to do with a loved one's belongings",
"A free, calm kit for a loved one's belongings: a checklist for the hard weeks, how to catalog a home, appraisers near you, and a fair way to divide things."
],
"/need": [
"What to do when someone dies: a checklist for the first 48 hours, 2 weeks and 90 days | ARC",
"What to do when someone dies, step by step: the first 48 hours, the first two weeks, the first 90 days and distribution. Free printable checklist."
],
"/catalog": [
"How to catalog a home's belongings for an estate | ARC",
"How to catalog a home's contents for an estate: what to tag, photograph and record for every object, so the whole family works from one list."
],
"/appraisers": [
"Find a personal property appraiser near you | ARC",
"Find a credentialed personal property appraiser near you (ASA, AAA, ISA) and the questions to ask before you hire one. Free."
],
"/conservators": [
"Find a conservator to repair a family heirloom | ARC",
"Find a professional conservator to repair or stabilize a damaged heirloom: paintings, glass, furniture, textiles, photographs, paper. What to ask before you hire. Free."
],
"/scales": [
"Sentimental value vs. money: deciding what to keep | ARC",
"Weigh each object twice, for money and for memory, and see what to keep, sell, give or talk through. A free tool for families."
],
"/table": [
"How to divide personal belongings fairly among heirs | ARC",
"Divide personal belongings fairly among heirs: each heir gets 100 points, the strongest wish wins each object, and money evens out every share."
],
"/privacy": [
"Privacy | ARC Continuity Kit",
"How ARC handles your email and anything you enter in the kit."
]
};
const SITEMAP = "<?xml version='1.0' encoding='UTF-8'?><urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'><url><loc>https://arccontinuity.com/</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://arccontinuity.com/need</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://arccontinuity.com/catalog</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://arccontinuity.com/appraisers</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://arccontinuity.com/conservators</loc><lastmod>2026-12-04</lastmod></url><url><loc>https://arccontinuity.com/scales</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://arccontinuity.com/table</loc><lastmod>2026-12-03</lastmod></url></urlset>";
const ROBOTS = "User-agent: *\nAllow: /\nSitemap: https://arccontinuity.com/sitemap.xml\n";
const FAVICON = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#7a5c2c'/><path d='M20 14h20l8 10v26a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4z' fill='#f5f1e8'/><circle cx='32' cy='22' r='3.5' fill='#7a5c2c'/><text x='32' y='44' text-anchor='middle' font-family='Georgia,serif' font-size='14' font-weight='700' fill='#7a5c2c'>ARC</text></svg>";
const SEC = {"x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "permissions-policy": "camera=(), microphone=(), geolocation=()"};
const res = (b, t, cc = "public, max-age=300") => new Response(b, {headers: {"content-type": t, "cache-control": cc, ...SEC}});
const ea = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
import { saveReminder, unsubscribe, sendDue } from "./remind.js";
export default {
  async scheduled(ev, env, ctx) { ctx.waitUntil(sendDue(env)); },
  async fetch(r, env) {
    const u = new URL(r.url); let p = u.pathname;
    if (p === "/api/remind" && r.method === "POST") return saveReminder(r, env);
    if (p === "/unsubscribe") return unsubscribe(u, env);
    if (p.length > 1 && p.endsWith("/")) { while (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1); return Response.redirect(u.origin + p + u.search, 301); }
    if (p === "/index.html") return Response.redirect(u.origin + "/" + u.search, 301);
    if (p === "/robots.txt") return res(ROBOTS, "text/plain;charset=UTF-8", "public, max-age=86400");
    if (p === "/sitemap.xml") return res(SITEMAP, "application/xml;charset=UTF-8", "public, max-age=86400");
    if (p === "/favicon.svg" || p === "/favicon.ico") return res(FAVICON, "image/svg+xml", "public, max-age=604800");
    const m = META[p]; if (!m) return Response.redirect(u.origin + "/", 302);
    const html = PAGE.replaceAll("__TITLE__", ea(m[0])).replaceAll("__DESC__", ea(m[1])).replaceAll("__CANON__", "https://arccontinuity.com" + (p === "/" ? "/" : p));
    return res(html, "text/html;charset=UTF-8");
  }
};
const PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>__TITLE__</title>
<meta name="description" content="__DESC__">
<link rel="canonical" href="__CANON__">
<meta name="theme-color" content="#f5f1e8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f0e0c" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ARC Continuity Kit">
<meta property="og:title" content="__TITLE__">
<meta property="og:description" content="__DESC__">
<meta property="og:url" content="__CANON__">
<meta property="og:image" content="https://arccontinuity.com/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ARC Continuity Kit: a free guide to a loved one's belongings">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","name":"ARC · Asset Continuity","url":"https://arccontinuity.com/","email":"stewardatarc@gmail.com","logo":"https://arccontinuity.com/favicon.svg"},{"@type":"WebSite","name":"ARC Continuity Kit","url":"https://arccontinuity.com/","inLanguage":"en"},{"@type":"WebPage","name":"__TITLE__","description":"__DESC__","url":"__CANON__","isAccessibleForFree":true}]}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* VOICE: calm, formal, unhurried — a steady hand for families in a hard week.
   IDEA: a museum accession ledger; every object gets a tag, a number and a story.
   PICTURE: a hanging object tag on the home screen; the tools themselves elsewhere.
   COLOUR/TYPE: ARC house style — deep ground, ivory ink, gold accent; Cormorant + Inter.
   LAYOUT: sticky ledger nav, one column of working tools, tables that stack on phones. */
:root{color-scheme:light dark;
--bg:light-dark(#f5f1e8,#0f0e0c);--panel:light-dark(#fffdf8,#191714);--ink:light-dark(#1b1913,#ece5d6);
--mute:light-dark(#6b6455,#9d9483);--line:light-dark(#ddd4c2,#2e2a23);--gold:light-dark(#7a5c2c,#c9a96a);
--goldbg:light-dark(#f0e6d2,#2a2318);--sage:light-dark(#3f6a4c,#8fbf9c);--rose:light-dark(#8e4a3f,#d99a8c);--field:light-dark(#857c6a,#756c5e)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,system-ui,sans-serif;overflow-x:clip}
h1,h2,.h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;line-height:1.08;text-wrap:balance;margin:0 0 .4em}
h1{font-size:clamp(36px,6vw,52px)}h2{font-size:clamp(28px,4vw,38px)}.h3{font-size:22px}
p{margin:0 0 1em;max-width:68ch}a{color:var(--gold)}
.band{padding:clamp(28px,4vw,56px) max(5vw,16px)}.wrap{max-width:1080px;margin:0 auto}
nav{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
nav .wrap{display:flex;align-items:center;gap:18px;padding:10px max(5vw,16px)}
.mark{font-family:"Cormorant Garamond",serif;font-size:24px;letter-spacing:.12em;color:var(--gold);text-decoration:none;flex:none}
.scroll{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.scroll a{flex:none;padding:10px 12px;border-radius:8px;color:var(--mute);text-decoration:none;font-size:14px;white-space:nowrap}
.scroll a.on{color:var(--ink);background:var(--goldbg)}
section[data-v]{display:none}section[data-v].on{display:block}
.hero{max-width:680px}
.lede{font-size:18px;color:var(--mute)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:clamp(16px,3vw,28px);margin:0 0 18px}
.grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.tile{display:block;padding:18px;border:1px solid var(--line);border-radius:12px;background:var(--panel);text-decoration:none;color:var(--ink)}
.tile:hover,.tile:focus-visible{border-color:var(--gold)}.tile b{font-family:"Cormorant Garamond",serif;font-size:21px;display:block;font-weight:600}
.tile span{color:var(--mute);font-size:14px}
label{display:block;font-size:13px;color:var(--mute);margin:0 0 4px}
input,select,textarea{font:16px Inter,sans-serif;color:var(--ink);background:var(--bg);border:1px solid var(--field);border-radius:9px;padding:10px 12px;width:100%;min-height:44px}
textarea{min-height:70px;resize:vertical}
input:focus,select:focus,textarea:focus,button:focus-visible,a:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
button{font:500 15px Inter,sans-serif;min-height:44px;padding:0 18px;border-radius:9px;border:1px solid var(--gold);background:var(--gold);color:var(--bg);cursor:pointer}
button.ghost{background:transparent;color:var(--gold)}button.sm{min-height:36px;padding:0 12px;font-size:14px}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:end}.row>*{flex:1 1 160px}.row>button{flex:0 0 auto}
.phase{border-top:1px solid var(--line);padding:14px 0}
.phase>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.phase>summary::-webkit-details-marker{display:none}
.phase>summary .h3{margin:0}.count{color:var(--mute);font-size:14px;white-space:nowrap}
.chk{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;padding:10px 0;border-bottom:1px dashed var(--line);cursor:pointer}
.chk input{width:22px;height:22px;min-height:0;margin:2px 0 0;accent-color:var(--gold)}
.chk small{display:block;color:var(--mute);font-size:14px}.chk.done b{text-decoration:line-through;color:var(--mute)}
.bar{height:6px;border-radius:6px;background:var(--line);overflow:hidden;margin:6px 0 18px}.bar i{display:block;height:100%;background:var(--gold);transition:width .4s}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}
ul.lst{margin:0;padding-left:1.1em}ul.lst li{margin:0 0 .5em}
.note{font-size:14px;color:var(--mute);border-left:2px solid var(--gold);padding-left:12px;margin:14px 0}
table{width:100%;border-collapse:collapse;font-size:15px}th{text-align:left;font-weight:500;color:var(--mute);font-size:13px;padding:8px 6px;border-bottom:1px solid var(--line)}
td{padding:8px 6px;border-bottom:1px solid var(--line);vertical-align:middle}td.n,th.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
td input,td select{min-height:38px;padding:6px 8px}
.quad{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.q{border:1px solid var(--line);border-radius:12px;padding:14px;background:var(--panel)}
.q .h3{font-size:20px;margin:0}.q .k{font-size:13px;color:var(--mute)}.q ul{margin:.5em 0 0;padding-left:1.1em;font-size:14px}
.q.hh{border-color:var(--gold)}.pill{display:inline-block;font-size:12px;padding:2px 8px;border-radius:20px;background:var(--goldbg);color:var(--gold);white-space:nowrap}
.pos{color:var(--sage)}.neg{color:var(--rose)}
.feed{max-height:340px;overflow-y:auto;border:1px solid var(--line);border-radius:10px;padding:8px 12px;background:var(--bg)}
.msg{padding:8px 0;border-bottom:1px solid var(--line)}.msg:last-child{border:0}.msg .who{font-size:13px;color:var(--gold)}.msg .t{font-size:12px;color:var(--mute)}
.status{font-size:13px;color:var(--mute)}
.agree{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
footer{border-top:1px solid var(--line);color:var(--mute);font-size:13px}
@media(max-width:700px){.quad{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
@media(max-width:600px){table{font-size:13px}.stack thead{display:none}.stack tr{display:grid;padding-block:10px}.stack td{display:flow-root;border:0;padding:3px 0;padding-inline-start:8em;text-align:start}.stack td::before{content:attr(data-l);float:inline-start;width:7.5em;margin-inline-start:-8em;white-space:normal;color:var(--mute)}.stack td:empty{display:none}}
@media print{nav,footer,button,.bar,#lead{display:none!important}section[data-v]{display:none!important}section[data-v].on{display:block!important}body{background:#fff;color:#000}}
h1.vh{font-size:clamp(28px,4vw,40px)}
.pill.off{border-style:dashed;color:var(--mute);background:transparent}
.skip{position:absolute;left:12px;top:-60px;z-index:20;background:var(--ink);color:var(--bg);padding:10px 14px;border-radius:8px;text-decoration:none}.skip:focus{top:10px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
.cta{flex:none;margin-left:auto;padding:8px 14px;border-radius:9px;background:var(--gold);color:var(--bg);text-decoration:none;font-size:14px;font-weight:500;white-space:nowrap}
.share{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}.share a,.share button{font:500 14px Inter,sans-serif;min-height:40px;display:inline-flex;align-items:center;padding:0 14px;border-radius:9px;border:1px solid var(--gold);color:var(--gold);background:transparent;text-decoration:none;cursor:pointer}
.mini{margin-top:28px}.mini .h3{margin-bottom:.2em}
section[data-v] :is(h1,h2):focus{outline:none}
footer a{color:var(--mute)}footer .wrap{display:flex;flex-wrap:wrap;gap:6px 18px;color:var(--mute);font-size:14px}
@media(max-width:560px){.cta{display:none}}
.ph{margin:26px 0 8px}.ph img{display:block;width:100%;height:auto;aspect-ratio:16/7;object-fit:cover;border-radius:12px;border:1px solid var(--line);background:var(--panel)}
.ph.sm img{aspect-ratio:16/6}.ph figcaption{font-size:12px;color:var(--mute);margin-top:6px}.ph figcaption a{color:inherit}
@media(max-width:640px){.ph img,.ph.sm img{aspect-ratio:4/3}}
</style>
<script>new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true})</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<nav aria-label="Kit sections"><div class="wrap"><a class="mark" href="/" aria-label="ARC Continuity Kit, home">ARC</a>
<div class="scroll" id="nav">
<a href="/">Start</a><a href="/need">In times of need</a><a href="/catalog">Catalog</a><a href="/appraisers">Appraisers</a><a href="/conservators">Conservators</a><a href="/scales">Two scales</a><a href="/table">Family table</a>
</div><a class="cta" href="/#kit">Get the free kit</a></div></nav>

<main id="main" tabindex="-1">
<!-- START -->
<section data-v="start" class="band"><div class="wrap">
<div class="hero">
<div>
<h1>When someone is gone, their things remain. Here is what to do with them.</h1>
<p class="lede">The ARC Continuity Kit is free. A checklist for the hard weeks, a guide to cataloging a home, appraisers near you, a way to weigh money against memory, and a table where a family can decide together.</p>
<form id="lead" class="card" autocomplete="on" aria-labelledby="kitHead"><h2 id="kitHead" class="sr-only">Get the free kit by email</h2><span id="kit"></span>
<div class="row">
<div><label for="lName">Your name</label><input id="lName" name="name" autocomplete="given-name" required></div>
<div><label for="lEmail">Email</label><input id="lEmail" name="email" type="email" autocomplete="email" inputmode="email" required></div>
</div>
<div class="row" style="margin-top:10px">
<div><label for="lWhy">Where are you right now?</label>
<select id="lWhy"><option>Planning ahead for my own things</option><option>I recently lost someone</option><option>I'm the executor or trustee</option><option>I'm a beneficiary</option><option>I advise families professionally</option></select></div>
<button type="submit">Open the kit</button>
<label class="hp" aria-hidden="true">Leave empty<input name="website" id="lHp" tabindex="-1" autocomplete="off"></label>
</div>
<div id="lDateRow" hidden style="margin-top:10px"><label for="lDate">Date of the loss <span class="status">(optional)</span></label><input id="lDate" type="date" aria-describedby="lDateHint" style="max-width:220px"><p class="status" id="lDateHint" style="margin:6px 0 0">We'll email each part of the checklist when it's due: at two weeks, one month and three months.</p></div>
<p class="status" id="leadMsg" role="status" aria-live="polite" style="margin:10px 0 0">We send the printable workbook and a short series on caring for an estate. No selling your address, ever.</p>
</form>
<div class="card" id="shareBox" hidden><h2 class="h3">Know someone carrying this right now?</h2><p class="status" style="margin:0">The kit is free. Sending it to a sibling, a friend or an executor is often the most useful thing you can do this week.</p><div class="share" data-share></div></div>
</div>
</div>
<figure class="ph"><img src="https://images.unsplash.com/photo-1606750159182-3b3975faee66?auto=format&amp;fit=crop&amp;q=70&amp;w=1200" srcset="https://images.unsplash.com/photo-1606750159182-3b3975faee66?auto=format&amp;fit=crop&amp;q=70&amp;w=640 640w, https://images.unsplash.com/photo-1606750159182-3b3975faee66?auto=format&amp;fit=crop&amp;q=70&amp;w=1200 1200w, https://images.unsplash.com/photo-1606750159182-3b3975faee66?auto=format&amp;fit=crop&amp;q=70&amp;w=1800 1800w" sizes="(max-width:1000px) 100vw, 920px" alt="Weathered hands winding an old pocket watch, with more watches laid out on a workbench behind" loading="lazy" decoding="async" width="1200" height="525" style="object-position:50% 55%;filter:sepia(.35) contrast(.95)"><figcaption>Photo: <a href="https://unsplash.com/photos/grayscale-photo-of-person-holding-pocket-watch-kFuIdETXrdc?utm_source=arc&amp;utm_medium=referral" rel="noopener">Travis Essinger</a> on Unsplash</figcaption></figure>
<div class="grid3" style="margin-top:28px">
<a class="tile" href="/need"><b>In times of need</b><span>What to do in the first 48 hours, two weeks, 90 days, and at distribution.</span></a>
<a class="tile" href="/catalog"><b>Catalog your things</b><span>What to prepare, how to organize, exactly what to photograph and record.</span></a>
<a class="tile" href="/appraisers"><b>Find an appraiser</b><span>Credentialed appraisers near you, and what to ask before you hire one.</span></a>
<a class="tile" href="/conservators"><b>Find a conservator</b><span>Repair or steady a damaged heirloom, and what to do until a professional sees it.</span></a>
<a class="tile" href="/scales"><b>Two scales</b><span>Money and memory, weighed equally. Each object gets a plan.</span></a>
<a class="tile" href="/table"><b>Family table</b><span>Count heirs, split by value, vote with points, talk it through, sign off.</span></a>
</div>
</div></section>

<!-- NEED -->
<section data-v="need" class="band"><div class="wrap">
<h1 class="vh">In times of need</h1>
<p class="lede">Take it one phase at a time. Nothing here has to happen today except what's in the first phase.</p>
<figure class="ph sm"><img src="https://images.unsplash.com/photo-1534768654272-e97681c3a2c7?auto=format&amp;fit=crop&amp;q=70&amp;w=1200" srcset="https://images.unsplash.com/photo-1534768654272-e97681c3a2c7?auto=format&amp;fit=crop&amp;q=70&amp;w=640 640w, https://images.unsplash.com/photo-1534768654272-e97681c3a2c7?auto=format&amp;fit=crop&amp;q=70&amp;w=1200 1200w, https://images.unsplash.com/photo-1534768654272-e97681c3a2c7?auto=format&amp;fit=crop&amp;q=70&amp;w=1800 1800w" sizes="(max-width:1000px) 100vw, 920px" alt="An older woman's hand resting under a baby's small hand" loading="lazy" decoding="async" width="1200" height="525" style="object-position:50% 60%"><figcaption>Photo: <a href="https://unsplash.com/photos/an-older-woman-holding-a-babys-hand-y0OAmd_COUM?utm_source=arc&amp;utm_medium=referral" rel="noopener">Rod Long</a> on Unsplash</figcaption></figure>
<div class="count" id="needCount" aria-live="polite"></div><div class="bar"><i id="needBar" style="width:0"></i></div>
<div id="phases"></div>
<div class="row" style="margin-top:12px"><button id="printNeed" type="button">Print or save as PDF</button><button class="ghost" id="copyNeed" type="button">Copy checklist as text</button></div>
<p class="note">ARC is not a law firm. Probate, trust and tax rules vary by state and country; confirm each step with the estate's attorney or accountant.</p>
</div></section>

<!-- CATALOG -->
<section data-v="catalog" class="band"><div class="wrap">
<h1 class="vh">Catalog your physical things</h1>
<p class="lede">Document first, decide later. A good catalog prevents most family disputes, because everyone is looking at the same list.</p>
<figure class="ph"><img src="https://images.unsplash.com/photo-1453828423292-392a660a502f?auto=format&amp;fit=crop&amp;q=70&amp;w=1200" srcset="https://images.unsplash.com/photo-1453828423292-392a660a502f?auto=format&amp;fit=crop&amp;q=70&amp;w=640 640w, https://images.unsplash.com/photo-1453828423292-392a660a502f?auto=format&amp;fit=crop&amp;q=70&amp;w=1200 1200w, https://images.unsplash.com/photo-1453828423292-392a660a502f?auto=format&amp;fit=crop&amp;q=70&amp;w=1800 1800w" sizes="(max-width:1000px) 100vw, 920px" alt="Old black-and-white family photographs standing in a worn wooden box" loading="lazy" decoding="async" width="1200" height="525" style="object-position:68% 55%"><figcaption>Photo: <a href="https://unsplash.com/photos/old-photos-in-brown-wooden-chest-7sPg5OLfExc?utm_source=arc&amp;utm_medium=referral" rel="noopener">Roman Kraft</a> on Unsplash</figcaption></figure>
<div class="cols" id="catCols"></div>
<div class="card"><h2 class="h3">The record for every object</h2>
<p>Copy these fields into a notebook, a spreadsheet or ARC. One line per object.</p>
<table class="stack"><thead><tr><th>Field</th><th>What to write</th></tr></thead><tbody id="fields"></tbody></table></div>
</div></section>

<!-- APPRAISERS -->
<section data-v="appraisers" class="band"><div class="wrap">
<h1 class="vh">Find an appraiser near you</h1>
<p class="lede">Personal-property appraisers specialize. Pick the category, enter where the things are, and search the three main professional societies.</p>
<div class="card">
<div class="row">
<div><label for="apWhere">City, state or ZIP</label><input id="apWhere" placeholder="Ithaca, NY"></div>
<div><label for="apCat">What needs appraising</label><select id="apCat"></select></div>
<button type="button" id="apGo">Show appraisers</button>
</div>
<div id="apOut" aria-live="polite" style="margin-top:16px"></div>
</div>
<div class="cols">
<div class="card"><h2 class="h3">What kind of value do you need?</h2><ul class="lst" id="valTypes"></ul></div>
<div class="card"><h2 class="h3">Before you hire</h2><ul class="lst" id="hireQs"></ul></div>
</div>
</div></section>

<!-- CONSERVATORS -->
<section data-v="conservators" class="band"><div class="wrap">
<h1 class="vh">Find a conservator</h1>
<p class="lede">A conservator repairs and stabilizes damaged objects without erasing their history: a cracked vase, a flaking painting, a torn quilt, a faded photograph. Pick what needs care, enter where it is, and search the professional directories.</p>
<div class="card">
<div class="row">
<div><label for="cvWhere">City, state or ZIP</label><input id="cvWhere" placeholder="Ithaca, NY"></div>
<div><label for="cvCat">What needs care</label><select id="cvCat"></select></div>
<div><label for="cvCountry">Country</label><select id="cvCountry"><option value="us">United States</option><option value="uk">United Kingdom and Ireland</option></select></div>
<button type="button" id="cvGo">Show conservators</button>
</div>
<div id="cvOut" aria-live="polite" style="margin-top:16px"></div>
</div>
<div class="cols">
<div class="card"><h2 class="h3">Until a conservator sees it</h2><ul class="lst" id="cvFirst"></ul></div>
<div class="card"><h2 class="h3">Before you hire</h2><ul class="lst" id="cvQs"></ul></div>
</div>
<div class="card"><h2 class="h3">Conservator, restorer or appraiser?</h2><ul class="lst" id="cvWho"></ul></div>
</div></section>

<!-- SCALES -->
<section data-v="scales" class="band"><div class="wrap">
<h1 class="vh">Two scales: money and memory</h1>
<p class="lede">Every object is weighed twice and both weights count. Add what you have; each lands in one of four plans.</p>
<div class="card">
<div class="row">
<div style="flex:2 1 200px"><label for="sName">Object</label><input id="sName" placeholder="Grandmother's sewing box"></div>
<div><label for="sVal">Est. value ($)</label><input id="sVal" type="number" min="0" inputmode="decimal"></div>
<div><label for="sMem">Memory weight</label><select id="sMem"><option value="0">0 · nobody</option><option value="1">1 · faint</option><option value="2">2 · some</option><option value="3">3 · real</option><option value="4">4 · deep</option><option value="5">5 · irreplaceable</option></select></div>
<button type="button" id="sAdd">Weigh it</button>
</div>
<div class="row" style="margin-top:10px"><div style="flex:0 1 240px"><label for="sTh">"High value" starts at ($)</label><input id="sTh" type="number" min="0" value="1000"></div><p class="status" style="flex:1 1 260px;margin:0">Memory weight 3 or more counts as high. Ask: how many people would grieve losing it, and how much?</p></div>
</div>
<div class="quad" id="quad"></div>
</div></section>

<!-- TABLE -->
<section data-v="table" class="band"><div class="wrap">
<h1 class="vh">The family table</h1>
<p class="lede">List the heirs and the objects. Each heir spends 100 points on what they want most. ARC awards each object to its strongest wish, balances everyone to an equal share in money, and shows who agrees.</p>
<p class="status" id="tMode" aria-live="polite"></p>
<div class="row" style="margin-bottom:18px"><button type="button" id="newTable" style="flex:0 0 auto">Start a private family table</button><input id="shareLink" readonly hidden aria-label="Link to share with your family" style="flex:2 1 240px"><button class="ghost" type="button" id="copyLink" hidden>Copy link</button></div>
<div class="cols">
<div class="card"><h2 class="h3">Heirs</h2>
<div class="row"><div><label for="bName">Name</label><input id="bName"></div><button class="sm" id="bAdd" type="button">Add</button></div>
<ul class="lst" id="bList" style="margin-top:12px"></ul></div>
<div class="card"><h2 class="h3">Objects</h2>
<div class="row"><div style="flex:2 1 160px"><label for="iName">Object</label><input id="iName"></div><div><label for="iVal">Value ($)</label><input id="iVal" type="number" min="0"></div><button class="sm" id="iAdd" type="button">Add</button></div>
<p class="status" id="iTot" aria-live="polite" style="margin:10px 0 0"></p></div>
</div>
<div class="card"><h2 class="h3">Your 100 points</h2>
<div class="row"><div style="flex:0 1 260px"><label for="me">I am</label><select id="me"></select></div><p class="status" id="ptsLeft" aria-live="polite" style="margin:0"></p></div>
<div class="scroll" style="display:block;margin-top:12px"><table class="stack"><thead><tr><th>Object</th><th class="n">Value</th><th class="n">My points</th><th class="n">All points</th></tr></thead><tbody id="vote"></tbody></table></div>
</div>
<div class="card"><h2 class="h3">The division</h2>
<div class="row" style="margin-bottom:12px"><div style="flex:0 1 260px"><label for="method">Method</label><select id="method"><option value="points">By points (wishes first)</option><option value="even">Even by value (no votes)</option></select></div></div>
<table class="stack"><thead><tr><th>Heir</th><th>Receives</th><th class="n">Value</th><th class="n">Equal share</th><th class="n">Settle</th></tr></thead><tbody id="div"></tbody></table>
<p class="status" id="unclaimed" aria-live="polite" style="margin-top:10px"></p>
<div class="agree" id="agreeRow"></div>
<button type="button" id="agreeBtn">I agree with this division</button>
</div>
<div class="card"><h2 class="h3">Talk it through</h2>
<div class="feed" id="feed" role="log" aria-live="polite" aria-label="Family messages"></div>
<div class="row" style="margin-top:10px"><div style="flex:3 1 220px"><label for="mTxt">Message to the family</label><input id="mTxt" placeholder="I'd trade the clock for the quilt if Ana wants it"></div><button id="mSend" type="button">Send</button></div>
</div>
<p class="note">Settle shows money owed (−) or owed to you (+) so everyone ends at an equal share. Unclaimed objects are sold and the proceeds split evenly. Anyone with the table link can see and change it, so share it only with family. A family agreement is not a court order; the executor or trustee makes it official.</p>
</div></section>

<!-- PRIVACY -->
<section data-v="privacy" class="band"><div class="wrap">
<h1 class="vh">Privacy</h1>
<p>ARC keeps this short because it should be.</p>
<ul class="lst">
<li><b>Your email.</b> When you ask for the kit we keep your name, email and the answer to "where are you right now". We use them to send the kit and a short series about caring for an estate. We never sell or share your address. Every email has an unsubscribe link.</li>
<li><b>The tools.</b> The checklist and the two scales stay in your own browser. Nothing you type there is sent to us.</li>
<li><b>Family tables.</b> A private family table is stored so the people you invite can see it. Anyone with its link can view and change it, so share it only with family.</li>
<li><b>Questions or deletion.</b> Write to <a href="mailto:stewardatarc@gmail.com">stewardatarc@gmail.com</a> and we will delete what we hold about you.</li>
</ul>
</div></section>
</main>
<footer class="band"><div class="wrap"><span>ARC · Asset Continuity · Free to use and share. Not legal, tax or financial advice.</span><a href="/privacy">Privacy</a><a href="mailto:stewardatarc@gmail.com">Contact</a></div></footer>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
<script>
{
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>(n<0?'−':'')+'$'+Math.abs(Math.round(n)).toLocaleString('en-US');
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('arc.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('arc.'+k,JSON.stringify(v))}catch(e){}}};
const uid=()=>Math.random().toString(36).slice(2,9);

/* ---------- routing ---------- */
const views=['start','need','catalog','appraisers','conservators','scales','table','privacy'];
const TITLES={start:"ARC Continuity Kit: what to do with a loved one's belongings",need:'What to do when someone dies: a checklist for the first 48 hours, 2 weeks and 90 days | ARC',catalog:"How to catalog a home's belongings for an estate | ARC",appraisers:'Find a personal property appraiser near you | ARC',conservators:'Find a conservator to repair a family heirloom | ARC',scales:'Sentimental value vs. money: deciding what to keep | ARC',table:'How to divide personal belongings fairly among heirs | ARC',privacy:'Privacy | ARC Continuity Kit'};
const pathOf=v=>v==='start'?'/':'/'+v;
const viewOf=p=>{const v=p.replace(/^\\/+|\\/+$/g,'');return views.includes(v)?v:'start'};
{const h=location.hash.slice(1);if(views.includes(h))history.replaceState(null,'',pathOf(h)+location.search)}
function route(user){const v=viewOf(location.pathname);
document.querySelectorAll('section[data-v]').forEach(s=>s.classList.toggle('on',s.dataset.v===v));
document.querySelectorAll('#nav a').forEach(a=>{const on=a.getAttribute('href')===pathOf(v);a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
document.title=TITLES[v];
if(user){window.scrollTo(0,0);const h=document.querySelector(\`section[data-v="\${v}"] :is(h1,h2)\`);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
if(location.hash==='#kit'){const f=document.getElementById('lName');if(f)setTimeout(()=>{f.scrollIntoView({block:'center'});f.focus({preventScroll:true})},50)}}
function goView(v){history.pushState(null,'',pathOf(v));route(true)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="/"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;const u=new URL(a.href);const v=viewOf(u.pathname);if(u.pathname!==pathOf(v))return;e.preventDefault();history.pushState(null,'',u.pathname+u.hash);route(true)});
addEventListener('popstate',()=>route(true));addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(views.includes(h)){history.replaceState(null,'',pathOf(h)+location.search);route(true)}});route(false);
/* first-touch source, for knowing which channel brings people */
const SRC=(()=>{let s=LS.get('src',null);if(!s){const q=new URLSearchParams(location.search);s=[q.get('utm_source')||q.get('ref')||(document.referrer?new URL(document.referrer).hostname:'direct'),q.get('utm_campaign')||'',viewOf(location.pathname)].join('|');LS.set('src',s)}return s})();

/* ---------- content ---------- */
const PHASES=[
{t:'The first 48 hours',items:[
['Get the death legally pronounced','At home and unexpected: call 911. Under hospice: call the hospice nurse. In a hospital, staff handle it.'],
['Tell the closest people first','Before social media, before work. Ask one person to make the wider calls.'],
['Secure the home, car, pets and keys','Lock up, collect spare keys, arrange care for animals, stop deliveries of perishables.'],
['Look for written wishes','Funeral instructions, organ donation, a will, trust or letter of instruction. Read; don\\'t act on distribution yet.'],
['Do not let anything leave the house','Not even small keepsakes. Removing items before an executor is named causes most family conflicts.'],
['Choose a funeral home','Ask if there is a prepaid plan. The funeral home usually orders death certificates and notifies Social Security.']]},
{t:'The first two weeks',items:[
['Order 10–12 certified death certificates','Banks, insurers, the DMV and title companies each keep one.'],
['Find the will or trust and call an estate attorney','Learn who the executor or successor trustee is and whether probate is needed.'],
['Photograph every room exactly as it is','Before anything moves. Wide shots of each wall, open closets and drawers. This becomes the master record.'],
['Tell the homeowner\\'s insurer the home may be vacant','Vacancy can void coverage. Ask about a vacancy endorsement.'],
['Notify employer, pension and benefits','Ask about final pay, life insurance through work, and survivor benefits.'],
['Forward the mail to the executor','Bills and statements in the mail reveal accounts nobody knew about.']]},
{t:'The first 90 days',items:[
['Executor gets legal authority','Letters testamentary or administration from the court, or a certification of trust.'],
['Open an estate bank account and get an EIN','Keep estate money separate from personal money. The IRS issues EINs online.'],
['Catalog every physical object','Use the Catalog guide in this kit. Number, photograph and describe before deciding anything.'],
['Get date-of-death values','Appraise art, jewelry, collections and anything likely worth over a few thousand dollars. These values matter for taxes and fairness.'],
['Notify banks, credit bureaus and subscriptions','Freeze credit to prevent identity theft; cancel recurring charges.'],
['Claim life insurance and retirement accounts','These pass by beneficiary designation, outside the will.']]},
{t:'Distribution',items:[
['Share the full catalog with every heir','Same list, same photos, same values, at the same time.'],
['Honor named gifts first','Anything the will, trust or letter assigns to a specific person comes off the table.'],
['Let each heir say what matters and why','Stories change minds. Record them alongside each object.'],
['Divide the rest by a fair, written method','Points, rotating picks or value balancing. The Family table in this kit does all three.'],
['Equalize with cash, not resentment','When values differ, the difference is settled from the estate\\'s money or the sale of unclaimed items.'],
['Get a signed receipt for every handoff','Who took what, on what date. Then sell, donate (keep receipts) and file the final accounting.']]},
{t:'Before any of this: for yourself',items:[
['Write a letter of instruction','Where things are, who to call, and which objects should go to whom, and why.'],
['Name an executor or successor trustee and tell them','A person who knows they were chosen acts faster and with less doubt.'],
['Catalog your own things now','You are the only one who knows the stories. Record them while you can.'],
['Check every beneficiary designation','Retirement accounts and life insurance ignore your will.'],
['Talk to your family about sentimental objects','Ask what each person hopes for. Most disputes come from surprises.']]}];
let checks=LS.get('need',{});
function drawNeed(){let all=0,done=0;
$('#phases').innerHTML=PHASES.map((p,pi)=>{const d=p.items.filter((_,ii)=>checks[pi+'-'+ii]).length;all+=p.items.length;done+=d;
return \`<details class="phase" \${pi===0?'open':''}><summary><h2 class="h3">\${p.t}</h2><span class="count">\${d} of \${p.items.length}</span></summary>\${p.items.map((it,ii)=>{const k=pi+'-'+ii;return \`<label class="chk \${checks[k]?'done':''}"><input type="checkbox" data-k="\${k}" \${checks[k]?'checked':''}><span><b>\${it[0]}</b><small>\${it[1]}</small></span></label>\`}).join('')}</details>\`}).join('');
$('#needCount').textContent=done+' of '+all+' steps done';$('#needBar').style.width=(all?done/all*100:0)+'%'}
$('#phases').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;checks[k]=e.target.checked;LS.set('need',checks);
const open=[...document.querySelectorAll('#phases details')].map(d=>d.open);drawNeed();document.querySelectorAll('#phases details').forEach((d,i)=>d.open=open[i])});
drawNeed();
$('#copyNeed').addEventListener('click',async e=>{const txt='ARC · In times of need\\n\\n'+PHASES.map((p,pi)=>p.t.toUpperCase()+'\\n'+p.items.map((it,ii)=>(checks[pi+'-'+ii]?'[x] ':'[ ] ')+it[0]+' — '+it[1]).join('\\n')).join('\\n\\n');
try{await navigator.clipboard.writeText(txt);e.target.textContent='Copied'}catch(_){e.target.textContent='Copy blocked here'}setTimeout(()=>e.target.textContent='Copy checklist as text',2000)});

const CAT=[
{t:'1 · Prepare',l:['A phone camera with space for a few thousand photos','A plain backdrop: a white sheet; a black cloth for glass and silver','Tape measure, painter\\'s tape and a marker for numbered tags','Soft gloves for silver, glass, photographs and paper','One numbering scheme: ROOM-### (KITCHEN-014)','A single list everyone can see, here or in a spreadsheet']},
{t:'2 · Organize',l:['Go room by room, wall by wall, clockwise','Tag objects where they sit before moving anything','Don\\'t sort into keep and sell yet: record first, decide later','Group sets as one entry (a china service, a tool chest)','Open every drawer, box, safe and storage unit','Keep paperwork with its object: receipts, certificates, letters']},
{t:'3 · Photograph',l:['Overall front, with the tag visible','Back and underside','Maker\\'s marks, signatures, hallmarks, labels, serial numbers','Damage, repairs and wear, close up','Scale: next to the tape measure','In place in the room, then any documents that go with it','Daylight from a window; no flash on glass, metal or framed art']},
{t:'4 · Appraise',l:['Jewelry, watches, fine art, rugs, silver, collections','Furniture or objects by known makers or with labels','Anything someone believes is valuable, to settle it with facts','Firearms, vehicles and instruments, which have their own specialists','Use an independent, credentialed appraiser, never a buyer','Get the value type you need: fair market for estates, replacement for insurance']}];
$('#catCols').innerHTML=CAT.map(c=>\`<div class="card"><h2 class="h3">\${c.t}</h2><ul class="lst">\${c.l.map(x=>\`<li>\${x}</li>\`).join('')}</ul></div>\`).join('');
const FIELDS=[['Number','ROOM-### from the tag'],['Name','Plain words: "Walnut drop-leaf table"'],['Maker / origin','Signature, brand, country, workshop'],['Date or era','Known year, or decade if estimated'],['Materials','Walnut, sterling, blown glass, wool'],['Size','H × W × D, in inches or cm'],['Condition','Excellent / good / fair / damaged, and where'],['Provenance','Where it came from, when, from whom; documents'],['Story','Why it matters, who used it, a memory'],['Who has asked','Names of anyone hoping for it'],['Estimated value','And its source: appraisal, comparable sale, guess'],['Photos','File names or links']];
$('#fields').innerHTML=FIELDS.map(f=>\`<tr><td><b>\${f[0]}</b></td><td>\${f[1]}</td></tr>\`).join('');

/* ---------- appraisers ---------- */
const APCAT=['Fine art and prints','Jewelry and watches','Furniture and decorative arts','Glass, ceramics and craft','Silver and metals','Rugs and textiles','Books, maps and documents','Collectibles and memorabilia','Entire household contents','Firearms','Musical instruments'];
$('#apCat').innerHTML=APCAT.map(c=>\`<option>\${c}</option>\`).join('');
const DIRS=[['American Society of Appraisers','https://myaccount.appraisers.org/Directories/Find-An-Appraiser','Accredited members (ASA, AM) across personal property, gems and jewelry.'],
['Appraisers Association of America','https://www.appraisersassociation.org/find-an-appraiser','Fine and decorative arts; certified members carry "AAA".'],
['International Society of Appraisers','https://www.isa-appraisers.org/find-an-appraiser','Personal property specialists; filter by specialty and distance.']];
$('#apGo').addEventListener('click',()=>{const w=$('#apWhere').value.trim(),c=$('#apCat').value;
const q=encodeURIComponent(c.toLowerCase()+' appraiser'+(w?' near '+w:''));
$('#apOut').innerHTML=\`<p class="status">Search for <b>\${esc(c)}</b>\${w?' near <b>'+esc(w)+'</b>':''}. Each society's search opens in a new tab; enter your location there.</p>\`+
DIRS.map(d=>\`<p><a href="\${d[1]}" target="_blank" rel="noopener">\${d[0]} →<span class="sr-only"> (opens in a new tab)</span></a><br><span class="status">\${d[2]}</span></p>\`).join('')+
\`<p><a href="https://www.google.com/maps/search/\${q}" target="_blank" rel="noopener">Map of nearby \${esc(c.toLowerCase())} appraisers →<span class="sr-only"> (opens in a new tab)</span></a><br><span class="status">Then check each name against the societies above.</span></p>\`});
$('#valTypes').innerHTML=[['Fair market value','What a willing buyer pays a willing seller. Used for estates, taxes and fair division.'],['Replacement value','What it costs to buy again at retail. Used for insurance; usually the highest.'],['Marketable cash value','What it fetches quickly, after fees. Useful when an estate must sell.']].map(v=>\`<li><b>\${v[0]}.</b> \${v[1]}</li>\`).join('');
$('#hireQs').innerHTML=['Are you credentialed (ASA, AAA or ISA) and USPAP-compliant?','Do you specialize in this category?','Do you charge hourly or flat? Never accept a fee based on a percentage of value.','Will you buy or broker these items? If yes, hire someone else.','Will I get a signed written report with photos and method?'].map(x=>\`<li>\${x}</li>\`).join('');

/* ---------- conservators ---------- */
const CVCAT=[['Paintings','paintings'],['Works on paper and prints','paper'],['Photographs and albums','photographs'],['Books, letters and documents','books'],['Glass and ceramics','glass ceramics'],['Furniture and wooden objects','furniture'],['Textiles, quilts and rugs','textiles'],['Silver, metals and jewelry','metals'],['Sculpture and stone','sculpture'],['Clocks and watches','clocks'],['Film, tape and other media','audiovisual media']];
$('#cvCat').innerHTML=CVCAT.map((c,i)=>\`<option value="\${i}">\${c[0]}</option>\`).join('');
const CVDIRS={us:[['American Institute for Conservation: Find a Conservator','https://www.culturalheritage.org/about-conservation/find-a-conservator','The main U.S. directory. Pick a specialty and material, then your location and a distance.']],
uk:[['Icon: Find a Conservator','https://www.icon.org.uk/conservation-hub/find-a-conservator.html','Accredited conservators in the UK and Ireland. Filter by specialism, service and region.']]};
$('#cvGo').addEventListener('click',()=>{const w=$('#cvWhere').value.trim(),c=CVCAT[+$('#cvCat').value],k=$('#cvCountry').value;
const q=encodeURIComponent(c[1]+' conservator'+(w?' near '+w:''));
$('#cvOut').innerHTML=\`<p class="status">Search for <b>\${esc(c[0].toLowerCase())}</b>\${w?' near <b>'+esc(w)+'</b>':''}. The directory opens in a new tab; choose the same specialty and enter your location there.</p>\`+
CVDIRS[k].map(d=>\`<p><a href="\${d[1]}" target="_blank" rel="noopener">\${d[0]} →<span class="sr-only"> (opens in a new tab)</span></a><br><span class="status">\${d[2]}</span></p>\`).join('')+
\`<p><a href="https://www.google.com/maps/search/\${q}" target="_blank" rel="noopener">Map of nearby \${esc(c[0].toLowerCase())} conservators →<span class="sr-only"> (opens in a new tab)</span></a><br><span class="status">Anyone can call themselves a conservator. Check each name against the directory above.</span></p>\`});
$('#cvFirst').innerHTML=['Don\\'t clean, glue, tape or polish it. Home repairs are the hardest damage for a conservator to undo.','Keep every fragment, however small. Wrap them in acid-free tissue or a clean paper envelope and label it.','Photograph it now, from every side, before anything else happens to it.','Keep it out of sun, damp and heat: an interior room, not the attic, basement or garage.','Move it as little as possible, supported from underneath, never by handles or rims.','Ask your appraiser before any treatment if value matters. Some repairs change what it is worth.'].map(x=>\`<li>\${x}</li>\`).join('');
$('#cvQs').innerHTML=['Do you specialize in this material, and can I see past treatments of similar objects?','Will I get a written condition report and treatment proposal, with a cost estimate, before any work starts?','Are your treatments reversible, and will you document before and after with photographs?','Is the object insured while it is in your care?','Are you a member of the AIC or Icon, and do you follow its code of ethics?'].map(x=>\`<li>\${x}</li>\`).join('');
$('#cvWho').innerHTML=[['Conservator','Stabilizes and repairs while keeping as much of the original as possible, and records what was done. The usual choice for heirlooms and anything of value.'],['Restorer','Often aims to make an object look new again. Fine for furniture in daily use; ask first for anything old or valuable.'],['Appraiser','Says what an object is worth. Get the value first if the family will sell, divide or insure it.']].map(v=>\`<li><b>\${v[0]}.</b> \${v[1]}</li>\`).join('');

/* ---------- two scales ---------- */
let scale=LS.get('scale',null)??[{id:uid(),n:'Grandmother\\'s sewing box',v:40,m:5},{id:uid(),n:'Oil painting, signed',v:6500,m:4},{id:uid(),n:'Mid-century credenza',v:2200,m:1},{id:uid(),n:'Kitchen appliances',v:300,m:0},{id:uid(),n:'Letters from 1962',v:0,m:5}];
const QUADS=[['hh','Heirlooms','High value · high memory',['Name a recipient in writing, or decide these first at the family table','Appraise and insure now','Record the story with the object']],
['hl','Assets','High value · low memory',['Appraise, then sell or include in the even split by value','Proceeds are divided equally','Nobody needs to feel guilty about letting these go']],
['lh','Keepsakes','Low value · high memory',['Never sell before every heir has seen the list','Divide by points or rotating picks','Photograph and share images with everyone']],
['ll','Release','Low value · low memory',['Offer to the family for two weeks','Donate and keep the receipt for taxes','Recycle or discard the rest']]];
function drawScale(){const th=+$('#sTh').value||0;
$('#quad').innerHTML=QUADS.map(q=>{const its=scale.filter(s=>(s.v>=th?'h':'l')+(s.m>=3?'h':'l')===q[0]);
return \`<div class="q \${q[0]}"><h2 class="h3">\${q[1]} <span class="pill">\${its.length}</span></h2><div class="k">\${q[2]}</div><ul>\${q[3].map(x=>\`<li>\${x}</li>\`).join('')}</ul>
<table style="margin-top:8px">\${its.map(s=>\`<tr><td>\${esc(s.n)}</td><td class="n">\${money(s.v)}</td><td class="n">♥ \${s.m}</td><td class="n"><button class="ghost sm" data-del="\${s.id}" aria-label="Remove \${esc(s.n)}">×</button></td></tr>\`).join('')}</table></div>\`}).join('')}
$('#sAdd').addEventListener('click',()=>{const n=$('#sName').value.trim();if(!n)return;scale.push({id:uid(),n,v:+$('#sVal').value||0,m:+$('#sMem').value});LS.set('scale',scale);$('#sName').value='';$('#sVal').value='';drawScale()});
$('#quad').addEventListener('click',e=>{const d=e.target.dataset.del;if(!d)return;scale=scale.filter(s=>s.id!==d);LS.set('scale',scale);drawScale()});
$('#sTh').addEventListener('input',drawScale);drawScale();

/* ---------- family table ---------- */
const SAMPLE={beneficiaries:[{id:'b1',name:'Ana'},{id:'b2',name:'Marco'},{id:'b3',name:'Lucía'}],
items:[{id:'i1',name:'Walnut dining table',value:3200},{id:'i2',name:'Mother\\'s ring',value:4800},{id:'i3',name:'Wall clock',value:350},{id:'i4',name:'Quilt',value:150},{id:'i5',name:'Painting of the lake',value:2600},{id:'i6',name:'China service',value:900}]};
const SAMPLEVOTES={s1:{as:'b1',pts:{i2:60,i4:30,i3:10}},s2:{as:'b2',pts:{i1:50,i5:40,i3:10}},s3:{as:'b3',pts:{i2:50,i4:20,i6:30}}};
/* ---- Supabase config: paste your project URL and anon (public) key. Blank = runs on this device only. ---- */
const SUPABASE_URL="https://hazumetfkpyuaokyrtup.supabase.co", SUPABASE_KEY="sb_publishable_gZPLvC0mlUhuYFz3YuMdJw_cWq3yRT3";
let sb=null,shared=false,poll=null,code=new URLSearchParams(location.search).get('t');
let myId=LS.get('voter',null);if(!myId){myId=uid()+uid()+uid();LS.set('voter',myId)}
let estate=LS.get('estate',SAMPLE),votes=LS.get('votes',SAMPLEVOTES),msgs=LS.get('msgs',{});
function mk(c){if(SUPABASE_URL&&window.supabase)sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{global:{headers:{'x-table-code':c||'none'}},auth:{persistSession:false}})}
mk(code);
const meDoc=()=>votes[myId]||(votes[myId]={as:'',pts:{},agree:false});
async function save(kind){if(!shared){LS.set(kind,{estate,votes,msgs}[kind]);return}let r;
try{if(kind==='estate')r=await sb.from('tables').update({data:estate,updated_at:new Date().toISOString()}).eq('code',code);
if(kind==='votes')r=await sb.from('votes').upsert({code,voter:myId,body:meDoc()});
if(kind==='msgs')r=await sb.from('msgs').upsert({code,voter:myId,body:msgs[myId]});}catch(e){r={error:e}}
if(r&&r.error)$('#tMode').textContent='Could not save just now. Check your connection and try again.'}
function allocate(){const B=estate.beneficiaries,I=estate.items,N=B.length;const get={};B.forEach(b=>get[b.id]=[]);const val={};B.forEach(b=>val[b.id]=0);const taken=new Set();
if($('#method').value==='even'){[...I].sort((a,b)=>b.value-a.value).forEach(it=>{const b=B.reduce((m,x)=>val[x.id]<val[m.id]?x:m,B[0]);if(!b)return;get[b.id].push(it);val[b.id]+=it.value;taken.add(it.id)})}
else{const bids=[];Object.values(votes).forEach(v=>{if(!v.as||!get[v.as])return;Object.entries(v.pts||{}).forEach(([i,p])=>{if(p>0&&I.find(x=>x.id===i))bids.push({b:v.as,i,p})})});
bids.sort((a,b)=>b.p-a.p||val[a.b]-val[b.b]);bids.forEach(x=>{if(taken.has(x.i))return;const it=I.find(y=>y.id===x.i);taken.add(x.i);get[x.b].push(it);val[x.b]+=it.value})}
const un=I.filter(i=>!taken.has(i.id)),total=I.reduce((s,i)=>s+i.value,0),share=N?total/N:0;return{get,val,un,share}}
function drawTable(){const B=estate.beneficiaries,I=estate.items;
$('#bList').innerHTML=B.length?B.map(b=>\`<li>\${esc(b.name)} <button class="ghost sm" data-rmb="\${esc(b.id)}" aria-label="Remove \${esc(b.name)}">×</button></li>\`).join(''):'<li class="status">No heirs yet.</li>';
const total=I.reduce((s,i)=>s+i.value,0);$('#iTot').textContent=I.length+' objects · '+money(total)+' total · '+(B.length?money(total/B.length)+' each':'add heirs to see each share');
const me=meDoc();$('#me').innerHTML='<option value="">Choose your name</option>'+B.map(b=>\`<option value="\${esc(b.id)}" \${me.as===b.id?'selected':''}>\${esc(b.name)}</option>\`).join('');
const used=Object.values(me.pts||{}).reduce((s,p)=>s+p,0);$('#ptsLeft').textContent=me.as?(100-used)+' of 100 points left':'Choose your name to spend points.';
const sum={};Object.values(votes).forEach(v=>Object.entries(v.pts||{}).forEach(([i,p])=>sum[i]=(sum[i]||0)+p));
$('#vote').innerHTML=I.map(i=>\`<tr><td>\${esc(i.name)} <button class="ghost sm" data-rmi="\${esc(i.id)}" aria-label="Remove \${esc(i.name)}">×</button></td><td class="n">\${money(i.value)}</td><td class="n"><input type="number" min="0" max="100" style="width:84px" data-pt="\${esc(i.id)}" value="\${+(me.pts?.[i.id])||''}" \${me.as?'':'disabled'} aria-label="Points for \${esc(i.name)}"></td><td class="n">\${sum[i.id]||0}</td></tr>\`).join('');
const a=allocate();
$('#div').innerHTML=B.map(b=>{const s=a.val[b.id]-a.share;return \`<tr><td><b>\${esc(b.name)}</b></td><td>\${a.get[b.id].map(i=>esc(i.name)).join(', ')||'—'}</td><td class="n">\${money(a.val[b.id])}</td><td class="n">\${money(a.share)}</td><td class="n \${s>0?'neg':'pos'}">\${Math.abs(s)<1?'even':(s>0?'pays ':'receives ')+money(Math.abs(s))}</td></tr>\`}).join('');
$('#unclaimed').textContent=a.un.length?'Unclaimed, to sell and split: '+a.un.map(i=>i.name).join(', ')+' ('+money(a.un.reduce((s,i)=>s+i.value,0))+')':'Every object has a home.';
const agreed=new Set(Object.values(votes).filter(v=>v.agree&&v.as).map(v=>v.as));
$('#agreeRow').innerHTML=B.map(b=>\`<span class="pill\${agreed.has(b.id)?'':' off'}">\${agreed.has(b.id)?'✓ ':''}\${esc(b.name)}<span class="sr-only">\${agreed.has(b.id)?' agrees':' has not agreed yet'}</span></span>\`).join('')+\`<span class="status">\${agreed.size} of \${B.length} agree</span>\`;
$('#agreeBtn').textContent=me.agree?'Withdraw my agreement':'I agree with this division';$('#agreeBtn').disabled=!me.as;
const all=[];Object.values(msgs).forEach(m=>(m?.list||[]).forEach(x=>all.push({...x,as:m.as})));all.sort((x,y)=>x.t-y.t);
const nm=id=>B.find(b=>b.id===id)?.name||'Someone';
$('#feed').innerHTML=all.length?all.map(x=>\`<div class="msg"><span class="who">\${esc(nm(x.as))}</span> <span class="t">\${esc(new Date(x.t).toLocaleString([], {month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}))}</span><div>\${esc(x.text)}</div></div>\`).join(''):'<p class="status">No messages yet. Say what an object means to you.</p>';
$('#feed').scrollTop=1e6}
$('#bAdd').addEventListener('click',()=>{const n=$('#bName').value.trim();if(!n)return;estate.beneficiaries.push({id:uid(),name:n});$('#bName').value='';save('estate');drawTable()});
$('#iAdd').addEventListener('click',()=>{const n=$('#iName').value.trim();if(!n)return;estate.items.push({id:uid(),name:n,value:+$('#iVal').value||0});$('#iName').value='';$('#iVal').value='';save('estate');drawTable()});
document.querySelector('[data-v=table]').addEventListener('click',e=>{const b=e.target.dataset.rmb,i=e.target.dataset.rmi;
if(b){estate.beneficiaries=estate.beneficiaries.filter(x=>x.id!==b);save('estate');drawTable()}if(i){estate.items=estate.items.filter(x=>x.id!==i);save('estate');drawTable()}});
$('#me').addEventListener('change',e=>{const m=meDoc();m.as=e.target.value;m.agree=false;
if(!shared){const prior=Object.entries(votes).find(([k,v])=>k!==myId&&v.as===m.as);if(prior){m.pts={...prior[1].pts};delete votes[prior[0]]}}save('votes');drawTable()});
$('#vote').addEventListener('change',e=>{const i=e.target.dataset.pt;if(!i)return;const m=meDoc();m.pts=m.pts||{};const other=Object.entries(m.pts).filter(([k])=>k!==i).reduce((s,[,p])=>s+p,0);
m.pts[i]=Math.max(0,Math.min(100-other,Math.round(+e.target.value||0)));m.agree=false;save('votes');drawTable()});
$('#method').addEventListener('change',drawTable);
$('#agreeBtn').addEventListener('click',()=>{const m=meDoc();m.agree=!m.agree;save('votes');drawTable()});
function send(){const t=$('#mTxt').value.trim();if(!t)return;const m=meDoc();if(!m.as){$('#mTxt').placeholder='Choose your name above first';return}
msgs[myId]=msgs[myId]||{as:m.as,list:[]};msgs[myId].as=m.as;msgs[myId].list.push({t:Date.now(),text:t.slice(0,600)});$('#mTxt').value='';save('msgs');drawTable()}
$('#mSend').addEventListener('click',send);$('#mTxt').addEventListener('keydown',e=>{if(e.key==='Enter')send()});
drawTable();

/* ---------- shared family table (Supabase) ---------- */
async function pull(){if(!shared)return;
const [t,v,m]=await Promise.all([sb.from('tables').select('data').eq('code',code).maybeSingle(),sb.from('votes').select('voter,body').eq('code',code),sb.from('msgs').select('voter,body').eq('code',code)]);
if(t.error||!t.data){$('#tMode').textContent='This family table link was not found. Check the link, or start a new table.';shared=false;return}
estate=t.data.data||{beneficiaries:[],items:[]};estate.beneficiaries=estate.beneficiaries||[];estate.items=estate.items||[];
const o={};(v.data||[]).forEach(r=>o[r.voter]=r.body);if(!o[myId])o[myId]=votes[myId]||{as:'',pts:{},agree:false};votes=o;
const mm={};(m.data||[]).forEach(r=>mm[r.voter]=r.body);msgs=mm;
$('#tMode').textContent='Private family table. Everyone with this link sees the same heirs, points and messages.';
const a=document.activeElement;if(a&&a.closest&&a.closest('[data-v=table]')&&a.matches('input,select'))return;drawTable()}
function showLink(){$('#shareLink').hidden=false;$('#copyLink').hidden=false;$('#shareLink').value=location.origin+'/table?t='+code;$('#newTable').textContent='Start another table'}
function go(){shared=true;votes={};msgs={};showLink();pull();clearInterval(poll);poll=setInterval(pull,6000)}
$('#newTable').addEventListener('click',async()=>{if(!sb){$('#tMode').textContent='Shared tables need the site\\'s database connected (see README). Until then, this table stays on this device.';return}
const b=new Uint8Array(15);crypto.getRandomValues(b);const c=[...b].map(x=>(x%36).toString(36)).join('');
mk(c);const r=await sb.from('tables').insert({code:c,data:{beneficiaries:[],items:[]}});
if(r.error){$('#tMode').textContent='Could not create the table. Try again in a moment.';mk(code);return}
code=c;history.replaceState(null,'','/table?t='+c);go()});
$('#copyLink').addEventListener('click',async e=>{try{await navigator.clipboard.writeText($('#shareLink').value);e.target.textContent='Copied'}catch(_){$('#shareLink').select()}setTimeout(()=>e.target.textContent='Copy link',2000)});
if(code&&sb)go();else $('#tMode').textContent='Sample family shown. Start a private table to invite your family; it gets its own link.';

/* ---------- lead capture ---------- */
const joined=LS.get('joined',null);if(joined){$('#leadMsg').textContent='Welcome back, '+joined+'. The kit is open below.'}
const ymd=d=>d.toISOString().slice(0,10);
function remindDates(v){if(!v)return null;const L=new Date(v+'T12:00:00');if(isNaN(L))return null;const now=new Date();now.setHours(12,0,0,0);
const age=(now-L)/864e5;if(age<0||age>365)return null;const add=(d,n)=>new Date(d.getTime()+n*864e5);
const a=new Date(Math.max(add(L,14),add(now,1))),b=new Date(Math.max(add(L,30),add(a,3))),c=new Date(Math.max(add(L,90),add(b,3)));
return {arc_loss_date:ymd(L),arc_remind_2w:ymd(a),arc_remind_1m:ymd(b),arc_remind_3m:ymd(c)}}
async function addLead(name,email,why,msgEl,after,loss){
let ok=false;if(sb){try{const r=await sb.from('leads').insert({name,email,situation:why,source:SRC});ok=!r.error}catch(_){}}
const rd=remindDates(loss);
if(rd)fetch('/api/remind',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({name:name,email:email,situation:why},rd))}).catch(()=>{});
try{const kf=new FormData();kf.append('email_address',email);kf.append('fields[first_name]',name);kf.append('fields[arc_situation]',why);if(rd)Object.entries(rd).forEach(([k,v])=>kf.append('fields['+k+']',v));fetch('https://app.kit.com/forms/10282244/subscriptions',{method:'POST',body:kf,mode:'no-cors'})}catch(_){}
LS.set('joined',name);msgEl.textContent='Thank you, '+name+'. The workbook is on its way to '+email+(rd?', and each part of the checklist will arrive when it\\'s due':'')+'. ';const dl=document.createElement('a');dl.href='/arc-kit.pdf';dl.textContent='Download the printable workbook (PDF) now';dl.setAttribute('download','');msgEl.append(dl);
document.querySelectorAll('.mini').forEach(x=>x.hidden=true);$('#shareBox').hidden=false;after&&after()}
$('#lead').addEventListener('submit',e=>{e.preventDefault();if($('#lHp').value)return;const name=$('#lName').value.trim(),email=$('#lEmail').value.trim(),why=$('#lWhy').value;
addLead(name,email,why,$('#leadMsg'),()=>setTimeout(()=>goView(why.startsWith('I recently')||why.startsWith('I\\'m the')?'need':why.startsWith('I\\'m a ben')?'table':'catalog'),4000),$('#lDateRow').hidden?'':$('#lDate').value)});
const dateWhy=()=>{const w=$('#lWhy').value;$('#lDateRow').hidden=!(w.startsWith('I recently')||w.startsWith('I\\'m the'))};$('#lWhy').addEventListener('change',dateWhy);dateWhy();$('#lDate').max=ymd(new Date());
/* a short signup card at the foot of every tool */
const MINI={need:['Get this checklist by email','The printable workbook, and each phase emailed when it\\'s due.','I recently lost someone'],catalog:['Email me the catalog guide','The printable kit, so the list is in one place.','Planning ahead for my own things'],appraisers:['Email me the appraiser questions','Keep the questions to ask before you hire.','I\\'m the executor or trustee'],conservators:['Email me the kit','Care steps for damaged heirlooms, and the rest of the kit.','Planning ahead for my own things'],scales:['Email me the kit','The printable kit and a note on deciding what to keep.','Planning ahead for my own things'],table:['Email me the kit','For the family table and everything around it.','I\\'m a beneficiary']};
if(!joined)Object.entries(MINI).forEach(([v,[h,p,why]])=>{const sec=document.querySelector(\`section[data-v="\${v}"] .wrap\`);if(!sec)return;const f=document.createElement('form');f.className='card mini';f.setAttribute('aria-labelledby','mh-'+v);
f.innerHTML=\`<h2 class="h3" id="mh-\${v}">\${h}</h2><p class="status">\${p} Free. No selling your address, ever.</p><div class="row"><div><label for="mn-\${v}">Your name</label><input id="mn-\${v}" autocomplete="given-name" required></div><div><label for="me-\${v}">Email</label><input id="me-\${v}" type="email" autocomplete="email" inputmode="email" required></div><button type="submit">Send it</button></div>\${v==='need'?\`<div style="margin-top:10px"><label for="md-need">Date of the loss <span class="status">(optional: we'll email each phase when it's due)</span></label><input id="md-need" type="date" style="max-width:220px"></div>\`:''}<p class="status" role="status" aria-live="polite" style="margin:10px 0 0"></p>\`;
f.addEventListener('submit',e=>{e.preventDefault();addLead(f.querySelector('input').value.trim(),f.querySelector('[type=email]').value.trim(),why,f.querySelector('[role=status]'),null,(f.querySelector('[type=date]')||{}).value)});sec.appendChild(f)});
/* share buttons */
function shareUI(el){const url='https://arccontinuity.com/?ref=share',txt="A free, calm guide to a loved one's belongings: a checklist for the hard weeks, how to catalog a home, and a fair way for a family to divide things.";
el.innerHTML=(navigator.share?'<button type="button" data-ns>Share</button>':'')+\`<button type="button" data-cp>Copy link</button><a href="mailto:?subject=\${encodeURIComponent('A free guide that might help')}&body=\${encodeURIComponent(txt+'\\n\\n'+url)}">Email it</a><a href="https://wa.me/?text=\${encodeURIComponent(txt+' '+url)}" target="_blank" rel="noopener">WhatsApp<span class="sr-only"> (opens in a new tab)</span></a><a href="https://www.facebook.com/sharer/sharer.php?u=\${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook<span class="sr-only"> (opens in a new tab)</span></a>\`;
el.querySelector('[data-ns]')?.addEventListener('click',()=>navigator.share({title:'ARC Continuity Kit',text:txt,url}).catch(()=>{}));
el.querySelector('[data-cp]').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='Copied'}catch(_){e.target.textContent=url}})}
document.querySelectorAll('[data-share]').forEach(shareUI);if(joined)$('#shareBox').hidden=false;

/* ---------- print ---------- */
$('#printNeed').addEventListener('click',()=>{document.querySelectorAll('#phases details').forEach(d=>d.open=true);window.print()});
}
</script>
</body>
</html>
`;
