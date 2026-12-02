// Beschriftungen NEBEN dem Modell: Das Schild sucht sich freien Platz, eine Linie mit Ring zeigt auf die gemeinte Stelle.
import * as THREE from 'three';

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attr) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attr || {})) e.setAttribute(k, v); return e; };
const N = 16;                                   // Richtungen, in denen ein Platz gesucht wird
const WINKEL = Array.from({ length: N }, (_, i) => { const w = (i / N) * Math.PI * 2; return [Math.cos(w), Math.sin(w)]; });
const RING = 7, LUFT = 30, SCHRITT = 12, RAND = 8;   // Ring-Halbmesser, kleinster Abstand Schild zu Stelle, Suchschritt, Abstand zum Bühnenrand
const KACHEL = 10;                               // Kantenlänge des Rasters, in dem der Umriss des Modells gemerkt wird (Pixel)
const grenze = (v, a, b) => Math.max(a, Math.min(b, v));
/** Anteil der Fläche von r, der unter einem der Rechtecke liegt. */
function decke(r, liste) {
  let s = 0;
  for (const o of liste) {
    const b = Math.min(r.r, o.r) - Math.max(r.l, o.l), h = Math.min(r.b, o.b) - Math.max(r.t, o.t);
    if (b > 0 && h > 0) s += b * h;
  }
  return s / ((r.r - r.l) * (r.b - r.t));
}
/** Nächster Punkt des Rechtecks zu p. */
const naechster = (p, r) => ({ x: grenze(p.x, r.l, r.r), y: grenze(p.y, r.t, r.b) });

/** Punkte der Oberfläche als Wolke für die Platzsuche: jeder n-te Eckpunkt der Meshes, in Raumkoordinaten (x, y, z, x, y, z …). */
export function wolkeAus(meshes, ziel = 3000) {
  const gesamt = meshes.reduce((s, m) => s + m.geometry.attributes.position.count, 0), schritt = Math.max(1, Math.floor(gesamt / ziel));
  const aus = [], v = new THREE.Vector3();
  for (const m of meshes) {
    m.updateWorldMatrix(true, false);
    const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i += schritt) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); aus.push(v.x, v.y, v.z); }
  }
  return new Float32Array(aus);
}

class Schild {
  constructor(zeiger, e) {
    this.z = zeiger; this.el = e; this.punkt = null; this.punkte = []; this.x = null; this.y = null; this.richtung = -1; this.mass = null;
    this.g = svg('g', { style: 'display:none' });
    this.teile = [];   // je Stelle: Linie und Ring, jeweils mit hellem Hof darunter
    zeiger.bildEl.append(this.g);
  }
  /** Linie und Ring Nummer i (werden bei Bedarf angelegt). */
  teil(i) {
    if (!this.teile[i]) {
      const t = { hof: svg('line', { class: 'zeiger-hof' }), ringHof: svg('circle', { class: 'zeiger-hof', r: RING }),
        linie: svg('line', { class: 'zeiger-linie' }), ring: svg('circle', { class: 'zeiger-ring', r: RING }) };
      this.g.prepend(t.hof, t.ringHof); this.g.append(t.linie, t.ring);   // alle Höfe unten, alle Linien darüber
      this.teile[i] = t;
    }
    return this.teile[i];
  }
  /** Zeigt das Schild an einem Raumpunkt (THREE.Vector3) oder an mehreren (Liste: paarige Teile wie Nieren und Knie bekommen je Seite
   *  einen Ring). Ohne Punkt verschwinden Schild, Linien und Ringe. */
  zeige(punkt) {
    const neu = this.el.hidden || !this.punkt;
    this.punkte = Array.isArray(punkt) ? punkt.filter(Boolean) : punkt ? [punkt] : [];
    punkt = this.punkte[0] || null;
    this.punkt = punkt;
    this.el.hidden = !punkt;
    this.mass = null;
    if (!punkt) { this.g.style.display = 'none'; return; }
    if (neu) { this.x = null; this.richtung = -1; this.el.style.visibility = 'hidden'; }
    this.z.frisch = 0;
    this.z.buehne.bild();
  }
  aus() { this.zeige(null); }
}

