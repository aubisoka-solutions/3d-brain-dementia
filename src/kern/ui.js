// Kleine Oberflächen-Helfer: Elemente bauen, Heroicons, Textabschnitte, Quellen, Brücke zum Vibelearner-Rahmen.
// Icons: nur Heroicons 2.1.5 (24/outline).
import iPlay from 'heroicons/24/outline/play.svg';
import iPause from 'heroicons/24/outline/pause.svg';
import iZurueck from 'heroicons/24/outline/arrow-path.svg';
import iFrage from 'heroicons/24/outline/question-mark-circle.svg';
import iBuch from 'heroicons/24/outline/book-open.svg';
import iSonne from 'heroicons/24/outline/sun.svg';
import iMond from 'heroicons/24/outline/moon.svg';
import iAuge from 'heroicons/24/outline/eye.svg';
import iSchere from 'heroicons/24/outline/scissors.svg';
import iWuerfel from 'heroicons/24/outline/cube.svg';
import iGlas from 'heroicons/24/outline/cube-transparent.svg';
import iHoch from 'heroicons/24/outline/chevron-up.svg';
import iRunter from 'heroicons/24/outline/chevron-down.svg';
import iLinks from 'heroicons/24/outline/chevron-left.svg';
import iRechts from 'heroicons/24/outline/chevron-right.svg';
import iZu from 'heroicons/24/outline/x-mark.svg';
import iKarte from 'heroicons/24/outline/map.svg';
import iInfo from 'heroicons/24/outline/information-circle.svg';
import iFarben from 'heroicons/24/outline/swatch.svg';
import iAnfang from 'heroicons/24/outline/backward.svg';
import iListe from 'heroicons/24/outline/list-bullet.svg';
import iHut from 'heroicons/24/outline/academic-cap.svg';
import iUhr from 'heroicons/24/outline/clock.svg';
import iHerz from 'heroicons/24/outline/heart.svg';
import iHand from 'heroicons/24/outline/hand-raised.svg';
import iLampe from 'heroicons/24/outline/light-bulb.svg';
import iWarn from 'heroicons/24/outline/exclamation-triangle.svg';
import iHaken from 'heroicons/24/outline/check.svg';
import iSucher from 'heroicons/24/outline/viewfinder-circle.svg';
import iStapel from 'heroicons/24/outline/rectangle-stack.svg';
import iFinger from 'heroicons/24/outline/cursor-arrow-rays.svg';
import iLupe from 'heroicons/24/outline/magnifying-glass.svg';
import iBlitz from 'heroicons/24/outline/bolt.svg';
import iLaut from 'heroicons/24/outline/speaker-wave.svg';
import iStopp from 'heroicons/24/outline/stop-circle.svg';
import iTausch from 'heroicons/24/outline/arrows-right-left.svg';
import iLupePlus from 'heroicons/24/outline/magnifying-glass-plus.svg';
import iDrehen from 'heroicons/24/outline/arrow-path-rounded-square.svg';
import iMenue from 'heroicons/24/outline/bars-3.svg';
import iGross from 'heroicons/24/outline/arrows-pointing-out.svg';
import iKlein from 'heroicons/24/outline/arrows-pointing-in.svg';
import { t } from './sprache.js';

const ICONS = {
  play: iPlay, pause: iPause, zurueck: iZurueck, frage: iFrage, buch: iBuch, sonne: iSonne, mond: iMond, auge: iAuge,
  schere: iSchere, wuerfel: iWuerfel, glas: iGlas, hoch: iHoch, runter: iRunter, links: iLinks, rechts: iRechts, zu: iZu,
  karte: iKarte, info: iInfo, farben: iFarben, anfang: iAnfang, liste: iListe, hut: iHut, uhr: iUhr, herz: iHerz,
  hand: iHand, lampe: iLampe, warn: iWarn, haken: iHaken, sucher: iSucher, stapel: iStapel, finger: iFinger, lupe: iLupe, blitz: iBlitz, laut: iLaut, drehen: iDrehen, stopp: iStopp, tausch: iTausch, lupePlus: iLupePlus,
  menue: iMenue, gross: iGross, klein: iKlein,
};

