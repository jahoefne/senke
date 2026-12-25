{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const klemm = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), zuf = (a, b) => a + Math.random() * (b - a), wahl = a => a[Math.floor(Math.random() * a.length)];
const ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const stern = n => `<span class="sterne" role="img" aria-label="${n} von 5 Sternen">${'<svg aria-hidden="true"><use href="#s-stern"/></svg>'.repeat(n)}</span>`;

/* ---------- Listen füllen ---------- */
$('#balken').innerHTML = DATEN.balken.map(([n, v]) => `<div class="balken"><span>${n}</span><i style="--w:${v}%">${v}</i><i style="--w:${v - 38}%">${v - 38}</i></div>`).join('');
$('#sortenband').innerHTML = DATEN.sorten.map(([n, ort, text, dauer, preis, bg, fg, a], k) => {
  let d = 'M0 55'; for (let x = 4; x <= 330; x += 4) { const s = k === 7 ? Math.exp(-(((x - 235) / 16) ** 2)) * 2 : k === 5 ? Math.exp(-(((x - 300) / 20) ** 2)) : 1; d += ` L${x} ${(55 + Math.sin(x * .31 + k) * Math.sin(x * .047 + k * 2) * a * s).toFixed(1)}`; }
  return `<article class="sorte" style="background:${bg};color:${fg}"><h3>${n}</h3><small>${ort}</small><svg viewBox="0 0 330 110" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg><p>${text}</p><div class="unten"><span>${dauer}</span><span>${preis}</span></div></article>`;
}).join('');
$$('.pfeile button').forEach(b => b.onclick = () => $('#sortenband').scrollBy({ left: b.dataset.r * 344, behavior: ruhig ? 'auto' : 'smooth' }));
$('#sortenband').onkeydown = e => { const r = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (r) { e.preventDefault(); e.currentTarget.scrollBy({ left: r * 344, behavior: 'smooth' }); } };
$('#bewertungen').innerHTML = DATEN.bewertungen.map(([n, t, wer, was, k = '']) => `<article class="stimme ${k}">${stern(n)}<blockquote>„${t}“</blockquote><cite><b>${wer}</b>${was}</cite></article>`).join('');
$('#tabelle').innerHTML = DATEN.tabelle.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('');
$('#plaene').innerHTML = DATEN.plaene.map(([n, p, t, l], i) => `<article class="plan"><h3>${n}</h3><strong>${p[0]}</strong><p>${t}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul><button class="knopf gross" type="button" data-p="${i}">${['Solo', 'Duo', 'Haushalt'][i]} vorbestellen</button></article>`).join('');
$('#faq').innerHTML = DATEN.faq.map(([f, a]) => `<details><summary>${f}</summary><p>${a}</p></details>`).join('');

