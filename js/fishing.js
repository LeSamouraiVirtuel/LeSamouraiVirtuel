// Pêche sur glace (v98) : lac gelé, eau qui ondule, poissons plus lisibles, sons déjà en place (tone/sfx), jauge claire sur petit écran.
// 1) Attente : les petites touches sont des pièges ; on ferre au gros plouf et au « ! » (plus on est rapide, meilleur est le ferrage).
// 2) Combat : jauge de tension à garder dans le vert (maintenir = remonter, relâcher = donner du mou). Les poissons rares tirent
//    plus fort, préviennent avant un gros rush, et fatiguent en fin de combat. Trop forcer casse la ligne, trop de mou le laisse filer.
// 3) Prise : le poisson saute hors du trou, éclat de sa couleur de rareté, puis la carte de récompense. Une série relève un peu la difficulté.
const INK = '#1d2547', DISP = '"Lilita One", Fredoka, system-ui, sans-serif', BODY = 'Fredoka, system-ui, sans-serif';
const NERV = [.55, .8, 1.1, 1.45], GREEN = [.34, .28, .22, .17], WIN = [1.2, .95, .75, .6];
const RNAME = ['Commun', 'Rare', 'Épique', 'Légendaire'], RCOL = ['#c9d6e3', '#5aa2ff', '#c07bff', '#ffa040'], RINK = ['#2f3d4c', '#1f5fc4', '#7a2bc7', '#b85a00'];

/**
 * ctx : {roll(): poisson, rod: niveau de canne, nets(): filets en stock, useNet(): bool, onCatch(f, {perfect, combo}): html des gains,
 *        onMiss(f, why): html d'une offre éventuelle, canRecast(): bool, recast(): bool, sfx, tone, fishSvg(c, size), onClose()}
 */
