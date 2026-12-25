/* Klang, komplett im Browser erzeugt. Startet nur nach einem Klick. */
const Klang = (() => {
  let c, aus, stadt, stadtFilter, tief, takt, an = false, offen = false, ort = 'bahnhof', stufe = 0, orte = {}, wahn = {}, rausch, naechst = {}, zu = false;
  const zufall = (a, b) => a + Math.random() * (b - a);

  function rauschen(art) {
    const n = c.sampleRate * 4, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    let l = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (art === 'braun') { l = (l + .02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; }
    return b;
  }
  const schleife = (buf, ziel, rate = 1) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.playbackRate.value = rate; s.connect(ziel); s.start(0, Math.random() * 3); return s; };
  const pegel = (v, ziel) => { const g = c.createGain(); g.gain.value = v; g.connect(ziel); return g; };
  const filter = (typ, f, q, ziel) => { const x = c.createBiquadFilter(); x.type = typ; x.frequency.value = f; x.Q.value = q; x.connect(ziel); return x; };
  const oszi = (typ, f, ziel) => { const o = c.createOscillator(); o.type = typ; o.frequency.value = f; o.connect(ziel); o.start(); return o; };

  function ton(f, t, dauer, laut, ziel, typ = 'sine', anstieg = .01) {
    const o = c.createOscillator(), g = c.createGain();
    o.type = typ; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + anstieg); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    o.connect(g).connect(ziel); o.start(t); o.stop(t + dauer + .05); return o;
  }
  function knack(t, laut, f, ziel, dauer = .03, q = 2) {
    const s = c.createBufferSource(), g = c.createGain(), x = c.createBiquadFilter();
    s.buffer = rausch.weiss; x.type = 'bandpass'; x.frequency.value = f; x.Q.value = q; g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    s.connect(x).connect(g).connect(ziel); s.start(t, Math.random() * 3, dauer + .02);
  }

  function bauen() {
    c = new (window.AudioContext || window.webkitAudioContext)();
    const komp = c.createDynamicsCompressor(); komp.connect(c.destination);
    aus = pegel(0, komp); rausch = { braun: rauschen('braun'), weiss: rauschen('weiss') };
    stadt = pegel(1, aus); stadtFilter = filter('lowpass', 18000, .4, stadt);
    for (const o of ['bahnhof', 'buero', 'baustelle']) orte[o] = pegel(0, stadtFilter);
    schleife(rausch.braun, pegel(.55, orte.bahnhof)); schleife(rausch.weiss, filter('bandpass', 420, .6, pegel(.10, orte.bahnhof)));
    schleife(rausch.braun, pegel(.16, orte.buero)); schleife(rausch.weiss, filter('highpass', 5200, .3, pegel(.012, orte.buero)));
    schleife(rausch.braun, pegel(.35, orte.baustelle));
    const h = pegel(0, orte.baustelle); schleife(rausch.weiss, filter('bandpass', 900, .8, h)); const l = oszi('square', 13, pegel(.3, h.gain)); l.frequency.value = 13; h.gain.value = .3;
    // Stimmen im Büro
    orte.stimmen = [];
    for (let i = 0; i < 6; i++) { const g = pegel(0.0001, orte.buero), f2 = filter('bandpass', zufall(500, 1500), 4, g); const o = oszi('sawtooth', zufall(95, 230), f2); orte.stimmen.push({ g, f2, o, f: o.frequency.value }); }
    // Schichten für unten
    wahn.brumm = pegel(0, aus); const bf = filter('lowpass', 150, 3, wahn.brumm); [41, 41.4, 61.7, 82.9].forEach(f => oszi('sawtooth', f, pegel(.4, bf))); oszi('sine', .09, pegel(60, bf.frequency));
    wahn.summ = pegel(0, aus); wahn.herz = pegel(0, aus); wahn.fluester = pegel(0, aus); wahn.fest = pegel(0, aus); wahn.schritt = pegel(.5, aus);
    tief = c.createDelay(1); tief.delayTime.value = .31; const rk = pegel(.45, tief); tief.connect(rk); tief.connect(pegel(.5, aus)); wahn.schritt.connect(tief); wahn.summ.connect(tief); wahn.fluester.connect(tief);
    takt = setInterval(planen, 120);
  }

  const faellig = (name, t, abstand) => { if ((naechst[name] || 0) > t) return false; naechst[name] = t + abstand; return true; };
  let schlag = 0, melodie = 0;
  function planen() {
    if (!an || c.state !== 'running') return;
    const t = c.currentTime + .05;
    if (hoerbar()) {
      if (ort === 'bahnhof') { if (faellig('gong', t, zufall(7, 11))) [659, 523, 392].forEach((f, i) => { ton(f, t + i * .42, 1.5, .12, orte.bahnhof); ton(f * 2, t + i * .42, .8, .03, orte.bahnhof); }); if (faellig('rad', t, zufall(.45, .6))) { knack(t, .25, 180, orte.bahnhof, .08); knack(t + .11, .2, 160, orte.bahnhof, .08); } }
      if (ort === 'buero') {
        for (const s of orte.stimmen) if (!s.t || s.t < t) { const d = zufall(.08, .26); s.g.gain.setTargetAtTime(Math.random() < .3 ? .0001 : zufall(.03, .13), t, .03); s.f2.frequency.setTargetAtTime(zufall(350, 1900), t, .04); s.o.frequency.setTargetAtTime(s.f * zufall(.85, 1.2), t, .06); s.t = t + d; }
        if (faellig('taste', t, zufall(.05, .3))) knack(t, zufall(.08, .25), zufall(2200, 4200), orte.buero, .02);
        if (faellig('telefon', t, zufall(9, 14))) for (let i = 0; i < 8; i++) ton(i % 2 ? 880 : 1108, t + i * .07, .07, .06, orte.buero, 'triangle');
      }
      if (ort === 'baustelle' && faellig('piep', t, zufall(5, 8))) for (let i = 0; i < 4; i++) ton(1020, t + i * .7, .34, .07, orte.baustelle, 'square');
    }
    if (stufe >= 2 && stufe < 6 && faellig('summ', t, stufe > 3 ? 5.5 : 8)) {
      const reihe = [[196, 233, 220, 196, 175], [196, 207.6, 233, 207.6, 185], [174.6, 196, 185, 155.6, 146.8]][melodie++ % 3];
      reihe.forEach((f, i) => { const o = ton(f * (1 + zufall(-.012, .012)), t + i * .74, 1.0, .16, wahn.summ, 'triangle', .25); o.frequency.linearRampToValueAtTime(f * zufall(.96, 1.01), t + i * .74 + 1); });
    }
    if (stufe >= 3 && stufe < 6 && faellig('herz', t, stufe === 3 ? 1.15 : .8)) { ton(52, t, .22, .7, wahn.herz); ton(46, t + .2, .26, .5, wahn.herz); }
    if (stufe >= 3 && stufe < 6 && faellig('fluester', t, zufall(2.2, 5))) {
      const seite = c.createStereoPanner ? c.createStereoPanner() : null; if (seite) { seite.pan.value = zufall(-1, 1); seite.connect(wahn.fluester); }
      let p = t; for (let i = 0; i < 4 + Math.random() * 6; i++) { const d = zufall(.05, .17); knack(p, zufall(.2, .7), zufall(1500, 5200), seite || wahn.fluester, d, 3.5); p += d + zufall(.01, .09); }
    }
    if (stufe === 5 && faellig('fest', t, .27 + .05 * Math.sin(t * .4))) {
      const v = 1 + .03 * Math.sin(t * 1.7), g = [[110, 277, 330], [146.8, 293.7, 370], [103.8, 246.9, 329.6], [110, 261.6, 311]][Math.floor(schlag / 6) % 4], m = [659, 622, 659, 740, 659, 554, 587, 554, 440, 494, 523, 466];
      if (schlag % 3 === 0) ton(g[0] * v, t, .3, .5, wahn.fest, 'square'); else { ton(g[1] * v, t, .16, .16, wahn.fest, 'square'); ton(g[2] * v * 1.01, t, .16, .16, wahn.fest, 'sawtooth'); }
      if (Math.random() < .8) ton(m[schlag % 12] * v * (Math.random() < .12 ? 1.5 : 1), t, .24, .16, wahn.fest, 'square');
      schlag++;
    }
  }
  const hoerbar = () => stufe === 0;
  function mischen() {
    if (!c) return; const t = c.currentTime, z = (g, v, k = .8) => g.gain.setTargetAtTime(v, t, k); z(aus, an && !zu ? .8 : 0, zu ? .008 : .05);
    for (const o of ['bahnhof', 'buero', 'baustelle']) z(orte[o], o === ort && hoerbar() ? .5 : 0, .25);
    stadtFilter.frequency.setTargetAtTime(offen ? 160 : 18000, t, offen ? .7 : .12); stadt.gain.setTargetAtTime(offen ? .02 : 1, t, offen ? .8 : .1);
    z(wahn.brumm, [0, .04, .10, .22, .30, .22, 0][stufe]); z(wahn.summ, [0, 0, .28, .4, .4, .3, 0][stufe]); z(wahn.herz, [0, 0, 0, .5, .7, .3, 0][stufe]); z(wahn.fluester, [0, 0, 0, .2, .3, .35, 0][stufe]); z(wahn.fest, stufe === 5 ? .24 : 0, .4);
  }
  return {
    get an() { return an; },
    schalten(x) { if (x && !c) bauen(); if (!c) return; an = x; if (x) c.resume(); mischen(); },
    ort(o) { ort = o; mischen(); }, offen(x) { offen = x; mischen(); }, stufe(s) { stufe = s; if (s === 0) zu = false; mischen(); },
    schritt(n) { if (an && c.currentTime > (naechst.schritt || 0)) { naechst.schritt = c.currentTime + .09; knack(c.currentTime, .7, n % 2 ? 320 : 260, wahn.schritt, .07, 1.2); } },
    biss() { if (an) { const t = c.currentTime; knack(t, 1, 1900, aus, .05, 1); knack(t + .03, .8, 700, aus, .09, 1); } },
    au() { if (an) { const o = ton(420, c.currentTime, .3, .2, aus, 'triangle', .02); o.frequency.exponentialRampToValueAtTime(210, c.currentTime + .28); } },
    stille() { zu = true; if (c) { stufe = 6; for (const k in wahn) { wahn[k].gain.cancelScheduledValues(c.currentTime); wahn[k].gain.setTargetAtTime(0, c.currentTime, .015); } mischen(); } }
  };
})();