/* Schilder */
{
  const g = (x, y, w, extra = '') => `<use href="#s-gefaess" x="${x}" y="${y}" width="${w}" height="${w * .7}" ${extra}/>`, k = (x, y, h, t = '') => `<use href="#s-kopf" x="${x}" y="${y}" width="${h * .75}" height="${h}" ${t}/>`;
  const verbot = i => `<circle cx="50" cy="50" r="44" fill="#fff" stroke="#c8203a" stroke-width="9"/><g fill="#1b1418" stroke="none">${i}</g><path d="M20 20L80 80" stroke="#c8203a" stroke-width="8"/>`, gebot = i => `<circle cx="50" cy="50" r="48" fill="#1f78a8"/><g fill="#fff">${i}</g>`;
  const s = 'fill="none" stroke="#1b1418" stroke-width="3" stroke-linecap="round"';
  const bilder = [
    verbot(k(20, 20, 40) + g(52, 53, 32) + `<path ${s} d="M54 38q6 2 8 8M58 32q10 3 13 13M62 26q14 5 17 18"/>`),
    verbot(k(26, 20, 38, 'transform="rotate(38 40 40)"') + g(42, 56, 38) + '<circle cx="60" cy="46" r="1.8"/><circle cx="62" cy="51" r="1.800"/><circle cx="63" cy="41" r="1.800"/>'),
    verbot(g(29, 52, 42) + `<path fill="none" stroke="#1b1418" stroke-width="9" stroke-linecap="round" d="M37 38q14-14 28-6"/><path ${s} d="M31 41l-4 2M71 31l4-1"/>`),
    verbot(`<path ${s} d="M15 66h50M18 66v8M62 66v8M18 66V48"/><circle cx="27" cy="55" r="6"/><rect x="33" y="52" width="30" height="11" rx="5.500"/>` + g(64, 46, 24)),
    gebot(g(26, 48, 48) + '<circle cx="50" cy="33" r="12"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M76 24v18m-6-6l6 7 6-7"/>'),
    gebot('<path d="M12 50h16v11h16v11h16v11h18v5c-8 6-18 10-28 10C28 98 12 80 12 50z"/><circle cx="37" cy="22" r="7"/><path fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M37 33v14l9 10M37 47l-7 0M37 36l11 7"/>'),
    verbot(g(26, 52, 48) + '<circle cx="36" cy="42" r="5"/><circle cx="58" cy="38" r="5"/><path fill="none" stroke="#1b1418" stroke-width="3.500" d="M39.500 42V22l22-4v20"/>'),
    '<path d="M50 6L96 88H4z" fill="#ffe14d" stroke="#1b1418" stroke-width="6" stroke-linejoin="round"/><path d="M24 64q26-30 52 0q-26 26-52 0z" fill="#fff" stroke="#1b1418" stroke-width="4"/><circle id="schildauge" cx="50" cy="63" r="9" fill="#1b1418"/>'
  ];
  $('#schilder').innerHTML = bilder.map((b, i) => `<figure><svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg><figcaption>${DATEN.schilder[i]}</figcaption></figure>`).join('');
}

/* Überschriften, bei denen jeder Buchstabe eigene Proportionen hat */
$$('.mut').forEach(h => {
  const t = h.textContent; let n = 0; h.setAttribute('aria-label', t);
  h.innerHTML = t.split(' ').map(w => `<span class="wort" aria-hidden="true">${[...w].map(b => { n++; const z = (a, c) => Math.round(a + ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1 * (c - a)), y = (a, c) => Math.round(a + ((Math.sin(n * 78.233) * 12543.123) % 1 + 1) % 1 * (c - a)); return `<span class="bst" style="--n:${n};font-variation-settings:'wdth' ${z(62, 151)},'wght' ${y(380, 1000)},'XTRA' ${y(390, 603)},'YOPQ' ${z(25, 135)},'YTLC' ${y(416, 570)},'slnt' ${z(-10, 0)}">${b}</span>`; }).join('')}</span>`).join(' ');
});

/* ---------- Hörprobe ---------- */
const probe = { ort: 'bahnhof', auf: false, werte: { bahnhof: 82, buero: 71, baustelle: 94 }, db: 82, amp: 1 };
const tonKnoepfe = () => { $('#ton').setAttribute('aria-pressed', Klang.an); $('#ton').textContent = Klang.an ? 'Ton aus' : 'Ton an'; $('#tonprobe').textContent = Klang.an ? 'Ton ausschalten' : 'Mit Ton anhören'; };
$('#ton').onclick = $('#tonprobe').onclick = () => { Klang.schalten(!Klang.an); tonKnoepfe(); };
$$('#hoerprobe .wahl button').forEach(b => b.onclick = () => { probe.ort = b.dataset.ort; $$('#hoerprobe .wahl button').forEach(x => x.setAttribute('aria-pressed', x === b)); Klang.ort(probe.ort); });
$('#kugel').onclick = e => { probe.auf = !probe.auf; $('#buehne').classList.toggle('auf', probe.auf); e.target.textContent = probe.auf ? 'Kugel auflegen' : 'Kugel abnehmen'; Klang.offen(probe.auf); };
const welle = $('#welle'), wx = welle.getContext('2d');
function zeichneWelle(t) {
  const ziel = probe.werte[probe.ort] - (probe.auf ? 38 : 0); probe.db += (ziel - probe.db) * .035; probe.amp += ((probe.auf ? .015 : 1) - probe.amp) * .035; $('#db').textContent = Math.round(probe.db);
  const w = welle.clientWidth, h = 120, d = Math.min(2, devicePixelRatio || 1); if (welle.width !== Math.round(w * d)) { welle.width = w * d; welle.height = h * d; }
  wx.setTransform(d, 0, 0, d, 0, 0); wx.clearRect(0, 0, w, h); wx.fillStyle = '#1b1418'; const s = t / 1000, o = probe.ort;
  for (let x = 0; x < w; x += 6) { const n = Math.sin(x * .9 + s * 9) * Math.sin(x * 2.3 - s * 13) * Math.sin(x * .13 + s * 2); const f = o === 'baustelle' ? (Math.sin(x * .16 - s * 14) > 0 ? 1 : .25) : o === 'buero' ? .35 + .45 * Math.abs(Math.sin(x * .05 + s * 3)) : .5 + .4 * Math.sin(x * .012 + s); const a = Math.max(1.5, Math.abs(n) * f * h * probe.amp * 1.15); wx.fillRect(x, (h - a) / 2, 3, a); }
}

