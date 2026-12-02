// Fußnoten: Quellenkürzel im Text („(DAlzG)“, „(MSD Manual)“, „(zusammen 20 bis 30 von 100, BMG)“) werden beim Anzeigen zu
// hochgestellten Nummern, darunter steht das nummerierte Verzeichnis mit Herausgeber, Titel und Link.
// Die Texte selbst bleiben wortgleich (auch für die Stimme, die Quellenklammern ohnehin nicht spricht).
import { el, icon } from './ui.js';

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const hoch = (n) => String(n).split('').map((z) => SUP[+z]).join('');

/** Welche Teile einer Klammer sind Quellenkürzel, und auf welche Quellen zeigen sie? Ein Prüfer je Kürzel. */
const KUERZEL = [
  { muster: /^(DAlzG|Deutsche Alzheimer Gesellschaft)$/, passt: (q) => /Deutsche Alzheimer Gesellschaft/.test(q.von) },
  { muster: /^Infoblatt (\d+a?)$/, passt: (q, m) => /Deutsche Alzheimer Gesellschaft/.test(q.von) && new RegExp('^Infoblatt ' + m[1] + ':').test(q.t) },
  { muster: /^MSD Manual$/, passt: (q) => /MSD Manual/.test(q.von) },
  { muster: /^BMG$/, passt: (q) => /Bundesministerium für Gesundheit/.test(q.von) },
  { muster: /^alz\.org$/, passt: (q) => /Alzheimer's Association/.test(q.von) },
  { muster: /^Brain Tour (Teil|Part) (\d)$/, passt: (q, m) => /Alzheimer's Association/.test(q.von) && new RegExp('Part ' + m[2] + '\\b').test(q.t) },
  { muster: /^Alzheimer Forschung Initiative$/, passt: (q) => /Alzheimer Forschung Initiative/.test(q.von) },
  { muster: /^Stiftung Gesundheitswissen$/, passt: (q) => /Stiftung Gesundheitswissen/.test(q.von) },
  { muster: /^EMA$/, passt: (q) => /EMA|Arzneimittel-Agentur/.test(q.von) },
  { muster: /^(DGPPN und DGN|DGPPN and DGN)$/, passt: (q) => /DGPPN/.test(q.von) },
  { muster: /^(Hochschule Coburg|Coburg University of Applied Sciences)$/, passt: (q) => /Hochschule Coburg/.test(q.von) },
  { muster: /^(Mai|May) 2024$/, passt: (q) => /Hochschule Coburg/.test(q.von) && /2024/.test(q.t) },
  { muster: /^Schneider et al\. 2007$/, passt: (q) => /^Schneider JA/.test(q.von || '') },
  { muster: /^(Abbildung 3 im DAlzG-Heft|Figure 3 in the DAlzG booklet)$/, passt: (q) => /Schneider et al/.test(q.t) },
];
/** Erkennt ein Kürzel. Gibt { kuerzel, m } oder null zurück. */
function erkenne(teil) {
  for (const k of KUERZEL) { const m = teil.match(k.muster); if (m) return { k, m }; }
  return null;
}

/**
 * Fußnoten für EINE Ansicht (ein Eintrag im Blatt). eigene: die Quellen des Eintrags, gemeinsam: alle Quellen des Werkzeugs
 * (für Kürzel, deren Quelle nur bei einem anderen Eintrag steht, etwa im Zeitraffer). praefix: eindeutige Anker-Namen.
 */
export function fussnoten(eigene, gemeinsam, praefix) {
  const liste = [];               // verwendete Quellen in Reihenfolge des ersten Auftretens
  const nummer = new Map();       // Schlüssel → Nummer
  const schluessel = (q) => (q.t || '') + '|' + (q.von || '');
  let block = null;
  const offen = [];               // Kürzel ohne Treffer (Prüflauf liest window.VL3D_FUSSNOTEN_OFFEN)
  function nimm(q) {
    const s = schluessel(q);
    if (!nummer.has(s)) { liste.push(q); nummer.set(s, liste.length); if (block) mal(); }
    return nummer.get(s);
  }
  function suche(teile) {
    // „DAlzG, Infoblatt 11“: das genauere Kürzel gewinnt; „alz.org, Brain Tour Teil 2“ ebenso
    const genau = teile.filter((x) => /^(Infoblatt|Brain Tour)/.test(x.m[0]));
    const pruef = genau.length ? genau : teile;
    for (const quelle of [eigene || [], gemeinsam || []]) {
      const treffer = quelle.filter((q) => pruef.some((x) => x.k.passt(q, x.m)));
      if (treffer.length) return treffer;
    }
    return [];
  }
  const verweis = (n, zeichen) => el('a', { href: '#' + praefix + '-' + n, 'aria-label': 'Quelle ' + n, onclick: (e) => springe(e, n) }, document.createTextNode(zeichen));
  // bereich: „¹⁻⁴“ heißt Quellen 1 bis 4 (für Abschnitte, die auf alle Quellen eines Eintrags zeigen)
  const marke = (zahlen, bereich) => el('sup.fn', {}, bereich
    ? [verweis(zahlen[0], hoch(zahlen[0])), el('span.fn-komma', {}, document.createTextNode('⁻')), verweis(zahlen[zahlen.length - 1], hoch(zahlen[zahlen.length - 1]))]
    : zahlen.map((n, i) => [i ? el('span.fn-komma', {}, document.createTextNode(',')) : null, verweis(n, hoch(n))]));
  function springe(e, n) {
    e.preventDefault();
    const z = document.getElementById(praefix + '-' + n);
    const zu = z && z.closest('details');
    if (zu) zu.open = true;   // am Handy ist das Verzeichnis eingeklappt: der Sprung öffnet es
    if (z) { z.scrollIntoView({ behavior: 'smooth', block: 'center' }); z.classList.add('fn-ziel'); setTimeout(() => z.classList.remove('fn-ziel'), 1600); }
  }

  /** Text → Knoten: Quellenklammern werden zu Fußnoten, andere Klammern bleiben. */
  function text(s) {
    if (typeof s !== 'string') return [s];
    const aus = [];
    let rest = 0;
    const re = /\s?\(([^()]*)\)/g;
    let m;
    while ((m = re.exec(s))) {
      const teile = m[1].split(/,\s*/);
      const erkannt = teile.map((x) => ({ x, e: erkenne(x.trim()) }));
      if (!erkannt.some((x) => x.e)) continue;
      // Kürzel zu Angaben bündeln: „DAlzG, Infoblatt 11“, „alz.org, Brain Tour Teil 2“, „Hochschule Coburg, Mai 2024“ sind EINE Angabe
      const gruppen = [], bleibt = [];
      for (const x of erkannt) {
        if (!x.e) { bleibt.push(x.x); continue; }
        const letzte = gruppen[gruppen.length - 1];
        if (letzte && /^(Infoblatt|Brain Tour|Mai 2024|May 2024|Abbildung 3|Figure 3)/.test(x.x.trim()) && letzte.offenFuerZusatz) letzte.teile.push(x);
        else gruppen.push({ teile: [x], offenFuerZusatz: true });
      }
      const zahlen = [];
      for (const g of gruppen) {
        const treffer = suche(g.teile.map((x) => ({ m: x.e.m, k: x.e.k })));
        if (treffer.length) treffer.forEach((q) => zahlen.push(nimm(q)));
        else { offen.push(g.teile.map((x) => x.x).join(', ')); bleibt.push(...g.teile.map((x) => x.x)); }   // ohne Quelle: bleibt sichtbar stehen
      }
      if (!zahlen.length) continue;
      aus.push(document.createTextNode(s.slice(rest, m.index) + (bleibt.length ? ' (' + bleibt.join(', ') + ')' : '')));
      aus.push(marke([...new Set(zahlen)].sort((a, b) => a - b)));
      rest = m.index + m[0].length;
    }
    aus.push(document.createTextNode(s.slice(rest)));
    return aus;
  }
  /** Marke für einen Abschnitt ohne eigene Kürzel: zeigt auf die Grundlagen des Eintrags. */
  function grundlage(quellen) {
    const zahlen = [...new Set((quellen || eigene || []).map(nimm))].sort((a, b) => a - b);
    const lueckenlos = zahlen.length > 2 && zahlen[zahlen.length - 1] - zahlen[0] === zahlen.length - 1;
    return zahlen.length ? marke(zahlen, lueckenlos) : null;
  }
  function mal() {
    // Quellen des Eintrags, die im Text nicht vorkamen, stehen trotzdem im Verzeichnis (sie sind Grundlage des Eintrags)
    (eigene || []).forEach(nimmStill);
    const ol = el('ol.fn-liste', {}, liste.map((q, i) => el('li', { id: praefix + '-' + (i + 1) },
      el('span.fn-von', {}, document.createTextNode((q.von || '') + (q.von ? ': ' : ''))),
      q.u ? el('a', { href: q.u, target: '_blank', rel: 'noopener noreferrer' }, document.createTextNode(q.t || q.u)) : document.createTextNode(q.t || ''),
      q.u ? el('span.fn-url', {}, document.createTextNode(' ' + q.u.replace(/^https?:\/\//, '').replace(/\/$/, ''))) : null)));
    // Am Handy hochkant eingeklappt (die Liste ist oft länger als der Text), quer und am Rechner offen. Der Stand bleibt beim Neuzeichnen.
    const offenJetzt = block.dataset.offen ? block.dataset.offen === '1' : !matchMedia('(max-width:599px), (max-aspect-ratio:5/4)').matches;
    const auf = el('details.fn-auf', { open: offenJetzt, ontoggle: () => { block.dataset.offen = auf.open ? '1' : '0'; } },
      el('summary', {}, el('h3', {}, icon('buch'), el('span', { text: 'Quellen und Fußnoten' }), el('span.fn-zahl', {}, document.createTextNode(String(liste.length))), icon('runter'))), ol);
    block.replaceChildren(auf);
  }
  function nimmStill(q) { const s = schluessel(q); if (!nummer.has(s)) { liste.push(q); nummer.set(s, liste.length); } }
  /** Das Verzeichnis. Es zeichnet sich neu, wenn später weitere Fußnoten dazukommen (Zeitraffer). */
  function verzeichnis() {
    block = el('section.abs.abs-quellen.fn-block');
    mal();
    return block;
  }
  if (typeof window !== 'undefined') window.VL3D_FUSSNOTEN_OFFEN = offen;
  return { text, grundlage, verzeichnis, offen };
}

/** Absatz oder Liste mit Fußnoten. */
export function fnInhalt(F, inhalt) {
  return Array.isArray(inhalt) ? el('ul', {}, inhalt.map((z) => el('li', {}, F.text(z)))) : el('p', {}, F.text(inhalt));
}