export function icon(name) {
  const s = document.createElement('span');
  s.className = 'ic';
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = ICONS[name] || '';
  return s;
}

const BESCHRIFTUNG = new Set(['aria-label', 'title', 'alt', 'placeholder']); // diese Attribute sind Text für Menschen

/** el('div.klasse', {attr}, kind, kind…): baut ein Element. Texte werden als Text gesetzt, nie als HTML. */
export function el(sel, attr, ...kinder) {
  const [tag, ...klassen] = sel.split('.');
  const e = document.createElement(tag || 'div');
  if (klassen.length) e.className = klassen.join(' ');
  if (attr && (typeof attr !== 'object' || attr.nodeType || Array.isArray(attr))) { kinder.unshift(attr); attr = null; }
  for (const [k, v] of Object.entries(attr || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'text') e.textContent = t(v);
    else e.setAttribute(k, v === true ? '' : BESCHRIFTUNG.has(k) ? t(v) : v);
  }
  for (const k of kinder.flat(3)) {
    if (k == null || k === false) continue;
    e.appendChild(typeof k === 'object' ? k : document.createTextNode(t(String(k))));
  }
  return e;
}

/** Ersetzt den Inhalt eines Elements; leere Einträge (null, false) werden übersprungen, sonst stünde „null“ im Text. */
export function fuelle(e, ...kinder) {
  e.replaceChildren(...kinder.flat(3).filter((k) => k != null && k !== false).map((k) => (typeof k === 'string' ? t(k) : k)));
  return e;
}

export function knopf(klasse, name, symbol, text, beiKlick) {
  return el('button.kn' + (klasse ? '.' + klasse.split(' ').join('.') : ''), { type: 'button', 'aria-label': name, title: name, onclick: beiKlick },
    symbol ? icon(symbol) : null, text ? el('span.kn-text', { text }) : null);
}

const UEBERSCHRIFT = {
  krankheit: { was: 'Was ist das?', wie: 'Wie entsteht es?', warum: 'Warum schadet es?', erkennen: 'Woran erkenne ich es?', betreuung: 'Für die Betreuung' },
  bereich: { was: 'Wo und was?', wie: 'Wie arbeitet er?', warum: 'Wenn er ausfällt', erkennen: 'Woran erkenne ich es?', betreuung: 'Für die Betreuung' },
  forschung: { was: 'Was man früher versucht hat', wie: 'Was es heute gibt', warum: 'Woran geforscht wird: Tau und Coburg', erkennen: 'Was noch offen ist', betreuung: 'Für die Betreuung' },
};
const SYMBOL = { was: 'info', wie: 'lupe', warum: 'blitz', erkennen: 'auge', betreuung: 'hand' };

/** Überschrift eines Abschnitts (auch für die Vorlese-Leiste). */
export function ueberschrift(art, feld) {
  return t(feld === 'zahlen' ? 'In Zahlen' : (UEBERSCHRIFT[art] || UEBERSCHRIFT.krankheit)[feld]);
}

/** Die fünf Textabschnitte eines Eintrags (wortgleich aus den geprüften Kurstexten).
 *  opt.eintrag markiert sie fürs Vorlesen, opt.knopf(feld) hängt einen Knopf an die Überschrift. */
export function abschnitte(text, art, opt = {}) {
  const u = UEBERSCHRIFT[art] || UEBERSCHRIFT.krankheit;
  return ['was', 'wie', 'warum', 'erkennen', 'betreuung'].filter((k) => text[k]).map((k) =>
    el('section.abs' + (k === 'betreuung' ? '.abs-betreuung' : ''), { 'data-feld': k, 'data-eintrag': opt.eintrag },
      el('h3', {}, icon(SYMBOL[k]), el('span', { text: u[k] }), opt.knopf ? opt.knopf(k) : null),
      opt.F ? mitFussnoten(opt.F, text[k])
        : Array.isArray(text[k]) ? el('ul', {}, text[k].map((z) => el('li', { text: z }))) : el('p', { text: text[k] })));
}