/* ---------- Preise und Bestellung ---------- */
$$('#preise .wahl button').forEach(b => b.onclick = () => { $$('#preise .wahl button').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.plan strong').forEach((s, i) => s.textContent = DATEN.plaene[i][1][b.dataset.z]); });
const best = $('#bestellung'); $('button', best).onclick = () => best.close();
$$('[data-p]').forEach(b => b.onclick = () => {
  const i = +b.dataset.p; $('h3', best).textContent = ['Danke, Jürgen', 'Danke, ihr beiden', 'Ihr wart schon angemeldet'][i];
  $('p', best).textContent = ['Senke ist erfunden, deshalb endet deine Bestellung hier. Geliefert wird trotzdem nach Einbruch der Dunkelheit.', 'Senke ist erfunden, es wird nichts berechnet. Wer von euch zuerst die Treppe hört, sagt bitte nichts.', 'Senke ist erfunden, es kostet nichts. Bitte zählt heute Abend beim Essen kurz durch.'][i]; best.showModal();
});

/* ---------- Chat, der eigene Worte mitbringt ---------- */
{
  let i = 0, soll = ''; const v = $('#verlauf'), ein = $('#chatein');
  const dazu = (wer, t) => { const p = document.createElement('div'); p.className = 'n ' + wer; p.textContent = t; v.append(p); v.scrollTop = v.scrollHeight; };
  const weiter = () => {
    const n = DATEN.chat[i];
    if (!n) { ein.disabled = true; ein.value = ''; ein.placeholder = 'Es ist alles gesagt'; return; }
    if (n[0] === 'du') { soll = n[1]; ein.value = ''; ein.placeholder = 'Schreib etwas'; return; }
    soll = ''; setTimeout(() => { dazu(n[0], n[1]); if (n[1].startsWith('Flur')) { $('#chatname').textContent = 'Flur'; $('#chatstatus').textContent = 'ist ganz nah'; } i++; weiter(); }, i ? 850 : 200);
  };
  // Egal, was getippt wird: es erscheint der vorgesehene Satz
  ein.addEventListener('input', () => { ein.value = soll.slice(0, Math.max(1, Math.min(soll.length, ein.value.length))); });
  $('#chatform').onsubmit = e => {
    e.preventDefault(); if (!soll) return; const fertig = soll; let k = ein.value.length;
    const tipp = setInterval(() => { ein.value = fertig.slice(0, ++k); if (k >= fertig.length) { clearInterval(tipp); setTimeout(() => { if (soll !== fertig) return; dazu('du', fertig); i++; weiter(); }, 180); } }, 35);
  };
  weiter();
}

/* ---------- Augen ---------- */
const zeiger = { x: innerWidth / 2, y: innerHeight / 2 };
addEventListener('pointermove', e => { zeiger.x = e.clientX; zeiger.y = e.clientY; }, { passive: true });
$('#augen').innerHTML = Array.from({ length: 28 }, () => '<button class="auge" type="button" aria-label="Auge"><i></i></button>').join('');
const augen = $$('.auge');
augen.forEach(a => a.onclick = () => { a.classList.add('au'); Klang.au(); $('span', a)?.remove(); const s = document.createElement('span'); s.textContent = wahl(['Au.', 'Au.', 'Bitte nicht.', 'Das war meins.', 'Nochmal.', 'Jürgen?', 'Ich sag das unten.']); a.append(s); setTimeout(() => a.classList.remove('au'), 200); setTimeout(() => s.remove(), 1500); });
function schauen() {
  for (const a of augen) { const r = a.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue; const c = klemm(Math.round((zeiger.x - r.left - r.width / 2) / (innerWidth * .17)) + 2, 0, 4), z = klemm(Math.round((zeiger.y - r.top - r.height / 2) / (innerHeight * .2)) + 2, 0, 4), p = `${c * 25}% ${z * 25}%`; if (a.p !== p) { a.p = p; a.firstChild.style.backgroundPosition = p; } }
}

/* ---------- Dialogfenster ---------- */
{
  const feld = $('#dialoge'); let nr = 0, oben = 1;
  const platz = (f, x, y) => { f.style.left = klemm(x, 8, Math.max(8, feld.clientWidth - f.offsetWidth - 8)) + 'px'; f.style.top = klemm(y, 8, feld.clientHeight - f.offsetHeight - 8) + 'px'; f.style.zIndex = ++oben; };
  const ziehen = f => { const h = $('header', f); h.onpointerdown = e => { const x = e.clientX - f.offsetLeft, y = e.clientY - f.offsetTop; h.setPointerCapture(e.pointerId); f.style.zIndex = ++oben; h.onpointermove = m => platz(f, m.clientX - x, m.clientY - y); h.onpointerup = h.onpointercancel = () => { h.onpointermove = null; }; }; };
  const auf = (x, y) => {
    const [t, text, kn] = DATEN.fenster[nr++ % DATEN.fenster.length], f = document.createElement('div'); f.className = 'fenster'; f.innerHTML = `<header><span>${t}</span><span>×</span></header><div><p>${text}</p><p class="reihe">${kn.map(k => `<button type="button">${k}</button>`).join('')}</p></div>`;
    feld.append(f); platz(f, x ?? zuf(0, feld.clientWidth - 350), y ?? zuf(20, feld.clientHeight - 260)); ziehen(f);
    $$('button', f).forEach(b => b.onclick = () => { const x0 = f.offsetLeft, y0 = f.offsetTop; Klang.biss(); f.remove(); if ($$('.fenster', feld).length < 26) { auf(x0 + zuf(-130, 40), y0 + zuf(-40, 60)); auf(); } });
  };
  const bilder = ['flur1', 'v_kreide', 'flur3', 'flur2', 'flur5', 'flur1', 'nacht', 'flur4', 'flur2'], f = document.createElement('div'); let versuch = 0;
  f.className = 'fenster gross'; f.innerHTML = `<header><span>Bist du ein Mensch?</span><span>×</span></header><div><p>Wähle alle Bilder aus, in denen du schon einmal warst.</p><div class="kacheln">${bilder.map((b, i) => `<button type="button" aria-pressed="false" aria-label="Bild ${i + 1}" style="background-image:url(assets/${b}.webp);--p:${b === 'flur5' ? '50% 90%' : '50% 60%'}"></button>`).join('')}</div><p class="reihe"><button type="button" class="ok">Bestätigen</button></p></div>`;
  $$('.kacheln button', f).forEach(b => b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); Klang.biss(); });
  $('.ok', f).onclick = () => { $('p', f).textContent = ['Falsch. In einem warst du noch gar nicht oben.', 'Falsch. Das dritte Bild ist kein Bild.', 'Richtig. Du bist der Flur.', 'Richtig. Du bist der Flur. Bitte halte still.'][Math.min(versuch++, 3)]; auf(); };
  const start = () => { if (feld.childElementCount) return; const w = feld.clientWidth, eng = w < 760; for (let i = 0; i < (eng ? 7 : 12); i++) auf(eng ? (i % 2) * 40 : 20 + (i * .618 % 1) * (w - 400), 90 + i * (eng ? 150 : 82)); feld.append(f); platz(f, w / 2 - 200, 330); ziehen(f); };
  DATEN.fensterStart = start;
}

