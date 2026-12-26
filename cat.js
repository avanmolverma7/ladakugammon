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
#catFab{position:fixed;right:10px;bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:13;width:50px;height:50px;min-height:0;padding:0;border-radius:50%;border:1px solid #c9a45c;background:rgba(14,24,50,.94);font-size:24px;line-height:1;box-shadow:0 8px 18px rgba(0,0,0,.5);touch-action:manipulation}
#catFab[hidden],#catTray[hidden]{display:none}
#catTray{position:fixed;right:10px;bottom:calc(154px + env(safe-area-inset-bottom,0px));z-index:13;width:236px;max-width:calc(100vw - 20px);padding:10px;border-radius:20px;background:rgba(14,24,50,.97);border:1px solid #c9a45c;box-shadow:0 14px 30px rgba(0,0,0,.6);display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#catTray button{position:static;width:auto;height:auto;min-height:62px;padding:6px 2px;border-radius:14px;border:1px solid #33457a;background:#14224a;font-size:24px;line-height:1.1;box-shadow:none;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:#f4ecdf}
#catTray button small{font:800 11px Nunito,system-ui,sans-serif;color:#bfd7f2;letter-spacing:.3px}
#catTray button.on{background:#a03058;border-color:#e8738f}
#catTray{max-height:calc(100vh - 170px);overflow:auto}
#catTray button{min-height:54px}
#catAdopt{position:fixed;inset:0;z-index:14;display:flex;align-items:flex-start;justify-content:center;padding:70px 16px 16px;background:rgba(4,7,16,.55)}
#catAdopt[hidden]{display:none}
#catAdopt form{width:100%;max-width:340px;padding:16px;border-radius:22px;background:#f4ecdf;color:#231a0a;box-shadow:0 20px 44px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:10px;font:700 14px/1.35 Nunito,system-ui,sans-serif}
#catAdopt h3{margin:0;font:800 26px/1.05 "Baloo 2",system-ui,sans-serif;color:#231a0a}
#catAdopt label{font-size:11px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#8a5a22}
#catAdopt input{min-height:44px;border-radius:12px;border:2px solid #c9a45c;padding:0 12px;font:700 18px Nunito,system-ui,sans-serif;color:#231a0a;background:#fffaf0;width:100%}
#catAdopt .sw{display:flex;gap:8px;flex-wrap:wrap}
#catAdopt .sw button{width:42px;height:42px;min-height:0;padding:0;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #b9a27a;flex:none}
#catAdopt .sw button[aria-pressed="true"]{box-shadow:0 0 0 3px #a03058}
#catAdopt .go{min-height:50px;border-radius:16px;border:1px solid #8a6a2a;background:linear-gradient(#e2c27a,#b88e3e);color:#1d1404;font:800 17px Nunito,system-ui,sans-serif;box-shadow:none}
#catAdopt .no{min-height:0;padding:4px;background:none;border:0;box-shadow:none;color:#6b5324;font:700 13px Nunito,system-ui,sans-serif;text-decoration:underline}
.catBed{position:fixed;z-index:12;width:112px;height:44px;touch-action:none;cursor:grab}.catBed svg{width:100%;height:100%;display:block;filter:drop-shadow(0 4px 5px rgba(0,0,0,.5))}
#catCard{grid-column:1/-1;padding:10px 12px;border-radius:16px;background:#f4ecdf;color:#231a0a;font:700 13px/1.3 Nunito,system-ui,sans-serif;box-shadow:0 8px 18px rgba(0,0,0,.5)}
#catCard b{font:800 17px "Baloo 2",system-ui,sans-serif}
#catCard .bar{height:8px;border-radius:9px;background:#d9cbb0;margin:5px 0;overflow:hidden}#catCard .bar i{display:block;height:100%;background:#d98b3d;border-radius:9px;transition:width .5s}
#catCard .loot{font-size:19px;letter-spacing:1px;line-height:1.35;margin-top:4px}#catCard .loot s{text-decoration:none;opacity:.22;filter:grayscale(1)}
#catLaser{position:fixed;inset:0;z-index:10;touch-action:none;cursor:crosshair}
#catLaser:after{content:"Drag your finger. She hunts. Tap 🔦 to stop.";position:absolute;left:50%;top:86px;transform:translateX(-50%);width:max-content;max-width:90%;padding:5px 14px;border-radius:999px;background:rgba(7,11,24,.88);border:1px solid rgba(255,90,90,.6);color:#ffd9d9;font:700 13px Nunito,system-ui,sans-serif}
.catBall{position:fixed;left:0;top:0;z-index:12;width:38px;height:38px;font-size:34px;line-height:38px;text-align:center;touch-action:none;cursor:grab;will-change:transform;-webkit-user-select:none;user-select:none}
.catGift{position:fixed;z-index:12;font-size:30px;line-height:1;cursor:pointer;background:none;border:0;padding:6px;min-height:0;box-shadow:none;filter:drop-shadow(0 0 8px #f6d77c);animation:catGift .7s ease-in-out infinite alternate}@keyframes catGift{to{transform:translateY(-6px) scale(1.12)}}
.catLangur{position:fixed;z-index:10;width:124px;height:124px;pointer-events:none;will-change:transform}.catLangur svg{animation:langurHop .3s ease-in-out infinite alternate}@keyframes langurHop{to{translate:0 -10px}}
.catLangur svg{width:100%;height:100%;display:block;filter:drop-shadow(0 4px 5px rgba(0,0,0,.5))}
.catLangur.flip svg{transform:scaleX(-1)}
.catToy.treat{transition:top .7s cubic-bezier(.5,0,1,.6),transform .5s,opacity .5s;font-size:26px;width:34px;text-align:center}
.catToy.treat svg{width:34px;height:34px;display:block}
.catToy.treat small{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);width:max-content;padding:2px 8px;border-radius:999px;background:rgba(7,11,24,.85);color:#f0d79a;font:700 11px Nunito,system-ui,sans-serif}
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
  const LW = 150, LH = 100, G = 93, INK = "#3a2412";
  // her coat and collar are the owner's choice
  const COATS = {ginger:["Ginger", "#d98b3d", "#b0622a", "#a85c26", "#f7e8d2", "#c97c32", "#e5a45c"], grey:["Grey tabby", "#9a9da6", "#666a75", "#74777f", "#f1efe9", "#8a8d97", "#b3b6bd"], brown:["Brown tabby", "#a9825a", "#6b4a2f", "#7a5a3c", "#f1e4cf", "#96714b", "#c09a72"], black:["Tuxedo", "#2c2c36", "#17171e", "#1d1d25", "#f1efe9", "#24242d", "#3a3a46"], white:["White", "#f1ece2", "#d3ccbd", "#cbc4b5", "#ffffff", "#e6e0d3", "#f7f3ea"], cream:["Cream", "#e9cfa4", "#c9a877", "#c4a473", "#fff6e6", "#dcbf90", "#f1dcb8"]};
  const COLLARS = {red:"#c8323c", teal:"#1f9aa0", yellow:"#e9b82e", pink:"#e8738f", purple:"#7d4fc4"};
  let GIN, DRK, FAR, CRM, TOPC, MIDC, COLLAR = COLLARS.red, coat = "ginger", collar = "red";
  function dress(c, k){ coat = COATS[c] ? c : "ginger"; collar = COLLARS[k] ? k : "red"; [, GIN, DRK, FAR, CRM, TOPC, MIDC] = COATS[coat]; COLLAR = COLLARS[collar]; }
  try{ dress(localStorage.getItem("lane-cat-coat"), localStorage.getItem("lane-cat-collar")); }catch(_){ dress(); }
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
    const top = Math.min(P.hy, P.sy) - 14, bot = Math.max(P.hy, P.sy) + 15, gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, TOPC); gr.addColorStop(.35, GIN); gr.addColorStop(.72, MIDC); gr.addColorStop(1, CRM);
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
    if (open > .18){ g.fillStyle = "#f6c945"; g.beginPath(); g.ellipse(ex, ey, 2.9, 3 * open, -.15, 0, 7); g.fill(); g.strokeStyle = INK; g.lineWidth = .9; g.stroke(); g.fillStyle = "#14100a"; g.beginPath(); g.ellipse(ex + .5 + look, ey, mode === "zoom" ? 2.3 : 1, 2.5 * open, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(ex - .6, ey - 1.1, .65, 0, 7); g.fill(); }
    else { g.strokeStyle = INK; g.lineWidth = 1.2; g.beginPath(); g.moveTo(ex - 3, ey); g.quadraticCurveTo(ex, ey + 2.2, ex + 3, ey - .4); g.stroke(); }
    g.strokeStyle = "rgba(255,250,240,.85)"; g.lineWidth = .55; for (const o of [-2.5, 1, 4.5]){ g.beginPath(); g.moveTo(kx + 9.5, ky + 4); g.lineTo(kx + 22, ky + 3 + o); g.stroke(); }
    acc(kx, ky);
    P.hx = hx; P.hy = hy0; P.sy = sy0;
  }
  // what she wears depends on how good friends you are
  function acc(kx, ky){
    const L = level(); if (L < 2 && !since) return;
    const ax = P.sx + 5, ay = P.sy - 3, bx = kx - 2, by = ky + 3, a = Math.atan2(by - ay, bx - ax), nx = lerp(ax, bx, .6), ny = lerp(ay, by, .6), px = Math.sin(a), py = -Math.cos(a), sg = py > 0 ? 1 : -1;
    g.strokeStyle = COLLAR; g.lineWidth = 3.4; g.lineCap = "round"; g.beginPath(); g.moveTo(nx + px * 7.2, ny + py * 7.2); g.lineTo(nx - px * 7.2, ny - py * 7.2); g.stroke();
    g.fillStyle = "#f2bf45"; g.beginPath(); g.arc(nx + px * sg * 8.6, ny + py * sg * 8.6, 2.4, 0, 7); g.fill(); g.strokeStyle = "#8a6212"; g.lineWidth = .7; g.stroke();
    if (L >= 4 && document.body.classList.contains("onAir")){ g.fillStyle = "#111"; g.beginPath(); g.roundRect(kx - .2, ky - 5.6, 8.2, 5.6, 2); g.fill(); g.strokeStyle = "#111"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(kx, ky - 3.6); g.lineTo(kx - 8, ky - 5); g.stroke(); g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(kx + 1.4, ky - 4.6, 2.2, 1); }
    if (L >= 5){ g.fillStyle = "#f2bf45"; g.strokeStyle = "#a8791a"; g.lineWidth = .8; g.beginPath(); g.moveTo(kx - 5, ky - 10); g.lineTo(kx - 6, ky - 17.5); g.lineTo(kx - 2.6, ky - 14); g.lineTo(kx, ky - 19); g.lineTo(kx + 2.6, ky - 14); g.lineTo(kx + 6, ky - 17.5); g.lineTo(kx + 5, ky - 10); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#c8323c"; g.beginPath(); g.arc(kx, ky - 12.4, 1.1, 0, 7); g.fill(); }
  }
  const blink = t => { const m = t % 4.3; return m > 4.1 ? Math.abs(m - 4.2) / .1 : 1; };

  /* ---------- behaviour: the whole page is hers. She walks along the ground and along the tops of things, and leaps between them. ---------- */
  const LINES = ["Meow. That's all you're getting.", "I run this lane. The Thar just parks here.", "The black one on the roof is my cousin. Lazy.", "Pet me again. I dare you.", "I knocked the Computer's dice off the table. You're welcome.", "No, I will not fetch.", "I've seen you play backgammon. Bold.", "Is that rice lager? Asking for me.", "I wasn't following you. We were going the same way.", "The cow owes me money.", "Ladaku Vimaan? I'm the co-pilot.", "I heard about the Lancer. I'd have ridden shotgun.", "Everything here is furniture. Including this.", "Nahi.", "I say no to most things too. We'd have got along as babies.", "I was asleep. This had better be food."];
  const KNOCK = ["It was in my way.", "Gravity check. Still works.", "That was the Computer's. Probably.", "I don't know how that happened.", "It looked at me funny."];
  const PERCHES = "h1,h2,h3,h4,button,a.btn,p.lead,#fm,#order,#hud,#foot,#chain,.gag,.chap,.flight,#tally,#quizBox,#lieBox,g.shop,g.board,#stage canvas,#top,#dash,#map,#controls,#status,.strip,#boardwrap,#sheet,#title,#score";
  const safe = document.createElement("div"); safe.id = "catSafe"; document.body.appendChild(safe);
  let saved = null; try{ saved = JSON.parse(sessionStorage.getItem("lane-cat") || "null"); }catch(_){}
  let x = saved ? saved.x : 70, y = innerHeight, dir = saved ? saved.dir : 1, mode = "walk", until = 0, target = null, after = null, last = 0, pawT = 0, pets = 0, sayT = 0, li = Math.floor(Math.random() * LINES.length), toy = null, scT = 0, scY = 0, startle = 0, up = 0, hopT = -1, hopH = 36, look = 0, k = 0, busy = false, dpr = 0, perch = null, lx = 0, jump = null, sa = 0, saT = 0, drag = null, vy = 0, treats = 0, name = "";
  try{ name = localStorage.getItem("lane-cat-name") || ""; treats = +(localStorage.getItem("lane-cat-treats") || 0); }catch(_){}
  const nameForm = cat.querySelector("#catName"), treatBtn = document.createElement("button"); treatBtn.id = "catTreat"; treatBtn.type = "button"; treatBtn.textContent = "🐟"; treatBtn.setAttribute("aria-label", "Give the cat a treat"); treatBtn.hidden = true; document.body.appendChild(treatBtn);
  const cw = () => LW * k;
  const isBusy = () => page !== "home" || !document.body.classList.contains("onLane");
  function size(){ busy = isBusy(); const nk = busy ? .6 : .92, nd = Math.min(3, window.devicePixelRatio || 1); cat.classList.toggle("busy", busy); fab.hidden = busy; if (busy && !tray.hidden) closeTray(); if (nk === k && nd === dpr) return; k = nk; dpr = nd; cv.width = Math.round(LW * k * dpr); cv.height = Math.round(LH * k * dpr); cv.style.width = LW * k + "px"; cv.style.height = LH * k + "px"; }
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
  // zoomies: no warning, no reason, several laps, up and over anything in the way, then she pretends it never happened
  let zoomN = 0;
  function zoomies(){
    if (mode === "held" || mode === "fall" || mode === "jump" || langur) return; target = null; after = null; clearToy(); zoomN = 5 + Math.floor(Math.random() * 5); if (Math.random() < .5) dir = -dir;
    say(pick(["ZOOMIES.", "No reason. Just fast.", "3 a.m. energy.", "CAN'T STOP.", "WHEEEEE."]), 1.5); set("zoom", 30, "run"); hop(22); if (!busy) meow();
  }
  function endZoom(){ set("sit", 1.3); setTimeout(() => { if (mode !== "sit") return; set("sit", 3.2, "groom"); say(pick(["That never happened.", "I meant to do all of that.", "What? I've been sitting here the whole time.", "Don't look at me."]), 3); }, 1100); }
  function wander(){ const el = Math.random() < (perch ? .45 : .9) ? findPerch() : null; if (el || perch) leapTo(el); else set("walk", 5); }
  function clearToy(){ if (toy){ const t = toy; toy = null; t.style.opacity = 0; setTimeout(() => t.remove(), 700); } }
  function putToy(e, cls){ clearToy(); const t = document.createElement("span"); t.className = "catToy " + (cls || ""); t.textContent = e; const tx = x < innerWidth / 2 ? x + 110 + Math.random() * 50 : x - 150 - Math.random() * 50; t.style.left = Math.max(8, Math.min(innerWidth - 54, tx)) + "px"; t.style.bottom = (sa + up + 3) + "px"; document.body.appendChild(t); toy = t; return parseFloat(t.style.left); }
  function bored(){
    { const h = new Date().getHours(); if (Math.random() < (h >= 21 || h < 5 ? .14 : .05)) return zoomies(); }
    // very late the lane sleeps, and so does she; a pat still wakes her
    { const l = document.getElementById("lane"); if (l && !l.hidden && l.dataset.h === "late" && !busy && !langur && !perch && Math.random() < .75){ set("nap", 25 + Math.random() * 25); return say("z z z", 3); } }
    if (!busy && !langur && Math.random() < .07) return langoor();
    if (!busy && !perch && !gift && level() >= 3 && Math.random() < .14) return bring();
    const r = Math.random();
    if (r < .18) set("sit", 3 + Math.random() * 3);
    else if (r < .30) set("sit", 3.4, "groom");
    else if (r < .42){ if (bed && !perch && !busy){ runTo(bedX(), () => { set("nap", 9 + Math.random() * 5); say("z z z", 3); }, true); } else { set("nap", 7 + Math.random() * 4); say("z z z", 3); } }
    else if (r < .72 || perch) wander();
    else if (r < .84 || busy) zoomies();
    else if (r < .93){ const tx = putToy(pick(["☕", "🥛", "🍺", "🪴", "🎲", "🧶"])), side = tx > x ? 1 : -1; runTo(side > 0 ? tx - cw() * .5 + 8 : tx + 30 + cw() * .5 - 8, () => { dir = side; set("sit", 2.8); setTimeout(() => { if (!toy) return; poseName = "swipe"; setTimeout(() => { if (!toy) return; const t = toy; toy = null; t.style.setProperty("--kx", side * 130 + "px"); t.style.setProperty("--kr", side * 260 + "deg"); t.classList.add("gone"); setTimeout(() => t.remove(), 950); say(pick(KNOCK)); setTimeout(() => { if (mode === "sit") poseName = "sit"; }, 350); }, 420); }, 900); }, true); }
    else { const tx = putToy("📦", "front"); runTo(tx + 23, () => { set("sit", 7); say("If it fits, I sit."); setTimeout(clearToy, 6800); }, true); }
  }
  function frame(){
    const t = now(), dt = Math.min(.05, t - last); last = t;
    if (!document.hidden){
      size(); if (t > saT){ saT = t + 2; sa = safe.getBoundingClientRect().height || 0; }
      const dock = !busy && document.getElementById("radio"); up = dock && !dock.hidden && !document.body.classList.contains("jQuiet") ? dock.getBoundingClientRect().height + 8 : 0;
      let v = 0; langStep(dt); bedStep();
      if (mode === "held"){ x = Math.max(20, Math.min(innerWidth - 20, x)); }
      else if (mode === "fall"){
        vy += 2400 * dt; const py = y; y += vy * dt; x += fvx * dt; if (x < 24){ x = 24; fvx = Math.abs(fvx) * .6; bonk(); } else if (x > innerWidth - 24){ x = innerWidth - 24; fvx = -Math.abs(fvx) * .6; bonk(); } if (y < 96 && vy < 0) vy = -vy * .4; if (Math.abs(fvx) > 30) dir = fvx > 0 ? 1 : -1; let by = groundY(), bel = null;
        document.querySelectorAll(PERCHES).forEach(el => { const r = el.getBoundingClientRect(); if (okRect(r) && x > r.left + 12 && x < r.right - 12 && r.top + 1 >= py - 2 && r.top + 1 < by){ const hit = document.elementFromPoint(x, r.top + 3); if (hit && (hit === el || el.contains(hit) || hit.contains(el) || cat.contains(hit))){ by = r.top + 1; bel = el; } } });
        if (y >= by){ y = by; fvx = 0; bonk(); perch = bel; if (bel) lx = x - bel.getBoundingClientRect().left; set("sit", 2.6); hop(10); try{ navigator.vibrate && navigator.vibrate(20); }catch(_){} say(pick(["Rude.", "I meant to do that.", "Landed it. Obviously.", "We will not speak of this.", name ? name + " does not get carried." : "I do not get carried."])); }
      }
      else if (mode === "jump" && jump){
        const p = Math.min(1, (t - jump.t0) / jump.dur); let tx2, ty2;
        if (jump.el){ const r = jump.el.getBoundingClientRect(); tx2 = r.left + jump.tl; ty2 = r.top + 1; } else { tx2 = jump.gx; ty2 = groundY(); }
        const e2 = p * p * (3 - 2 * p), arc = Math.max(46, Math.abs(ty2 - jump.y0) * .3); x = lerp(jump.x0, tx2, e2); y = lerp(jump.y0, ty2, e2) - arc * Math.sin(Math.PI * p); if (Math.abs(tx2 - jump.x0) > 4) dir = tx2 > jump.x0 ? 1 : -1;
        if (p >= 1){ const j = jump; jump = null; perch = j.el && j.el.isConnected && okRect(j.el.getBoundingClientRect()) ? j.el : null; if (perch) lx = j.tl; y = surface().y; if (j.then) j.then(); else Math.random() < .5 ? set("sit", 2.5 + Math.random() * 3) : set("walk", 4 + Math.random() * 5); }
      } else if (playStep(t, dt)){ v = chaseV; }
      else {
        if (perch){ const r = perch.isConnected ? perch.getBoundingClientRect() : null; if (!r || !okRect(r) || r.left + lx < -30 || r.left + lx > innerWidth + 30){ leapTo(null); } else x = r.left + lx; }
        if (mode !== "jump"){
          const s = surface(); y = s.y;
          if ((mode === "run" || mode === "walkTo") && target !== null){ dir = target > x ? 1 : -1; v = mode === "run" ? 200 : 46; x += dir * v * dt; if (Math.abs(target - x) < 5 || t > until){ target = null; const f = after; after = null; if (f) f(); else set("sit", 3); } }
          else if (mode === "zoom"){ v = 350; x += dir * v * dt; let turned = false; if (x >= s.hi){ x = s.hi; dir = -1; turned = true; } else if (x <= s.lo){ x = s.lo; dir = 1; turned = true; }
            if (turned){ zoomN -= perch ? .5 : 1; if (zoomN <= 0) endZoom(); else if (Math.random() < .42){ const el = findPerch(); if (el || perch) leapTo(el, () => set("zoom", 30, "run")); } else if (Math.random() < .5) hop(26); }
            else if (Math.random() < dt * .9 && !(hopT >= 0 && t - hopT < .5)) hop(14 + Math.random() * 16); }
          else if (mode === "walk"){ v = 34 * (busy ? .8 : 1); x += dir * v * dt; if (x > s.hi){ x = s.hi; if (perch && Math.random() < .5) wander(); else dir = -1; } else if (x < s.lo){ x = s.lo; if (perch && Math.random() < .5) wander(); else dir = 1; } if (mode === "walk" && t > until) bored(); }
          else if (t > until){ if (mode === "nap"){ set("stretch", 1.4); say("Mmmrrp.", 1.2); if (Math.random() < .25) setTimeout(() => { if (mode === "walk" || mode === "stretch") zoomies(); }, 1700); } else { if (Math.random() < .35) dir = -dir; set("walk", 5 + Math.random() * 7); } }
          if (perch && mode !== "jump") lx = x - s.r.left;
        }
      }
      const T = POSE[poseName] || WALK, e = 1 - Math.exp(-dt * (poseName === "run" || poseName === "leap" ? 14 : 7)); for (const key in T) P[key] = lerp(P[key], T[key], e);
      phase += (v / k) / (P.stride / .6) * dt;
      if (v && !busy && !perch && t > pawT){ pawT = t + (mode === "run" || mode === "zoom" ? .1 : .42); const p = document.createElement("span"); p.className = "paw"; p.textContent = "🐾"; p.style.left = (x - (dir > 0 ? cw() * .28 : -cw() * .2)) + "px"; p.style.bottom = (sa + up) + "px"; p.style.transform = `rotate(${dir > 0 ? 90 : -90}deg)`; document.body.appendChild(p); setTimeout(() => p.remove(), 3000); }
      const hp = hopT >= 0 ? (t - hopT) / .5 : 1, hy = hp < 1 ? -hopH * Math.sin(Math.PI * hp) : 0;
      cat.style.transform = `translate(${(x - cw() / 2).toFixed(1)}px,${(y - G * k + hy).toFixed(1)}px)`;
      sayEl.style.left = Math.max(120 - (x - cw() / 2), Math.min(innerWidth - 120 - (x - cw() / 2), cw() / 2)) + "px";
      g.setTransform(dpr * k * dir, 0, 0, dpr * k, dir < 0 ? cv.width : 0, 0); draw(t, look * dir);
    }
    requestAnimationFrame(frame);
  }
  function hearts(n){ for (let i = 0; i < (n || 5); i++){ const h = document.createElement("span"); h.className = "catHeart"; h.textContent = "💛"; h.style.left = x + "px"; h.style.top = (y - 70) + "px"; h.style.setProperty("--dx", (Math.random() * 80 - 40) + "px"); h.style.animationDelay = i * .08 + "s"; document.body.appendChild(h); setTimeout(() => h.remove(), 1700); } }
  function pet(){
    if (now() < fiveT){ fiveT = 0; hop(18); tone(900, 1400, .08, .06); setTimeout(() => tone(1200, 1800, .1, .06), 90); say(pick(["High five. Don't tell the langoor.", "Smack. Nice.", "We're a team now."]), 2.4); hearts(4); addLove(1); set("sit", 2.5); return; }
    pets++; if (pets % 2) meow(); if (now() - petLoveT > 2){ petLoveT = now(); addLove(1); } if (mode !== "jump") hop(); try{ navigator.vibrate && navigator.vibrate(pets % 5 === 0 ? [20, 40, 20, 40, 20] : 15); }catch(_){}
    if (mode !== "jump"){ target = null; after = null; clearToy(); set("sit", 3); }
    if (!since && pets === 3){ sayEl.classList.remove("on"); openAdopt(); return; }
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
    if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 9){ drag.moved = true; nameForm.hidden = true; perch = null; jump = null; target = null; after = null; clearToy(); set("held", 999, "dangle"); say(pick(["Release. The. Cat.", "This is undignified.", "I have claws, you know.", "Fine. Carry me. Slowly."]), 2.2); }
    if (drag.moved){ if (Math.abs(e.clientX - x) > 3) dir = e.clientX > x ? 1 : -1; x = e.clientX; y = e.clientY + G * k * .45; (drag.h = drag.h || []).push([x, y, now()]); if (drag.h.length > 6) drag.h.shift(); }
  });
  const letGo = e => { if (!drag || (e && e.pointerId !== drag.id)) return; const d = drag; drag = null; if (!d.moved){ pet(); return; } vy = 0; fvx = 0; const h = d.h || []; if (h.length > 1){ const a = h[0], b = h[h.length - 1], tt = Math.max(.03, b[2] - a[2]); fvx = Math.max(-1700, Math.min(1700, (b[0] - a[0]) / tt)); vy = Math.max(-1900, Math.min(1500, (b[1] - a[1]) / tt)); } if (Math.hypot(fvx, vy) > 900){ say(pick(["WHEEE. I mean: how dare you.", "I can fly. I choose not to.", "Again. No. Yes. Again."]), 2.2); meow(); } set("fall", 9, "leap"); };
  cv.addEventListener("pointerup", letGo); cv.addEventListener("pointercancel", letGo);
  // treats: fish, and a Gujarati farsan plate, because of where she lives
  const TREATS = [
    {n:"ઢોકળા · dhokla", l:["Spongy. Suspicious. More.", "It bounced. I respect that."], svg:'<path d="M9 8q7-5 14 0" stroke="#3f8a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="5" y="9" width="22" height="16" rx="3" fill="#f2cf4a" stroke="#b8922a"/><g fill="#3a2a12"><circle cx="11" cy="14" r="1.2"/><circle cx="18" cy="12.5" r="1.2"/><circle cx="22" cy="18" r="1.2"/><circle cx="13" cy="20.5" r="1.2"/></g>'},
    {n:"fish", e:"🐟", l:["More.", "Acceptable.", "You may continue."]},
    {n:"જલેબી · jalebi", l:["Sticky whiskers. Worth it.", "Sweet. Like me, on a good day."], svg:'<g fill="none" stroke="#f08a1c" stroke-width="3.4" stroke-linecap="round"><circle cx="16" cy="16" r="3"/><path d="M16 9a7 7 0 1 1-7 7"/><path d="M9 16A11 11 0 1 0 20 5.6"/></g>'},
    {n:"ફાફડા · fafda", l:["Fafda without jalebi? Amateur.", "Sunday morning energy."], svg:'<g fill="none" stroke="#e9c25a" stroke-width="4.2" stroke-linecap="round"><path d="M5 9q5.5-4 11 0t11 0"/><path d="M5 16q5.5-4 11 0t11 0"/><path d="M5 23q5.5-4 11 0t11 0"/></g><path d="M22 27q4-2 6-7" stroke="#3f8a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/>'},
    {n:"ખાખરા · khakhra", l:["Crunch level: excellent.", "It broke. That's your fault."], svg:'<circle cx="16" cy="16" r="12.5" fill="#d6a05a" stroke="#8a5a22"/><g fill="#8a5a22"><circle cx="11" cy="12" r="1.6"/><circle cx="20" cy="10" r="1.2"/><circle cx="21" cy="19" r="1.8"/><circle cx="12" cy="21" r="1.3"/><circle cx="16" cy="15.5" r="1"/></g>'},
    {n:"થેપલા · thepla", l:["Travel food. Am I going somewhere?", "Pack six. For the road."], svg:'<circle cx="16" cy="16" r="12.5" fill="#dcae45" stroke="#9a6f1f"/><g fill="#4f8a35"><circle cx="10" cy="13" r="1.2"/><circle cx="15" cy="9" r="1.1"/><circle cx="21" cy="13" r="1.3"/><circle cx="19" cy="21" r="1.2"/><circle cx="12" cy="20" r="1.2"/></g><g fill="#8a5a22"><circle cx="16" cy="16" r="1.7"/><circle cx="23" cy="18" r="1.1"/></g>'},
    {n:"ખાંડવી · khandvi", l:["It unrolled. I'm not sorry.", "Slippery. Elegant. Gone."], svg:'<g fill="#f2cf4a" stroke="#b8922a"><circle cx="9" cy="18" r="6"/><circle cx="23" cy="18" r="6"/><circle cx="16" cy="13" r="6"/></g><g fill="none" stroke="#b8922a" stroke-width="1.2"><path d="M16 13a2.5 2.5 0 1 1-2.5 2"/><path d="M9 18a2.5 2.5 0 1 1-2.5 2"/><path d="M23 18a2.5 2.5 0 1 1-2.5 2"/></g><g fill="#3a2a12"><circle cx="14" cy="9" r="1"/><circle cx="20" cy="14" r="1"/></g>'}
  ]; let treatI = Math.floor(Math.random() * 7);
  treatBtn.addEventListener("click", () => {
    if (busy || mode === "held" || mode === "fall") return; clearToy(); const f = document.createElement("span"); f.className = "catToy treat"; const tr = TREATS[treatI++ % TREATS.length]; f.innerHTML = (tr.svg ? `<svg viewBox="0 0 32 32">${tr.svg}</svg>` : tr.e) + `<small>${tr.n}</small>`; const fx = 24 + Math.random() * (innerWidth - 84); f.style.left = fx + "px"; f.style.top = "70px"; document.body.appendChild(f); toy = f; requestAnimationFrame(() => { f.style.top = (groundY() - 36) + "px"; });
    const eat = () => { if (toy !== f) return; dir = fx + 17 > x ? 1 : -1; set("sit", 2.4, "groom"); setTimeout(() => { if (toy !== f) return; f.style.transform = "scale(0)"; f.style.opacity = 0; toy = null; setTimeout(() => f.remove(), 600); treats++; stat.t[tr.n] = (stat.t[tr.n] || 0) + 1; saveStat(); chirp(); addLove(3); try{ localStorage.setItem("lane-cat-treats", treats); }catch(_){} if (treats % 6 === 0){ say("Okay. We're friends. Tell no one."); hearts(); } else say(pick(tr.l)); if (Math.random() < .15) setTimeout(() => { if (mode === "sit" || mode === "walk") zoomies(); }, 2600); }, 1200); };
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
  /* ---------- toys, sounds, friendship and loot ---------- */
  let AC = null, muted = false, love = 0, loot = [], ball = null, laser = null, dot = null, batT = 0, idleBats = 0, chaseV = 0, fvx = 0, petLoveT = -9, gift = null, pounces = 0, since = 0, since0 = false, bed = null, callT = -99, fiveT = 0, stat = {t:{}, k:{}, lang:0, last:0};
  try{ since = +(localStorage.getItem("lane-cat-since") || 0); stat = Object.assign(stat, JSON.parse(localStorage.getItem("lane-cat-stat") || "{}")); stat.t = stat.t || {}; stat.k = stat.k || {}; }catch(_){}
  const saveStat = () => { try{ localStorage.setItem("lane-cat-stat", JSON.stringify(stat)); }catch(_){} };
  try{ love = +(localStorage.getItem("lane-cat-love") || 0); loot = JSON.parse(localStorage.getItem("lane-cat-loot") || "[]"); muted = localStorage.getItem("lane-cat-mute") === "1"; }catch(_){}
  const LV = [0, 8, 22, 45, 80, 130], PERK = ["", "", "She put her collar on for you.", "She'll start bringing you things.", "Sunglasses when the radio's on.", "A crown. She insisted.", "Maximum cat. There is nothing higher."];
  const LOOT = [["🧦", "A sock. Singular."], ["🪲", "It was alive. Briefly."], ["🍺", "A bottle cap. From the bar floor."], ["🎲", "The Computer's lucky die. Was."], ["🌸", "From the lotus pond. Don't tell the lotus."], ["🔑", "The Thar's spare key. Relax."], ["🪶", "The bird is fine. Probably."], ["🍪", "Half a biscuit. I had the other half."], ["🪙", "Found in an auto. Finders keepers."], ["📎", "Shiny."], ["🦴", "Not mine. I don't know whose."], ["🧸", "I've had this since I was small. Keep it safe."]];
  function level(){ let n = 1; for (let i = 1; i < LV.length; i++) if (love >= LV[i]) n = i + 1; return n; }
  function tone(f0, f1, d, vol, type){ if (muted) return; try{ AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), v = AC.createGain(), t = AC.currentTime; o.type = type || "triangle"; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(vol || .06, t + .03); v.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(v).connect(AC.destination); o.start(t); o.stop(t + d + .02); }catch(_){} }
  function meow(){ tone(640, 1020, .15, .05); setTimeout(() => tone(1020, 580, .3, .05), 140); }
  function chirp(){ tone(900, 1500, .1, .045); }
  function bonk(){ tone(210, 110, .1, .07, "sine"); }
  function addLove(n){ const a = level(); love += n; try{ localStorage.setItem("lane-cat-love", love); }catch(_){} const b = level(); if (b > a) setTimeout(() => { say(`Friendship level ${b}. ${PERK[b]}`, 4.2); hearts(8); chirp(); setTimeout(chirp, 140); setTimeout(chirp, 280); }, 900); card(); }
  // the paw button opens her things
  const mk = (tag, id, txt, label, cap) => { const e = document.createElement(tag); if (id) e.id = id; if (txt) e.textContent = txt; if (tag === "button"){ e.type = "button"; e.setAttribute("aria-label", label || ""); if (cap){ e.textContent = ""; const i = document.createElement("span"); i.textContent = txt; const c = document.createElement("small"); c.textContent = cap; e.append(i, c); } } return e; };
  const fab = mk("button", "catFab", "🐾", "Play with the cat"), tray = mk("div", "catTray"), cardEl = mk("div", "catCard"), yarnBtn = mk("button", "", "🧶", "Throw a ball of yarn", "Yarn"), laserBtn = mk("button", "", "🔦", "Laser pointer", "Laser"), langBtn = mk("button", "", "🐒", "A langoor shows up", "Langoor"), callBtn = mk("button", "", "📣", "Call her over", "Call her"), bedBtn = mk("button", "", "🛏️", "Place her bed", "Bed"), sitBtn = mk("button", "", "🪑", "Ask her to sit", "Sit"), spinBtn = mk("button", "", "🌀", "Ask her to spin", "Spin"), fiveBtn = mk("button", "", "🖐️", "Ask for a high five", "High five"), lookBtn = mk("button", "", "🎀", "Choose her name, coat and collar", "Adopt"), zoomBtn = mk("button", "", "⚡", "Set off the zoomies", "Zoomies"), muteBtn = mk("button", "", muted ? "🔕" : "🔔", "Cat sounds on or off", "Sound");
  fab.hidden = true; tray.hidden = true; treatBtn.hidden = false; treatBtn.textContent = ""; { const i = document.createElement("span"); i.textContent = "🐟"; const c = document.createElement("small"); c.textContent = "Treat"; treatBtn.append(i, c); } tray.append(cardEl, treatBtn, yarnBtn, laserBtn, callBtn, bedBtn, langBtn, sitBtn, spinBtn, fiveBtn, zoomBtn, lookBtn, muteBtn); zoomBtn.addEventListener("click", () => { tray.hidden = true; if (ball) toggleBall(); if (laser) toggleLaser(); zoomies(); }); langBtn.addEventListener("click", () => { tray.hidden = true; langoor(); }); document.body.append(tray, fab);
  function card(){
    const L = level(), lo = LV[L - 1], hi = LV[L] || lo, pc = L >= LV.length ? 100 : Math.round((love - lo) / (hi - lo) * 100), days = since ? Math.floor((Date.now() - since) / 864e5) + 1 : 0;
    let fav = "", fn = 0; for (const key in stat.t) if (stat.t[key] > fn){ fn = stat.t[key]; fav = key; }
    cardEl.innerHTML = `<b></b>${since ? ` · yours, day ${days}` : " · not adopted yet"}<div class="bar"><i style="width:${pc}%"></i></div>Friendship level ${L}. ${L >= LV.length ? PERK[L] : "Next: " + PERK[L + 1]}<br>${fav ? "Favourite: " + fav.split(" · ").pop() + ". " : ""}${stat.lang ? "Langoors seen off: " + stat.lang + ". " : ""}<div class="loot">${LOOT.map(l => loot.includes(l[0]) ? l[0] : `<s>${l[0]}</s>`).join("")}</div>Things she's brought you: ${loot.length} of ${LOOT.length}`; cardEl.querySelector("b").textContent = name || "The cat";
    callBtn.lastChild.textContent = name ? "Call " + name.slice(0, 7) : "Call her"; lookBtn.lastChild.textContent = since ? "Her look" : "Adopt"; bedBtn.classList.toggle("on", !!bed);
    for (const [b, key] of [[sitBtn, "sit"], [spinBtn, "spin"], [fiveBtn, "five"]]) b.lastChild.textContent = b.dataset.n + ((stat.k[key] || 0) >= 3 ? " ✓" : " " + "●".repeat(stat.k[key] || 0) + "○".repeat(3 - (stat.k[key] || 0)));
  }
  function closeTray(){ tray.hidden = true; if (laser) toggleLaser(); }
  fab.addEventListener("click", () => { if (tray.hidden){ card(); tray.hidden = false; } else tray.hidden = true; });
  muteBtn.addEventListener("click", () => { muted = !muted; muteBtn.firstChild.textContent = muted ? "🔕" : "🔔"; try{ localStorage.setItem("lane-cat-mute", muted ? "1" : "0"); }catch(_){} if (!muted) meow(); });
  // yarn: a real ball. Throw it; she bats it back.
  function toggleBall(){
    if (ball){ ball.el.remove(); ball = null; yarnBtn.classList.remove("on"); return; }
    const e = mk("span"); e.className = "catBall"; e.textContent = "🧶"; document.body.appendChild(e); ball = {el:e, x:innerWidth / 2, y:130, vx:(Math.random() - .5) * 360, vy:0, held:false, thrown:true, h:[]}; yarnBtn.classList.add("on"); idleBats = 0; say("Oh. OH. Is that yarn.", 1.6);
    e.addEventListener("pointerdown", ev => { ev.preventDefault(); ev.stopPropagation(); ball.held = true; ball.h = []; try{ e.setPointerCapture(ev.pointerId); }catch(_){} });
    e.addEventListener("pointermove", ev => { if (!ball || !ball.held) return; ball.x = ev.clientX; ball.y = ev.clientY; ball.h.push([ball.x, ball.y, now()]); if (ball.h.length > 6) ball.h.shift(); });
    const up = () => { if (!ball || !ball.held) return; ball.held = false; const h = ball.h; ball.vx = ball.vy = 0; if (h.length > 1){ const a = h[0], b = h[h.length - 1], tt = Math.max(.03, b[2] - a[2]); ball.vx = Math.max(-1800, Math.min(1800, (b[0] - a[0]) / tt)); ball.vy = Math.max(-1900, Math.min(1500, (b[1] - a[1]) / tt)); } ball.thrown = true; idleBats = 0; };
    e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up);
  }
  yarnBtn.addEventListener("click", toggleBall);
  function ballStep(dt){
    if (!ball) return; const b = ball, r = 19, gy = groundY() - r;
    if (!b.held){ b.vy += 1900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > gy){ b.y = gy; if (b.vy > 140){ b.vy *= -.55; } else b.vy = 0; b.vx *= Math.max(0, 1 - 2.4 * dt); } if (b.x < r){ b.x = r; b.vx = Math.abs(b.vx) * .7; } else if (b.x > innerWidth - r){ b.x = innerWidth - r; b.vx = -Math.abs(b.vx) * .7; } if (b.y < 70 && b.vy < 0) b.vy = -b.vy * .5; }
    b.el.style.transform = `translate(${(b.x - r).toFixed(1)}px,${(b.y - r).toFixed(1)}px) rotate(${(b.x * 2.4).toFixed(0)}deg)`;
  }
  // laser: while it's on, your finger is the red dot
  function toggleLaser(){
    if (laser){ laser.remove(); laser = null; if (dot){ dot.el.remove(); dot = null; } laserBtn.classList.remove("on"); return; }
    laser = mk("div", "catLaser"); document.body.appendChild(laser); laserBtn.classList.add("on"); if (ball) toggleBall();
    const mv = e => { if (!dot){ const d = mk("span"); d.className = "catDot"; document.body.appendChild(d); dot = {el:d, x:0, y:0}; } dot.x = e.clientX; dot.y = e.clientY; dot.el.style.left = (dot.x - 6) + "px"; dot.el.style.top = (dot.y - 6) + "px"; }, end = () => { if (dot){ dot.el.remove(); dot = null; } };
    laser.addEventListener("pointerdown", e => { e.preventDefault(); try{ laser.setPointerCapture(e.pointerId); }catch(_){} mv(e); }); laser.addEventListener("pointermove", e => { if (dot) mv(e); }); laser.addEventListener("pointerup", end); laser.addEventListener("pointercancel", end);
  }
  laserBtn.addEventListener("click", toggleLaser);
  // if there is something to hunt, she hunts it
  function playStep(t, dt){
    ballStep(dt);
    if (busy || langur || mode === "held" || mode === "fall" || mode === "jump" || !nameForm.hidden) return false;
    let tx = null, ty = 0, kind = null;
    if (dot){ tx = dot.x; ty = dot.y; kind = "dot"; } else if (ball && !ball.held && (Math.hypot(ball.vx, ball.vy) > 40 || idleBats < 3)){ tx = ball.x; ty = ball.y; kind = "ball"; }
    if (!kind){ if (mode === "chase"){ set("sit", 2.5); if (ball && idleBats >= 3) say(pick(["Your turn. I'm not a dog.", "Throw it properly this time.", "I'll wait."]), 2.4); } return false; }
    if (perch){ leapTo(null); return true; }
    if (mode !== "chase"){ target = null; after = null; clearToy(); set("chase", 999, "run"); }
    const s = surface(), d = tx - x; y = s.y;
    if (Math.abs(d) > cw() * .28){ dir = d > 0 ? 1 : -1; chaseV = 215; x = Math.max(s.lo, Math.min(s.hi, x + dir * chaseV * dt)); poseName = "run"; } else { chaseV = 0; poseName = "sit"; }
    if (Math.abs(d) < cw() * .45 && t > batT && !(hopT >= 0 && t - hopT < .5)){
      if (kind === "ball" && ball.y > groundY() - 96){ batT = t + .55; if (ball.thrown){ ball.thrown = false; addLove(1); } else idleBats++; ball.vx = (Math.random() < .5 ? -1 : 1) * (260 + Math.random() * 360); ball.vy = -(540 + Math.random() * 380); hop(26); chirp(); }
      else if (kind === "dot"){ batT = t + .7; hop(Math.max(30, Math.min(300, groundY() - ty))); if (++pounces % 4 === 0){ addLove(1); chirp(); } }
    }
    return true;
  }
  // a langoor turns up. She has never once let that slide.
  let langur = null;
  function langoor(){
    if (busy || langur || mode === "held" || mode === "fall" || mode === "jump") return; clearToy();
    const right = x < innerWidth / 2, m = mk("span"); m.className = "catLangur" + (right ? " flip" : ""); m.innerHTML = '<svg viewBox="0 0 54 54"><path d="M14,40 C2,40 0,22 8,12" fill="none" stroke="#a9a498" stroke-width="4" stroke-linecap="round"/><ellipse cx="26" cy="36" rx="12" ry="13" fill="#bdb8ab"/><path d="M18,46 l-3,6 h7z M32,46 l3,6 h-7z" fill="#2a2622"/><path d="M34,32 q9,2 10,10" fill="none" stroke="#bdb8ab" stroke-width="5" stroke-linecap="round"/><circle cx="44" cy="43" r="3" fill="#2a2622"/><circle cx="34" cy="17" r="11" fill="#d6d1c4"/><ellipse cx="36" cy="18" rx="7" ry="7.5" fill="#2a2622"/><circle cx="33.5" cy="16" r="1.5" fill="#f4ecdf"/><circle cx="39" cy="16" r="1.5" fill="#f4ecdf"/><path d="M34,22 q2.5,2 5,0" fill="none" stroke="#f4ecdf" stroke-width="1"/><circle cx="24" cy="15" r="3" fill="#2a2622"/></svg>';
    if (ball) toggleBall(); if (laser) toggleLaser(); nameForm.hidden = true; if (mode === "chase") set("sit", 1);
    const LWD = 124, home = right ? innerWidth - LWD - 4 : 4; m.style.left = "0px"; m.style.top = (groundY() - 122) + "px"; m.style.transition = "none"; document.body.appendChild(m);
    langur = {el:m, x:right ? innerWidth + 10 : -LWD - 10, home, away:right ? 1 : -1, state:"enter", t:0, W:LWD, said:false}; m.style.transform = `translateX(${langur.x}px)`;
  }
  // he walks in, makes faces, and only leaves when she is nearly on him. Then she sees him all the way out.
  function langStep(dt){
    const l = langur; if (!l) return; l.t += dt; const mid = l.x + l.W / 2, gap = Math.abs(mid - x);
    if (l.state === "enter"){ l.x += -l.away * 190 * dt; if ((l.away > 0 && l.x <= l.home) || (l.away < 0 && l.x >= l.home)){ l.x = l.home; l.state = "taunt"; l.t = 0; } }
    else if (l.state === "taunt"){
      if (!l.said && l.t > .45 && mode !== "held" && mode !== "fall"){ l.said = true; say(pick(["LANGOOR.", "Not on my lane.", "Oh no you don't.", "You. Again.", "Twice my size. Half my nerve."]), 1.8); meow();
        const go = () => runTo(l.away > 0 ? innerWidth : 0, () => { dir = l.away; set("sit", 3.2); say(pick(["And stay out.", "Undefeated.", "Every. Single. Time.", "The lane is safe. You're welcome."]), 3); chirp(); addLove(1); stat.lang++; saveStat(); });
        if (mode === "jump" && jump) jump.then = go; else perch ? leapTo(null, go) : go(); }
      if ((l.said && gap < 150 && (mode === "run" || l.t > 2.5)) || l.t > 10){ l.state = "flee"; l.el.classList.toggle("flip"); }
    }
    else { l.x += l.away * (gap < 170 ? 330 : 240) * dt; if (l.x > innerWidth + 20 || l.x < -l.W - 20){ l.el.remove(); langur = null; return; } }
    l.el.style.top = (groundY() - 122) + "px"; l.el.style.transform = `translateX(${l.x.toFixed(1)}px)`;
  }
  function bring(){
    const left = LOOT.filter(l => !loot.includes(l[0])), it = left.length ? pick(left) : pick(LOOT), b = mk("button", "", it[0], "Take what the cat brought"); b.className = "catGift";
    b.style.left = Math.max(8, Math.min(innerWidth - 52, x + dir * cw() * .5 - 20)) + "px"; b.style.top = (groundY() - 46) + "px"; document.body.appendChild(b); gift = b; set("sit", 6); say("I brought you this. Tap it.", 3.6); chirp();
    const gone = setTimeout(() => { if (gift === b){ b.remove(); gift = null; } }, 20000);
    b.addEventListener("click", () => { clearTimeout(gone); b.remove(); gift = null; if (!loot.includes(it[0])){ loot.push(it[0]); try{ localStorage.setItem("lane-cat-loot", JSON.stringify(loot)); }catch(_){} } say(it[1], 3.8); hearts(3); addLove(2); });
  }
  /* ---------- making her yours: adoption, her look, her bed, calling her, tricks ---------- */
  sitBtn.dataset.n = "Sit"; spinBtn.dataset.n = "Spin"; fiveBtn.dataset.n = "High five";
  const adopt = mk("div", "catAdopt"); adopt.hidden = true; document.body.appendChild(adopt);
  function openAdopt(){
    tray.hidden = true; if (mode !== "jump" && mode !== "held" && mode !== "fall") set("sit", 120);
    adopt.innerHTML = `<form><h3>${since ? "Her look" : "Make her yours"}</h3><div>${since ? "Change anything. She'll complain, then get used to it." : "She's been hanging around your lane for a while. She'd like to stay."}</div><label for="catNm">Her name</label><input id="catNm" maxlength="12" autocomplete="off" placeholder="What do you call her?"><label>Her coat</label><div class="sw" data-k="coat">${Object.keys(COATS).map(c => `<button type="button" data-v="${c}" title="${COATS[c][0]}" aria-label="${COATS[c][0]}" style="background:linear-gradient(135deg,${COATS[c][1]} 55%,${COATS[c][4]} 56%)"></button>`).join("")}</div><label>Her collar</label><div class="sw" data-k="collar">${Object.keys(COLLARS).map(c => `<button type="button" data-v="${c}" aria-label="${c} collar" style="background:${COLLARS[c]}"></button>`).join("")}</div><button class="go">${since ? "Done" : "She's mine"}</button>${since ? "" : '<button type="button" class="no">Not yet</button>'}</form>`;
    adopt.querySelector("input").value = name; const mark = () => adopt.querySelectorAll(".sw button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === (b.parentNode.dataset.k === "coat" ? coat : collar)));
    adopt.querySelectorAll(".sw button").forEach(b => b.addEventListener("click", () => { b.parentNode.dataset.k === "coat" ? dress(b.dataset.v, collar) : dress(coat, b.dataset.v); if (!since) since0 = true; mark(); hop(14); }));
    const no = adopt.querySelector(".no"); if (no) no.addEventListener("click", () => { adopt.hidden = true; since0 = false; say("Fine. I'll be around.", 2.4); set("sit", 2); });
    adopt.querySelector("form").addEventListener("submit", e => { e.preventDefault(); const first = !since, v = adopt.querySelector("input").value.trim().slice(0, 12); if (v) name = v; if (first) since = Date.now(); since0 = false;
      try{ localStorage.setItem("lane-cat-name", name); localStorage.setItem("lane-cat-coat", coat); localStorage.setItem("lane-cat-collar", collar); localStorage.setItem("lane-cat-since", since); }catch(_){}
      adopt.hidden = true; set("sit", 3.5); if (first){ say(name ? `${name}. Yours. It's official.` : "Yours. It's official.", 4); hearts(10); meow(); addLove(5); } else say(pick(["I look good. I always did.", "Acceptable.", "Don't touch the whiskers."]), 2.6); card(); });
    mark(); adopt.hidden = false;
  }
  adopt.addEventListener("pointerdown", e => e.stopPropagation());
  lookBtn.addEventListener("click", openAdopt);
  // call her
  callBtn.addEventListener("click", () => { tray.hidden = true; if (busy || mode === "held" || mode === "fall" || langur) return; clearToy(); tone(1300, 1900, .12, .04); setTimeout(() => tone(1300, 1900, .12, .04), 170);
    const come = () => runTo(innerWidth / 2, () => { set("sit", 3.5); say(pick(name ? [name + " reporting.", "You called?", "This had better be important.", "I was busy. I came anyway."] : ["You called?", "This had better be important.", "I was busy. I came anyway."]), 2.8); meow(); if (now() - callT > 30){ callT = now(); addLove(1); } });
    if (mode === "jump" && jump) jump.then = come; else perch ? leapTo(null, come) : come(); });
  // her bed: put it down, drag it where it should go, and that is where she naps
  const bedX = () => bed ? bed.x + 56 : innerWidth / 2;
  function placeBed(pct){ const e = mk("div"); e.className = "catBed"; e.innerHTML = '<svg viewBox="0 0 112 44"><ellipse cx="56" cy="30" rx="54" ry="13" fill="#7a4a22"/><path d="M4,28 q0,-20 20,-20 h64 q20,0 20,20 q-52,14 -104,0z" fill="#9a6230"/><ellipse cx="56" cy="27" rx="42" ry="9" fill="#f4e3c4"/><path d="M8,30 q48,16 96,0 v4 q-48,14 -96,0z" fill="#b7793d"/></svg>'; document.body.appendChild(e); bed = {el:e, x:Math.max(4, Math.min(innerWidth - 116, pct * innerWidth))};
    let dx = null; e.addEventListener("pointerdown", ev => { ev.preventDefault(); ev.stopPropagation(); dx = ev.clientX - bed.x; try{ e.setPointerCapture(ev.pointerId); }catch(_){} }); e.addEventListener("pointermove", ev => { if (dx === null) return; bed.x = Math.max(4, Math.min(innerWidth - 116, ev.clientX - dx)); }); const up = () => { if (dx === null) return; dx = null; try{ localStorage.setItem("lane-cat-bed", (bed.x / innerWidth).toFixed(3)); }catch(_){} }; e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up); }
  bedBtn.addEventListener("click", () => { tray.hidden = true; if (bed){ bed.el.remove(); bed = null; try{ localStorage.removeItem("lane-cat-bed"); }catch(_){} return; } placeBed(.08 + Math.random() * .5); try{ localStorage.setItem("lane-cat-bed", (bed.x / innerWidth).toFixed(3)); }catch(_){} say(pick(["A bed. For me. Finally.", "I'll allow it.", "Drag it somewhere with a view."]), 2.8);
    if (!busy && mode !== "held" && mode !== "fall" && mode !== "jump" && !langur){ const go = () => runTo(bedX(), () => set("nap", 8), true); perch ? leapTo(null, go) : go(); } });
  function bedStep(){ if (!bed) return; bed.el.hidden = busy; bed.el.style.left = bed.x + "px"; bed.el.style.top = (groundY() - 34) + "px"; }
  // tricks: she learns each one after three goes, and has opinions until then
  function trick(key){
    tray.hidden = true; if (busy || mode === "held" || mode === "fall" || mode === "jump" || langur) return; const n = stat.k[key] || 0, knows = n >= 3; target = null; after = null; clearToy();
    if (!knows && Math.random() > .45 + n * .2){ set("sit", 2.2); say(pick(["I don't do tricks.", "What's in it for me?", "Ask the dog.", "Maybe after a treat."]), 2.4); return; }
    if (key === "sit"){ set("sit", 4); say(knows ? "Sitting. Elegantly." : "Fine. Sitting.", 2); }
    else if (key === "spin"){ set("sit", 1.6, "walk"); let c = 0; const iv = setInterval(() => { dir = -dir; if (++c >= 6){ clearInterval(iv); hop(30); say(knows ? "Ta-da." : "Dizzy. Worth it?", 2); } }, 130); }
    else { set("sit", 4, "swipe"); fiveT = now() + 4; say("Up top. Tap my paw.", 3); }
    if (!knows){ stat.k[key] = n + 1; saveStat(); if (n + 1 >= 3) setTimeout(() => { say("Learned it. Don't make it weird.", 3); hearts(5); addLove(3); }, 2200); } chirp(); card();
  }
  sitBtn.addEventListener("click", () => trick("sit")); spinBtn.addEventListener("click", () => trick("spin")); fiveBtn.addEventListener("click", () => trick("five"));
  // hello again
  function hello(){
    if (busy) return; const nowMs = Date.now(), gap = stat.last ? (nowMs - stat.last) / 36e5 : -1, h = new Date().getHours(); stat.last = nowMs; saveStat(); const nm = name ? name + " " : "";
    if (gap < 0) return; if (gap > 40) say(`You were gone ${Math.round(gap / 24)} days. I counted.`, 4); else if (gap > 16) say(pick(["There you are. I kept your spot warm.", "You're back. I wasn't waiting. I was sitting near the door."]), 4); else if (gap > 1) say(h < 11 ? "Morning. Feed me first." : h > 21 ? "Up late again? Same." : "Back already? Good.", 3.2); else return;
    hop(20); meow();
  }
  setTimeout(hello, 1800);
  try{ const bp = localStorage.getItem("lane-cat-bed"); if (bp && page === "home") placeBed(+bp); }catch(_){}
  size(); x = Math.max(cw() / 2, Math.min(innerWidth - cw() / 2, x)); y = groundY(); set("walk", 4); requestAnimationFrame(frame);
  window.__cat = {zoomies, openAdopt, trick, get own(){ return {name, coat, collar, since, bed:!!bed, stat}; }, langoor, toggleBall, toggleLaser, addLove, bring, get love(){ return love; }, get ball(){ return ball; }, get s(){ return {x:Math.round(x), y:Math.round(y), dir, mode, pose:poseName, busy, k, perch:perch ? (perch.id || perch.tagName + "." + (perch.className.baseVal != null ? perch.className.baseVal : perch.className)) : null}; }, set, bored, runTo, wander, leapTo, force(r){ const o = Math.random; Math.random = () => r; try{ bored(); } finally { Math.random = o; } }};
})();