export class Zeiger {
  /** rahmen: Element um die Bühne, es hält Schilder und Linien. buehne: kern/buehne.js.
   *  opt.wolke(): Punkte der sichtbaren Modell-Oberfläche (wolkeAus) oder null. Daraus entsteht je Bild der Umriss, neben dem die Schilder stehen.
   *  opt.meide(): Raumpunkte, die frei bleiben sollen, als [{ punkt: Vector3, radius: Raum-Einheiten }].
   *  opt.hindernisse: CSS-Auswahl der Bedienteile auf der Bühne, die kein Schild verdecken darf. */
  constructor(rahmen, buehne, opt = {}) {
    this.rahmen = rahmen; this.buehne = buehne; this.opt = opt; this.schilder = []; this.fest = []; this.frisch = 0;
    this.auswahl = opt.hindernisse || '.modus,.werkzeug,.legende,.buehne-tipp,.marke-ecke,.teiler-griff,.teiler-seite,.toast,.lagen';
    this.bildEl = svg('svg', { class: 'zeiger-bild', 'aria-hidden': 'true' });
    buehne.huelle.after(this.bildEl);
    this.ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._m = new THREE.Matrix4();
  }
  schild(e) { const s = new Schild(this, e); this.schilder.push(s); return s; }

  /** Bedienteile auf der Bühne neu ausmessen (höchstens alle 250 ms, sie bewegen sich selten). */
  _lies(jetzt) {
    const k = this.rahmen.getBoundingClientRect();
    this.fest = [...this.rahmen.querySelectorAll(this.auswahl)].filter((e) => !e.hidden && e.offsetParent !== null).map((e) => {
      const r = e.getBoundingClientRect();
      return { l: r.left - k.left - 4, t: r.top - k.top - 4, r: r.right - k.left + 4, b: r.bottom - k.top + 4 };
    }).filter((r) => r.r - r.l > 2 && r.b - r.t > 2);
    this.frisch = jetzt;
  }