/* ---------- Fest ---------- */
{
  const band = (s, t) => $(s).innerHTML = (t + ' ').repeat(4).replace(/ /g, '&nbsp; ').repeat(2);
  band('.lauf.a p', 'STILLE STIELE STIEGE STUFE'); band('.lauf.b p', 'MUND AUF KUGEL REIN'); band('.lauf.c p', 'pst pst pst pst pscht'); band('.lauf.d p', 'Es macht Jürgen auf');
  const b = ['v_kreide', 'beine_t', 'v_ton', 'fell_t', 'v_offen', 'beine_t', 'v_basalt', 'fell_t', 'v_kreide', 'beine_t', 'v_ton', 'v_offen'];
  $('#kreis').innerHTML = b.map((x, i) => `<img src="assets/${x}.webp" alt="" loading="lazy" style="--i:${i}">`).join('');
  $('#zahnplaene').innerHTML = [['Zahn', '1 Zahn', 260], ['Zahn Plus', '2 Zahn', 330], ['Zahn', 'dein Zahn', 420], ['Kein Zahn', '900 €', 330], ['Zahn', 'Zahn', 250]].map(([n, p, h]) => `<div style="--h:${h}px">${n}<b>${p}</b></div>`).join('');
  $('#juergen').innerHTML = Array.from({ length: 36 }, (_, i) => `<button type="button" class="${i === 21 ? 'nein' : ''}">${stern(5)}<b>${i === 21 ? 'Nein.' : 'Ja.'}</b>Jürgen W.</button>`).join('');
  $('#juergen').onclick = e => { const x = e.target.closest('button'); if (!x) return; const b2 = $('b', x); if (x.classList.contains('nein')) { x.classList.remove('nein'); b2.textContent = 'Ja.'; } else b2.textContent = wahl(['Ja!', 'JA.', 'Ja ja.', 'Ja?']); Klang.biss(); };
}

