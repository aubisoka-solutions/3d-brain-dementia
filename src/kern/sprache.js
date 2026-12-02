// Sprache: Deutsch ist die Quelle. Eine zweite Sprache kommt als Wörterbuch (Oberfläche) und als eigene Datendateien (Fachtexte).
// Die Oberfläche wird an EINER Stelle übersetzt: im Element-Helfer el() in ui.js. Deshalb stehen im Code weiter deutsche Texte.
// Welche Sprachen eine Seite anbietet, sagt sie selbst: window.VL3D_SPRACHEN = ['de', 'en'] (fehlt das, gibt es nur Deutsch).

const ANGEBOT = Array.isArray(window.VL3D_SPRACHEN) && window.VL3D_SPRACHEN.length ? window.VL3D_SPRACHEN : ['de'];

function wahl() {
  let w = null;
  try { w = new URLSearchParams(location.search).get('lang'); } catch (e) { w = null; }
  if (!w) w = window.VL3D_SPRACHE || (ANGEBOT.length > 1 ? String(navigator.language || '').slice(0, 2) : '');
  return ANGEBOT.includes(w) ? w : ANGEBOT[0];
}

export const SPRACHE = wahl();
export const SPRACHEN = ANGEBOT;
document.documentElement.lang = SPRACHE;

let WORT = {}, REGELN = [];
/** Meldet das Wörterbuch einer Sprache an. wort: { 'deutscher Text': 'Übersetzung' }, regeln: [[RegExp, Ersatz]] für Texte mit Zahlen oder Namen. */
export function woerterbuch(sprache, wort, regeln) {
  if (sprache === SPRACHE) { WORT = wort || {}; REGELN = regeln || []; }
}

/** Nur für den Prüflauf (window.VL3D_TEXTE_SAMMELN): alle Texte, die durch t() gingen, und die ohne Übersetzung. */
export const GESEHEN = window.VL3D_TEXTE_SAMMELN ? { alle: new Set(), ohne: new Set() } : null;
if (GESEHEN) window.VL3D_GESEHEN = GESEHEN;

/** Übersetzt einen Text der Oberfläche. Unbekanntes (auch die schon übersetzten Fachtexte) bleibt, wie es ist. */
export function t(s) {
  if (typeof s !== 'string' || !s) return s;
  if (GESEHEN) GESEHEN.alle.add(s);
  if (SPRACHE === 'de') return s;
  const w = WORT[s];
  if (w != null) return w;
  for (const [muster, ersatz] of REGELN) if (muster.test(s)) return s.replace(muster, ersatz);
  if (GESEHEN) GESEHEN.ohne.add(s);
  return s;
}

/** Legt eine Übersetzung über die deutschen Daten: Objekte nach Schlüssel, Listen nach Stelle. Zahlen, Farben und Funktionen bleiben deutsch-neutral erhalten. */
export function ueberlagere(de, uebersetzung) {
  if (uebersetzung == null) return de;
  if (Array.isArray(de)) return de.map((x, i) => ueberlagere(x, Array.isArray(uebersetzung) ? uebersetzung[i] : undefined));
  if (de && typeof de === 'object') {
    if (typeof uebersetzung !== 'object') return de;
    const o = { ...de };
    for (const k of Object.keys(uebersetzung)) o[k] = k in de ? ueberlagere(de[k], uebersetzung[k]) : uebersetzung[k];
    return o;
  }
  return typeof uebersetzung === 'string' && typeof de === 'string' ? uebersetzung : de;
}

/** Wechselt die Sprache: Die Seite lädt mit ?lang=… neu (auch im Rahmen und als Datei per Doppelklick). */
export function wechsle(sprache) {
  const u = new URL(location.href);
  u.searchParams.set('lang', sprache);
  location.replace(u.href);
}
