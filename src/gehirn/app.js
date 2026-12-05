// Gehirn 3D: Demenzformen und ihr Verlauf im Zeitraffer (Modul 9).
// Fachtexte: wortgleich aus inhalt.alt.json (geprüfte Kurstexte). Zeitraffer: verlauf.js. Modell: web/modell_gehirn.js.
import * as THREE from 'three';
import { ladePaket, streuePunkte } from '../kern/paket.js';
import { gewebe, glas, schnitt, tiefe, punkteMaterial, teile as teileMaterial, MAX_HERDE } from '../kern/gewebe.js';
import { Buehne } from '../kern/buehne.js';
import { Zeitleiste, spurWert } from '../kern/zeit.js';
import { el, icon, knopf, fuelle, abschnitte, ueberschrift, mitFussnoten, vergleich, rahmen, fenster } from '../kern/ui.js';
import { fussnoten } from '../kern/fussnoten.js';
import { Sprecher, tonLeiste } from '../kern/ton.js';
import { SPRACHE, SPRACHEN, t, woerterbuch, ueberlagere, wechsle } from '../kern/sprache.js';
import { marke } from '../kern/marke.js';
import { Zeiger, wolkeAus } from '../kern/zeiger.js';
import { Kappen } from '../kern/kappen.js';
import { auswahl } from '../kern/auswahl.js';
import { handyBuehne } from '../kern/handy.js';
import INHALT_DE from './inhalt.alt.json';
import INHALT_EN from './inhalt.en.json';
import FORSCHUNG_DE from './forschung.json';
import FORSCHUNG_EN from './forschung.en.json';
import * as DE from './verlauf.js';
import { ZIELE, ZU_BEREICH, BLICK, LANDKARTE, RINDE_ALLE, STADIUM_SPRUNG, GRUPPE_ZEIGT } from './verlauf.js';
import { FUEHRUNG as FUEHRUNG_DE } from './fuehrung.js';
import { EN } from './verlauf.en.js';
import { WORT_EN, REGELN_EN } from './ui.en.js';
import { baueZelle } from './zelle.js';

// Sprache: Fachtexte als eigene Datei je Sprache. Verlauf und Führung als Überlagerung (gleiche Zahlen und Bilder, andere Worte).
woerterbuch('en', WORT_EN, REGELN_EN);
const englisch = SPRACHE === 'en';
const INHALT = englisch ? INHALT_EN : INHALT_DE;
const FORSCHUNG = englisch ? FORSCHUNG_EN : FORSCHUNG_DE;
const VERLAUF = englisch ? ueberlagere(DE.VERLAUF, EN.VERLAUF) : DE.VERLAUF;
const NAMEN = englisch ? ueberlagere(DE.NAMEN, EN.NAMEN) : DE.NAMEN;
const STAND_2026 = englisch ? ueberlagere(DE.STAND_2026, EN.STAND_2026) : DE.STAND_2026;
const FILME = englisch ? ueberlagere(DE.FILME, EN.FILME) : DE.FILME;
const FUEHRUNG = englisch ? ueberlagere(FUEHRUNG_DE, EN.FUEHRUNG) : FUEHRUNG_DE;

// Kurstexte plus der Forschungs-Eintrag vom 02.12.2026 (eigene Datei forschung.json mit eigenen Quellen)
const ALLE_FORMEN = [...INHALT.formen, ...FORSCHUNG.eintraege.map((e) => ({ ...e, gruppe: FORSCHUNG.gruppe }))];
const ALLE_GRUPPEN = [...INHALT.gruppen, FORSCHUNG.gruppe];
const FORM = Object.fromEntries(ALLE_FORMEN.map((f) => [f.id, f]));
const BEREICH = Object.fromEntries(INHALT.regionen.map((r) => [r.id, r]));
// Alle Quellen des Werkzeugs: Kürzel im Zeitraffer und in der Führung finden hier ihre volle Angabe
const ALLE_QUELLEN = [...ALLE_FORMEN, ...INHALT.regionen].flatMap((e) => e.quellen || []).concat(STAND_2026.quellen);
let F = null;   // Fußnoten der gerade gezeigten Ansicht
const ohneStrich = (s) => (typeof s === 'string' ? s.replace(/\s[—–]\s/g, ', ') : s);
const rein = (o) => (Array.isArray(o) ? o.map(rein) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rein(v)])) : ohneStrich(o));

const Z = { reiter: 'formen', form: null, bereich: null, modus: 'aussen', autoModus: true, landkarte: false, gefaesse: false, schritt: -1, phase: null,
  vergleich: false, teilung: 0.5, zelle: false, quer: false };