/* ---------- Der Sog ---------- */
const sog = { c: $('#sogbild'), b: [] }; sog.x = sog.c.getContext('2d');
function passe(c) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); return [w, h, d, true]; } return [w, h, d, false]; }
function sogSetzen(w, h) {
  const gr = w < 760 ? 17 : 24, zh = gr * 1.52, x = sog.x; sog.font = `450 ${gr}px "Roboto Flex",sans-serif`; x.font = sog.font; sog.b = [];
  const text = $$('#start .text p:first-of-type,#funktion p,#technik .text p,.nacht p,.sorte p,.stimme blockquote,#faq summary,#faq p').map(e => e.textContent.trim()).join(' '), worte = text.split(/\s+/); let i = 0; const m = {}, br = z => m[z] ??= x.measureText(z).width;
  for (let y = zh; y < h + zh; y += zh) { let px = w < 760 ? 14 : 28; for (;;) { const wort = worte[i % worte.length]; let l = 0; for (const z of wort) l += br(z); if (px + l > w - 14) break; for (const z of wort) { const dx = px - w / 2, dy = y - h / 2; sog.b.push([z, Math.hypot(dx, dy), Math.atan2(dy, dx)]); px += br(z); } px += br(' '); i++; } }
}
function zeichneSog(p) {
  const [w, h, d, neu] = passe(sog.c), x = sog.x; if (neu || !sog.b.length) sogSetzen(w, h);
  const max = Math.hypot(w, h) / 2, s = Math.min(w, h), auf = klemm((p - .04) / .5), zu = klemm((p - .84) / .14), R = s * .2 * auf + max * 1.5 * zu ** 2;
  x.setTransform(d, 0, 0, d, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h);
  if (R > 1) { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, R); g.addColorStop(0, '#050102'); g.addColorStop(.38, '#14030a'); g.addColorStop(.58, '#6a0a1c'); g.addColorStop(.76, '#d8384a'); g.addColorStop(.93, '#fb8f7e'); g.addColorStop(1, '#ffc2b0'); x.fillStyle = zu > .5 ? '#050102' : g; x.beginPath(); x.arc(w / 2, h / 2, R, 0, 7); x.fill(); }
  x.font = sog.font; x.textBaseline = 'middle';
  for (const [z, r, a] of sog.b) {
    const q = klemm((p - .05 - r / max * .5) / .27); if (q >= 1) continue; const e = q * q, rr = r * (1 - e), aa = a + (ruhig ? 0 : e * 5.5 + Math.max(0, p - .02) * 30 / (rr * .05 + 12)), k = 1 - e * .75, co = Math.cos(aa - a), si = Math.sin(aa - a);
    x.fillStyle = rr < R * .95 ? '#ffe9e2' : '#1b1418'; x.setTransform(d * k * co, d * k * si, -d * k * si, d * k * co, d * (w / 2 + Math.cos(aa) * rr), d * (h / 2 + Math.sin(aa) * rr)); x.fillText(z, 0, 0);
  }
  const t = klemm((p - .1) / .3), h2 = $('#sogtext'); h2.style.transform = `translate(-50%,-50%) rotate(${t * t * (ruhig ? 0 : 500)}deg) scale(${1 - t * t})`; h2.style.visibility = t >= 1 ? 'hidden' : 'visible';
}