export function openFishing(ctx){
  const root = document.createElement('div'); root.id = 'mg'; root.className = 'mg-fish';
  root.innerHTML = `<canvas></canvas><button class="mg-quit" aria-label="Quitter"></button>
    <div class="fx-hint"></div><button class="fx-net" hidden>Lancer le filet</button>
    <div class="mg-card fx-res" hidden></div>`;
  document.body.appendChild(root);
  const cv = root.querySelector('canvas'), x = cv.getContext('2d'), hint = root.querySelector('.fx-hint'), netBtn = root.querySelector('.fx-net'), card = root.querySelector('.fx-res');
  const dpr = Math.min(2, devicePixelRatio || 1); let W, H, bg = null;
  const resize = () => { W = root.clientWidth || innerWidth; H = root.clientHeight || innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; x.setTransform(dpr, 0, 0, dpr, 0, 0); bg = null; };
  resize(); addEventListener('resize', resize);
  const vib = p => { try { navigator.vibrate?.(p); } catch(e){} };
  let st, raf = 0, last = performance.now(), T = 0, hold = false, combo = 0, caught = 0, closed = false, frozen = false;
  const parts = [], flakes = Array.from({length: 26}, (_, i) => ({x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, v: .02 + Math.random() * .04, s: Math.random() * 6}));
  const say = (t, kind = '') => { hint.textContent = t; hint.dataset.k = kind; };
  // géométrie commune (le trou au centre, un peu bas : le ciel et les sapins restent visibles même sur un iPhone SE)
  const geo = () => { const short = H < 560, rw = Math.min(W * .36, 170, H * .2), cx = W / 2, cy = short ? H * .42 : Math.max(H * .5, 250); return {cx, cy, rw, rh: rw * .42, short}; };   // short : téléphone en paysage

  function cast(){
    const f = ctx.roll(); if (!f) return close();
    const lvl = Math.min(5, caught);                       // difficulté progressive : chaque prise de la série rend le suivant un peu plus vif
    st = {ph: 'wait', f, t: 0, bite: 1.6 + Math.random() * 3.6, nib: [], dip: 0, tau: .45, p: .18, slack: 0, strain: 0, dir: 1, dirT: 0, pull: 0,
      center: .55, perfect: true, net: false, fishA: Math.random() * 6, grace: 1, nibT: -9, flash: 0, lvl, hookQ: 0,
      rushIn: 2 + Math.random() * 2.5, warn: 0, rush: 0, jump: -1, school: Array.from({length: 3}, (_, i) => ({a: Math.random() * 6, s: .5 + Math.random() * .6, r: .35 + i * .18}))};
    const n = Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) st.nib.push(.5 + Math.random() * (st.bite - .8));
    st.nib.sort((a, b) => a - b);
    frozen = false; card.hidden = true; netBtn.hidden = true; say('Attends le gros plouf et le « ! ». Les petites touches sont des pièges.');
    ctx.tone?.(330, .15, 'sine', .04); splash(.6);
  }
  function splash(k, col = '#ffffff'){ const {cx, cy} = geo(); for (let i = 0; i < 14 * k; i++){ const a = Math.PI + Math.random() * Math.PI; parts.push({x: cx, y: cy, vx: Math.cos(a) * (60 + Math.random() * 140) * k, vy: Math.sin(a) * (120 + Math.random() * 160) * k, g: 520, life: .7 + Math.random() * .4, t: 0, r: 2 + Math.random() * 2.5, c: col}); } parts.push({ring: 1, x: cx, y: cy, t: 0, life: .85 + k * .15, k}); ctx.tone?.(180 + k * 40, .1, 'sine', .035); }
  function sparkle(col){ const {cx, cy} = geo(); for (let i = 0; i < 40; i++){ const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 260; parts.push({x: cx, y: cy - 60, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, g: 260, life: 1 + Math.random() * .6, t: 0, r: 2 + Math.random() * 3, c: Math.random() < .5 ? col : '#fff6c8', star: 1}); } }
  function down(){
    if (!st || closed) return;
    if (st.ph === 'wait'){
      if (st.t < .6) return;                                  // le doigt qui vient de lancer : ignoré
      if (st.grace > 0){ st.grace--; st.bite += .6; say(st.t - st.nibT < .7 ? 'Pas encore ! C’était une petite touche. Attends le « ! »' : 'Pas encore ! Attends le « ! »', 'warn'); ctx.tone?.(240, .12, 'triangle', .04); vib(15); return; }
      st.ph = 'miss'; say('Trop tôt ! Le poisson a eu peur.', 'bad'); ctx.sfx.err(); end(false, 'early'); return; }
    if (st.ph === 'bite'){
      // ferrage : rapide = parfait (départ avec de l'avance), moyen = bon
      const win = WIN[st.f.r] + ctx.rod * .05, q = st.t < win * .4 ? 2 : 1; st.hookQ = q;
      st.ph = 'fight'; st.t = 0; st.p = q === 2 ? .3 : .18; st.tau = q === 2 ? .55 : .45; ctx.sfx.collect(); vib(40); splash(1);
      say(q === 2 ? 'Ferrage parfait ! MAINTIENS pour remonter, RELÂCHE quand ça tire.' : 'Ferré ! MAINTIENS pour remonter, RELÂCHE quand ça tire.', q === 2 ? 'good' : 'gold');
      netBtn.hidden = !(ctx.nets() > 0); return; }
    if (st.ph === 'fight') hold = true;
  }
  const up = () => { hold = false; };
  root.addEventListener('pointerdown', e => { if (e.target.closest('button, .fx-res')) return; e.preventDefault(); down(); });
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
  const key = e => { if (e.code === 'Space'){ e.preventDefault(); if (e.type === 'keydown'){ if (!e.repeat) down(); } else up(); } if (e.key === 'Escape' && e.type === 'keydown') close(); };
  addEventListener('keydown', key); addEventListener('keyup', key);
  netBtn.addEventListener('click', e => { e.stopPropagation(); if (st?.ph === 'fight' && !st.net && ctx.useNet()){ st.net = true; netBtn.hidden = true; say('Filet lancé : le poisson ne peut plus s’échapper !', 'good'); ctx.sfx.pop(); } });
  root.querySelector('.mg-quit').addEventListener('click', close);

  function end(ok, why){
    st.ph = ok ? 'won' : 'done'; netBtn.hidden = true; hold = false;
    if (ok){ caught++; st.jump = 0; splash(1.4); sparkle(RCOL[st.f.r]); ctx.tone?.(392, .12, 'sine', .04); ctx.tone?.(523, .18, 'sine', .04, .1); } else caught = 0;
    setTimeout(() => {
      if (closed) return;
      let html;
      if (ok){ combo = st.perfect ? combo + 1 : 0; html = ctx.onCatch(st.f, {perfect: st.perfect, combo});
        card.innerHTML = `<small class="fx-rar" style="--rc:${RCOL[st.f.r]};--ri:${RINK[st.f.r]}">${RNAME[st.f.r]}</small>${st.perfect ? `<small class="fx-perf">PRISE PARFAITE${combo > 1 ? ' ×' + combo : ''}</small>` : ''}<div class="fx-fish" style="--rc:${RCOL[st.f.r]}">${ctx.fishSvg(st.f.c, 120)}</div><h2 style="color:${RINK[st.f.r]}">${st.f.name}</h2><p>${st.f.size} cm${st.hookQ === 2 ? ' · ferrage parfait' : ''}</p>${html || ''}`;
      } else { combo = 0; html = ctx.onMiss(st.f, why);
        card.innerHTML = `<small>${why === 'break' ? 'Ligne cassée' : why === 'early' ? 'Trop tôt' : why === 'late' ? 'Trop tard' : 'Il a filé'}</small><h2>${why === 'break' ? 'Tu as trop forcé !' : why === 'early' ? 'Le poisson a eu peur' : why === 'late' ? 'Il fallait ferrer plus vite' : 'Le poisson s’est échappé'}</h2>${st.f && why !== 'early' ? `<p>C'était un poisson <b style="color:${RINK[st.f.r]}">${RNAME[st.f.r].toLowerCase()}</b>…</p>` : ''}<p class="fx-tip">${why === 'break' ? 'Astuce : relâche dès que la barre entre dans le rouge.' : why === 'escape' ? 'Astuce : maintiens plus souvent, la barre ne doit pas rester à gauche.' : why === 'late' ? 'Astuce : touche dès que le « ! » jaune apparaît.' : 'Astuce : les petites touches ne font qu’un rond gris. Attends le gros plouf.'}</p>${html || ''}`; }
      card.innerHTML += `<div class="acts">${ctx.canRecast() ? '<button class="btn green" data-x="again">Relancer</button>' : ''}<button class="btn blue" data-x="close">Terminer</button></div>`;
      card.hidden = false;
    }, ok ? 1100 : 700);
  }
  card.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if (!b) return; if (b.dataset.x === 'close') return close();
    if (b.dataset.x.startsWith('buy:')){ if (!b.dataset.sure){ b.dataset.sure = 1; b.classList.add('sure'); b.innerHTML = 'Confirmer · ' + b.dataset.price + ' ⭐'; return; } const m = ctx.buy(b.dataset.x.slice(4)); b.outerHTML = `<span class="fx-ok">${m}</span>`; return; } if (ctx.recast()) cast(); else close(); });

  function step(dt){
    for (let i = parts.length - 1; i >= 0; i--){ const p = parts[i]; p.t += dt; if (!p.ring){ p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } if (p.t > p.life) parts.splice(i, 1); }
    for (const f of flakes){ f.y += f.v * dt; f.x += Math.sin(T + f.s) * .004 * dt * 10; if (f.y > 1) { f.y = 0; f.x = Math.random(); } }
    if (!st) return; st.t += dt;
    for (const s of st.school) s.a += dt * s.s * (st.ph === 'fight' ? 0 : 1);
    if (st.jump >= 0) st.jump += dt;
    const r = st.f.r, nerv = NERV[r] * (1 + st.lvl * .04), gw = GREEN[r] + ctx.rod * .012;
    if (st.ph === 'wait'){
      st.dip = Math.max(0, st.dip - dt * 3);
      while (st.nib.length && st.t >= st.nib[0]){ st.nib.shift(); st.dip = .25; st.nibT = st.t; ctx.tone?.(300, .04, 'sine', .02); }
      if (st.t >= st.bite){ st.ph = 'bite'; st.t = 0; st.dip = 1; st.flash = 1; splash(1.1); say('ÇA MORD ! Touche vite !', 'gold'); ctx.tone?.(880, .12, 'square', .05); ctx.tone?.(660, .12, 'square', .05, .08); vib([60, 40, 60]); }
    } else if (st.ph === 'bite'){
      st.dip = .8 + Math.sin(T * 30) * .2;
      if (st.t > WIN[r] + ctx.rod * .05){ st.ph = 'miss'; say('Trop tard…', 'bad'); ctx.sfx.err(); end(false, 'late'); }
    } else if (st.ph === 'fight'){
      if (frozen){ hold = true; st.tau = st.center; st.strain = 0; st.slack = 0; st.rush = 0; st.warn = 0; }
      else {
      // le poisson change de direction ; quand il fuit, il tire sur la ligne (plus fort et plus souvent s'il est rare)
      st.dirT -= dt; if (st.dirT <= 0){ st.dir = Math.random() < .55 ? 1 : -1; st.dirT = (.5 + Math.random() * 1.6) / nerv; if (st.dir > 0) vib(25); }
      // gros rush des poissons rares : annoncé 0,5 s avant (ligne orange + message), puis il tire fort
      if (r >= 1 && !st.net){ st.rushIn -= dt;
        if (st.rushIn <= 0 && !st.warn && !st.rush){ st.warn = .55; say('Attention, il va tirer fort ! Relâche !', 'warn'); vib(30); }
        if (st.warn){ st.warn = Math.max(0, st.warn - dt); if (!st.warn){ st.rush = .5 + r * .15; st.dir = 1; } }
        if (st.rush){ st.rush = Math.max(0, st.rush - dt); if (!st.rush){ st.rushIn = (3.2 + Math.random() * 3) / (1 + r * .2); say('Bien tenu ! Continue à garder le vert.', 'good'); } } }
      const tired = st.p > .72 ? .65 : 1;                       // en fin de combat, il fatigue
      st.pull += ((st.dir > 0 ? nerv * tired * (.55 + .45 * Math.sin(T * 7 + st.fishA)) * (st.rush ? 1.7 : 1) : -.2) - st.pull) * Math.min(1, dt * 4);
      st.center = .55 + Math.sin(T * (.6 + r * .25)) * (.04 + r * .03);       // la zone verte bouge un peu (davantage pour les rares)
      st.tau += ((hold ? .95 : -.85) + st.pull * .55) * dt;
      st.tau = Math.max(0, Math.min(1, st.tau));
      const lo = st.center - gw / 2, hi = st.center + gw / 2, inG = st.tau >= lo && st.tau <= hi;
      if (!inG && st.t > 1) st.perfect = false;
      if (inG){ st.p += (.2 - r * .025) * dt; st.slack = 0; st.strain = 0; }
      else if (st.tau < lo){ st.p -= .06 * dt; st.slack += dt; st.strain = 0; }
      else { st.p += .07 * dt; st.strain += st.tau > (W > H ? .97 : .95) ? dt * (W > H ? .65 : 1) : 0; st.slack = 0; }
      if (tired < 1 && !st.tiredSaid && !st.warn && !st.rush){ st.tiredSaid = 1; say('Il fatigue : ramène-le !', 'good'); }
      if (hold && T % .12 < dt) ctx.tone?.(220 + st.tau * 300, .03, 'triangle', .015);
      if (st.net){ st.tau = Math.min(st.tau, .93); st.slack = 0; }
      if (st.strain > (W > H ? .55 : .35)){ st.ph = 'miss'; ctx.tone?.(140, .25, 'sawtooth', .05); vib(200); say('CRAC ! Ligne cassée.', 'bad'); end(false, 'break'); }
      else if (st.slack > 2.2){ st.ph = 'miss'; ctx.sfx.err(); say('Trop de mou : il a filé…', 'bad'); end(false, 'escape'); }
      else if (st.p >= 1){ ctx.sfx.level?.(); vib([30, 30, 30, 30, 80]); say(st.perfect ? 'PRISE PARFAITE !' : 'Attrapé !', 'good'); end(true); }
      st.p = Math.max(0, st.p);
      }
    }
  }
  // ---------- décor fixe (dessiné une fois par taille d'écran) : ciel de fin d'après-midi, montagnes, sapins, glace ----------
  function backdrop(){
    const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const b = c.getContext('2d'); b.setTransform(dpr, 0, 0, dpr, 0, 0);
    const {cy} = geo(), hz = Math.max(120, cy - Math.min(W * .36, 170, H * .2) * .42 - Math.min(140, H * .16));   // horizon
    let g = b.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, '#3d63a8'); g.addColorStop(.55, '#86aee0'); g.addColorStop(1, '#ffd9ad'); b.fillStyle = g; b.fillRect(0, 0, W, hz + 2);
    // soleil bas et halo doré
    g = b.createRadialGradient(W * .78, hz - 18, 0, W * .78, hz - 18, 160); g.addColorStop(0, 'rgba(255,240,200,.95)'); g.addColorStop(.12, 'rgba(255,214,150,.75)'); g.addColorStop(1, 'rgba(255,200,140,0)'); b.fillStyle = g; b.fillRect(0, 0, W, hz);
    // montagnes lointaines (deux plans)
    const ridge = (yb, amp, col, seed) => { b.fillStyle = col; b.beginPath(); b.moveTo(0, hz); for (let i = 0; i <= 24; i++){ const px = i / 24 * W, n = Math.sin(i * 1.7 + seed) * .5 + Math.sin(i * .63 + seed * 2) * .5; b.lineTo(px, yb - amp * (.55 + .45 * n)); } b.lineTo(W, hz); b.closePath(); b.fill(); };
    ridge(hz, Math.min(90, hz * .45), '#9fb7d9', 1.3); ridge(hz, Math.min(55, hz * .3), '#c4d6ec', 4.1);
    // lisière de sapins enneigés
    for (let i = 0; i < Math.ceil(W / 18) + 2; i++){ const px = i * 18 - 10 + Math.sin(i * 3.1) * 6, h = 26 + (Math.sin(i * 2.3) * .5 + .5) * 26, base = hz + 4;
      b.fillStyle = '#2c5a55'; b.beginPath(); b.moveTo(px, base - h); b.lineTo(px + h * .34, base); b.lineTo(px - h * .34, base); b.closePath(); b.fill();
      b.fillStyle = 'rgba(255,255,255,.85)'; b.beginPath(); b.moveTo(px, base - h); b.lineTo(px + h * .12, base - h * .62); b.lineTo(px - h * .12, base - h * .62); b.closePath(); b.fill(); }
    // glace : bleu clair avec perspective, reflet doré du soleil, plaques de neige
    g = b.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#cfe2f4'); g.addColorStop(.35, '#e6f1fb'); g.addColorStop(1, '#b7d3ec'); b.fillStyle = g; b.fillRect(0, hz, W, H - hz);
    g = b.createRadialGradient(W * .78, hz + 10, 0, W * .78, hz + 10, W * .6); g.addColorStop(0, 'rgba(255,226,170,.55)'); g.addColorStop(1, 'rgba(255,226,170,0)'); b.fillStyle = g; b.fillRect(0, hz, W, H - hz);
    b.strokeStyle = 'rgba(110,150,200,.28)'; b.lineWidth = 1.2; for (let i = 0; i < 9; i++){ const sx = W / 2 + (i - 4) * W * .16; b.beginPath(); b.moveTo(W / 2 + (i - 4) * 18, hz + 6); b.lineTo(sx * 1.6 - W * .3, H); b.stroke(); }
    b.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++){ const px = (i * 137 % 100) / 100 * W, py = hz + 30 + (i * 59 % 100) / 100 * (H - hz - 30), s = 30 + (i * 31 % 50); b.beginPath(); b.ellipse(px, py, s * (py / H + .3), s * .22 * (py / H + .3), 0, 0, 7); b.fill(); }
    return c;
  }
  function paintFish(L, col, wag, under){
    const h = Math.max(4, L * .36), tail = Math.max(8, L * .45);
    if (under){ x.fillStyle = col; }
    else { const g = x.createLinearGradient(0, -h, 0, h); g.addColorStop(0, col); g.addColorStop(1, '#163052'); x.fillStyle = g; }
    x.beginPath(); x.ellipse(0, 0, L, h, 0, 0, 7); x.fill();
    x.beginPath(); x.moveTo(-L + 2, 0); x.lineTo(-L - tail, -h * .9 + wag); x.lineTo(-L - tail, h * .9 + wag); x.fill();
    if (!under){ x.fillStyle = '#fff'; x.beginPath(); x.arc(L * .4, -h * .25, Math.max(2, L * .11), 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(L * .43, -h * .25, Math.max(1.1, L * .055), 0, 7); x.fill(); }
  }
  function draw(){
    if (!bg) bg = backdrop();
    x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const {cx, cy, rw, rh, short} = geo();
    // ombre du poisson sous la glace pendant le combat (couleur de sa rareté)
    if (st && st.ph === 'fight'){ const a = T * (1.2 + st.f.r * .4) * st.dir + st.fishA, fx = cx + Math.cos(a) * rw * 1.6, fy = cy + Math.sin(a) * rh * 2.3, L = 30 + st.f.r * 8, wag = Math.sin(T * 14) * .25;
      x.save(); x.translate(fx, fy); x.rotate(a + Math.PI / 2 * st.dir);
      x.globalAlpha = .3; x.fillStyle = RCOL[st.f.r]; x.beginPath(); x.ellipse(0, 0, L + 14, 20, 0, 0, 7); x.fill();
      x.globalAlpha = .75; paintFish(L, st.f.c || '#1d3a6a', wag * 16, false); x.restore(); x.globalAlpha = 1; }
    // le trou : bord de neige, paroi de glace, eau profonde qui reflète le ciel
    x.fillStyle = 'rgba(40,70,120,.18)'; x.beginPath(); x.ellipse(cx, cy + 8, rw + 30, rh + 18, 0, 0, 7); x.fill();
    x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(cx, cy, rw + 24, rh + 14, 0, 0, 7); x.fill();
    x.fillStyle = '#8fbbe3'; x.beginPath(); x.ellipse(cx, cy, rw, rh, 0, 0, 7); x.fill();
    x.save(); x.beginPath(); x.ellipse(cx, cy + 5, rw - 3, rh - 4, 0, 0, 7); x.clip();
    let g = x.createRadialGradient(cx, cy + rh * .3, 4, cx, cy, rw); g.addColorStop(0, '#0b2448'); g.addColorStop(.7, '#174a80'); g.addColorStop(1, '#2f72aa'); x.fillStyle = g; x.fillRect(cx - rw, cy - rh, rw * 2, rh * 2 + 10);
    // reflets du ciel et caustiques qui ondulent
    for (let k = 0; k < 4; k++){ const yy = cy - rh * .5 + k * rh * .28, sh = Math.sin(T * 1.4 + k * 1.7) * rw * .14; x.fillStyle = `rgba(200,230,255,${.26 - k * .05})`; x.beginPath(); x.ellipse(cx - rw * .15 + sh, yy, rw * (.5 - k * .08), rh * .08, 0, 0, 7); x.fill(); }
    x.strokeStyle = `rgba(160,210,255,${.18 + Math.sin(T * 2) * .08})`; x.lineWidth = 1.2; x.beginPath(); x.ellipse(cx + Math.sin(T * 1.1) * 6, cy + 4, rw * .42, rh * .22, T * .2, 0, 7); x.stroke();
    x.fillStyle = 'rgba(255,215,150,.35)'; x.beginPath(); x.ellipse(cx + rw * .45 + Math.sin(T) * 4, cy - rh * .1, rw * .16, rh * .05, 0, 0, 7); x.fill();
    // poissons qui nagent sous le trou (le gros approche du bouchon juste avant la touche)
    if (st && st.ph !== 'fight' && st.ph !== 'won'){ for (const [i, s] of st.school.entries()){
      let fx = cx + Math.cos(s.a) * rw * s.r * 1.4, fy = cy + rh * .2 + Math.sin(s.a) * rh * s.r * .9, ang = s.a + Math.PI / 2, L = 12 + i * 4;
      if (i === 2 && st.ph === 'wait' && st.bite - st.t < 1.2){ const u = 1 - Math.max(0, st.bite - st.t) / 1.2; fx += (cx - fx) * u; fy += (cy + 6 - fy) * u; }
      if (i === 2 && st.ph === 'bite'){ fx = cx + Math.sin(T * 20) * 3; fy = cy + 8; ang = Math.PI / 2; L = 18 + st.f.r * 4; }
      x.save(); x.translate(fx, fy); x.rotate(ang); paintFish(L, 'rgba(5,18,40,.6)', Math.sin(T * 9 + i) * 3, true); x.restore(); } }
    // ronds dans l'eau
    const dip = st ? (st.ph === 'bite' ? 18 : st.dip * 12) + (st.ph === 'fight' ? 8 + st.tau * 8 : 0) : 0, bob = Math.sin(T * 2.4) * 2, by = cy + dip + bob;
    for (let k = 0; k < 2; k++){ const u = (T * .5 + k * .5) % 1; x.strokeStyle = `rgba(200,230,255,${.35 * (1 - u)})`; x.lineWidth = 1.5; x.beginPath(); x.ellipse(cx, cy + 2, 12 + u * rw * .55, 4 + u * rh * .5, 0, 0, 7); x.stroke(); }
    x.restore();
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, rw, rh, 0, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
    // canne (depuis le bas à droite) et ligne : sa couleur montre la tension
    const tipX = Math.min(W - 26, cx + rw + 70), tipY = Math.max(70, cy - rh - 150), baseX = W + 10, baseY = H * .9;
    const bend = st && st.ph === 'fight' ? st.tau * 40 : st && st.ph === 'bite' ? 18 : 0, tX = tipX - bend * .4, tY = tipY + bend;
    x.lineCap = 'round'; x.strokeStyle = '#5a3418'; x.lineWidth = 9; x.beginPath(); x.moveTo(baseX, baseY); x.quadraticCurveTo(tipX + 30, (tipY + baseY) / 2, tX, tY); x.stroke();
    x.strokeStyle = '#9a6233'; x.lineWidth = 4; x.beginPath(); x.moveTo(baseX, baseY); x.quadraticCurveTo(tipX + 30, (tipY + baseY) / 2, tX, tY); x.stroke();
    x.fillStyle = '#2b2b33'; x.beginPath(); x.arc(baseX - 34, baseY - 40, 13, 0, 7); x.fill(); x.fillStyle = '#c9cdd6'; x.beginPath(); x.arc(baseX - 34, baseY - 40, 5, 0, 7); x.fill();
    let lc = 'rgba(40,40,50,.9)', lw = 1.6, jit = 0;
    if (st && st.ph === 'fight'){ const t = st.tau; lc = t > .9 ? '#ff3b3b' : t > .75 ? '#ff9a3c' : st.warn ? '#ffb02e' : '#ffffff'; lw = 2 + t * 1.5; jit = t > .85 || st.rush ? Math.sin(T * 60) * 2.5 : 0; }
    const sag = st && st.ph === 'fight' ? Math.max(0, .35 - st.tau) * 120 : 30;
    if (st?.ph === 'fight'){ x.strokeStyle = 'rgba(20,30,60,.5)'; x.lineWidth = lw + 2; x.beginPath(); x.moveTo(tX, tY); x.quadraticCurveTo((tX + cx) / 2 + jit, (tY + by) / 2 + sag, cx, by - 12); x.stroke(); }
    x.strokeStyle = lc; x.lineWidth = lw; x.beginPath(); x.moveTo(tX, tY); x.quadraticCurveTo((tX + cx) / 2 + jit, (tY + by) / 2 + sag, cx, by - 12); x.stroke();
    // bouchon rouge et blanc, avec son reflet
    if (!st || st.ph !== 'won'){
      x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.ellipse(cx, by + 4, 12, 3, 0, 0, 7); x.fill();
      x.fillStyle = '#e8323f'; x.beginPath(); x.arc(cx, by - 8, 10, Math.PI, 0); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx, by - 8, 10, 0, Math.PI); x.fill();
      x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(cx, by - 8, 10, 0, 7); x.stroke(); x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.arc(cx - 3.5, by - 12, 2.6, 0, 7); x.fill(); }
    if (st && st.ph === 'wait' && st.dip > .05){ x.strokeStyle = 'rgba(220,235,255,.9)'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, by, 16 + (1 - st.dip / .25) * 16, 5 + (1 - st.dip / .25) * 5, 0, 0, 7); x.stroke(); }
    if (st && st.ph === 'wait' && st.t - st.nibT < .8) pill('petite touche… attends', cx, cy + rh + 40, 'rgba(29,37,71,.78)', '#dfe8ff', 14);
    if (st && st.ph === 'bite'){
      // GROS PLOUF : anneaux jaunes et gros « ! » au-dessus du bouchon
      x.strokeStyle = 'rgba(255,216,74,.95)'; x.lineWidth = 4; for (let k = 1; k <= 3; k++){ const g2 = (T * 2.2 + k / 3) % 1; x.globalAlpha = 1 - g2; x.beginPath(); x.ellipse(cx, by, 18 + g2 * rw * .9, 6 + g2 * rh * .9, 0, 0, 7); x.stroke(); } x.globalAlpha = 1;
      const rad = (short || W < 400) ? 22 : 28, s2 = 1 + Math.sin(T * 18) * .08; x.save(); x.translate(cx, by - (short ? 52 : 64)); x.scale(s2, s2);
      x.fillStyle = '#ffd84a'; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.arc(0, 0, rad, 0, 7); x.fill(); x.stroke();
      x.fillStyle = INK; x.font = `400 ${rad + 10}px ${DISP}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('!', 0, 2); x.restore(); x.textBaseline = 'alphabetic';
    }
    // le poisson saute hors du trou à la prise
    if (st && st.ph === 'won' && st.jump >= 0 && st.jump < 1.1){ const u = Math.min(1, st.jump / .9), jy = cy - Math.sin(u * Math.PI) * Math.min(150, H * .2), jx = cx + (u - .5) * 40, s = 1 + st.f.r * .15;
      g = x.createRadialGradient(jx, jy, 0, jx, jy, 90 * s); g.addColorStop(0, RCOL[st.f.r]); g.addColorStop(1, 'rgba(255,255,255,0)'); x.globalAlpha = .55; x.fillStyle = g; x.beginPath(); x.arc(jx, jy, 90 * s, 0, 7); x.fill(); x.globalAlpha = 1;
      x.save(); x.translate(jx, jy); x.rotate((u - .5) * 1.6); x.scale(s, s); x.fillStyle = st.f.c || '#7fb2e5'; x.strokeStyle = INK; x.lineWidth = 3;
      x.beginPath(); x.moveTo(-30, 0); x.bezierCurveTo(-18, -20, 20, -20, 28, 0); x.bezierCurveTo(20, 20, -18, 20, -30, 0); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(26, 0); x.lineTo(44, -14); x.lineTo(40, 0); x.lineTo(44, 14); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-16, -4, 5, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(-17, -4, 2.4, 0, 7); x.fill(); x.restore(); }
    // gouttes et étincelles
    for (const p of parts){ const a = Math.max(0, 1 - p.t / p.life); x.globalAlpha = a; if (p.ring){ const {rw, rh} = geo(); x.strokeStyle = 'rgba(210,235,255,.9)'; x.lineWidth = 2 + (p.k || 1); x.beginPath(); x.ellipse(p.x, p.y, 16 + (p.t / p.life) * rw * .7, 5 + (p.t / p.life) * rh * .7, 0, 0, 7); x.stroke(); } else { x.fillStyle = p.c; if (p.star){ x.save(); x.translate(p.x, p.y); x.rotate(p.t * 6); x.fillRect(-p.r, -p.r * .3, p.r * 2, p.r * .6); x.fillRect(-p.r * .3, -p.r, p.r * .6, p.r * 2); x.restore(); } else { x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } } } x.globalAlpha = 1;
    // flocons
    x.fillStyle = 'rgba(255,255,255,.85)'; for (const f of flakes){ x.beginPath(); x.arc(f.x * W, f.y * H, f.r, 0, 7); x.fill(); }
    if (st && st.flash > 0){ x.fillStyle = `rgba(255,236,150,${st.flash * .4})`; x.fillRect(0, 0, W, H); st.flash = Math.max(0, st.flash - .06); }
    // série en cours
    if (caught > 1 && st?.ph !== 'won') pill(`Série ×${caught} : poissons plus vifs`, 14, 0, 'rgba(29,37,71,.85)', '#ffd84a', 13, 'left', 34);
    // jauges du combat
    if (st && st.ph === 'fight'){
      const r = st.f.r, gw = GREEN[r] + ctx.rod * .012, bw = Math.min(W - 40, 400), bx = (W - bw) / 2, bh = 34, byy = short ? H - 78 : Math.min(H - 150, cy + rh + 92);
      // qui est au bout de la ligne
      if (!short) pill(`Au bout de la ligne : ${RNAME[r]}`, cx, cy - rh - 44, RINK[r], '#ffffff', 15);
      const danger = st.tau > .92 || st.slack > 1.2;
      x.fillStyle = danger && Math.sin(T * 20) > 0 ? 'rgba(160,20,30,.92)' : 'rgba(22,30,60,.9)'; x.beginPath(); x.roundRect(bx - 10, byy - 30, bw + 20, bh + 58, 16); x.fill();
      const gr = x.createLinearGradient(bx, 0, bx + bw, 0); gr.addColorStop(0, '#4a90e8'); gr.addColorStop(.75, '#ffd34a'); gr.addColorStop(1, '#ff3b3b'); x.fillStyle = gr; x.beginPath(); x.roundRect(bx, byy, bw, bh, 10); x.fill();
      x.fillStyle = 'rgba(60,220,110,.95)'; x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.beginPath(); x.roundRect(bx + bw * (st.center - gw / 2), byy - 2, bw * gw, bh + 4, 6); x.fill(); x.stroke();
      const mx = bx + bw * st.tau; x.fillStyle = '#fff'; x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(mx, byy - 4); x.lineTo(mx - 9, byy - 16); x.lineTo(mx + 9, byy - 16); x.closePath(); x.fill(); x.stroke(); x.fillRect(mx - 2.5, byy, 5, bh);
      x.font = `600 13px ${BODY}`; x.fillStyle = '#dfe8ff'; x.textAlign = 'left'; x.fillText('Mou', bx, byy + bh + 18); x.textAlign = 'right'; x.fillText('Casse', bx + bw, byy + bh + 18);
      x.textAlign = 'center'; x.font = `400 16px ${DISP}`; x.fillStyle = '#ffffff'; x.fillText(hold ? 'Tu remontes…' : 'Maintiens pour remonter', cx, byy - 12);
      // progression : anneau autour du trou + pourcentage
      x.strokeStyle = 'rgba(29,37,71,.35)'; x.lineWidth = 10; x.beginPath(); x.ellipse(cx, cy, rw + 34, rh + 26, 0, 0, 7); x.stroke();
      x.strokeStyle = st.perfect ? '#ffc21a' : '#3ddc84'; x.lineWidth = 8; x.beginPath(); x.ellipse(cx, cy, rw + 34, rh + 26, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, st.p)); x.stroke();
      pill(`${short ? RNAME[r] + ' · ' : ''}${Math.round(Math.min(1, st.p) * 100)} %${st.perfect ? ' · parfait' : ''}`, cx, cy + rh + 46, 'rgba(22,30,60,.85)', st.perfect ? '#ffd84a' : '#9ff0c0', 14);
      if (st.dir > 0 && st.pull > .6 || st.rush){ const ty = short ? cy - rh - 14 : cy - rh - 76; if (short || W < 420) pill('IL TIRE !', cx, ty, 'rgba(90,25,10,.92)', '#ffb25a', short ? 16 : 18); else { x.font = `400 24px ${DISP}`; x.textAlign = 'center'; x.lineWidth = 6; x.strokeStyle = INK; x.fillStyle = '#ffb25a'; x.strokeText('IL TIRE !', cx, ty); x.fillText('IL TIRE !', cx, ty); } }
      if (st.net){ x.font = `600 14px ${BODY}`; x.fillStyle = '#9ff0c0'; x.textAlign = 'center'; x.fillText('Filet : prise assurée', cx, byy + bh + 18); }
    }
  }
  // étiquette lisible sur n'importe quel fond : pastille sombre + texte clair
  function pill(t, px, _y, bgc, fg, size = 14, align = 'center', py = _y){
    x.font = `600 ${size}px ${BODY}`; const w = x.measureText(t).width + 22, h = size + 12, lx = align === 'left' ? px : px - w / 2;
    x.fillStyle = bgc; x.beginPath(); x.roundRect(lx, py - h / 2, w, h, h / 2); x.fill(); x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, lx + w / 2, py + 1); x.textBaseline = 'alphabetic';
  }
  function loop(now){ raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt; step(dt); draw(); }
  function close(){ if (closed) return; closed = true; cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', key); removeEventListener('keyup', key); root.remove(); ctx.onClose?.(); }
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__fish = {get st(){ return st; }, set hold(v){ hold = v; }, get freeze(){ return frozen; }, set freeze(v){ frozen = !!v; if (frozen && st && st.ph === 'fight'){ hold = true; st.tau = st.center; st.strain = 0; st.slack = 0; st.rush = 0; } }, down, end, close};
  cast(); raf = requestAnimationFrame(loop);
}
