// Zeitraffer mit Monatsbalken: Abspielen, Ziehen, Phasen, Ereignisse, Schema-Kurve.
// Die stille Phase vor den ersten Anzeichen wird gestaucht gezeigt (Jahre), die Krankheitsphase in Monaten.
import { el, icon, knopf, fuelle } from './ui.js';
import { t } from './sprache.js';

const NS = 'http://www.w3.org/2000/svg';
const svg = (tag, attr) => { const e = document.createElementNS(NS, tag); for (const k in attr) e.setAttribute(k, attr[k]); return e; };

/** Wert einer Stützpunkt-Spur [[monat, wert], …] zum Zeitpunkt m (linear dazwischen, außen konstant). */
export function spurWert(spur, m) {
  if (!spur || !spur.length) return 0;
  if (m <= spur[0][0]) return spur[0][1];
  for (let i = 1; i < spur.length; i++) {
    if (m <= spur[i][0]) {
      const [a, va] = spur[i - 1], [b, vb] = spur[i];
      return b === a ? vb : va + ((vb - va) * (m - a)) / (b - a);
    }
  }
  return spur[spur.length - 1][1];
}

export class Zeitleiste {
  /** achse: {von, bis, stillAnteil} · phasen: [{von, bis, name, ton}] · ereignisse: [{monat, name}] · kurve: [[m, wert]] */
  constructor(beiZeit) {
    this.beiZeit = beiZeit;
    this.m = 0;
    this.spielt = false;
    this.tempo = 1;
    this.wurzel = el('section.zeit', { 'aria-label': 'Zeitraffer' });
    this.kStart = knopf('rund kn-haupt', 'Zeitraffer abspielen', 'play', null, () => this.umschalten());
    this.kAnfang = knopf('rund', 'Zum Anfang', 'anfang', null, () => { this.stopp(); this.setze(this.achse.von, true); });
    this.kTempo = el('button.kn.kn-tempo', { type: 'button', 'aria-label': 'Tempo', title: 'Tempo', onclick: () => this.tempoWeiter() }, '1×');
    this.eGross = el('b.zeit-gross');
    this.eKlein = el('span.zeit-klein');
    this.ePhase = el('div.zeit-phase', { 'aria-live': 'polite' });
    this.eBahn = el('div.zeit-bahn');
    this.regler = el('input.zeit-regler', { type: 'range', min: 0, max: 1000, step: 1, value: 0, 'aria-label': 'Zeitpunkt im Verlauf',
      oninput: () => { this.stopp(); this.setze(this.zuMonat(this.regler.value / 1000), true); } });
    this.eMarken = el('div.zeit-marken');
    this.wurzel.append(
      el('div.zeit-kopf', {}, this.kStart, this.kAnfang, el('div.zeit-stand', {}, this.eGross, this.eKlein), this.kTempo),
      this.ePhase, el('div.zeit-spur', {}, this.eBahn, this.regler), this.eMarken);
    this._tick = this._tick.bind(this);
  }

  lade(v) {
    this.stopp();
    this.v = v;
    this.achse = v.achse;
    this.still = v.achse.von < 0 ? (v.achse.stillAnteil ?? 0.24) : 0; // Anteil der Balkenbreite für die Zeit vor 0
    this._zeichne();
    this._gezeigt = {}; // was gerade im Balken steht (Monat, Phase, Ereignis, Reglerlage)
    this.setze(v.achse.start ?? v.achse.von, true);
  }

  // Balkenlage 0..1 ↔ Monat (vor 0 gestaucht)
  zuMonat(u) {
    const { von, bis } = this.achse;
    if (!this.still) return von + u * (bis - von);
    return u < this.still ? von + (u / this.still) * (0 - von) : ((u - this.still) / (1 - this.still)) * bis;
  }
  zuLage(m) {
    const { von, bis } = this.achse;
    if (!this.still) return (m - von) / (bis - von);
    return m < 0 ? ((m - von) / (0 - von)) * this.still : this.still + (m / bis) * (1 - this.still);
  }