/* ---------- Die Treppe: ein Bild, das sich selbst enthält ---------- */
const tr = { c: $('#treppenbild'), stufe: 0, bilder: null, cr: [.498, .458], r: .474, ch: [.483, .508], k: .318, th: -.95 }; tr.x = tr.c.getContext('2d');
{
  const i = new Image(); i.onload = () => {
    const n = 1000; tr.bilder = ['', '#ffb3a6', '#ff7a74', '#d44458', '#8c1c3a', '#4d0b22', '#2a0412', '#180109'].map((f, k) => {
      const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.drawImage(i, 0, 0, n, n);
      if (f) { x.globalCompositeOperation = 'multiply'; x.fillStyle = f; x.fillRect(0, 0, n, n); }
      if (k) { x.globalCompositeOperation = 'destination-in'; x.beginPath(); x.arc(tr.cr[0] * n, tr.cr[1] * n, tr.r * n, 0, 7); x.fill(); } return c;
    }); nochmal = true;
  }; i.src = 'assets/treppe.webp';
}
function zeichneTreppe(p) {
  const st = 1 + Math.floor(klemm(p / .985) * 213); if (st !== tr.stufe) { tr.stufe = st; $('#stufe').textContent = st; $('#treppentext').textContent = DATEN.treppe.filter(t => st >= t[0]).pop()[1]; Klang.schritt(st); }
  if (!tr.bilder) return; const [w, h, d] = passe(tr.c), x = tr.x, S = Math.max(w, h) * 1.16; let t = p * 5.4; if (ruhig) t = Math.floor(t);
  const a = [tr.k * Math.cos(tr.th), tr.k * Math.sin(tr.th)], mul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]], dv = [1 - a[0], -a[1]], ac = mul(a, tr.cr), z = [tr.ch[0] - ac[0], tr.ch[1] - ac[1]], nn = dv[0] ** 2 + dv[1] ** 2, fix = mul(z, [dv[0] / nn, -dv[1] / nn]);
  x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#050102'; x.fillRect(0, 0, tr.c.width, tr.c.height); x.save(); const ein = klemm(p / .05); if (ein < 1) { x.beginPath(); x.arc(w * d / 2, h * d / 2, Math.hypot(w, h) * d * .52 * ein * ein, 0, 7); x.clip(); }
  for (let i = Math.max(0, Math.floor(t) - 1); i <= Math.floor(t) + 4; i++) {
    const e = i - t, m = S * tr.k ** e * d, wi = tr.th * e, co = Math.cos(wi) * m, si = Math.sin(wi) * m; x.setTransform(co, si, -si, co, w * d / 2, h * d / 2); x.drawImage(tr.bilder[Math.min(i, tr.bilder.length - 1)], -fix[0], -fix[1], 1, 1);
  }
  x.restore(); const aus = klemm((p - .94) / .06); if (aus) { x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = `rgba(218,43,26,${aus})`; x.fillRect(0, 0, tr.c.width, tr.c.height); }
}