// ---------- Gerüst ----------
const wurzel = document.getElementById('app');
const eBuehne = el('div.buehne');
const eEtikett = el('div.etikett', { hidden: true });
const eTipp = el('div.buehne-tipp', {}, icon('finger'), 'Drehen: ein Finger. Zoomen und verschieben: zwei Finger. Antippen: Bereich wählen.');
const eLaden = el('div.laden', {}, el('img.laden-bild', { src: 'standbild.webp', alt: '' }), el('div.laden-zeile', {}, el('div.laden-ring'), 'Das Modell wird aufgebaut'));
const eModus = el('div.seg.modus', { role: 'group', 'aria-label': 'Ansicht' });
const eWerkzeug = el('div.werkzeug');
// Schnittrichtung: nur im Schnitt zu sehen, unter den Ansichtsknöpfen. Zwei beschriftete Möglichkeiten statt eines Zeichens.
const eSchnittArt = el('div.seg.schnittart', { role: 'group', 'aria-label': 'Schnittrichtung', hidden: true });
const eBlatt = el('section.blatt');
const eBlattInhalt = el('div.blatt-inhalt', { tabindex: '0' });
const eReiter = el('div.seg.reiter', { role: 'tablist' });
const eToast = el('div.toast', { hidden: true, 'aria-live': 'polite' });
const eLegende = el('div.legende', { hidden: true });
// Vergleich gesund | erkrankt: Trennlinie mit Griff. Die Teilung selbst zeichnet das Material (kern/gewebe.js, uTeil).
const kGriff = el('button.teiler-griff', { type: 'button', role: 'slider', 'aria-label': 'Vergleich verschieben', title: 'Vergleich verschieben',
  'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '50' }, icon('tausch'));
const eTeiler = el('div.teiler', { hidden: true }, el('span.teiler-seite.teiler-links', { text: 'gesund' }), el('span.teiler-seite.teiler-rechts', { text: 'erkrankt' }), kGriff);
// Blick in die Zelle: eigene Leiste statt der Ansichtsknöpfe, Beschriftungen an den drei Dingen, um die es geht
const eZellLeiste = el('div.seg.modus.zell-leiste', { hidden: true },
  el('button.seg-kn', { type: 'button', onclick: () => setzeZelle(false) }, icon('links'), el('span', { text: 'Zum Gehirn' })),
  el('span.zell-titel', { text: 'Blick in die Zelle (Symbolbild)' }));
const eZellMarken = {
  plaque: el('div.etikett.zell-marke', { hidden: true, text: 'Amyloid-Plaque' }),
  tau: el('div.etikett.zell-marke', { hidden: true, text: 'Tau-Fadenknäuel' }),
  verbindung: el('div.etikett.zell-marke', { hidden: true, text: 'Verbindung reißt' }),
};
let thema = 'tag';
const setzeThema = (th) => { thema = th; document.documentElement.dataset.thema = th; fuelle(kThema, icon(th === 'tag' ? 'mond' : 'sonne')); kThema.setAttribute('aria-label', t(th === 'tag' ? 'Nachtansicht' : 'Tagansicht')); };
const kThema = knopf('rund', 'Nachtansicht', 'mond', null, () => setzeThema(thema === 'tag' ? 'nacht' : 'tag'));
const host = rahmen(setzeThema);
// Marke und Sprachknopf gibt es nur, wenn die Seite sie anmeldet (offene Fassung, Website, App)
const MARKE = marke();
const kSprache = SPRACHEN.length > 1 ? knopf('rund kn-sprache', 'Sprache wechseln', null, SPRACHE === 'de' ? 'EN' : 'DE', () => wechsle(SPRACHE === 'de' ? 'en' : 'de')) : null;
if (MARKE.laden) eLaden.append(MARKE.laden);
wurzel.classList.toggle('hat-marke', !!MARKE.ecke);
document.title = t('Gehirn und Demenzformen');

// ---------- Vorlesen ----------
const TON_FELDER = ['was', 'wie', 'warum', 'erkennen', 'betreuung', 'zahlen'];
let eTon = null, eTonPhase = null, tonHeimat = null;
const ton = new Sprecher(englisch ? 'ge' : 'g', () => malTon());
const tonReihe = (id) => TON_FELDER.map((feld) => ({ eintrag: id, feld, titel: ueberschrift(FORM[id].art || 'krankheit', feld) }));
const phaseReihe = (id) => ['was', 'wie', 'erkennen', 'betreuung'].map((feld) => ({ eintrag: id, feld, phase: true }));
function lies(reihe, ab) { tonHeimat = Z.form; ton.spiele(reihe, ab); }
function abHier(id, feld) {
  if (!ton.kann || !ton.gibt(id, feld)) return null;
  return el('button.abs-ton', { type: 'button', 'aria-label': 'Ab hier vorlesen', title: 'Ab hier vorlesen',
    onclick: () => { const r = tonReihe(id).filter((x) => ton.gibt(x.eintrag, x.feld)); lies(r, r.findIndex((x) => x.feld === feld)); } }, icon('laut'));
}
function malTon() {
  if (eTon && eTon.isConnected) eTon.mal();
  if (eTonPhase && eTonPhase.isConnected) eTonPhase.mal();
  const j = ton.jetzt, c = eBlattInhalt;
  const leiste = eTon && eTon.isConnected && eTon.classList.contains('ton-an') ? eTon.offsetHeight : 0; // die Leiste bleibt oben stehen
  c.querySelectorAll('[data-feld]').forEach((s) => {
    const an = !!j && !j.phase && s.dataset.eintrag === j.eintrag && s.dataset.feld === j.feld;
    if (an && !s.classList.contains('spricht')) c.scrollTo({ top: c.scrollTop + s.getBoundingClientRect().top - c.getBoundingClientRect().top - leiste - 16, behavior: 'smooth' });
    s.classList.toggle('spricht', an);
  });
}

const zeit = new Zeitleiste((m, phase, vonHand) => beiZeit(m, phase, vonHand));
zeit.wurzel.hidden = true;
wurzel.append(
  el('header.kopf', {}, el('h1', {}, 'Gehirn und Demenzformen'),
    el('div.kopf-knoepfe', {}, knopf('rund', 'So geht’s', 'frage', null, zeigeHilfe), knopf('rund', 'Quellen', 'buch', null, zeigeQuellen), kSprache, kThema)),
  el('div.buehne-rahmen', {}, eBuehne, eModus, eSchnittArt, eZellLeiste, eWerkzeug, eEtikett, Object.values(eZellMarken), eTeiler, eLegende, eTipp, eToast, MARKE.ecke, eLaden),
  zeit.wurzel,
  eBlatt);
eBlatt.append(el('div.blatt-kopf', {}, eReiter, knopf('rund blatt-gross', 'Text größer oder kleiner', 'hoch', null, blattGroesse)), eBlattInhalt);
// Am Handy: freie Bühne, nur Menü und Vollbild schweben (kern/handy.js)
handyBuehne({ wurzel, kopf: wurzel.querySelector('.kopf'), buehne: wurzel.querySelector('.buehne-rahmen') });

function toast(text) {
  eToast.textContent = t(text); eToast.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { eToast.hidden = true; }, 2600);
}
function blattGroesse() {
  const stufen = ['klein', 'mittel', 'gross'];
  const jetzt = eBlatt.dataset.groesse || 'mittel';
  setzeBlatt(stufen[(stufen.indexOf(jetzt) + 1) % 3]);
}
function setzeBlatt(g) {
  eBlatt.dataset.groesse = g; wurzel.dataset.blatt = g;
  const k = eBlatt.querySelector('.blatt-gross');
  fuelle(k, icon(g === 'gross' ? 'runter' : 'hoch'));
}
// Hochkant ist das Blatt niedrig: Solange eine Auswahlliste offen ist, wird es groß und danach wieder wie vorher.
const QUER = window.matchMedia('(min-aspect-ratio:5/4) and (min-width:600px)');
let blattVorListe = null;
function blattFuerListe(offen) {
  const jetzt = eBlatt.dataset.groesse || 'mittel';
  if (offen) { if (!QUER.matches && jetzt !== 'gross') { blattVorListe = jetzt; setzeBlatt('gross'); } }
  else if (blattVorListe) { setzeBlatt(blattVorListe); blattVorListe = null; }
}

// ---------- Modell und Bühne ----------
// Rinde: blasses Rosa-Beige wie frisches Hirngewebe, dunkelroter Furchengrund, nasser Film, feine Äderchen (Oberflächen-Zeichnung)
// kuppe: Kämme heller, Kehlen dunkler · weich: das Gewebe trägt nur gut die Hälfte des Reliefs, der nasse Film das ganze · streu: Licht wandert um die Schattengrenze
const RINDE_STOFF = { farbe: '#cfad9e', tal: '#4a1a1b', rauheit: 0.56, lack: 0.7, lackRau: 0.17, umgebung: 0.5, ader: 0.9, aderFarbe: '#5e1620', relief: 1, weit: 1, schimmer: '#4a170e', dunst: 0.35,
  kuppe: 1, weich: 0.55, streu: '#8a2a18', zug: true };
let B, P, M = {}, MAT = {}, punkte = {}, EBENE, REG = {};
let KAPPEN = null, QUER_Z = 0;   // Schnittflächen (kern/kappen.js) und die Lage des Querschnitts (durch Hippocampus und Thalamus)
// Farben der Schnittflächen: Rinde grau-rosa (graue Substanz), Marklager hell (weiße Substanz), Hirnkammern als Wasser
const SCHNITT_FARBE = { rinde: '#c7a297', mark: '#f4ecdf', stamm: '#e3ccb6', kleinhirn: '#cfa193', kammern: '#b3d1e1' };
let ZEIGER = null, SCHILD = null, ZELL_SCHILD = {}, WOLKE = null;   // Beschriftungen neben dem Modell (kern/zeiger.js)
let G = {}, GES = {};   // gesunde Zwillinge (Meshes und Materialien) für den Vergleich
const TEIL_KRANK = new THREE.Vector2(0, 0), TEIL_GESUND = new THREE.Vector2(0, 0);
/** Ersatz für Bühne, Modell und Materialien, wenn das Gerät kein 3D kann: nimmt jeden Zugriff und jeden Aufruf an und tut nichts.
 *  So bleiben Listen, Texte und Führung bedienbar, statt beim ersten Klick mit einem Fehler stehenzubleiben. */
const NICHTS = new Proxy(() => {}, { // Pfeilfunktion als Kern: sie hat keine feste Eigenschaft „prototype“, die ownKeys melden müsste
  get: (ziel, name) => (name === Symbol.toPrimitive ? () => 0 : NICHTS),
  apply: () => NICHTS, set: () => true, has: () => false, ownKeys: () => [],
});

function baue() {
  P = ladePaket('gehirn');
  const fein = !/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  B = new Buehne(eBuehne, { radius: 1.1, radiusHoch: 0.8, start: [1, 0.18, 0.55], licht: 'plastisch', beschreibung: 'Gehirn als 3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben.' });
  const stoffe = () => ({
    rinde_l: gewebe({ ...RINDE_STOFF, fein }), rinde_r: gewebe({ ...RINDE_STOFF, fein }),
    mark_l: gewebe({ farbe: '#efe2d2', tal: '#8d7166', lack: 0.2, lackRau: 0.3, krank: '#cfc6bb', schwund: 0, korn: 0.6, relief: 0.35, fein }),
    mark_r: gewebe({ farbe: '#efe2d2', tal: '#8d7166', lack: 0.2, lackRau: 0.3, krank: '#cfc6bb', schwund: 0, korn: 0.6, relief: 0.35, fein }),
    kammern: gewebe({ farbe: '#86bcd9', tal: '#4d7f9c', rauheit: 0.25, lack: 0.6, lackRau: 0.2, schwund: 0, korn: 0.2, relief: 0.15, fein }),
    tief: gewebe({ farbe: '#d6a591', tal: '#6b3a36', schwund: 0.012, lack: 0.5, lackRau: 0.24, relief: 0.45, schimmer: '#3a1009', kuppe: 0.5, streu: '#5a2414', fein }),
    kleinhirn: gewebe({ farbe: '#c99484', tal: '#4a1c1b', schwund: 0.012, lack: 0.6, lackRau: 0.2, ader: 0.6, relief: 0.8, weit: 1, blatt: 1, schimmer: '#4a140c', kuppe: 0.7, weich: 0.6, streu: '#7a2416', fein }),
    stamm: gewebe({ farbe: '#e0c4ac', tal: '#6f4d43', schwund: 0.008, lack: 0.5, lackRau: 0.24, ader: 0.35, relief: 0.6, weit: 1, schimmer: '#3a1009', kuppe: 0.6, weich: 0.7, streu: '#5a2414', fein }),
    // Gefäße: aTief trägt die Dicke. Stämme satt dunkelrot, dünne Äste heller; Arterien pochen, Blutleiter nicht.
    arterien: gewebe({ farbe: '#8f1b1f', duenn: '#bd3a33', tal: '#3d0a10', schnitt: '#7a181c', rauheit: 0.34, lack: 0.85, lackRau: 0.14, aoKraft: 0.8, schwund: 0, glut: '#ff5a3c',
      korn: 0.5, relief: 0.2, rohr: true, schlag: 0.006, dunst: 0.75, fein }),
    venen: gewebe({ farbe: '#3c4f8f', duenn: '#5a6fb0', tal: '#141a3a', schnitt: '#46599c', rauheit: 0.4, lack: 0.7, lackRau: 0.18, aoKraft: 0.8, schwund: 0,
      korn: 0.5, relief: 0.2, rohr: true, dunst: 0.75, fein }),
  });
  MAT = stoffe(); GES = stoffe();
  for (const S of [MAT, GES]) for (const stoff of Object.values(S)) tiefe(stoff, B.mitte, 0.95);   // was hinten liegt, tritt zurück
  const TON_TIEF = { hippocampus: '#d39a4e', mandelkern: '#b87578', thalamus: '#c9a898', mamillar: '#a9685d', streifen: '#b58d9a', balken: '#f1e7da', fornix: '#eadbc7', hypothalamus: '#c98e7b', sehbahn: '#e8d9b6' };
  for (const [name, t] of Object.entries(P.teile)) {
    const m = new THREE.Mesh(t.geometrie, MAT[name]);
    m.name = name;
    M[name] = m; REG[name] = t.regionen || [];
    B.wurzel.add(m);
    if (name !== 'arterien' && name !== 'venen') B.tippbar.push(m);
    // Gesunder Zwilling: dieselbe Form, eigenes Material ohne Schaden. Zu sehen nur im Vergleich, links der Trennlinie.
    const g = new THREE.Mesh(t.geometrie, GES[name]);
    g.name = name; g.visible = false;
    G[name] = g; B.wurzel.add(g);
    teileMaterial(MAT[name], TEIL_KRANK); teileMaterial(GES[name], TEIL_GESUND);
  }
  for (const S of [MAT, GES]) {
    REG.tief.forEach((r, i) => S.tief.userData.u.uTon.value[i].set(TON_TIEF[r] || '#d6a591'));
    S.tief.userData.u.uTonAn.value = 0.9;
    RINDE_ALLE.forEach((r) => {
      const kurs = ZU_BEREICH[r], f = LANDKARTE[kurs] || LANDKARTE[r] || '#cccccc', i = REG.rinde_l.indexOf(r);
      S.rinde_l.userData.u.uTon.value[i].set(f); S.rinde_r.userData.u.uTon.value[i].set(f);
    });
  }
  // Hirnkammern um ihre eigene Mitte wachsen lassen
  const kg = M.kammern.geometry; kg.computeBoundingBox();
  const km = kg.boundingBox.getCenter(new THREE.Vector3());
  kg.translate(-km.x, -km.y, -km.z); M.kammern.position.copy(km); G.kammern.position.copy(km);
  // Eiweiß-Punkte (Symbolbild) auf beiden Hälften
  for (const s of ['l', 'r']) {
    const pm = punkteMaterial('#d9a02e', 17);
    pm.uniforms.uSchaden.value = MAT['rinde_' + s].userData.u.uSchaden.value;
    pm.uniforms.uSchwund.value = MAT['rinde_' + s].userData.u.uSchwund.value;
    pm.uniforms.uPixel.value = B.pixel;
    teileMaterial(pm, TEIL_KRANK);
    REG.rinde_l.forEach((r, i) => { pm.uniforms.uVerzug.value[i] = r === 'schlaefe_innen' ? 0.3 : 0.04; });
    const p = new THREE.Points(streuePunkte(M['rinde_' + s].geometry, 1100, 0.66, s === 'l' ? 11 : 29), pm);
    pm.uniforms.uZug.value = p.geometry.attributes.aZug ? 1 : 0;
    p.visible = false; p.renderOrder = 3;
    punkte[s] = p; B.wurzel.add(p);
  }
  EBENE = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.004);
  // Echte Schnittflächen: jede Struktur bekommt auf der Schnittebene ihre Fläche. Reihenfolge = was obenauf liegt:
  // Marklager (um 0,4 mm aufgeblasen, das schließt den Spalt zur Rinde; mehr stieße beim Schwund durch den gestauchten Streifen), darüber der Rindenstreifen, Stamm, Kleinhirn,
  // die tiefen Kerne je Bereich in ihrer Farbe, zuletzt die Hirnkammern. Für Modell (M) und gesunden Zwilling (G).
  KAPPEN = new Kappen(B, EBENE, B.lichtOrt);
  const anker = P.kopf.anker || {};
  QUER_Z = ((anker['tief:hippocampus'] || { mitte: [0, 0, 0] }).mitte[2] + (anker['tief:thalamus'] || { mitte: [0, 0, 0] }).mitte[2]) / 2;
  for (const T of [M, G]) {
    for (const s of ['l', 'r']) KAPPEN.dazu(T['mark_' + s], { farbe: SCHNITT_FARBE.mark, krank: '#cfc6bb', blaehen: 0.004 });
    for (const s of ['l', 'r']) KAPPEN.dazu(T['rinde_' + s], { farbe: SCHNITT_FARBE.rinde, nachLage: true, mitten: P.teile['rinde_' + s].mitten, ton: true });
    KAPPEN.dazu(T.stamm, { farbe: SCHNITT_FARBE.stamm, nachLage: true, mitten: P.teile.stamm.mitten });
    KAPPEN.dazu(T.kleinhirn, { farbe: SCHNITT_FARBE.kleinhirn });
    REG.tief.forEach((r, i) => KAPPEN.dazu(T.tief, { farbe: TON_TIEF[r] || '#d6a591', bereich: i }));
    KAPPEN.dazu(T.kammern, { farbe: SCHNITT_FARBE.kammern });
  }
  WOLKE = wolkeAus([M.rinde_l, M.rinde_r, M.kleinhirn, M.stamm]);   // Umriss des Gehirns: daneben stehen die Schilder
  ZEIGER = new Zeiger(eBuehne.parentElement, B, { wolke: () => (Z.zelle ? null : WOLKE), meide: () => (Z.zelle && ZELLE ? ZELLE.meide : []) });
  SCHILD = ZEIGER.schild(eEtikett);
  ZELL_SCHILD = Object.fromEntries(Object.entries(eZellMarken).map(([k, e]) => [k, ZEIGER.schild(e)]));
  B.bei('tipp', beiTipp).bei('bild', beiBild).bei('bewegt', () => { eTipp.hidden = true; })
    .bei('pixel', () => { punktGroesse(); setzeTeiler(); }).bei('groesse', () => { punktGroesse(); setzeTeiler(); });
  punktGroesse();
  setzeModus('aussen');
  B.dreheSanft(true);
  eLaden.remove();
  // Den Shader der Durchsicht im Hintergrund übersetzen: am schwachen Rechner stand das Bild sonst beim ersten Umschalten 2 s still.
  // (Für den Schnitt geht das nicht vorab: three.js kennt die Schnittebene erst beim echten Zeichnen.)
  setTimeout(() => {
    if (!B.renderer || !B.renderer.compileAsync) return;
    const probe = gewebe({ fein }); glas(probe, true);
    const sz = new THREE.Scene(); sz.add(new THREE.Mesh(M.kammern.geometry, probe));
    B.renderer.compileAsync(sz, B.kamera, B.szene).catch(() => {});
  }, 900);
}