  _zeichne() {
    const { von, bis } = this.achse, v = this.v;
    fuelle(this.eBahn, );
    const B = 1000, H = 100;
    const bild = svg('svg', { viewBox: `0 0 ${B} ${H}`, preserveAspectRatio: 'none', class: 'zeit-bild', 'aria-hidden': 'true' });
    for (const p of v.phasen) {
      const x0 = this.zuLage(Math.max(von, p.von)) * B, x1 = this.zuLage(Math.min(bis, p.bis)) * B;
      bild.appendChild(svg('rect', { x: x0, y: 0, width: Math.max(0, x1 - x0), height: H, class: 'zeit-fl ton-' + (p.ton || 1) }));
    }
    if (v.kurve) { // Schema-Kurve als Fläche: wie viel Alltag noch allein gelingt
      const n = 160; let d = `M0 ${H}`;
      for (let i = 0; i <= n; i++) { const u = i / n; d += ` L${(u * B).toFixed(1)} ${(H - spurWert(v.kurve, this.zuMonat(u)) * (H - 8) - 4).toFixed(1)}`; }
      bild.appendChild(svg('path', { d: d + ` L${B} ${H} Z`, class: 'zeit-kurve-fl' }));
      bild.appendChild(svg('path', { d: d.replace(`M0 ${H} L`, 'M'), class: 'zeit-kurve', 'vector-effect': 'non-scaling-stroke' }));
    }
    for (const e of v.ereignisse || []) {
      const x = this.zuLage(e.monat) * B;
      bild.appendChild(svg('line', { x1: x, x2: x, y1: 0, y2: H, class: 'zeit-ereignis', 'vector-effect': 'non-scaling-stroke' }));
    }
    this.zeiger = svg('line', { x1: 0, x2: 0, y1: 0, y2: H, class: 'zeit-zeiger', 'vector-effect': 'non-scaling-stroke' });
    bild.appendChild(this.zeiger);
    this.eBahn.appendChild(bild);
    // Jahresmarken
    fuelle(this.eMarken, );
    const marke = (m, text, klasse) => this.eMarken.appendChild(el('span.zeit-marke' + (klasse || ''), { style: `left:${(this.zuLage(m) * 100).toFixed(2)}%`, text }));
    if (von < 0) {
      if (this.still >= 0.2) marke(von, -von >= 24 ? `${Math.round(-von / 12)} J. vorher` : `${-von} Mon. vorher`, '.links'); // sonst kein Platz neben „Beginn“
      marke(0, 'Beginn', this.still >= 0.2 ? '.null' : '.null.links');
    } else marke(0, 'Beginn', '.links.null');
    const jahre = Math.floor(bis / 12);
    const schritt = jahre > 6 ? 2 : 1;
    for (let j = schritt; j <= jahre; j += schritt) marke(j * 12, j === jahre ? `Jahr ${j}` : String(j), j === jahre ? '.rechts' : '');
    if (jahre < 1) marke(bis, `Monat ${bis}`, '.rechts');
  }

  setze(m, vonHand) {
    const { von, bis } = this.achse;
    this.m = Math.max(von, Math.min(bis, m));
    const u = this.zuLage(this.m);
    const g = this._gezeigt;
    const lage = Math.round(u * 1000);
    if (g.lage !== lage) { g.lage = lage; this.regler.value = lage; this.zeiger.setAttribute('x1', lage); this.zeiger.setAttribute('x2', lage); }
    const mm = Math.round(this.m);
    const bezug = this.v.achse.bezug || 'dem Beginn';
    if (g.mm === mm) { /* Text steht schon */ } else if (mm < 0) {
      const j = -mm / 12;
      this.eGross.textContent = t(j >= 2 ? `${Math.round(j)} Jahre vorher` : -mm === 1 ? '1 Monat vorher' : `${-mm} Monate vorher`);
      this.eKlein.textContent = t('vor ' + bezug);
    } else {
      const jahr = Math.max(1, Math.min(Math.ceil((mm + 1) / 12), Math.ceil(bis / 12)));
      this.eGross.textContent = t(`Monat ${mm}`);
      this.eKlein.textContent = t(`Jahr ${jahr} nach ${bezug}`);
    }
    g.mm = mm;
    const p = this.phase();
    let zuletzt = null;
    for (const e of this.v.ereignisse || []) if (e.monat <= this.m && this.m - e.monat < (e.dauer || 4)) zuletzt = e;
    if (g.phase !== p || g.ereignis !== zuletzt) {
      g.phase = p; g.ereignis = zuletzt;
      fuelle(this.ePhase, zuletzt ? el('em.zeit-jetzt', {}, icon('blitz'), zuletzt.name) : null,
        el('b', { text: p ? p.name : '' }), p && p.kurz ? el('span', { text: p.kurz }) : null);
      this.ePhase.className = 'zeit-phase ton-' + ((p && p.ton) || 1);
    }
    this.beiZeit(this.m, p, vonHand);
  }

  phase() { return this.v.phasen.find((p) => this.m >= p.von && this.m < p.bis) || this.v.phasen[this.v.phasen.length - 1]; }

  umschalten() { this.spielt ? this.stopp() : this.start(); }
  start() {
    if (this.m >= this.achse.bis - 0.01) this.setze(this.achse.von, false);
    this.spielt = true;
    fuelle(this.kStart, icon('pause'));
    this.kStart.setAttribute('aria-label', t('Zeitraffer anhalten'));
    this._zeit = performance.now();
    this._raf = requestAnimationFrame(this._tick);
    if (this.beiStart) this.beiStart();
  }
  stopp() {
    if (!this.spielt) return;
    this.spielt = false;
    cancelAnimationFrame(this._raf);
    fuelle(this.kStart, icon('play'));
    this.kStart.setAttribute('aria-label', t('Zeitraffer abspielen'));
    if (this.beiStopp) this.beiStopp();
  }
  tempoWeiter() {
    this.tempo = this.tempo === 1 ? 2 : this.tempo === 2 ? 0.5 : 1;
    this.kTempo.textContent = (this.tempo === 0.5 ? '½' : this.tempo) + '×';
  }
  _tick(jetzt) {
    if (!this.spielt) return;
    const dt = Math.min(0.1, (jetzt - this._zeit) / 1000);
    this._zeit = jetzt;
    // Ganzer Durchlauf in rund 36 Sekunden; gemessen wird in Balkenlage, damit die gestauchte Phase nicht ewig dauert
    const u = Math.min(1, this.zuLage(this.m) + (dt / (this.v.achse.sekunden || 36)) * this.tempo);
    this.setze(this.zuMonat(u), false);
    if (u >= 1) { this.stopp(); if (this.beiEnde) this.beiEnde(); return; }
    this._raf = requestAnimationFrame(this._tick);
  }
}