/** Absatz oder Liste mit Fußnoten (F aus kern/fussnoten.js). Hat der Abschnitt kein eigenes Quellenkürzel, bekommt er am Ende
 *  eine Fußnote auf die Quellen des Eintrags: Jede Aussage soll auf eine Quelle zeigen. */
export function mitFussnoten(F, inhalt, grundlage) {
  const e = Array.isArray(inhalt) ? el('ul', {}, inhalt.map((z) => el('li', {}, F.text(z)))) : el('p', {}, F.text(inhalt));
  if (!e.querySelector('sup.fn')) {
    const g = F.grundlage(grundlage);
    if (g) (e.tagName === 'UL' && e.lastElementChild ? e.lastElementChild : e).append(g);
  }
  return e;
}

export function quellenBlock(quellen) {
  if (!quellen || !quellen.length) return null;
  return el('section.abs.abs-quellen', {}, el('h3', {}, icon('buch'), 'Quellen'),
    el('ul', {}, quellen.map((q) => el('li', {},
      q.u ? el('a', { href: q.u, target: '_blank', rel: 'noopener noreferrer', text: q.t }) : el('span', { text: q.t }),
      q.von ? el('span.quelle-von', { text: ' · ' + q.von }) : null))));
}

/** Vergleichstabelle: am Handy als Karten je Spalte (kein Querrollen), breit als Tabelle. */
export function vergleich(zeilen) {
  const [kopf, ...rest] = zeilen;
  const tab = el('table.vgl-tabelle', {}, el('thead', {}, el('tr', {}, kopf.map((k) => el('th', { text: k })))),
    el('tbody', {}, rest.map((z) => el('tr', {}, z.map((c, i) => el(i ? 'td' : 'th', { text: c }))))));
  const karten = el('div.vgl-karten', {}, kopf.slice(1).map((name, s) =>
    el('div.vgl-karte', {}, el('h4', { text: name }), el('dl', {}, rest.map((z) => [el('dt', { text: z[0] }), el('dd', { text: z[s + 1] })])))));
  return el('div.vgl', {}, tab, karten);
}

/** Brücke zum Vibelearner-Player (Baustein „Interaktives Deck“): Stand melden, Kursfarben und Tag/Nacht übernehmen. */
export function rahmen(beiThema) {
  const imRahmen = window.parent !== window;
  let fertig = false;
  const melde = () => { if (imRahmen) window.parent.postMessage({ typ: 'vl-deck', bereit: true, folie: 1, gesamt: 1, fertig }, '*'); };
  const farbe = (v) => (typeof v === 'string' && /^(#[0-9a-fA-F]{6}|rgba?\([\d.,\s%]+\))$/.test(v.trim()) ? v.trim() : null);
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.typ !== 'vl-host') return;
    const t = d.theme, s = document.documentElement.style;
    if (t && typeof t === 'object') {
      [['akzent', '--vl-akzent'], ['grund', '--vl-grund'], ['flaeche', '--vl-flaeche'], ['tinte', '--vl-tinte']].forEach(([k, v]) => {
        const f = farbe(t[k]);
        if (f) s.setProperty(v, f); else s.removeProperty(v);
      });
      if (typeof t.dunkel === 'boolean') beiThema(t.dunkel ? 'nacht' : 'tag');
    }
    melde();
  });
  melde();
  return { imRahmen, fertigMelden() { if (!fertig) { fertig = true; melde(); } } };
}

/** Einfaches Fenster über der Seite (Hilfe, Quellen). */
export function fenster(titel, inhalt) {
  const zu = () => { h.remove(); document.removeEventListener('keydown', taste); };
  const taste = (e) => { if (e.key === 'Escape') zu(); };
  const h = el('div.fenster-grund', { onclick: (e) => { if (e.target === h) zu(); } },
    el('div.fenster', { role: 'dialog', 'aria-modal': 'true', 'aria-label': titel },
      el('header', {}, el('h2', { text: titel }), knopf('rund', 'Schließen', 'zu', null, zu)),
      el('div.fenster-inhalt', {}, inhalt)));
  document.body.appendChild(h);
  document.addEventListener('keydown', taste);
  h.querySelector('button').focus();
  return zu;
}