/** Die Eiweiß-Punkte sollen im Verhältnis zum Gehirn gleich groß bleiben, egal wie hoch die Bühne ist. */
function punktGroesse() {
  const w = B.pixel * Math.max(0.35, Math.min(1.6, eBuehne.clientHeight / 430));
  punkte.l.material.uniforms.uPixel.value = punkte.r.material.uniforms.uPixel.value = w;
}

function beiBild(dt, t) {
  if (KAPPEN) KAPPEN.bild();   // Schnittflächen auf die Ebene legen
  const puls = 0.5 + 0.5 * Math.sin(t * 3.2);
  for (const m of Object.values(MAT)) m.userData.u.uPuls.value = puls;
  // Herzschlag der Arterien: 66 Schläge je Minute, schneller Anstieg, langsames Abklingen. Ruht, wenn Bewegung reduziert sein soll.
  const phase = (t * 1.1) % 1;
  const schlag = B.laeuft.has('adern') ? Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(phase, 0.6))), 3) : 0;
  MAT.arterien.userData.u.uSchlag.value = GES.arterien.userData.u.uSchlag.value = schlag;
  // Der Puls zeichnet jedes Bild neu. Das lohnt nur, wenn die Grafikkarte ein Bild locker in einem Takt schafft (B.gpuMs ist die
  // echte Zeichenzeit, siehe kern/buehne.js). Sonst bleibt er in dieser Ansicht aus, und das Modell zeichnet wieder nur bei Bedarf.
  if (B.laeuft.has('adern') && ++PULS.bilder > 0) {
    PULS.summe += B.gpuMs;
    if (PULS.bilder === 12) { if (PULS.summe / 12 > 22) { PULS[Z.modus] = false; B.laeuft.delete('adern'); } PULS.bilder = 0; PULS.summe = 0; }
  }

  if (Z.zelle && ZELLE) for (const [k, s] of Object.entries(ZELL_SCHILD)) { const an = !!ZELLE.stand[k]; if (an !== !!s.punkt) s.zeige(an ? ZELLE.anker[k] : null); }
  if (ZEIGER) ZEIGER.bild(dt);
}