  /** Umriss des Modells auf dem Schirm: grobes Raster, in dem jede Kachel mit einem Oberflächenpunkt als belegt gilt.
   *  Gespeichert als Summentafel, damit „wie viel Modell liegt unter diesem Rechteck?“ vier Zugriffe kostet. */
  _raster(W, H) {
    const wolke = this.opt.wolke && this.opt.wolke();
    if (!wolke) return null;
    const nx = Math.ceil(W / KACHEL) + 1, ny = Math.ceil(H / KACHEL) + 1, b = nx + 1;
    if (!this._kacheln || this._kacheln.length !== nx * ny) { this._kacheln = new Uint8Array(nx * ny); this._summe = new Int32Array(b * (ny + 1)); }
    const z = this._kacheln, s = this._summe;
    z.fill(0);
    const k = this.buehne.kamera;
    k.updateMatrixWorld();
    const m = this._m.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse).elements;
    let sx = 0, sy = 0, zahl = 0;
    for (let i = 0; i < wolke.length; i += 3) {
      const x = wolke[i], y = wolke[i + 1], t = wolke[i + 2];
      const w = m[3] * x + m[7] * y + m[11] * t + m[15];
      if (w <= 0) continue;
      const px = ((m[0] * x + m[4] * y + m[8] * t + m[12]) / w * 0.5 + 0.5) * W, py = (-(m[1] * x + m[5] * y + m[9] * t + m[13]) / w * 0.5 + 0.5) * H;
      const cx = Math.floor(px / KACHEL), cy = Math.floor(py / KACHEL);
      if (cx < 0 || cy < 0 || cx >= nx || cy >= ny) continue;
      if (!z[cy * nx + cx]) { z[cy * nx + cx] = 1; sx += px; sy += py; zahl++; }
    }
    for (let y = 0; y < ny; y++) {
      let reihe = 0;
      for (let x = 0; x < nx; x++) { reihe += z[y * nx + x]; s[(y + 1) * b + x + 1] = s[y * b + x + 1] + reihe; }
    }
    return { nx, ny, b, s, x: zahl ? sx / zahl : W / 2, y: zahl ? sy / zahl : H / 2 };
  }
  /** Anteil des Rechtecks (mit etwas Luft drumherum), der über dem Modell liegt. */
  _voll(R, r) {
    const x0 = grenze(Math.floor((r.l - 6) / KACHEL), 0, R.nx), x1 = grenze(Math.ceil((r.r + 6) / KACHEL), 0, R.nx);
    const y0 = grenze(Math.floor((r.t - 6) / KACHEL), 0, R.ny), y1 = grenze(Math.ceil((r.b + 6) / KACHEL), 0, R.ny);
    const n = (x1 - x0) * (y1 - y0);
    return n > 0 ? (R.s[y1 * R.b + x1] - R.s[y0 * R.b + x1] - R.s[y1 * R.b + x0] + R.s[y0 * R.b + x0]) / n : 0;
  }

  /** Bester Platz für ein Schild der Größe w × h zur Stelle a. Kleinste Kosten gewinnen. */
  _platz(s, a, w, h, W, H, R, belegt, stellen, kreise) {
    let ox = a.x - (R ? R.x : W / 2), oy = a.y - (R ? R.y : H / 2); const ol = Math.hypot(ox, oy);
    if (ol > 1) { ox /= ol; oy /= ol; } else { ox = 0; oy = -1; }
    let best = null;
    for (let i = 0; i < N; i++) {
      const [ux, uy] = WINKEL[i];
      const halb = Math.abs(ux) * w / 2 + Math.abs(uy) * h / 2;
      for (let d = LUFT + halb; d < W + H; d += SCHRITT) {
        const cx = a.x + ux * d, cy = a.y + uy * d;
        const x = grenze(cx, RAND + w / 2, Math.max(RAND + w / 2, W - RAND - w / 2)), y = grenze(cy, RAND + h / 2, Math.max(RAND + h / 2, H - RAND - h / 2));
        if (Math.hypot(x - cx, y - cy) > SCHRITT) break;                    // über den Bühnenrand hinaus wird es nicht besser
        const r = { l: x - w / 2, t: y - h / 2, r: x + w / 2, b: y + h / 2 };
        const q = naechster(a, r), lang = Math.hypot(q.x - a.x, q.y - a.y);
        if (lang < LUFT * 0.8) continue;                                     // das Schild läge auf der Stelle selbst
        const innen = R ? this._voll(R, r) : 0;
        const bedien = decke(r, this.fest), andere = decke(r, belegt);
        let nah = 0;
        for (const p of stellen) if (p !== a) { const n = naechster(p, r); if (Math.hypot(n.x - p.x, n.y - p.y) < 16) nah++; }
        for (const c of kreise) { const n = naechster(c, r); if (Math.hypot(n.x - c.x, n.y - c.y) < c.r) nah += 0.5; }
        const sauber = innen < 0.03 && !bedien && !andere && !nah;
        const kosten = lang * 0.2 + innen * 320 + (bedien ? 160 + bedien * 600 : 0) + (andere ? 260 + andere * 900 : 0) + nah * 120
          - 16 * (ux * ox + uy * oy) + 6 * Math.abs(uy) - (i === s.richtung ? 24 : 0);
        if (!best || kosten < best.kosten) best = { x, y, kosten, richtung: i, r };
        if (sauber) break;                                                   // weiter draußen würde nur die Linie länger
      }
    }
    return best;
  }

  /** Jedes Bild: Stellen auf den Schirm rechnen, Schilder setzen, Linien ziehen. */
  bild(dt = 0.016) {
    const aktiv = this.schilder.filter((s) => s.punkt && !s.el.hidden);
    for (const s of this.schilder) if (!s.punkt || s.el.hidden) s.g.style.display = 'none';
    if (!aktiv.length) { this.buehne.laeuft.delete('zeiger'); return; }
    const W = this.rahmen.clientWidth, H = this.rahmen.clientHeight;
    if (!W || !H) return;
    const jetzt = performance.now();
    if (!this.frisch || jetzt - this.frisch > 250 || W !== this._w || H !== this._h) {
      if (W !== this._w || H !== this._h) aktiv.forEach((s) => { s.mass = null; });
      this._w = W; this._h = H; this._lies(jetzt);
    }
    const R = this._raster(W, H);
    const drin = (a) => a.vorn && a.x > -4 && a.y > -4 && a.x < W + 4 && a.y < H + 4;
    const jeSchild = aktiv.map((s) => s.punkte.map((p) => this.buehne.aufSchirm(p)).filter(drin));
    const orte = jeSchild.flat();
    const kreise = ((this.opt.meide && this.opt.meide()) || []).map((m) => {
      const p = this.buehne.aufSchirm(m.punkt), q = this.buehne.aufSchirm(m.punkt.clone().add(new THREE.Vector3(0, m.radius, 0)));
      return { x: p.x, y: p.y, r: Math.hypot(q.x - p.x, q.y - p.y) };
    });
    const belegt = [];
    let unterwegs = false;
    aktiv.forEach((s, nr) => {
      const sicht = jeSchild[nr];
      if (!sicht.length) { s.g.style.display = 'none'; s.el.style.visibility = 'hidden'; s.x = null; return; }
      // Bezugspunkt für die Platzsuche: die Stelle selbst, bei mehreren ihre Mitte (das Schild steht dann zwischen den Linien)
      const a = sicht.length === 1 ? sicht[0] : { x: sicht.reduce((t, p) => t + p.x, 0) / sicht.length, y: sicht.reduce((t, p) => t + p.y, 0) / sicht.length };
      if (!s.mass) s.mass = [s.el.offsetWidth, s.el.offsetHeight];
      const [w, h] = s.mass;
      const p = this._platz(s, a, w, h, W, H, R, belegt, orte, kreise);
      if (!p) return;
      s.richtung = p.richtung; belegt.push(p.r);
      if (s.x == null || this.ruhig) { s.x = p.x; s.y = p.y; }
      else {
        const k = 1 - Math.exp(-dt * 14);
        s.x += (p.x - s.x) * k; s.y += (p.y - s.y) * k;
        if (Math.hypot(p.x - s.x, p.y - s.y) > 0.6) unterwegs = true; else { s.x = p.x; s.y = p.y; }
      }
      s.el.style.transform = `translate(${(s.x - w / 2).toFixed(1)}px, ${(s.y - h / 2).toFixed(1)}px)`;
      s.el.style.visibility = '';
      // Linie: vom Schild (beginnt knapp unter seinem Rand) bis an den Ring
      const r = { l: s.x - w / 2 + 5, t: s.y - h / 2 + 5, r: s.x + w / 2 - 5, b: s.y + h / 2 - 5 };
      sicht.forEach((o, i) => {
        const t = s.teil(i), q = naechster(o, r), l = Math.hypot(o.x - q.x, o.y - q.y) || 1;
        const ex = o.x - ((o.x - q.x) / l) * RING, ey = o.y - ((o.y - q.y) / l) * RING;
        for (const e of [t.hof, t.linie]) { e.setAttribute('x1', q.x.toFixed(1)); e.setAttribute('y1', q.y.toFixed(1)); e.setAttribute('x2', ex.toFixed(1)); e.setAttribute('y2', ey.toFixed(1)); e.style.display = ''; }
        for (const e of [t.ringHof, t.ring]) { e.setAttribute('cx', o.x.toFixed(1)); e.setAttribute('cy', o.y.toFixed(1)); e.style.display = ''; }
      });
      s.teile.forEach((t, i) => { if (i >= sicht.length) Object.values(t).forEach((e) => { e.style.display = 'none'; }); });
      s.g.style.display = '';
    });
    if (unterwegs) this.buehne.laeuft.add('zeiger'); else this.buehne.laeuft.delete('zeiger');
  }
}