/* ---------- Der Flur ---------- */
const flurBilder = $$('#flur img'); let flurNr = -1;
function zeichneFlur(p) {
  const n = Math.min(4, Math.floor(p * 5)), q = p * 5 - n; if (n !== flurNr) { flurNr = n; flurBilder.forEach((b, i) => b.style.opacity = +(i === n)); $('#flurtext').textContent = DATEN.flur[n]; if (n) Klang.biss(); }
  flurBilder[n].style.transform = ruhig ? 'none' : `scale(${n === 4 ? 1 + q * q * 2.6 : 1.02 + q * .07})`; flurBilder[n].style.transformOrigin = n === 4 ? '50% 72%' : '50% 56%';
}

/* ---------- Kugel auflegen ---------- */
let gehalten = 0, haelt = false, zu = false;
{
  const b = $('#zumachen'), an = e => { if (zu) return; haelt = true; if (e.pointerId !== undefined) { try { b.setPointerCapture(e.pointerId); } catch { } } }, ab = () => { haelt = false; };
  b.addEventListener('pointerdown', an); ['pointerup', 'pointercancel', 'blur'].forEach(x => b.addEventListener(x, ab)); b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); an(e); } }); b.addEventListener('keyup', ab);
}
function schliessen() { zu = true; document.body.classList.add('zuu', 'wieder'); Klang.stille(); $('#pst h2').textContent = 'Danke.'; $('#zumachen span').textContent = 'Zu'; nochmal = true; const y = scrollY; setTimeout(() => { if (Math.abs(scrollY - y) < 5) $('#ende').scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth' }); }, 2600); }
$('#nochmal').onclick = e => { e.preventDefault(); document.body.classList.add('wieder'); scrollTo({ top: 0, behavior: 'instant' }); };

/* ---------- Kekse und Läufer ---------- */
{
  const k = $('#kekse'); let war = false; DATEN.kekse = () => { if (!war) { war = true; k.hidden = false; } };
  // Wer nicht antwortet, hat auch geantwortet
  DATEN.kekseWeg = () => { if (war && !k.hidden && $('.reihe', k)) { $('p', k).textContent = 'Keine Antwort ist auch ein Zahn.'; $('.reihe', k).remove(); setTimeout(() => k.hidden = true, 2400); } };
  $$('button', k).forEach(b => b.onclick = () => { const p = $('p', k); Klang.biss(); if (b.dataset.k === '1') { p.textContent = 'Danke. Sie kommen mit der Post.'; } else if (!k.dataset.n) { k.dataset.n = 1; p.textContent = 'Es sind alle notwendig. Wir haben noch einmal nachgezählt.'; b.textContent = 'Dann eben alle'; return; } else p.textContent = 'Eine gute Entscheidung. Bitte nicht mehr zusammenbeißen.'; $('.reihe', k).remove(); setTimeout(() => k.hidden = true, 2400); });
  const l = $('#laeufer'); l.addEventListener('animationend', e => { if (e.animationName === 'laufen') l.classList.remove('los'); });
}
let letzterLauf = 0; const laeufer = $('#laeufer');

/* ---------- Scrollen steuert alles ---------- */
let stufe = -1, nochmal = true, tiefste = 0, orte = [], pstOben = 1;
const teile = $$('[data-s]'), navi = $$('#nav nav a'), h1 = $('#h1'), unter = $('#unterzeile');
function vermessen() { orte = teile.map(e => { const r = e.getBoundingClientRect(); return { e, id: e.id, s: +e.dataset.s, o: r.top + scrollY, h: r.height }; }); pstOben = orte.find(o => o.id === 'pst').o; nochmal = true; }
function stufeSetzen(s, sofort) {
  if (zu && s > 0 && s < 6 && sofort !== true) { /* nach dem Schließen bleibt es ruhig */ Klang.stufe(6); } else Klang.stufe(s);
  if (s === stufe) return; stufe = s; document.body.dataset.stage = s; DATEN.nav[s].forEach((t, i) => navi[i].textContent = t); $('#cta').textContent = document.body.classList.contains('wieder') && s < 2 ? 'Danke' : DATEN.cta[s]; document.title = DATEN.titel[s];
  if (s > tiefste) { tiefste = s; if (s >= 3) document.body.classList.add('wieder'); }
  if (document.body.classList.contains('wieder') && s < 3) { h1.textContent = 'Stille zum Mitkommen'; unter.textContent = 'Schön, dass du wieder oben bist. Senke hat in der Zwischenzeit nichts angefasst. Es sieht alles aus wie vorher. Schau gern genau hin.'; }
}
document.addEventListener('visibilitychange', () => { document.title = document.hidden && stufe > 2 && stufe < 6 ? 'Wo gehst du hin?' : DATEN.titel[Math.max(0, stufe)]; });
const pv = id => { const o = orte.find(x => x.id === id); return klemm((scrollY - o.o) / Math.max(1, o.h - innerHeight)); }, sichtbar = id => { const o = orte.find(x => x.id === id); return scrollY + innerHeight > o.o && scrollY < o.o + o.h; };
let altY = -1, fieber = 36.8, faqZeit = 0, letzt = 0;
function bild(t) {
  requestAnimationFrame(bild); const dt = Math.min(100, t - letzt); letzt = t; const y = scrollY, neu = y !== altY || nochmal; altY = y; nochmal = false;
  if (neu) {
    const m = y + innerHeight * .5; let hier = orte[0]; for (const o of orte) if (o.o <= m) hier = o; const ruheJetzt = hier.s === 6 || (zu && hier.id === 'pst'); stufeSetzen(ruheJetzt ? 6 : hier.s); bild.hier = hier.id;
    document.body.classList.toggle('fest-oben', y > innerHeight * .6);
    const f = Math.round(klemm(y / pstOben) * 214); $('#fuellstand b').textContent = (ruheJetzt ? 0 : f) + ' %'; $('#fuellstand i').style.setProperty('--f', Math.min(100, ruheJetzt ? 0 : f) + '%'); document.body.classList.toggle('voll', f > 100 && !ruheJetzt);
    if (sichtbar('flur')) zeichneFlur(pv('flur')); if (sichtbar('sog')) zeichneSog(pv('sog')); if (sichtbar('treppe')) zeichneTreppe(pv('treppe')); if (sichtbar('dialoge')) DATEN.fensterStart(); if (hier.id === 'neu' && tiefste === 3 && pv('neu') > .12) DATEN.kekse(); else if (hier.s > 3) DATEN.kekseWeg();
  }
  if (sichtbar('hoerprobe')) zeichneWelle(t);
  if (sichtbar('blicke')) schauen();
  if (sichtbar('hinweise')) { const a = $('#schildauge'), r = a.ownerSVGElement.getBoundingClientRect(), dx = zeiger.x - r.left - r.width / 2, dy = zeiger.y - r.top - r.height * .63, l = Math.hypot(dx, dy) || 1; a.setAttribute('cx', 50 + dx / l * 9); a.setAttribute('cy', 63 + dy / l * 4); }
  if (sichtbar('daten') && fieber < 41.9) { fieber += dt * .00012; $('#fieber').textContent = fieber.toFixed(1).replace('.', ','); }
  if (sichtbar('fragen')) { const d = $('#faq').lastElementChild, r = d.getBoundingClientRect(); if (r.top < innerHeight * .8 && r.top > 0 && (faqZeit += dt) > 2600 && !d.dataset.x) { d.dataset.x = 1; d.open = true; } }
  if (['blicke', 'dialoge', 'fest'].includes(bild.hier) && !ruhig && !zu) { if (t - letzterLauf > 19000 && !laeufer.classList.contains('los')) { letzterLauf = t; laeufer.classList.add('los'); } } else if (laeufer.classList.contains('los') && bild.hier !== 'fest') laeufer.classList.remove('los');
  if (!zu && (haelt || gehalten > 0)) { gehalten = klemm(gehalten + (haelt ? dt / 1700 : -dt / 500)); $('#pst').style.setProperty('--h', gehalten); if (gehalten >= 1) schliessen(); }
}
const groesse = new ResizeObserver(vermessen); groesse.observe($('main')); addEventListener('resize', () => { sog.b = []; vermessen(); }); document.fonts?.ready.then(() => { sog.b = []; vermessen(); });
vermessen(); requestAnimationFrame(bild);
}