/** Zerlegt einen Zielnamen ('l:broca', 'tief:hippocampus', 'kleinhirn', 'rinde' …) in [Material, Index]-Paare. */
function ziele(schluessel) {
  const [a, b] = schluessel.includes(':') ? schluessel.split(':') : [null, schluessel];
  if (a === 'l' || a === 'r') return [[MAT['rinde_' + a], REG.rinde_l.indexOf(b)]];
  if (a) return [[MAT[a], REG[a].indexOf(b)]];
  if (b === 'rinde') return RINDE_ALLE.flatMap((r) => ziele(r));
  if (b === 'kleinhirn') return [[MAT.kleinhirn, 0]];
  if (b === 'mark') return [[MAT.mark_l, 0], [MAT.mark_r, 0]];
  const i = REG.rinde_l.indexOf(b);
  return i < 0 ? [] : [[MAT.rinde_l, i], [MAT.rinde_r, i]];
}
function leere(feld) { for (const m of Object.values(MAT)) m.userData.u[feld].value.fill(0); }
function trage(feld, schluessel, wert) {
  for (const [m, i] of ziele(schluessel)) if (i >= 0) { const a = m.userData.u[feld].value; a[i] = Math.max(a[i], wert); }
}

function setzeModus(modus, vonHand) {
  Z.modus = modus;
  if (vonHand) Z.autoModus = false;
  const v = Z.form && VERLAUF[Z.form];
  // Schnitt längs: Ebene in der Mitte zwischen den Hälften. Schnitt quer: Ebene quer durch beide Hälften, von vorn gesehen.
  // Führung, Bereiche und Zeitraffer meinen immer den Schnitt längs. Wer den Schnitt verlässt, beginnt beim nächsten Mal
  // auch wieder längs: sonst stünde die Kamera seitlich vor einem Querschnitt.
  if (modus !== 'schnitt' || !vonHand) Z.quer = false;
  const quer = modus === 'schnitt' && Z.quer;
  EBENE.normal.set(quer ? 0 : -1, 0, quer ? -1 : 0); EBENE.constant = quer ? QUER_Z : 0.004;
  for (const S of [MAT, GES]) {
    for (const s of ['l', 'r']) { glas(S['rinde_' + s], modus === 'durchsicht'); schnitt(S['rinde_' + s], modus === 'schnitt' ? EBENE : null); }
    for (const n of ['mark_l', 'mark_r', 'kammern', 'tief', 'kleinhirn', 'stamm', 'arterien', 'venen']) schnitt(S[n], modus === 'schnitt' ? EBENE : null);
    // Im Schnitt liegen Flächen frei, die sonst im Dunkeln sitzen: die eingerechnete Schattierung dort zurücknehmen
    for (const n of ['tief', 'kleinhirn', 'stamm', 'kammern']) S[n].userData.u.uAoKraft.value = modus === 'schnitt' ? 0.3 : 1;
  }
  M.rinde_l.visible = modus !== 'schnitt' || quer;
  M.mark_l.visible = quer || (modus === 'durchsicht' && !!(v && v.zeigeMark));
  M.mark_r.visible = modus === 'schnitt' || (modus === 'durchsicht' && !!(v && v.zeigeMark));
  M.tief.visible = M.kammern.visible = modus !== 'aussen';
  M.rinde_l.renderOrder = M.rinde_r.renderOrder = modus === 'durchsicht' ? 2 : 0;
  zeigeGefaesse();
  punkte.l.visible = punkte.r.visible = !!(v && v.plaques);
  for (const s of ['l', 'r']) punkte[s].material.uniforms.uEbene.value.set(EBENE.normal.x, EBENE.normal.y, EBENE.normal.z, modus === 'schnitt' ? EBENE.constant : 99);
  KAPPEN.zeige(modus === 'schnitt');
  eSchnittArt.hidden = modus !== 'schnitt' || Z.zelle;
  [...eSchnittArt.children].forEach((k) => k.setAttribute('aria-pressed', String((k.dataset.schnitt === 'quer') === quer)));
  [...eModus.children].forEach((k) => k.setAttribute('aria-pressed', String(k.dataset.modus === modus)));
  zwillinge();
  zeigeLegende();
  B.bild();
}
/** Schnittrichtung wählen (längs oder quer): dreht die Schnittebene und fährt die Kamera vor die Schnittfläche. */
function setzeQuer(an) {
  Z.quer = !!an;
  setzeModus('schnitt', true);
  B.dreheSanft(false); eTipp.hidden = true;   // der Tipp läge sonst über der Legende
  B.ansicht(Z.quer ? [0.2, 0.1, 1] : [1, 0.12, 0.25], 0.9);
}

/** Arterien und Blutleiter an oder aus. Solange sie zu sehen sind, pochen die Arterien (außer bei reduzierter Bewegung). */
const RUHIG = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
const PULS = { bilder: 0, summe: 0 };   // dazu je Ansicht false, sobald das Gerät den Puls dort nicht locker schafft
function zeigeGefaesse() {
  M.arterien.visible = Z.gefaesse;
  if (M.venen) M.venen.visible = Z.gefaesse;
  const an = Z.gefaesse && PULS[Z.modus] !== false && !(RUHIG && RUHIG.matches) && !document.hidden;
  if (an && !B.laeuft.has('adern')) { PULS.bilder = -8; PULS.summe = 0; }   // die ersten Bilder zählen nicht (Shader wird übersetzt)
  if (an) B.laeuft.add('adern'); else B.laeuft.delete('adern');
}
document.addEventListener('visibilitychange', () => { if (B && B.laeuft && M.arterien) { zeigeGefaesse(); } });

// ---------- Vergleich gesund | erkrankt ----------
/** Die gesunden Zwillinge zeigen dasselbe wie das Modell (Ansicht, Gefäße), aber nur im Vergleich. */
function zwillinge() {
  for (const n of Object.keys(G)) { G[n].visible = Z.vergleich && M[n].visible; G[n].renderOrder = M[n].renderOrder; }
}
/** Trennlinie setzen: links davon zeichnet nur der gesunde Zwilling, rechts davon nur das Modell im Verlauf. */
function setzeTeiler() {
  const x = Math.round(Z.teilung * eBuehne.clientWidth);
  TEIL_KRANK.set(x * B.pixel, Z.vergleich ? 1 : 0);
  TEIL_GESUND.set(x * B.pixel, Z.vergleich ? -1 : 0);
  eTeiler.style.left = x + 'px';
  eTeiler.dataset.rand = Z.teilung < 0.24 ? 'links' : Z.teilung > 0.76 ? 'rechts' : '';
  kGriff.setAttribute('aria-valuenow', String(Math.round(Z.teilung * 100)));
  B.bild();
}
function setzeTeilung(u) { Z.teilung = Math.max(0.06, Math.min(0.94, u)); setzeTeiler(); }
function setzeVergleich(an) {
  const v = Z.form && VERLAUF[Z.form];
  const war = Z.vergleich;
  Z.vergleich = !!(an && v && !Z.zelle);
  if (Z.vergleich && !war) Z.teilung = 0.5;   // jedes Einschalten beginnt in der Mitte
  eTeiler.hidden = !Z.vergleich;
  wurzel.classList.toggle('vergleich', Z.vergleich);
  kVergleich.setAttribute('aria-pressed', String(Z.vergleich));
  zwillinge(); setzeTeiler();
  if (Z.vergleich) { eTipp.hidden = true; B.dreheSanft(false); toast('Links gesund, rechts der Stand im Verlauf. Zieh den Griff.'); }
}
let zieht = false;
kGriff.addEventListener('pointerdown', (e) => { zieht = true; kGriff.setPointerCapture(e.pointerId); e.preventDefault(); });
kGriff.addEventListener('pointermove', (e) => { if (!zieht) return; const r = eBuehne.getBoundingClientRect(); setzeTeilung((e.clientX - r.left) / r.width); });
kGriff.addEventListener('pointerup', () => { zieht = false; });
kGriff.addEventListener('pointercancel', () => { zieht = false; });
kGriff.addEventListener('keydown', (e) => {
  const schritt = { ArrowLeft: -0.04, ArrowDown: -0.04, ArrowRight: 0.04, ArrowUp: 0.04 }[e.key];
  if (schritt) { e.preventDefault(); setzeTeilung(Z.teilung + schritt); }
  else if (e.key === 'Home') { e.preventDefault(); setzeTeilung(0); }
  else if (e.key === 'End') { e.preventDefault(); setzeTeilung(1); }
});

// ---------- Blick in die Zelle (Symbolbild, src/gehirn/zelle.js) ----------
let ZELLE = null;
const ZELL_BLICK = [0.1, 0.16, 1], ZELL_ZIEL = [0.02, -0.03, 0], ZELL_RADIUS = 1.0;
/** Wie weit das Bild ist, folgt den Spuren des Zeitraffers: Amyloid der Plaque-Spur, alles Weitere der Spur des Hippocampus
 *  (dort beginnt es), gemessen an ihrem Endwert. Die Staffelung der drei Zellen steht in zelle.js. Bildsprache ohne eigene Zahlen. */
