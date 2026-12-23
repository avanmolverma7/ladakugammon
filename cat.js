/* The lane cat. A jointed ginger tabby that strolls along the bottom of every page.
   On the lane it talks, knocks things over and chases a red dot. On game screens it is smaller and taps pass through it. */
(() => {
  "use strict";
  const page = (document.currentScript && document.currentScript.dataset.page) || "game";
  const css = `
#cat{position:fixed;left:0;top:0;z-index:11;pointer-events:none;will-change:transform}
#catSafe{position:fixed;left:0;bottom:0;width:0;height:env(safe-area-inset-bottom,0px);visibility:hidden;pointer-events:none}
#cat canvas{display:block;pointer-events:auto;cursor:grab;touch-action:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}
#cat.busy canvas{pointer-events:none}
#catSay{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);width:max-content;max-width:230px;padding:5px 12px;border-radius:14px;background:#f4ecdf;color:#231a0a;font-family:Caveat,cursive;font-size:21px;line-height:1.05;text-align:center;opacity:0;transition:opacity .25s;pointer-events:none;box-shadow:0 6px 14px rgba(0,0,0,.45)}
#catSay.on{opacity:1}
#catName{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);display:flex;gap:6px;align-items:center;padding:8px;border-radius:16px;background:#f4ecdf;box-shadow:0 8px 18px rgba(0,0,0,.5);pointer-events:auto;width:max-content}
#catName[hidden]{display:none}
#catName label{font-family:Caveat,cursive;font-size:20px;color:#231a0a;line-height:1}
#catName input{width:104px;min-height:38px;border-radius:10px;border:2px solid #c9a45c;padding:0 8px;font:700 16px Nunito,system-ui,sans-serif;color:#231a0a;background:#fffaf0}
#catName button{min-height:38px;padding:0 12px;border-radius:10px;border:1px solid #8a6a2a;background:linear-gradient(#e2c27a,#b88e3e);color:#1d1404;font:800 15px Nunito,system-ui,sans-serif;box-shadow:none}
#catTreat{position:fixed;right:10px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:11;width:48px;height:48px;min-height:0;padding:0;border-radius:50%;border:1px solid #c9a45c;background:rgba(14,24,50,.92);font-size:24px;line-height:1;box-shadow:0 8px 18px rgba(0,0,0,.5);touch-action:manipulation}
#catTreat[hidden]{display:none}
.catToy.treat{transition:top .7s cubic-bezier(.5,0,1,.6),transform .5s,opacity .5s;font-size:26px}
#catSay:after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:#f4ecdf}
.paw{position:fixed;z-index:9;font-size:10px;pointer-events:none;opacity:.4;animation:pawFade 3s ease-out forwards}@keyframes pawFade{to{opacity:0}}
.catHeart{position:fixed;z-index:12;font-size:18px;pointer-events:none;animation:catHeart 1.1s ease-out forwards}@keyframes catHeart{to{transform:translate(var(--dx),-70px) scale(1.4);opacity:0}}
.catToy{position:fixed;z-index:10;font-size:30px;line-height:1;pointer-events:none;transition:opacity .6s}
.catToy.front{z-index:12;font-size:46px}
.catToy.gone{animation:catKnock .9s cubic-bezier(.3,0,.8,.4) forwards}@keyframes catKnock{to{transform:translate(var(--kx),90px) rotate(var(--kr));opacity:0}}
.catDot{position:fixed;z-index:10;width:12px;height:12px;border-radius:50%;background:#ff3b3b;box-shadow:0 0 12px 4px rgba(255,60,60,.7);pointer-events:none;animation:catDot .25s ease-in-out infinite alternate}@keyframes catDot{to{transform:translate(4px,-3px)}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const cat = document.createElement("div"); cat.id = "cat"; cat.setAttribute("aria-hidden", "true"); cat.innerHTML = `<div id="catSay"></div><form id="catName" hidden><label>She needs a name:</label><input maxlength="12" autocomplete="off" aria-label="Name for the cat"><button>OK</button></form><canvas></canvas>`; document.body.appendChild(cat);
  const cv = cat.querySelector("canvas"), g = cv.getContext("2d"), sayEl = cat.querySelector("#catSay");
  const LW = 150, LH = 100, G = 93, GIN = "#d98b3d", DRK = "#b0622a", FAR = "#a85c26", CRM = "#f7e8d2", INK = "#3a2412";
  const pick = a => a[Math.floor(Math.random() * a.length)], now = () => performance.now() / 1000, lerp = (a, b, t) => a + (b - a) * t;

  /* ---------- the rig: every pose is a set of numbers the body eases between ---------- */
  const WALK = {hx:50, hy:59, sx:94, sy:57, hdx:17, hdy:-13, h1x:46, h1y:G, h2x:50, h2y:G, f1x:95, f1y:G, f2x:99, f2y:G, ta:205, td:9, tw:5, eye:1, gait:1, stride:17, lift:6, haunch:0};
  const SIT = {...WALK, hx:58, hy:80, sx:86, sy:58, hdx:8, hdy:-18, h1x:68, h2x:71, f1x:90, f2x:95, ta:178, td:-2, tw:2, gait:0, haunch:1};
  const POSE = {
    walk:WALK,
    run:{...WALK, hy:61, sx:96, sy:60, hdx:18, hdy:-9, ta:190, td:2, tw:3, stride:30, lift:10},
    sit:SIT,
    groom:{...SIT, f1x:99, f1y:76, hdx:13, hdy:-9, eye:.25},
    swipe:{...SIT, f1x:106, f1y:70},
    nap:{...SIT, hx:56, hy:81, sx:88, sy:81, hdx:14, hdy:-5, h1x:64, h2x:66, f1x:96, f2x:99, ta:176, td:0, tw:1, eye:0},
    leap:{...WALK, hy:60, sy:58, hdx:18, hdy:-10, h1x:34, h1y:G-3, h2x:38, h2y:G-1, f1x:113, f1y:G-7, f2x:117, f2y:G-4, ta:186, td:1, tw:1, gait:0},
    dangle:{...WALK, hx:62, hy:74, sx:84, sy:50, hdx:10, hdy:-16, h1x:58, h1y:G+4, h2x:64, h2y:G+4, f1x:88, f1y:84, f2x:93, f2y:86, ta:110, td:-6, tw:6, gait:0},
    stretch:{...WALK, hx:50, hy:54, sx:92, sy:78, hdx:17, hdy:-7, f1x:112, f2x:116, ta:215, td:10, tw:2, eye:.2, gait:0}
  };
  const P = {...WALK}; let poseName = "walk", phase = 0;

  function ik(rx, ry, tx, ty, l1, l2, bend){
    const dx = tx - rx, dy = ty - ry, d = Math.max(Math.abs(l1 - l2) + .2, Math.min(l1 + l2 - .2, Math.hypot(dx, dy))), a = Math.atan2(dy, dx);
    const c = Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))), ja = a + bend * Math.acos(c);
    return [rx + Math.cos(ja) * l1, ry + Math.sin(ja) * l1, rx + Math.cos(a) * d, ry + Math.sin(a) * d];
  }
  function limb(x1, y1, x2, y2, w1, w2, col){
    const a = Math.atan2(y2 - y1, x2 - x1), nx = Math.sin(a), ny = -Math.cos(a); g.fillStyle = col;
    g.beginPath(); g.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); g.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2); g.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2); g.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); g.closePath(); g.fill();
    g.beginPath(); g.arc(x1, y1, w1 / 2, 0, 7); g.arc(x2, y2, w2 / 2, 0, 7); g.fill();
  }
  function foot(bx, by, ph){
    if (P.gait < .02) return [bx, by];
    const p = ((ph % 1) + 1) % 1; let x, y = by;
    if (p < .6) x = bx + P.stride * (.5 - p / .6); else { const q = (p - .6) / .4; x = bx + P.stride * (-.5 + q); y = by - P.lift * Math.sin(Math.PI * q); }
    return [lerp(bx, x, P.gait), lerp(by, y, P.gait)];
  }
  function hind(fx, fy, col, pawCol){
    const k = ik(P.hx, P.hy + 3, fx - 5, fy - 9, 17, 16, -1);
    limb(P.hx, P.hy + 3, k[0], k[1], 13, 8, col); limb(k[0], k[1], k[2], k[3], 7.5, 5, col); limb(k[2], k[3], fx + 2, fy - 2.4, 5, 4.8, pawCol);
  }
  function fore(fx, fy, col, pawCol){
    const k = ik(P.sx + 2, P.sy + 4, fx - 1, fy - 6, 16, 17, 1);
    limb(P.sx + 2, P.sy + 4, k[0], k[1], 10.5, 7, col); limb(k[0], k[1], k[2], k[3], 6.5, 5, col); limb(k[2], k[3], fx + 2, fy - 2.4, 5, 4.8, pawCol);
  }
  function torsoPath(){
    const {hx, hy, sx, sy} = P, mx = (hx + sx) / 2, my = (hy + sy) / 2;
    g.beginPath(); g.moveTo(hx - 13, hy + 1);
    g.quadraticCurveTo(hx - 12, hy - 13, hx + 2, hy - 12); g.quadraticCurveTo(mx, my - 15, sx + 2, sy - 12);
    g.quadraticCurveTo(sx + 14, sy - 10, sx + 13, sy + 3); g.quadraticCurveTo(sx + 10, sy + 15, sx - 2, sy + 14);
    g.quadraticCurveTo(mx, my + 15, hx + 2, hy + 13); g.quadraticCurveTo(hx - 12, hy + 14, hx - 13, hy + 1); g.closePath();
  }
  function draw(t, look){
    const bob = Math.sin(phase * Math.PI * 4) * .9 * P.gait, breathe = (1 - P.gait) * Math.sin(t * 1.8) * .6;
    const hx = P.hx, hy0 = P.hy, sy0 = P.sy; P.hy += bob; P.sy += bob * .7 - breathe;
    g.clearRect(0, 0, LW, LH);
    g.fillStyle = "rgba(0,0,0,.32)"; g.beginPath(); g.ellipse((P.hx + P.sx) / 2 + 2, G + 2.5, 34, 3.2, 0, 0, 7); g.fill();
    const run = poseName === "run", ph = run ? [0, .12, .5, .62] : [0, .5, .22, .72];
    const swing = poseName === "swipe" ? Math.sin(t * 16) * 9 : 0, lick = poseName === "groom" ? Math.sin(t * 9) : 0;
    const wig = poseName === "dangle" ? Math.sin(t * 11) * 3.5 : 0, dance = document.body.classList.contains("onAir") && P.gait < .5 && poseName !== "nap" ? Math.sin(t * 7.6) * 1.8 : 0;
    const h1 = foot(P.h1x + wig, P.h1y, phase + ph[0]), h2 = foot(P.h2x - wig, P.h2y, phase + ph[1]), f1 = foot(P.f1x + swing, P.f1y - Math.abs(swing) * .3, phase + ph[2]), f2 = foot(P.f2x, P.f2y, phase + ph[3]);
    // tail
    let tx = P.hx - 11, ty = P.hy - 5, ang = P.ta;
    for (let i = 0; i < 9; i++){ const a = (ang + Math.sin(t * 2.2 - i * .55) * P.tw * (i / 3)) * Math.PI / 180, nx = tx + Math.cos(a) * 5.6, ny = Math.min(G - 2, ty + Math.sin(a) * 5.6); limb(tx, ty, nx, ny, 7 - i * .42, 6.6 - i * .42, i % 3 === 1 ? DRK : GIN); tx = nx; ty = ny; ang += P.td; }
    hind(h2[0], h2[1], FAR, FAR); fore(f2[0], f2[1], FAR, FAR);
    // body, cream underneath, stripes over the back
    const top = Math.min(P.hy, P.sy) - 14, bot = Math.max(P.hy, P.sy) + 15, gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, "#c97c32"); gr.addColorStop(.35, GIN); gr.addColorStop(.72, "#e5a45c"); gr.addColorStop(1, CRM);
    torsoPath(); g.fillStyle = gr; g.fill();
    g.save(); torsoPath(); g.clip(); g.strokeStyle = DRK; g.lineWidth = 2.6; g.lineCap = "round"; g.globalAlpha = .85;
    for (const u of [.08, .26, .44, .62, .8]){ const x = lerp(P.hx, P.sx, u), y = lerp(P.hy, P.sy, u) - 15; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 4, y + 9, x + 1, y + 17); g.stroke(); }
    g.restore();
    if (P.haunch > .03){ g.globalAlpha = P.haunch; g.fillStyle = GIN; g.beginPath(); g.ellipse(P.hx + 4, P.hy + 2, 14, 12, -.2, 0, 7); g.fill(); g.strokeStyle = DRK; g.lineWidth = 2.2; g.beginPath(); g.arc(P.hx + 4, P.hy + 2, 9, -2.4, -.9); g.stroke(); g.globalAlpha = 1; }
    hind(h1[0], h1[1], GIN, CRM);
    // neck and head
    const kx = P.sx + P.hdx + lick * 1.5, ky = P.sy + P.hdy - bob * .5 + lick * 2.5 + dance;
    limb(P.sx + 5, P.sy - 3, kx - 2, ky + 3, 16, 13, GIN);
    fore(f1[0], f1[1], GIN, CRM);
    g.fillStyle = FAR; g.beginPath(); g.moveTo(kx + 1, ky - 7); g.lineTo(kx + 7, ky - 19); g.lineTo(kx + 10, ky - 6); g.fill();
    g.fillStyle = GIN; g.beginPath(); g.arc(kx, ky, 10.5, 0, 7); g.fill();
    g.beginPath(); g.moveTo(kx - 8, ky - 5); g.lineTo(kx - 3.5, ky - 20); g.lineTo(kx + 3.5, ky - 8.5); g.fill();
    g.fillStyle = "#e9a2a0"; g.beginPath(); g.moveTo(kx - 5.5, ky - 7.5); g.lineTo(kx - 3.2, ky - 16); g.lineTo(kx + 1, ky - 9); g.fill();
    g.strokeStyle = DRK; g.lineWidth = 1.5; g.lineCap = "round"; for (const o of [-3, 0, 3]){ g.beginPath(); g.moveTo(kx + o - 1, ky - 9.6); g.lineTo(kx + o, ky - 6.4); g.stroke(); }
    g.beginPath(); g.moveTo(kx - 2, ky + 1); g.quadraticCurveTo(kx - 6, ky + 2, kx - 8, ky + 5); g.stroke();
    g.fillStyle = CRM; g.beginPath(); g.ellipse(kx + 7.5, ky + 3.6, 5.6, 4.3, .1, 0, 7); g.fill(); g.beginPath(); g.ellipse(kx + 3.5, ky + 7.5, 5, 3, .3, 0, 7); g.fill();
    g.fillStyle = "#d9737a"; g.beginPath(); g.moveTo(kx + 11.2, ky + .6); g.lineTo(kx + 13.8, ky + 1.6); g.lineTo(kx + 11.6, ky + 3.2); g.fill();
    g.strokeStyle = INK; g.lineWidth = .8; g.beginPath(); g.moveTo(kx + 11.6, ky + 3.2); g.quadraticCurveTo(kx + 10.5, ky + 6, kx + 8, ky + 5.6); g.stroke();
    const ex = kx + 3.6, ey = ky - 2.6, open = Math.max(0, P.eye) * blink(t);
    if (open > .18){ g.fillStyle = "#f6c945"; g.beginPath(); g.ellipse(ex, ey, 2.9, 3 * open, -.15, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = .9; g.stroke(); g.fillStyle = "#14100a"; g.beginPath(); g.ellipse(ex + .5 + look, ey, 1, 2.5 * open, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(ex - .6, ey - 1.1, .65, 0, 7); g.fill(); }
    else { g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.moveTo(ex - 3, ey); g.quadraticCurveTo(ex, ey + 2.2, ex + 3, ey - .4); g.stroke(); }
    g.strokeStyle = "rgba(255,250,240,.85)"; g.lineWidth = .55; for (const o of [-2.5, 1, 4.5]){ g.beginPath(); g.moveTo(kx + 9.5, ky + 4); g.lineTo(kx + 22, ky + 3 + o); g.stroke(); }
    P.hx = hx; P.hy = hy0; P.sy = sy0;
  }
  const blink = t => { const m = t % 4.3; return m > 4.1 ? Math.abs(m - 4.2) / .1 : 1; };

  /* ---------- behaviour: the whole page is hers. She walks along the ground and along the tops of things, and leaps between them. ---------- */
  const LINES = ["Meow. That's all you're getting.", "I run this lane. The Thar just parks here.", "The black one on the roof is my cousin. Lazy.", "Pet me again. I dare you.", "I knocked the Computer's dice off the table. You're welcome.", "No, I will not fetch.", "I've seen you play backgammon. Bold.", "Is that rice lager? Asking for me.", "I wasn't following you. We were going the same way.", "The cow owes me money.", "Ladaku Vimaan? I'm the co-pilot.", "Everything here is furniture. Including this.", "No.", "I was asleep. This had better be food."];
  const KNOCK = ["It was in my way.", "Gravity check. Still works.", "That was the Computer's. Probably.", "I don't know how that happened.", "It looked at me funny."];
  const PERCHES = "h1,h2,h3,h4,button,a.btn,p.lead,#fm,#order,#hud,#foot,#chain,.gag,.chap,.flight,#tally,#quizBox,#lieBox,g.shop,g.board,#stage canvas,#top,#dash,#map,#controls,#status,.strip,#boardwrap,#sheet,#title,#score";
  const safe = document.createElement("div"); safe.id = "catSafe"; document.body.appendChild(safe);
  let saved = null; try{ saved = JSON.parse(sessionStorage.getItem("lane-cat") || "null"); }catch(_){}
  let x = saved ? saved.x : 70, y = innerHeight, dir = saved ? saved.dir : 1, mode = "walk", until = 0, target = null, after = null, last = 0, pawT = 0, pets = 0, sayT = 0, li = Math.floor(Math.random() * LINES.length), toy = null, scT = 0, scY = 0, startle = 0, up = 0, hopT = -1, hopH = 36, look = 0, k = 0, busy = false, dpr = 0, perch = null, lx = 0, jump = null, sa = 0, saT = 0, drag = null, vy = 0, treats = 0, name = "";
  try{ name = localStorage.getItem("lane-cat-name") || ""; treats = +(localStorage.getItem("lane-cat-treats") || 0); }catch(_){}
  const nameForm = cat.querySelector("#catName"), treatBtn = document.createElement("button"); treatBtn.id = "catTreat"; treatBtn.type = "button"; treatBtn.textContent = "🐟"; treatBtn.setAttribute("aria-label", "Give the cat a treat"); treatBtn.hidden = true; document.body.appendChild(treatBtn);
  const cw = () => LW * k;
  const isBusy = () => page !== "home" || !document.body.classList.contains("onLane");
  function size(){ busy = isBusy(); const nk = busy ? .6 : .92, nd = Math.min(3, window.devicePixelRatio || 1); cat.classList.toggle("busy", busy); treatBtn.hidden = busy; if (nk === k && nd === dpr) return; k = nk; dpr = nd; cv.width = Math.round(LW * k * dpr); cv.height = Math.round(LH * k * dpr); cv.style.width = LW * k + "px"; cv.style.height = LH * k + "px"; }
  const groundY = () => innerHeight - 2 - sa - up;
  const okRect = r => r.width >= 56 && r.top > 84 && r.top < groundY() - 46 && r.right > 46 && r.left < innerWidth - 46;
  function surface(){ if (perch){ const r = perch.getBoundingClientRect(); return {y:r.top + 1, lo:Math.max(r.left + 12, 20), hi:Math.min(r.right - 12, innerWidth - 20), r}; } return {y:groundY(), lo:cw() * .5, hi:innerWidth - cw() * .5}; }
  function say(t, s){ if (busy) return; sayEl.textContent = t; sayEl.classList.add("on"); clearTimeout(sayT); sayT = setTimeout(() => sayEl.classList.remove("on"), (s || 2.8) * 1000); }
  function set(m, secs, pose){ mode = m; until = now() + secs; poseName = pose || (m === "walkTo" ? "walk" : m); }
  const hop = h => { hopT = now(); hopH = h || 36; };
  function runTo(v, then, walk){ const s = surface(); target = Math.max(s.lo, Math.min(s.hi, v)); after = then || null; set(walk ? "walkTo" : "run", 12); }
  function leapTo(el, then){
    let tl = 0; if (el){ const r = el.getBoundingClientRect(), lo = Math.max(r.left + 14, 24), hi = Math.min(r.right - 14, innerWidth - 24); tl = (lo >= hi ? (r.left + r.right) / 2 : lo + Math.random() * (hi - lo)) - r.left; }
    const s = surface(); if (perch) x = Math.max(8, Math.min(innerWidth - 8, x)); y = s.y;
    jump = {x0:x, y0:y, el, tl, gx:Math.max(cw() * .5, Math.min(innerWidth - cw() * .5, x + (Math.random() * 120 - 60))), t0:now(), dur:.62, then:then || null}; perch = null; target = null; after = null; set("jump", 5, "leap");
  }
  function findPerch(){
    const out = []; document.querySelectorAll(PERCHES).forEach(el => { if (el === perch || cat.contains(el)) return; const r = el.getBoundingClientRect(); if (!okRect(r)) return; const px = Math.max(r.left + 16, Math.min(r.right - 16, innerWidth / 2)), hit = document.elementFromPoint(Math.max(2, Math.min(innerWidth - 2, px)), r.top + 3); if (hit && (hit === el || el.contains(hit) || hit.contains(el))) out.push(el); });
    return out.length ? pick(out) : null;
  }
  function wander(){ const el = Math.random() < (perch ? .45 : .9) ? findPerch() : null; if (el || perch) leapTo(el); else set("walk", 5); }
  function clearToy(){ if (toy){ const t = toy; toy = null; t.style.opacity = 0; setTimeout(() => t.remove(), 700); } }
  function putToy(e, cls){ clearToy(); const t = document.createElement("span"); t.className = "catToy " + (cls || ""); t.textContent = e; const tx = x < innerWidth / 2 ? x + 110 + Math.random() * 50 : x - 150 - Math.random() * 50; t.style.left = Math.max(8, Math.min(innerWidth - 54, tx)) + "px"; t.style.bottom = (sa + up + 3) + "px"; document.body.appendChild(t); toy = t; return parseFloat(t.style.left); }
  function bored(){
    const r = Math.random();
    if (r < .18) set("sit", 3 + Math.random() * 3);
    else if (r < .30) set("sit", 3.4, "groom");
    else if (r < .42){ set("nap", 7 + Math.random() * 4); say("z z z", 3); }
    else if (r < .72 || perch) wander();
    else if (r < .80 || busy){ say(pick(["ZOOMIES.", "No reason. Just fast.", "3 a.m. energy."]), 1.6); runTo(x > innerWidth / 2 ? 0 : innerWidth, () => runTo(innerWidth / 2, () => set("sit", 2.5))); }
    else if (r < .93){ const tx = putToy(pick(["☕", "🥛", "🍺", "🪴", "🎲", "🧶"])), side = tx > x ? 1 : -1; runTo(side > 0 ? tx - cw() * .5 + 8 : tx + 30 + cw() * .5 - 8, () => { dir = side; set("sit", 2.8); setTimeout(() => { if (!toy) return; poseName = "swipe"; setTimeout(() => { if (!toy) return; const t = toy; toy = null; t.style.setProperty("--kx", side * 130 + "px"); t.style.setProperty("--kr", side * 260 + "deg"); t.classList.add("gone"); setTimeout(() => t.remove(), 950); say(pick(KNOCK)); setTimeout(() => { if (mode === "sit") poseName = "sit"; }, 350); }, 420); }, 900); }, true); }
    else { const tx = putToy("📦", "front"); runTo(tx + 23, () => { set("sit", 7); say("If it fits, I sit."); setTimeout(clearToy, 6800); }, true); }
  }
  function frame(){
    const t = now(), dt = Math.min(.05, t - last); last = t;
    if (!document.hidden){
      size(); if (t > saT){ saT = t + 2; sa = safe.getBoundingClientRect().height || 0; }
      const dock = !busy && document.getElementById("radio"); up = dock && !dock.hidden ? dock.getBoundingClientRect().height + 8 : 0;
      let v = 0;
      if (mode === "held"){ x = Math.max(20, Math.min(innerWidth - 20, x)); }
      else if (mode === "fall"){
        vy += 2400 * dt; const py = y; y += vy * dt; let by = groundY(), bel = null;
        document.querySelectorAll(PERCHES).forEach(el => { const r = el.getBoundingClientRect(); if (okRect(r) && x > r.left + 12 && x < r.right - 12 && r.top + 1 >= py - 2 && r.top + 1 < by){ const hit = document.elementFromPoint(x, r.top + 3); if (hit && (hit === el || el.contains(hit) || hit.contains(el) || cat.contains(hit))){ by = r.top + 1; bel = el; } } });
        if (y >= by){ y = by; perch = bel; if (bel) lx = x - bel.getBoundingClientRect().left; set("sit", 2.6); hop(10); try{ navigator.vibrate && navigator.vibrate(20); }catch(_){} say(pick(["Rude.", "I meant to do that.", "Landed it. Obviously.", "We will not speak of this.", name ? name + " does not get carried." : "I do not get carried."])); }
      }
      else if (mode === "jump" && jump){
        const p = Math.min(1, (t - jump.t0) / jump.dur); let tx2, ty2;
        if (jump.el){ const r = jump.el.getBoundingClientRect(); tx2 = r.left + jump.tl; ty2 = r.top + 1; } else { tx2 = jump.gx; ty2 = groundY(); }
        const e2 = p * p * (3 - 2 * p), arc = Math.max(46, Math.abs(ty2 - jump.y0) * .3); x = lerp(jump.x0, tx2, e2); y = lerp(jump.y0, ty2, e2) - arc * Math.sin(Math.PI * p); if (Math.abs(tx2 - jump.x0) > 4) dir = tx2 > jump.x0 ? 1 : -1;
        if (p >= 1){ const j = jump; jump = null; perch = j.el && j.el.isConnected && okRect(j.el.getBoundingClientRect()) ? j.el : null; if (perch) lx = j.tl; y = surface().y; if (j.then) j.then(); else Math.random() < .5 ? set("sit", 2.5 + Math.random() * 3) : set("walk", 4 + Math.random() * 5); }
      } else {
        if (perch){ const r = perch.isConnected ? perch.getBoundingClientRect() : null; if (!r || !okRect(r) || r.left + lx < -30 || r.left + lx > innerWidth + 30){ leapTo(null); } else x = r.left + lx; }
        if (mode !== "jump"){
          const s = surface(); y = s.y;
          if ((mode === "run" || mode === "walkTo") && target !== null){ dir = target > x ? 1 : -1; v = mode === "run" ? 200 : 46; x += dir * v * dt; if (Math.abs(target - x) < 5 || t > until){ target = null; const f = after; after = null; if (f) f(); else set("sit", 3); } }
          else if (mode === "walk"){ v = 34 * (busy ? .8 : 1); x += dir * v * dt; if (x > s.hi){ x = s.hi; if (perch && Math.random() < .5) wander(); else dir = -1; } else if (x < s.lo){ x = s.lo; if (perch && Math.random() < .5) wander(); else dir = 1; } if (mode === "walk" && t > until) bored(); }
          else if (t > until){ if (mode === "nap"){ set("stretch", 1.4); say("Mmmrrp.", 1.2); } else { if (Math.random() < .35) dir = -dir; set("walk", 5 + Math.random() * 7); } }
          if (perch && mode !== "jump") lx = x - s.r.left;
        }
      }
      const T = POSE[poseName] || WALK, e = 1 - Math.exp(-dt * (poseName === "run" || poseName === "leap" ? 14 : 7)); for (const key in T) P[key] = lerp(P[key], T[key], e);
      phase += (v / k) / (P.stride / .6) * dt;
      if (v && !busy && !perch && t > pawT){ pawT = t + (mode === "run" ? .16 : .42); const p = document.createElement("span"); p.className = "paw"; p.textContent = "🐾"; p.style.left = (x - (dir > 0 ? cw() * .28 : -cw() * .2)) + "px"; p.style.bottom = (sa + up) + "px"; p.style.transform = `rotate(${dir > 0 ? 90 : -90}deg)`; document.body.appendChild(p); setTimeout(() => p.remove(), 3000); }
      const hp = hopT >= 0 ? (t - hopT) / .5 : 1, hy = hp < 1 ? -hopH * Math.sin(Math.PI * hp) : 0;
      cat.style.transform = `translate(${(x - cw() / 2).toFixed(1)}px,${(y - G * k + hy).toFixed(1)}px)`;
      sayEl.style.left = Math.max(120 - (x - cw() / 2), Math.min(innerWidth - 120 - (x - cw() / 2), cw() / 2)) + "px";
      g.setTransform(dpr * k * dir, 0, 0, dpr * k, dir < 0 ? cv.width : 0, 0); draw(t, look * dir);
    }
    requestAnimationFrame(frame);
  }
  function hearts(n){ for (let i = 0; i < (n || 5); i++){ const h = document.createElement("span"); h.className = "catHeart"; h.textContent = "💛"; h.style.left = x + "px"; h.style.top = (y - 70) + "px"; h.style.setProperty("--dx", (Math.random() * 80 - 40) + "px"); h.style.animationDelay = i * .08 + "s"; document.body.appendChild(h); setTimeout(() => h.remove(), 1700); } }
  function pet(){
    pets++; if (mode !== "jump") hop(); try{ navigator.vibrate && navigator.vibrate(pets % 5 === 0 ? [20, 40, 20, 40, 20] : 15); }catch(_){}
    if (mode !== "jump"){ target = null; after = null; clearToy(); set("sit", 3); }
    if (!name && pets === 3){ sayEl.classList.remove("on"); nameForm.hidden = false; set("sit", 60); return; }
    if (mode === "sit" && poseName === "nap") say("I was asleep. This had better be food.");
    else if (pets % 5 === 0){ say("Purrr. Don't tell anyone."); hearts(); }
    else if (name && Math.random() < .2) say(pick([name + " is busy.", "Yes, " + name + ". That's me. What.", name + " accepts this."]));
    else { li = (li + 1) % LINES.length; say(LINES[li]); }
  }
  nameForm.addEventListener("pointerdown", e => e.stopPropagation());
  nameForm.addEventListener("submit", e => { e.preventDefault(); const v = nameForm.querySelector("input").value.trim().slice(0, 12); nameForm.hidden = true; if (!v){ say("No name, then. Mysterious. I like it."); set("sit", 2.5); return; } name = v; try{ localStorage.setItem("lane-cat-name", name); }catch(_){} say(name + ". Fine. I'll answer to it. Sometimes.", 3.4); hearts(); set("sit", 3); });
  // pick her up: drag her anywhere and let go
  cv.addEventListener("pointerdown", e => { if (busy) return; e.stopPropagation(); e.preventDefault(); drag = {id:e.pointerId, x0:e.clientX, y0:e.clientY, moved:false}; try{ cv.setPointerCapture(e.pointerId); }catch(_){} });
  cv.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 9){ drag.moved = true; nameForm.hidden = true; perch = null; jump = null; target = null; after = null; clearToy(); set("held", 999, "dangle"); say(pick(["Put. Me. Down.", "This is undignified.", "I have claws, you know.", "Fine. Carry me. Slowly."]), 2.2); }
    if (drag.moved){ if (Math.abs(e.clientX - x) > 3) dir = e.clientX > x ? 1 : -1; x = e.clientX; y = e.clientY + G * k * .45; }
  });
  const letGo = e => { if (!drag || (e && e.pointerId !== drag.id)) return; const d = drag; drag = null; if (!d.moved){ pet(); return; } vy = 0; set("fall", 9, "leap"); };
  cv.addEventListener("pointerup", letGo); cv.addEventListener("pointercancel", letGo);
  // treats: tap the fish and one drops from the sky
  treatBtn.addEventListener("click", () => {
    if (busy || mode === "held" || mode === "fall") return; clearToy(); const f = document.createElement("span"); f.className = "catToy treat"; f.textContent = pick(["🐟", "🍤", "🧀", "🥛"]); const fx = 24 + Math.random() * (innerWidth - 80); f.style.left = fx + "px"; f.style.top = "70px"; document.body.appendChild(f); toy = f; requestAnimationFrame(() => { f.style.top = (groundY() - 32) + "px"; });
    const eat = () => { if (toy !== f) return; dir = fx + 13 > x ? 1 : -1; set("sit", 2.4, "groom"); setTimeout(() => { if (toy !== f) return; f.style.transform = "scale(0)"; f.style.opacity = 0; toy = null; setTimeout(() => f.remove(), 600); treats++; try{ localStorage.setItem("lane-cat-treats", treats); }catch(_){} if (treats % 5 === 0){ say("Okay. We're friends. Tell no one."); hearts(); } else say(pick(["More.", "Acceptable.", "You may continue.", "I've had better. Another.", "Crunchy. Approved."])); }, 1200); };
    const go = () => runTo(fx + 13 + (fx + 13 > x ? -cw() * .34 : cw() * .34), eat);
    say(pick(["Is that for me?", "Finally.", "Mine."]), 1.2); setTimeout(() => { if (toy !== f) return; if (mode === "jump") return void (jump.then = go); perch ? leapTo(null, go) : go(); }, 450);
  });
  // she has opinions about what happens on the page
  function react(what){
    if (mode === "held" || mode === "fall") return;
    if (what === "right"){ hop(); say(pick(["Knew you'd know.", "Correct. I'd have said the same.", "Clever. For a human."]), 2); }
    else if (what === "wrong") say(pick(["Even I knew that one.", "The Computer is delighted.", "We don't talk about that one."]), 2.2);
    else if (what === "win"){ hearts(7); hop(50); }
    else if (what === "loss"){ if (mode !== "jump") set("sit", 4); say("The dice were rigged. I checked."); }
    else if (what === "music"){ say(pick(["Turn it up.", "Fine. One dance.", "This one's mine."]), 2); const fm = document.getElementById("fm"); if (fm && okRect(fm.getBoundingClientRect()) && mode !== "jump") leapTo(fm, () => set("sit", 8)); }
  }
  addEventListener("lane", e => react(e.detail));
  let wasAir = false; new MutationObserver(() => { const a = document.body.classList.contains("onAir"); if (a && !wasAir && !busy) react("music"); wasAir = a; }).observe(document.body, {attributes:true, attributeFilter:["class"]});
  // double-tap anywhere empty: a red dot appears, and no cat can ignore a red dot
  let tapT = 0;
  addEventListener("pointerdown", e => {
    look = Math.max(-.9, Math.min(.9, (e.clientX - x) / 160));
    if (busy || mode === "jump" || mode === "held" || mode === "fall" || e.target.closest("button,a,.shop,[data-poke],#radio,#fm,input,#cat")) return;
    const t = now(); if (t - tapT < .45){ clearToy(); const d = document.createElement("span"); d.className = "catDot"; d.style.left = (e.clientX - 6) + "px"; d.style.top = (e.clientY - 6) + "px"; document.body.appendChild(d); toy = d; const cx = e.clientX, cy = e.clientY;
      const chase = () => runTo(cx + (cx > x ? -cw() * .3 : cw() * .3), () => { hop(Math.max(36, Math.min(260, groundY() - cy))); setTimeout(() => { d.remove(); if (toy === d) toy = null; say(pick(["Got it. It's gone. As usual.", "I had it. It cheated.", "Next time, red dot. Next time."])); }, 380); set("sit", 3); });
      if (perch) leapTo(null, chase); else chase(); }
    tapT = t;
  }, {passive:true});
  const lane = document.getElementById("lane"); if (lane) lane.addEventListener("scroll", () => { const t = now(), v = Math.abs(lane.scrollTop - scY) / Math.max(.016, t - scT); scY = lane.scrollTop; scT = t; if (!busy && v > 4200 && t - startle > 6 && mode !== "run" && mode !== "jump"){ startle = t; hop(); say(pick(["!", "Warn a cat first.", "Easy. I was mid-thought."]), 1.5); if (mode === "nap") set("sit", 2.5); } }, {passive:true});
  addEventListener("pagehide", () => { try{ sessionStorage.setItem("lane-cat", JSON.stringify({x, dir})); }catch(_){} });
  size(); x = Math.max(cw() / 2, Math.min(innerWidth - cw() / 2, x)); y = groundY(); set("walk", 4); requestAnimationFrame(frame);
  window.__cat = {get s(){ return {x:Math.round(x), y:Math.round(y), dir, mode, pose:poseName, busy, k, perch:perch ? (perch.id || perch.tagName + "." + (perch.className.baseVal != null ? perch.className.baseVal : perch.className)) : null}; }, set, bored, runTo, wander, leapTo, force(r){ const o = Math.random; Math.random = () => r; try{ bored(); } finally { Math.random = o; } }};
})();