function zellWerte(m) {
  const v = Z.form && VERLAUF[Z.form];
  if (!v || !v.plaques) return {};
  const spur = v.spur['tief:hippocampus'], voll = spur[spur.length - 1][1] || 1;
  return { amyloid: spurWert(v.spur.plaques, m), verlauf: spurWert(spur, m) / voll };
}
function setzeZelle(an, still) {
  const v = Z.form && VERLAUF[Z.form];
  an = !!(an && v && v.plaques);
  if (an === Z.zelle) return;
  if (an && Z.vergleich) setzeVergleich(false);
  if (an && !ZELLE) { ZELLE = baueZelle(); B.szene.add(ZELLE.gruppe); }
  Z.zelle = an;
  wurzel.classList.toggle('zelle', an);
  if (ZELLE) ZELLE.gruppe.visible = an;
  B.wurzel.visible = !an;
  eModus.hidden = an; eZellLeiste.hidden = !an;
  kZelle.setAttribute('aria-pressed', String(an));
  const kBlatt = eBlattInhalt.querySelector('.kn-zelle');
  if (kBlatt) kBlatt.setAttribute('aria-pressed', String(an));
  eTipp.hidden = true; B.dreheSanft(false);
  if (an) { Z.teil = null; setzeEtikett('', null); B.ansicht(ZELL_BLICK, 1.0, ZELL_ZIEL, ZELL_RADIUS); }
  else {
    Object.values(ZELL_SCHILD).forEach((s) => s.aus());
    if (!still) { B.ansicht(v ? v.blick : [1, 0.18, 0.55], 1.0); phasenEtikett(Z.phase); }
  }
  zeigeWerkzeug(); zeigeLegende(); zeichne(zeit.m);
}
/** Beim Wechsel der Auswahl: Sonderansichten verlassen. */
function verlasse() { if (Z.zelle) setzeZelle(false, true); if (Z.vergleich) setzeVergleich(false); }
/** Welche Knöpfe der Werkzeugspalte gerade Sinn haben. */
function zeigeWerkzeug() {
  const v = Z.form && VERLAUF[Z.form];
  kVergleich.hidden = !v || Z.zelle;
  kZelle.hidden = !(v && v.plaques) || Z.zelle;   // zurück geht es über „Zum Gehirn“ oben links
  kFarben.hidden = kAdern.hidden = Z.zelle;
  eSchnittArt.hidden = Z.modus !== 'schnitt' || Z.zelle;
}

// ---------- Zeichnen des Zustands ----------
let herdOrte = new Map();
function herdOrt(h) {
  const schl = [h.teil, h.bereich || '', h.saat || 1].join('|');
  if (herdOrte.has(schl)) return herdOrte.get(schl);
  const g = M[h.teil].geometry, pos = g.attributes.position, ao = g.attributes.aAo, reg = g.attributes.aReg;
  const ri = h.bereich ? REG[h.teil].indexOf(h.bereich) : -1;
  const kand = [];
  for (let i = 0; i < pos.count; i += 3) {
    if (ri >= 0 && reg.getX(i) !== ri) continue;
    if (ao.getX(i) < (h.teil.startsWith('mark') ? 0.75 : 0.6)) continue;
    kand.push(i);
  }
  let s = (h.saat || 1) * 2654435761 >>> 0;
  const i = kand.length ? kand[s % kand.length] : 0;
  const ort = new THREE.Vector3().fromBufferAttribute(pos, i);
  herdOrte.set(schl, ort);
  return ort;
}

function zeichne(m) {
  const v = Z.form && VERLAUF[Z.form];
  leere('uSchaden');
  for (const mat of Object.values(MAT)) mat.userData.u.uHerdAn.value.fill(0);
  let kammer = 0, stand = 0;
  if (v) {
    if (v.spur.rinde) trage('uSchaden', 'rinde', spurWert(v.spur.rinde, m));
    for (const [k, s] of Object.entries(v.spur)) {
      const w = spurWert(s, m);
      if (k === 'kammern') kammer = w; else if (k === 'plaques') stand = w; else if (k !== 'rinde') trage('uSchaden', k, w);
    }
    (v.herde || []).slice(0, MAX_HERDE).forEach((h, i) => {
      const an = Math.max(0, Math.min(1, (m - h.ab) / (h.weich || 0.5))) * (h.matt || 1);
      const o = herdOrt(h);
      for (const n of ['rinde_l', 'rinde_r', 'mark_l', 'mark_r']) {
        const u = MAT[n].userData.u;
        u.uHerd.value[i].set(o.x, o.y, o.z, h.radius); u.uHerdAn.value[i] = an;
      }
    });
  }
  M.kammern.scale.setScalar(1 + 0.3 * kammer);
  punkte.l.material.uniforms.uStand.value = punkte.r.material.uniforms.uStand.value = stand;
  if (Z.zelle && ZELLE) ZELLE.setze(zellWerte(m));
  zeichneGlut(m);
  B.bild();
}

function zeichneGlut(m) {
  leere('uGlut');
  const v = Z.form && VERLAUF[Z.form];
  let an = false;
  const leuchte = (k, w) => { trage('uGlut', k, w); an = true; };
  if (Z.bereich) (ZIELE[Z.bereich] || [Z.bereich]).forEach((k) => leuchte(k, 1));
  else if (Z.teil) leuchte(Z.teil, 1);
  if (v && v.aderGlut) for (const a of v.aderGlut) if (m >= a.von && m <= a.bis) leuchte('arterien:' + a.gebiet, 1);
  if (Z.form && !v) { // Einträge ohne Zeitraffer: betroffene Bereiche leuchten
    const f = FORM[Z.form];
    (f.regionen || []).forEach((r) => (ZIELE[r] || []).forEach((k) => leuchte(k, 1)));
    (f.mit || []).forEach((r) => (ZIELE[r] || []).forEach((k) => leuchte(k, 0.45)));
  }
  if (an) B.laeuft.add('puls'); else B.laeuft.delete('puls');
}

function zeigeLegende() {
  const v = Z.form && VERLAUF[Z.form];
  // Im Querschnitt sagt die Legende, was grau und was hell ist, auch ohne gewählte Form
  const schnitt = Z.modus === 'schnitt' && Z.quer && !Z.zelle
    ? el('span.leg.leg-paar', {}, el('i.leg-rinde'), el('span', {}, 'Rinde'), el('i.leg-mark'), el('span', {}, 'Marklager')) : null;
  if (!v) { fuelle(eLegende, schnitt); eLegende.hidden = !schnitt; return; }
  const zeile = (klasse, text) => el('span.leg', {}, el('i.' + klasse), text);
  if (Z.zelle) {
    fuelle(eLegende, zeile('leg-plaque', 'Amyloid: zwischen den Zellen'), zeile('leg-tau', 'Tau: in der Zelle'), zeile('leg-tot', 'Zelle stirbt ab'));
    eLegende.hidden = false;
    return;
  }
  fuelle(eLegende, zeile('leg-krank', 'betroffen, schrumpft'), v.plaques ? zeile('leg-plaque', 'Amyloid (Symbol)') : null,
    v.herde ? zeile('leg-herd', 'abgestorbener Herd') : null,
    // Arterien und Venen in EINER Zeile: am kleinen Handy (360 x 640) deckte eine vierte Zeile das Gehirn zu
    Z.gefaesse ? el('span.leg.leg-paar', {}, el('i.leg-ader'), el('span', {}, 'Arterien'), M.venen ? [el('i.leg-vene'), el('span', {}, 'Venen (Blutleiter)')] : null) : null,
    schnitt);
  eLegende.hidden = false;
}
function phasenEtikett(phase) {
  if (Z.teil) return;
  const a = phase && phase.zeige && P.kopf.anker[phase.zeige.anker];
  if (a) setzeEtikett(phase.zeige.text, new THREE.Vector3(...a.mitte)); else setzeEtikett('', null);
}
function beiZeit(m, phase, vonHand) {
  const v = VERLAUF[Z.form];
  if (!v) return;
  if (Z.autoModus && phase && phase.modus && phase.modus !== Z.modus && !vonHand) {
    setzeModus(phase.modus);
    if (!Z.zelle) toast(phase.modus === 'durchsicht' ? 'Ansicht: Durchsicht, der Blick ins Innere' : 'Ansicht: von außen');
  }
  zeichne(m);
  if (phase !== Z.phase) { Z.phase = phase; zeigePhase(); if (!Z.zelle) phasenEtikett(phase); }
}

// ---------- Auswahl ----------
function waehleForm(id, opt = {}) {
  if (STADIUM_SPRUNG[id]) { const [f, m] = STADIUM_SPRUNG[id]; return waehleForm(f, { monat: m, quelle: id }); }
  verlasse();
  zeit.stopp(); eTipp.hidden = true;
  Z.form = id; Z.bereich = null; Z.teil = null; Z.phase = null; Z.autoModus = true;
  setzeEtikett('', null);
  const zeigt = VERLAUF[id] ? id : GRUPPE_ZEIGT[id];
  const v = VERLAUF[id];
  const f = FORM[id];
  Z.gefaesse = !!((v && v.gefaesse) || f.gefaesse);
  setzeLandkarte(false);
  B.dreheSanft(false);
  if (v) {
    zeit.wurzel.hidden = false;
    zeit.lade(v);
    setzeModus(opt.monat != null ? (v.phasen.find((p) => opt.monat >= p.von && opt.monat < p.bis) || {}).modus || v.modus : v.modus);
    if (opt.monat != null) zeit.setze(opt.monat, true);
    B.ansicht(v.blick, 1.1);
  } else {
    zeit.wurzel.hidden = true;
    setzeModus(f.regionen.some((r) => ['hippocampus', 'zwischenhirn', 'marklager'].includes(r)) ? 'durchsicht' : 'aussen');
    zeichne(0);
    B.ansicht([1, 0.2, 0.5], 1.1);
  }
  zeigeBlatt(); zeigeLegende();
  host.fertigMelden();
}

function waehleBereich(id, punkt) {
  verlasse();
  zeit.stopp(); eTipp.hidden = true;
  Z.bereich = id; Z.teil = null;
  if (Z.reiter !== 'bereiche') { Z.reiter = 'bereiche'; Z.form = null; zeit.wurzel.hidden = true; setzeLandkarte(false); }
  const b = BLICK[id];
  B.dreheSanft(false);
  if (b) { setzeModus(b.modus); B.ansicht(b.r, 1.0); }
  zeichne(0);
  const anker = P.kopf.anker[(ZIELE[id] || [])[0]];
  setzeEtikett(BEREICH[id].name, punkt || (anker ? new THREE.Vector3(...anker.mitte) : null));
  zeigeBlatt();
  host.fertigMelden();
}

function setzeEtikett(text, punkt) {
  eEtikett.textContent = t(text);
  if (SCHILD) SCHILD.zeige(text && punkt ? punkt : null); else eEtikett.hidden = true;
}

function beiTipp(t) {
  eTipp.hidden = true;
  if (Z.zelle) return;   // das Symbolbild hat keine benannten Bereiche
  if (!t && Z.modus === 'durchsicht') return;
  let treffer = t;
  if (Z.modus === 'durchsicht' && t && t.mesh.name.startsWith('rinde')) { // im Glas zuerst das Innere treffen
    M.rinde_l.userData.tippAus = M.rinde_r.userData.tippAus = true;
    const innen = B.treffer(letzterTipp.x, letzterTipp.y);
    M.rinde_l.userData.tippAus = M.rinde_r.userData.tippAus = false;
    if (innen) treffer = innen;
  }
  if (!treffer) { Z.teil = null; setzeEtikett('', null); if (!Z.form) { Z.bereich = null; zeichne(0); zeigeBlatt(); } else zeichneGlut(zeit.m); return; }
  const n = treffer.mesh.name;
  const r = REG[n][treffer.region];
  const schl = n.startsWith('rinde') ? r : n.startsWith('mark') ? 'mark' : n === 'kleinhirn' ? 'kleinhirn' : n + ':' + r;
  const seite = n === 'rinde_l' ? 'l:' : '';
  const name = NAMEN[seite + schl] || NAMEN[schl] || schl;
  if (Z.form) { // im Zeitraffer nur benennen, die Form bleibt gewählt
    Z.teil = n.startsWith('rinde') ? (n === 'rinde_l' ? 'l:' : 'r:') + r : schl;
    setzeEtikett(name, treffer.punkt); zeichneGlut(zeit.m); return;
  }
  const kurs = ZU_BEREICH[schl];
  if (kurs) { waehleBereich(kurs, treffer.punkt); setzeEtikett(name, treffer.punkt); }
  else { Z.bereich = null; Z.teil = n.startsWith('rinde') ? (n === 'rinde_l' ? 'l:' : 'r:') + r : schl; setzeEtikett(name, treffer.punkt); zeichneGlut(0); zeigeBlatt(); }
}
let letzterTipp = { x: 0, y: 0 };
eBuehne.addEventListener('pointerup', (e) => { letzterTipp = { x: e.clientX, y: e.clientY }; }, true);

function setzeLandkarte(an) {
  Z.landkarte = an;
  for (const s of ['l', 'r']) MAT['rinde_' + s].userData.u.uTonAn.value = GES['rinde_' + s].userData.u.uTonAn.value = an ? 0.9 : 0;
  const k = eWerkzeug.querySelector('[data-w="farben"]');
  if (k) k.setAttribute('aria-pressed', String(an));
  if (B) B.bild();
}

// ---------- Blatt (Listen und Texte) ----------
function reiterKnopf(id, text, symbol) {
  return el('button.seg-kn', { type: 'button', role: 'tab', 'data-reiter': id, onclick: () => setzeReiter(id) }, icon(symbol), el('span', { text }));
}
function setzeReiter(id) {
  verlasse();
  zeit.stopp(); eTipp.hidden = true; eLegende.hidden = true;
  Z.reiter = id; Z.form = null; Z.bereich = null; Z.teil = null; Z.schritt = -1;
  zeit.wurzel.hidden = true; setzeEtikett('', null); Z.gefaesse = false;
  setzeLandkarte(id === 'bereiche');
  setzeModus('aussen');
  zeichne(0);
  if (id !== 'fuehrung') B.ansicht([1, 0.18, 0.55], 0.9);
  if (id === 'fuehrung') geheSchritt(0); else zeigeBlatt();
}

function eintrag(titel, unter, beiKlick, marke) {
  return el('button.eintrag', { type: 'button', onclick: beiKlick }, marke ? el('span.eintrag-marke', { style: `background:${marke}` }) : null,
    el('span.eintrag-text', {}, el('b', { text: titel }), unter ? el('span', { text: unter }) : null), icon('rechts'));
}

function zeigeBlatt() {
  if (ton.jetzt && !(Z.reiter === 'formen' && Z.form && Z.form === tonHeimat)) ton.stopp();
  [...eReiter.children].forEach((k) => k.setAttribute('aria-selected', String(k.dataset.reiter === Z.reiter)));
  const c = eBlattInhalt;
  c.scrollTop = 0;
  blattFuerListe(false);
  zeigeWerkzeug();
  if (Z.reiter === 'fuehrung') return zeigeSchritt();
  if (Z.reiter === 'formen') {
    if (!Z.form) {
      fuelle(c, formWahl(), el('p.vorspann', { text: 'Wähle eine Form. Das Modell zeigt, wo sie beginnt und wie sie sich ausbreitet. Der Zeitraffer läuft über den Monatsbalken.' }));
      return;
    }
    return zeigeForm();
  }
  // Bereiche
  if (!Z.bereich) {
    fuelle(c, el('p.vorspann', { text: Z.teil ? 'Zu diesem Teil gibt es keinen eigenen Kurstext. Tippe einen farbigen Bereich an oder wähle aus der Liste.' : 'Wer macht was im Gehirn? Tippe einen Bereich im Modell an oder wähle ihn hier.' }),
      el('div.gruppe', {}, INHALT.regionen.map((r) => eintrag(r.name, r.kurz, () => waehleBereich(r.id), LANDKARTE[r.id] || null))));
    return;
  }
  const r = rein(BEREICH[Z.bereich]);
  fuelle(c, kopfZeile(r.name, r.kurz, () => { Z.bereich = null; Z.teil = null; setzeEtikett('', null); setzeModus('aussen'); zeichne(0); zeigeBlatt(); }, 'Alle Bereiche'),
    ...abschnitte(r.text, 'bereich', { F: (F = fussnoten(r.quellen, ALLE_QUELLEN, 'fn')) }), F.verzeichnis());
}

function kopfZeile(titel, unter, zurueck, zurueckText) {
  return el('div.detail-kopf', {}, el('button.kn.kn-zurueck', { type: 'button', onclick: zurueck }, icon('links'), el('span', { text: zurueckText })),
    el('h2', { text: titel }), unter ? el('p.detail-unter', { text: unter }) : null);
}

/** Auswahlmenü der Demenzformen: Zu sehen ist nur die gewählte Form, die Liste klappt auf (kern/auswahl.js). */
function formWahl() {
  return auswahl({ name: 'form', art: 'Demenzformen', platz: 'Form wählen', leer: { titel: 'Keine Form', unter: 'das ganze Gehirn, ohne Krankheitsbild' },
    gruppen: ALLE_GRUPPEN.map((g) => ({ titel: g, punkte: ALLE_FORMEN.filter((f) => f.gruppe === g).map((f) => ({ id: f.id, titel: f.name, unter: ohneStrich(f.kurz) })) })),
    aktiv: Z.form, beiWahl: (id) => (id ? waehleForm(id) : ohneForm()), beiAuf: blattFuerListe });
}
function ohneForm() {
  verlasse(); zeit.stopp(); Z.form = null; Z.teil = null; zeit.wurzel.hidden = true; setzeEtikett('', null); eLegende.hidden = true; Z.gefaesse = false;
  setzeModus('aussen'); zeichne(0); zeigeBlatt();
}

let ePhaseKarte = null;
function zeigeForm() {
  const f = rein(FORM[Z.form]), v = VERLAUF[Z.form];
  ePhaseKarte = v ? el('section.phase-karte') : null;
  const zeigt = !v && (GRUPPE_ZEIGT[Z.form] || f.zeigt);
  eTon = tonLeiste(ton, tonReihe(Z.form), () => lies(tonReihe(Z.form), 0));
  F = fussnoten(f.quellen, ALLE_QUELLEN, 'fn');
  fuelle(eBlattInhalt, 
    formWahl(),
    eTon,
    ePhaseKarte,
    v ? el('p.hinweis', {}, icon('info'), el('span', {}, F.text(v.hinweis))) : null,
    v && v.plaques ? el('p.hinweis', {}, icon('info'), el('span', { text: 'Symbolbild: Die gelben Punkte stehen für Amyloid-Plaques. In Wirklichkeit sind sie nur unter dem Mikroskop zu sehen.' })) : null,
    v && v.plaques ? el('button.kn.kn-zelle', { type: 'button', 'aria-pressed': String(Z.zelle), onclick: () => setzeZelle(!Z.zelle) }, icon('lupePlus'), el('span', { text: 'Blick in die Zelle' })) : null,
    v && v.plaques ? el('div.hinweis', {}, icon('info'), mitFussnoten(F, t('Blick in die Zelle ist ein Symbolbild, nicht maßstabsgetreu. Es zeigt drei Nervenzellen und folgt dem Monatsbalken: Amyloid sammelt sich als Plaques zwischen den Zellen, Tau verknäult sich in den Zellen, die Verbindungen reißen, die Zellen sterben.'))) : null,
    zeigt ? el('button.kn.kn-breit', { type: 'button', onclick: () => waehleForm(zeigt) }, icon('play'), el('span', { text: 'Zeitraffer ansehen: ' + FORM[zeigt].name })) : null,
    f.vergleich ? vergleich(f.vergleich) : null,
    ...abschnitte(f.text, f.art || 'krankheit', { eintrag: Z.form, knopf: (k) => abHier(Z.form, k), F }),
    f.zahlen ? el('section.abs', { 'data-feld': 'zahlen', 'data-eintrag': Z.form }, el('h3', {}, icon('stapel'), el('span', { text: 'In Zahlen' }), abHier(Z.form, 'zahlen')), mitFussnoten(F, f.zahlen)) : null,
    ['alzheimer', 'gruppe_neuro', 'mischform'].includes(Z.form) ? standBlock() : null,
    F.verzeichnis());
  zeigePhase();
  malTon();
}

function standBlock() {
  return el('section.abs.abs-stand', {}, el('h3', {}, icon('lampe'), STAND_2026.titel), mitFussnoten(F, STAND_2026.punkte, STAND_2026.quellen),
    el('button.kn.kn-breit.kn-forschung', { type: 'button', onclick: () => waehleForm('forschung') }, icon('lampe'), el('span', { text: 'Forschung: früher, heute, morgen' })));
}

function zeigePhase() {
  const p = Z.phase;
  if (ton.jetzt && ton.jetzt.phase && ton.jetzt.eintrag !== (p && p.aus)) ton.stopp();
  if (!ePhaseKarte || !p) return;
  const quelle = p.aus ? rein(FORM[p.aus]) : null;
  const text = quelle ? quelle.text.was : p.text;
  const erkennen = quelle ? quelle.text.erkennen : p.ausErkennen ? rein(FORM[p.ausErkennen]).text.erkennen : p.erkennen;
  const betreuung = quelle ? quelle.text.betreuung : p.ausBetreuung ? rein(FORM[p.ausBetreuung]).text.betreuung : p.betreuung;
  eTonPhase = quelle ? tonLeiste(ton, phaseReihe(p.aus), () => lies(phaseReihe(p.aus), 0), 'Stadium vorlesen') : null;
  ePhaseKarte.className = 'phase-karte ton-' + (p.ton || 1);
  // Quellen der Phase: die des Stadiums oder der Form, aus der Text und Listen stammen; sonst die der gewählten Form
  const grund = (quelle || (p.ausErkennen && FORM[p.ausErkennen]) || FORM[Z.form] || {}).quellen;
  fuelle(ePhaseKarte,
    el('div.phase-kopf', {}, icon('uhr'), el('span', { text: 'Jetzt im Verlauf' })),
    el('h3', { text: p.name }), eTonPhase, mitFussnoten(F, text, grund),
    quelle ? mitFussnoten(F, quelle.text.wie, grund) : null,
    erkennen ? el('div.phase-spalte', {}, el('h4', {}, icon('auge'), 'Woran du es merkst'), mitFussnoten(F, erkennen, grund)) : null,
    betreuung ? el('div.phase-spalte', {}, el('h4', {}, icon('hand'), 'Was jetzt hilft'), mitFussnoten(F, betreuung, grund)) : null);
}

// ---------- Führung ----------
const app = {
  form: (id, monat) => waehleFormStill(id, monat), bereich: (id) => { verlasse(); Z.bereich = id; Z.form = null; zeit.wurzel.hidden = true; const b = BLICK[id]; if (b) { setzeModus(b.modus); B.ansicht(b.r, 1.2); } zeichne(0); },
  modus: (m) => setzeModus(m), landkarte: (an) => setzeLandkarte(an), blick: (r, d) => B.ansicht(r, d ?? 1.2), drehe: (an) => B.dreheSanft(an),
  spiele: (von, bis) => { if (von != null) zeit.setze(von, true); zeit.bisMonat = bis; zeit.start(); }, frei: () => { verlasse(); Z.form = null; Z.bereich = null; zeit.wurzel.hidden = true; eLegende.hidden = true; Z.gefaesse = false; zeichne(0); },
};
function waehleFormStill(id, monat) {
  verlasse();
  zeit.stopp();
  const v = VERLAUF[id];
  Z.form = id; Z.bereich = null; Z.teil = null; Z.phase = null; Z.autoModus = true; Z.gefaesse = !!v.gefaesse;
  setzeLandkarte(false);
  zeit.wurzel.hidden = false; zeit.lade(v); setzeModus(v.modus);
  if (monat != null) zeit.setze(monat, true);
  B.ansicht(v.blick, 1.2); zeigeLegende();
}
function geheSchritt(i) {
  zeit.stopp(); zeit.bisMonat = null;
  Z.schritt = Math.max(0, Math.min(FUEHRUNG.length - 1, i));
  setzeEtikett('', null); B.dreheSanft(false);
  FUEHRUNG[Z.schritt].tun(app);
  zeigeBlatt();
  if (Z.schritt === FUEHRUNG.length - 1) host.fertigMelden();
}
function zeigeSchritt() {
  const s = FUEHRUNG[Z.schritt], n = FUEHRUNG.length;
  // Grundlage eines Schritts: der Eintrag, den er im Modell zeigt (Form oder Bereich), sonst die Quellen aller Bereiche
  const grund = (Z.form && FORM[Z.form] && FORM[Z.form].quellen) || (Z.bereich && BEREICH[Z.bereich].quellen) || INHALT.regionen.flatMap((r) => r.quellen || []);
  F = fussnoten(grund, ALLE_QUELLEN, 'fn');
  fuelle(eBlattInhalt, 
    el('div.schritt-kopf', {}, el('span.schritt-zahl', { text: `Schritt ${Z.schritt + 1} von ${n}` }), el('div.schritt-balken', {}, el('i', { style: `width:${((Z.schritt + 1) / n) * 100}%` }))),
    el('h2', { text: s.titel }), ...s.text.map((t) => mitFussnoten(F, t)),
    s.merke ? el('p.merke', {}, icon('lampe'), mitFussnoten(F, s.merke)) : null,
    el('div.schritt-knoepfe', {},
      el('button.kn', { type: 'button', disabled: Z.schritt === 0, onclick: () => geheSchritt(Z.schritt - 1) }, icon('links'), el('span', { text: 'Zurück' })),
      Z.schritt < n - 1 ? el('button.kn.kn-voll', { type: 'button', onclick: () => geheSchritt(Z.schritt + 1) }, el('span', { text: 'Weiter' }), icon('rechts'))
        : el('button.kn.kn-voll', { type: 'button', onclick: () => setzeReiter('formen') }, el('span', { text: 'Selbst erkunden' }), icon('rechts'))),
    F.verzeichnis());
}
zeit.beiZeitEnde = null;
const altSetze = zeit.setze.bind(zeit);
zeit.setze = (m, vonHand) => { altSetze(m, vonHand); if (zeit.spielt && zeit.bisMonat != null && zeit.m >= zeit.bisMonat) { zeit.bisMonat = null; zeit.stopp(); } };

// ---------- Fenster ----------
function zeigeHilfe() {
  fenster('So geht’s', [
    el('ul.hilfe', {},
      el('li', {}, icon('finger'), el('span', { text: 'Drehen: mit einem Finger (oder der Maus) über das Modell ziehen.' })),
      el('li', {}, icon('lupe'), el('span', { text: 'Zoomen: zwei Finger auseinander oder zusammen, am Rechner das Mausrad. Du kannst bis ins Innere hineinfahren.' })),
      el('li', {}, icon('hand'), el('span', { text: 'Verschieben: mit zwei Fingern ziehen, am Rechner mit der rechten Maustaste.' })),
      el('li', {}, icon('wuerfel'), el('span', { text: 'Außen zeigt die Oberfläche. Durchsicht macht die Rinde gläsern und zeigt Hippocampus, Hirnkammern und Kerne. Schnitt öffnet das Gehirn in der Mitte.' })),
      el('li', {}, icon('schere'), el('span', { text: 'Längs und Quer: Im Schnitt wählst du unter den Ansichtsknöpfen die Schnittrichtung. Längs zeigt die Fläche zwischen den Hirnhälften. Quer zeigt beide Hirnhälften im Querschnitt, mit grauer Rinde, hellem Marklager, Hirnkammern und Hippocampus.' })),
      el('li', {}, icon('play'), el('span', { text: 'Zeitraffer: Form wählen, dann abspielen oder den Monatsbalken ziehen. Grau und geschrumpft heißt: Hier sind Nervenzellen verloren gegangen.' })),
      el('li', {}, icon('tausch'), el('span', { text: 'Vergleich: Im Zeitraffer teilt der Knopf mit den zwei Pfeilen das Bild. Links siehst du das gesunde Gehirn, rechts den Stand im Verlauf. Den Griff kannst du ziehen.' })),
      el('li', {}, icon('lupePlus'), el('span', { text: 'Blick in die Zelle: Bei der Alzheimer-Krankheit und der Mischform zeigt ein Symbolbild, was zwischen und in den Nervenzellen geschieht. Es folgt dem Monatsbalken.' })),
      el('li', {}, icon('hut'), el('span', { text: 'Führung: Schritt für Schritt durch Aufbau, Formen und Verlauf.' })),
      el('li', {}, icon('laut'), el('span', { text: 'Vorlesen: Jede Form hat den Knopf „Vorlesen“. Das Lautsprecher-Zeichen an einer Überschrift startet ab diesem Abschnitt.' }))),
    el('p.klein', { text: 'Die Zeitachsen sind Beispielverläufe innerhalb der Spannen, die die Quellen nennen. Jeder Mensch und jeder Verlauf ist anders. Das Werkzeug ersetzt keine ärztliche Beratung.' })]);
}
function zeigeQuellen() {
  const alle = new Map();
  [...ALLE_FORMEN, ...INHALT.regionen].forEach((e) => (e.quellen || []).forEach((q) => alle.set(q.t + '|' + q.von, q)));
  fenster('Quellen', [
    el('h3', { text: 'Fachtexte' }),
    el('ul.klein', {}, [...alle.values()].map((q) => el('li', {}, q.u ? el('a', { href: q.u, target: '_blank', rel: 'noopener noreferrer', text: q.t }) : el('span', { text: q.t }), el('span.quelle-von', { text: ' · ' + q.von })))),
    el('h3', { text: 'Verlauf und Dauer' }),
    el('ul.klein', {},
      el('li', { text: 'Deutsche Alzheimer Gesellschaft: Infoblatt 2 (Neurobiologie, Dezember 2024), Infoblatt 11 (Frontotemporale Demenz), Infoblatt 14 (Lewy-Körperchen-Demenz)' }),
      el('li', { text: 'Alzheimer’s Association: Brain Tour, Teil 2 (Dauer der Stadien)' }), el('li', { text: 'MSD Manual: Vaskuläre Demenz, Wernicke-Korsakoff-Syndrom' })),
    el('h3', { text: STAND_2026.titel }),
    el('ul.klein', {}, STAND_2026.quellen.map((q) => el('li', {}, el('a', { href: q.u, target: '_blank', rel: 'noopener noreferrer', text: q.t }), el('span.quelle-von', { text: ' · ' + q.von })))),
    el('h3', { text: 'Erklärfilme' }),
    el('ul.klein', {}, FILME.map((q) => el('li', {}, el('a', { href: q.u, target: '_blank', rel: 'noopener noreferrer', text: q.t }), el('span.quelle-von', { text: ' · ' + q.von }), el('div', { text: q.hinweis })))),
    el('h3', { text: 'Vorlesen' }),
    el('p.klein', { text: 'Die Stimme ist eine KI-Stimme, erzeugt mit ElevenLabs aus Stephans eigener Stimme. Vorgelesen wird der geschriebene Text. Quellenangaben in Klammern werden nicht mitgesprochen.' }),
    el('h3', { text: '3D-Modell' }),
    el('p.klein', { text: 'Z-Anatomy, the libre 3D atlas of anatomy (CC BY-SA 4.0), abgeleitet von BodyParts3D, © The Database Center for Life Science (CC BY-SA 2.1 Japan). Für dieses Werkzeug vereinfacht und in Bereiche gegliedert. Die Modelldatei steht unter derselben Lizenz, CC BY-SA 4.0.' })]);
}

// ---------- Start ----------
[['aussen', 'Außen', 'wuerfel'], ['durchsicht', 'Durchsicht', 'glas'], ['schnitt', 'Schnitt', 'schere']].forEach(([id, text, sym]) =>
  eModus.append(el('button.seg-kn', { type: 'button', 'data-modus': id, 'aria-pressed': 'false', onclick: () => setzeModus(id, true) }, icon(sym), el('span', { text }))));
eReiter.append(reiterKnopf('formen', 'Formen', 'liste'), reiterKnopf('bereiche', 'Bereiche', 'karte'), reiterKnopf('fuehrung', 'Führung', 'hut'));
const kFarben = knopf('rund', 'Bereiche einfärben', 'farben', null, () => setzeLandkarte(!Z.landkarte)); kFarben.dataset.w = 'farben'; kFarben.setAttribute('aria-pressed', 'false');
const kAdern = knopf('rund', 'Blutgefäße zeigen', 'herz', null, () => { Z.gefaesse = !Z.gefaesse; zeigeGefaesse(); zwillinge(); zeigeLegende(); kAdern.setAttribute('aria-pressed', String(Z.gefaesse)); B.bild(); }); kAdern.setAttribute('aria-pressed', 'false');
const kMitte = knopf('rund', 'Ansicht zurücksetzen', 'sucher', null, () => {
  if (Z.zelle) return B.ansicht(ZELL_BLICK, 0.8, ZELL_ZIEL, ZELL_RADIUS);
  if (Z.modus === 'schnitt' && Z.quer) return B.ansicht([0.2, 0.1, 1], 0.8);   // vor die Schnittfläche
  const v = Z.form && VERLAUF[Z.form]; B.ansicht(v ? v.blick : [1, 0.18, 0.55], 0.8);
});
const kVergleich = knopf('rund', 'Mit dem gesunden Gehirn vergleichen', 'tausch', null, () => setzeVergleich(!Z.vergleich)); kVergleich.setAttribute('aria-pressed', 'false'); kVergleich.hidden = true;
const kZelle = knopf('rund', 'Blick in die Zelle', 'lupePlus', null, () => setzeZelle(!Z.zelle)); kZelle.setAttribute('aria-pressed', 'false'); kZelle.hidden = true;
[['laengs', 'Längs'], ['quer', 'Quer']].forEach(([id, text]) =>
  eSchnittArt.append(el('button.seg-kn', { type: 'button', 'data-schnitt': id, 'aria-pressed': String(id === 'laengs'), onclick: () => setzeQuer(id === 'quer') }, el('span', { text }))));
eWerkzeug.append(kFarben, kAdern, kVergleich, kZelle, kMitte);
setzeBlatt('mittel');
setzeThema('tag');
zeigeBlatt();

requestAnimationFrame(() => setTimeout(() => {
  try {
    baue();
    const altModus = setzeModus;
    window.GEHIRN3D = { Z, B, M, MAT, G, GES, zeit, ton, MARKE, zeigeHilfe, zeigeQuellen, setzeVergleich, setzeTeilung, setzeZelle, zelle: () => ZELLE, ZEIGER, ohneForm, DATEN: { INHALT, FORSCHUNG, VERLAUF, NAMEN, STAND_2026, FILME, FUEHRUNG }, waehleForm, waehleBereich, setzeReiter, setzeModus: altModus, geheSchritt };
    // Stand der Gefäß-Taste mit der Auswahl mitführen
    const beob = () => kAdern.setAttribute('aria-pressed', String(Z.gefaesse));
    B.bei('bild', beob);
    if (new URLSearchParams(location.search).get('form')) waehleForm(new URLSearchParams(location.search).get('form'));
  } catch (e) {
    console.warn('Kein 3D auf diesem Gerät:', e && e.message);
    B = P = M = MAT = G = GES = punkte = REG = EBENE = KAPPEN = NICHTS; // ab hier laufen alle 3D-Aufrufe ins Leere
    eModus.hidden = eWerkzeug.hidden = eTipp.hidden = true;
    fuelle(eLaden.querySelector('.laden-zeile'), icon('warn'), 'Das 3D-Modell lässt sich auf diesem Gerät nicht anzeigen. Die Texte kannst du trotzdem lesen.');
    eLaden.classList.add('laden-fehler');
  }
}, 30));
