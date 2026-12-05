// Gewebe-Material: PBR-Material von three.js, erweitert um das, was ein Lehrmodell braucht.
//  - eingerechnete Schattierung in zwei Weiten: Furchen (aAo, 14 mm) und große Form (aTief, 45 mm)
//  - Oberfläche: Flecken, Körnung, Relief und feine Äderchen aus EINER im Browser erzeugten Textur (keine Datei)
//  - je Bereich (aReg): Schaden (Farbe + Schwund), Leuchten (Auswahl), Einfärbung (Landkarte), Sichtbarkeit
//  - Herde (abgestorbenes Gewebe bei Gefäßverschluss), Glas-Ansicht, Schnittfläche
//  - Gefäße (rohr): Farbe nach Dicke (aTief), runder Schatten zum Rand, Puls
// Die Äderchen auf der Rinde und die Blätter des Kleinhirns sind eine Oberflächen-Zeichnung (Bildsprache), keine
// Anatomie aus dem Atlas. Echte Gefäße sind eigene Teile des Modells (arterien, venen).
import * as THREE from 'three';

export const MAX_REG = 24;
export const MAX_HERDE = 14;

// Was der Punkt-Shader dem Farb-Shader mitgibt, in wenigen Viererpacks (manche Grafikchips zählen jeden einzelnen Wert als ganzes Pack)
const REISE = `varying vec4 vEins;   // Schattierung eng, Schattierung weit oder Dicke, Wölbung, Schaden
varying vec4 vZwei;   // Leuchten, ausgeblendet, Blätter des Kleinhirns, frei
varying vec4 vArt;    // Oberfläche je Bereich: Äderchen, graue Sprenkel, Glanz, Äderchen grau statt rot
varying vec4 vMal;    // Bemalung je Punkt: Farbe (linear) und Deckung
varying vec3 vTon;
varying vec3 vOrt;
varying vec3 vNorm;
#define vAo vEins.x
#define vTief vEins.y
#define vKuppe vEins.z
#define vSchaden vEins.w
#define vGlut vZwei.x
#define vWeg vZwei.y
#define vBlatt vZwei.z`;

const TEXTUR = {};
/** Oberflächen-Textur (kachelbar, im Browser erzeugt): R Flecken, G Körnung, B Äderchen, A Höhe (Fältchen + Äderchen erhaben).
 *  Die Äderchen wachsen als verzweigte Wege: ein Stamm schlängelt sich, wird dünner und gibt Äste ab. */
export function oberflaeche(n) {
  if (TEXTUR[n]) return TEXTUR[n];
  let s = 20261203;
  const zufall = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gitter = (p) => { const g = new Float32Array(p * p); for (let i = 0; i < g.length; i++) g[i] = zufall(); return { p, g }; };
  const lies = (G, x, y) => {
    const p = G.p, fx = (x - Math.floor(x)) * p, fy = (y - Math.floor(y)) * p;
    const x0 = Math.floor(fx) % p, y0 = Math.floor(fy) % p, x1 = (x0 + 1) % p, y1 = (y0 + 1) % p;
    let tx = fx - Math.floor(fx), ty = fy - Math.floor(fy);
    tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const a = G.g[y0 * p + x0], b = G.g[y0 * p + x1], c = G.g[y1 * p + x0], d = G.g[y1 * p + x1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
  const schichten = (Gs, x, y) => { let v = 0, w = 0, a = 1; for (const G of Gs) { v += lies(G, x, y) * a; w += a; a *= 0.55; } return v / w; };
  const FLECK = [gitter(4), gitter(8), gitter(16)], KORN = [gitter(n / 8), gitter(n / 4)], FALTE = [gitter(10), gitter(22), gitter(48)];

  // Äderchen malen: Deckung (ader) und Wölbung (dom), beide mit Umbruch am Rand, damit die Kachel nahtlos bleibt
  const ader = new Float32Array(n * n), dom = new Float32Array(n * n);
  const k = n / 512;
  const male = (x, y, r) => {
    const R = Math.ceil(r + 1.5), xi = Math.round(x), yi = Math.round(y), kraft = Math.min(1, 0.5 + r / (3.2 * k));
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      const d = Math.hypot(xi + dx - x, yi + dy - y);
      if (d > r + 1) continue;
      const i = (((yi + dy) % n) + n) % n * n + (((xi + dx) % n) + n) % n;
      const deck = Math.min(1, r + 0.5 - d) * kraft;
      if (deck > ader[i]) ader[i] = deck;
      const q = d / (r + 0.6), h = q < 1 ? Math.sqrt(1 - q * q) * Math.min(1, r / (4.5 * k)) : 0;
      if (h > dom[i]) dom[i] = h;
    }
  };
  // Ein Gefäßbaum wie auf der weichen Hirnhaut: lange, sanft geschwungene Stämme, die sich gabeln und dabei dünner werden.
  // Erster Wurf (03.12.2026) kringelte sich wie Würmer: die Richtung driftete zu stark. Jetzt hält jeder Ast seinen Kurs.
  const wege = [];
  for (let i = 0; i < 11; i++) wege.push([zufall() * n, zufall() * n, zufall() * Math.PI * 2, (2.0 + zufall() * 1.7) * k, 0]);
  while (wege.length) {
    let [x, y, w, r, tiefe] = wege.pop();
    const kurs = w;
    let dreh = 0, seite = zufall() < 0.5 ? -1 : 1;
    for (let schritt = 0; schritt < 1500 && r > 0.3 * k; schritt++) {
      male(x, y, r);
      dreh = dreh * 0.95 + (zufall() - 0.5) * (0.011 + 0.02 / (1 + r / k)) - (w - kurs) * 0.0009;
      w += dreh;
      x += Math.cos(w) * 0.75 * k; y += Math.sin(w) * 0.75 * k;
      r *= 0.9991;
      if (tiefe < 6 && zufall() < 0.0075) {   // Gabelung: der Ast geht zur einen Seite ab, der Stamm weicht leicht zur anderen
        wege.push([x, y, w + seite * (0.55 + zufall() * 0.55), r * (0.56 + zufall() * 0.2), tiefe + 1]);
        w -= seite * 0.12; r *= 0.9; seite = -seite;
      }
    }
  }

  const d = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n, i = y * n + x;
    d[i * 4] = Math.round(schichten(FLECK, u, v) * 255);
    d[i * 4 + 1] = Math.round(schichten(KORN, u, v) * 255);
    d[i * 4 + 2] = Math.round(ader[i] * 255);
    d[i * 4 + 3] = Math.round(Math.min(1, schichten(FALTE, u, v) * 0.5 + dom[i] * 0.5) * 255);
  }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return (TEXTUR[n] = t);
}

/**
 * opt: farbe, tal (Farbe im Furchengrund), rauheit, lack (nasser Film), lackRau, umgebung,
 *      korn (Flecken und Körnung 0..1), relief (Erhabenheit 0..1), ader (Äderchen 0..1), aderFarbe,
 *      weit (weite Schattierung 0..1), schimmer (rötlicher Schein zum Rand, Farbe), blatt (Blätter des Kleinhirns 0..1),
 *      furche (Windungen an den Furchen schmaler ziehen, in Modell-Einheiten),
 *      rohr (true = Gefäß: aTief ist die Dicke), duenn (Farbe dünner Äste), schlag (Puls: Anteil der Dicke), dunst (Tiefenwirkung 0..1),
 *      muster (Maßstab der Zeichnung, siehe uMuster), blattNur (Blätter nur in diesem Bereich)
 * Je Bereich über userData.u: uTon mit uTonAn = 1 (Einfärbung über der Zeichnung) oder 2 (Grundfarbe unter der Zeichnung),
 *      uArt (Vector4: Äderchen, graue Sprenkel, Glanz, Äderchen grau). Je Punkt: Bemalung aFarbe, wenn uMalAn = 1.
 */
export function gewebe(opt = {}) {
  const fein = opt.fein !== false;
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(opt.farbe || '#e2b3a2'),
    roughness: opt.rauheit ?? 0.46,
    metalness: 0,
    clearcoat: opt.lack ?? 0.4,
    clearcoatRoughness: opt.lackRau ?? 0.38,
    envMapIntensity: opt.umgebung ?? 0.6,
  });
  const u = {
    uSchaden: { value: new Float32Array(MAX_REG) },
    uGlut: { value: new Float32Array(MAX_REG) },
    uWeg: { value: new Float32Array(MAX_REG) },
    uHub: { value: new Float32Array(MAX_REG) },   // Atmen/Schlagen: Bereich wächst um diesen Anteil um seine Mitte
    uMitte: { value: Array.from({ length: MAX_REG }, () => new THREE.Vector3()) },
    uRuck: { value: Array.from({ length: MAX_REG }, () => new THREE.Vector3()) }, // Verschiebung (Zittern)
    uTon: { value: Array.from({ length: MAX_REG }, () => new THREE.Color('#ffffff')) },
    uTonAn: { value: 0 },
    uSchwund: { value: opt.schwund ?? 0.017 },
    uKrank: { value: new THREE.Color(opt.krank || '#7b6f7a') },
    uTal: { value: new THREE.Color(opt.tal || '#6b3a36') },
    uAoKraft: { value: opt.aoKraft ?? 1 },
    uGlutFarbe: { value: new THREE.Color(opt.glut || '#3fd79b') },
    uPuls: { value: 0 },
    uGlutKraft: { value: opt.glutKraft ?? 1 },
    uGlas: { value: 0 },
    uGlasKraft: { value: opt.glasKraft ?? 1 },
    uSchnitt: { value: 0 },
    uSchnittFarbe: { value: new THREE.Color(opt.schnitt || '#e9cfc4') },
    uHerd: { value: Array.from({ length: MAX_HERDE }, () => new THREE.Vector4(0, 0, 0, 0)) },
    uHerdAn: { value: new Float32Array(MAX_HERDE) },
    uBlass: { value: 0 },
    uKorn: { value: opt.korn ?? 1 },
    uRausch: { value: oberflaeche(fein ? 512 : 256) },
    uTeil: { value: new THREE.Vector2(0, 0) },   // Vergleich: x = Trennlinie in Bildpunkten des Zeichenpuffers, y = 0 aus, +1 nur rechts davon, -1 nur links davon
    // x Erhabenheit grob, y Erhabenheit fein (Modell-Einheiten), z Äderchen, w Blätter des Kleinhirns
    uFlaeche: { value: new THREE.Vector4((opt.relief ?? 0.35) * 0.0075, (opt.relief ?? 0.35) * 0.0009, opt.ader ?? 0, opt.blatt ?? 0) },
    uAderFarbe: { value: new THREE.Color(opt.aderFarbe || '#6e1a22') },
    uWeit: { value: opt.weit ?? 0 },
    uSchimmer: { value: new THREE.Color(opt.schimmer || '#000000') },
    uFurche: { value: opt.furche ?? 0 },
    uRohr: { value: opt.rohr ? 1 : 0 },
    uDuenn: { value: new THREE.Color(opt.duenn || opt.farbe || '#e2b3a2') },
    uSchlag: { value: 0 },                          // Herzschlag 0..1, setzt die App je Bild
    uSchlagWeg: { value: opt.schlag ?? 0 },         // Weg in Modell-Einheiten bei aTief = 1 und uSchlag = 1
    uDunst: { value: new THREE.Vector3(0, 1, opt.dunst ?? 0) },   // x nah, y fern (Sichttiefe des Modells), z Stärke
    uZug: { value: opt.zug ? 1 : 0 },                // 1: der Körper bringt je Punkt eine Schrumpf-Richtung mit (aZug, Rinde), sonst gilt die Normale
    uKuppe: { value: opt.kuppe ?? 0 },               // Wölbung (aKuppe): Kämme heller und glänzender, Kehlen dunkler
    uWeich: { value: opt.weich ?? 1 },               // Anteil des Reliefs im Gewebe selbst (der nasse Film darüber trägt es immer ganz)
    uStreu: { value: new THREE.Color(opt.streu || '#000000') },   // Licht, das um die Schattengrenze herum durch das Gewebe wandert
    uLichtHer: { value: new THREE.Vector3(-0.38, 0.36, 0.85) },   // Richtung zum Hauptlicht im Blickraum, je Bild neu (es hängt an der Kamera)
    uMuster: { value: opt.muster ?? 1 },             // Maßstab der Oberflächen-Zeichnung: 1 bei 1 Einheit = 10 cm (Gehirn); der Körper ist im Modell kleiner und gibt 10 / Einheiten je Meter an
    uBlattNur: { value: opt.blattNur ?? -1 },        // Blätter des Kleinhirns nur in diesem Bereich (Nummer); -1 = im ganzen Teil
    // Oberfläche je Bereich: x Äderchen (0..1: eine Leber trägt kaum welche, der Darm viele), y graue Sprenkel (Lunge),
    // z Glanz (glatte Kapsel von Leber und Niere, nasses Auge), w Äderchen grau statt rot (Lunge)
    uArt: { value: Array.from({ length: MAX_REG }, () => new THREE.Vector4(1, 0, 0, 0)) },
    uMalAn: { value: 0 },                            // 1: das Teil bringt eine Bemalung je Punkt mit (aFarbe), setzt die App
  };
  const lichtOrt = opt.lichtOrt || [-2.1, 2.0, 0.45];   // Platz des Hauptlichts an der Kamera (kern/buehne.js, licht: 'plastisch')
  m.userData.u = u;
  m.userData.raum = null;   // { mitte: Vector3, radius }: setzt tiefe(); daraus entsteht je Bild die Sichttiefe für uDunst
  const gepackt = new Float32Array(MAX_REG * 4);
  const uReg = { value: gepackt };
  m.userData.uReg = uReg;   // die Schnittflächen (kern/kappen.js) lesen dieselben Werte
  // Vor jedem Bild die vier Felder zusammenpacken (96 Zahlen, das kostet nichts)
  m.onBeforeRender = (renderer, szene, kamera) => {
    const a = u.uSchaden.value, b = u.uGlut.value, c = u.uWeg.value, d = u.uHub.value;
    for (let i = 0; i < MAX_REG; i++) { gepackt[i * 4] = a[i]; gepackt[i * 4 + 1] = b[i]; gepackt[i * 4 + 2] = c[i]; gepackt[i * 4 + 3] = d[i]; }
    const r = m.userData.raum;
    if (r && kamera) { const ab = kamera.position.distanceTo(r.mitte); u.uDunst.value.x = ab - r.radius; u.uDunst.value.y = ab + r.radius; }
    // Das Hauptlicht hängt an der Kamera und zielt auf die Mitte der Welt: seine Richtung im Blickraum hängt vom Abstand ab
    if (kamera) u.uLichtHer.value.set(lichtOrt[0], lichtOrt[1], lichtOrt[2] + kamera.position.length()).normalize();
  };
  m.onBeforeCompile = (sh) => {
    const { uSchaden, uGlut, uWeg, uHub, ...rest } = u; // diese vier reisen gepackt in uReg
    Object.assign(sh.uniforms, rest, { uReg });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aAo;
attribute float aTief;
attribute float aKuppe;
attribute vec3 aZug;
attribute float aReg;
uniform vec4 uReg[${MAX_REG}]; // x Schaden, y Glut, z Weg, w Hub
uniform vec3 uMitte[${MAX_REG}];
uniform vec3 uRuck[${MAX_REG}];
uniform vec3 uTon[${MAX_REG}];
uniform float uSchwund;
uniform float uZug;
uniform float uFurche;
uniform float uSchlag;
uniform float uSchlagWeg;
uniform vec4 uArt[${MAX_REG}];
uniform float uBlattNur;
uniform float uMalAn;
attribute vec4 aFarbe;
${REISE}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
int r = int(aReg + 0.5);
vec4 rg = uReg[r];
vSchaden = rg.x;
vGlut = rg.y;
vWeg = rg.z;
vTon = uTon[r];
vArt = uArt[r];
vZwei.w = 0.0;
vMal = vec4(pow(aFarbe.rgb, vec3(2.2)), aFarbe.a) * uMalAn;   // Bemalung kommt als sRGB, gerechnet wird linear
vBlatt = uBlattNur < 0.0 ? 1.0 : step(abs(aReg - uBlattNur), 0.5);
vAo = aAo;
vTief = aTief;
vKuppe = aKuppe;
vOrt = transformed;
vNorm = objectNormal;
// Schwund: sonst entlang der Normale. Die Rinde bringt je Punkt eine eigene Richtung mit (weg vom Marklager, innen schwächer):
// so wandern Außenblatt, Innenblatt und die Zwischenwände der Atlas-Stücke gemeinsam, der Streifen wird dünner und reißt nicht.
transformed -= mix(objectNormal, aZug, uZug) * (vSchaden * uSchwund) + objectNormal * (uFurche * (1.0 - aAo) * (1.0 - aAo));
transformed += objectNormal * (aTief * uSchlagWeg * uSchlag);
transformed += (transformed - uMitte[r]) * rg.w + uRuck[r];`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
#define TEXTUR_N ${fein ? 512 : 256}.0
${REISE}
uniform float uMuster;
uniform float uKuppe;
uniform float uWeich;
uniform vec3 uStreu;
uniform vec3 uLichtHer;
uniform vec3 uKrank;
uniform vec3 uTal;
uniform float uAoKraft;
uniform vec3 uGlutFarbe;
uniform float uPuls;
uniform float uGlutKraft;
uniform float uGlas;
uniform float uGlasKraft;
uniform float uSchnitt;
uniform vec3 uSchnittFarbe;
uniform float uTonAn;
uniform float uBlass;
uniform vec4 uHerd[${MAX_HERDE}];
uniform float uHerdAn[${MAX_HERDE}];
uniform float uKorn;
uniform sampler2D uRausch;
uniform vec2 uTeil;
uniform vec4 uFlaeche;
uniform vec3 uAderFarbe;
uniform float uWeit;
uniform vec3 uSchimmer;
uniform float uRohr;
uniform vec3 uDuenn;
uniform vec3 uDunst;
// Die Textur von drei Seiten auflegen und nach der Flächenrichtung mischen: keine Streifen, keine Naht.
// Die Auflösungsstufe (stufe) wird ausgerechnet statt der Grafikkarte überlassen: so darf die Abfrage in einer Verzweigung stehen.
vec4 dreiseitig(vec3 p, vec3 w, float s, float stufe) {
  return textureLod(uRausch, p.zy * s + vec2(0.13, 0.57), stufe) * w.x + textureLod(uRausch, p.xz * s + vec2(0.71, 0.29), stufe) * w.y + textureLod(uRausch, p.xy * s, stufe) * w.z;
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
if (uTeil.y != 0.0 && (gl_FragCoord.x - uTeil.x) * uTeil.y < 0.0) discard;
if (vWeg > 0.5) discard;
// Glas: die Zwischenwände der Windungen gar nicht erst berechnen (sonst viele unsichtbare Lagen je Bildpunkt)
if (uGlas > 0.5 && vAo < 0.3 && vGlut < 0.01 && vSchaden < 0.01) discard;
float aoW = mix(1.0, pow(clamp(vAo, 0.0, 1.0), 1.9), uAoKraft);
float weit = mix(1.0, smoothstep(0.04, 0.62, vTief), uWeit * uAoKraft);
vec3 seite = pow(abs(normalize(vNorm)), vec3(4.0));
seite /= (seite.x + seite.y + seite.z);
// Textur nur, wo sie etwas zeigt: unter Glas und bei glatten Stoffen gar nicht, die feine Lage erst aus der Nähe
// (aus der Ferne wäre sie ohnehin zu einem Grauwert gemittelt). Das spart am schwachen Rechner die meiste Zeit.
const vec4 LEER = vec4(0.5, 0.5, 0.0, 0.3);
vec4 grob = LEER, fein = LEER;
vec3 ortM = vOrt * uMuster;   // Ort im Maßstab der Zeichnung (1 Einheit = 10 cm), damit Flecken und Äderchen am Körper so groß sind wie am Gehirn
if (uGlas < 0.5 && (uKorn + uFlaeche.x + uFlaeche.z) > 0.0) {
  float spur = max(length(dFdx(ortM)), length(dFdy(ortM))) * TEXTUR_N;   // Texel je Bildpunkt bei Maßstab 1
  grob = dreiseitig(ortM, seite, 1.35, log2(spur * 1.35) - 0.6);   // eine Kachel = 7,4 cm: Flecken, Äderchen, Fältchen
  float stufeFein = log2(spur * 7.3) - 0.6;
  if (stufeFein < 5.0) fein = mix(dreiseitig(ortM, seite, 7.3, stufeFein), LEER, smoothstep(3.6, 5.0, stufeFein)); // eine Kachel = 1,4 cm: Körnung, Haargefäße
}
float tal = 1.0 - smoothstep(0.25, 0.9, aoW);
if (uTonAn > 1.5) diffuseColor.rgb = vTon;   // 2: die Farbe je Bereich ist die Grundfarbe, Flecken, Körnung und Äderchen liegen farbig darüber
diffuseColor.rgb = mix(diffuseColor.rgb, vMal.rgb, vMal.a);   // Bemalung je Punkt: Rötung der Haut, Nägel, Knorpel, Gallenblase, Fett am Herzen
vec3 basis = diffuseColor.rgb;
float vorn0 = gl_FrontFacing ? 1.0 : 0.0;
if (uRohr > 0.5) diffuseColor.rgb = mix(uDuenn, basis, smoothstep(0.05, 0.6, vTief)); // dünne Äste heller, Stämme satt
diffuseColor.rgb *= 1.0 + ((grob.r - 0.5) * 0.30 + (fein.g - 0.5) * 0.12) * uKorn;
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.06, 0.88, 0.85), smoothstep(0.42, 0.78, grob.r) * 0.4 * uKorn);
// Graue Sprenkel je Bereich (Lunge): kleine dunkle Punkte aus der feinen Lage, wolkige Felder aus der groben
float sprenkel = clamp(smoothstep(0.54, 0.66, fein.g) * 0.8 + smoothstep(0.44, 0.62, grob.r) * 0.6 + grob.b * 0.5, 0.0, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.40, 0.41, 0.47), sprenkel * vArt.y * (1.0 - uGlas));
// Wölbung: Kämme der Windungen etwas heller, Kehlen deutlich dunkler. Das gibt der runden Form wieder eine Kante.
float kuppe = (vKuppe - 0.5) * 2.0 * uKuppe * vorn0;
diffuseColor.rgb *= 1.0 + kuppe * (kuppe > 0.0 ? 0.10 : 0.24);
// Blätter des Kleinhirns: feine Querrillen, verschwinden, wenn sie kleiner als ein Bildpunkt würden
float blattLage = ortM.y * 300.0 + ortM.z * 55.0 + (grob.r - 0.5) * 9.0;
float vorn = gl_FrontFacing ? 1.0 : 0.0;   // Zeichnung nur auf der Oberfläche, nicht auf Schnittflächen
float rille = smoothstep(0.3, 0.95, sin(blattLage)) * uFlaeche.w * vBlatt * vorn * (1.0 - smoothstep(0.7, 1.9, fwidth(blattLage)));
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uTal * 1.5, rille * 0.55);
// Äderchen: in den Furchen kräftiger, auf den Kuppen zart; darunter ein Netz aus Haargefäßen
float aderDeck = uFlaeche.z * vArt.x * vorn * (1.0 - 0.65 * uGlas);
vec3 aderTon = mix(uAderFarbe, vec3(0.12, 0.12, 0.15), vArt.w);   // an der Lunge ein graues Netz statt roter Äderchen
diffuseColor.rgb = mix(diffuseColor.rgb, mix(aderTon, mix(vec3(0.62, 0.16, 0.15), vec3(0.30, 0.30, 0.34), vArt.w), 0.5), fein.b * 0.26 * aderDeck);
diffuseColor.rgb = mix(diffuseColor.rgb, aderTon, grob.b * (0.55 + 0.4 * tal) * aderDeck);
float licht = dot(diffuseColor.rgb, vec3(0.333)) / max(dot(basis, vec3(0.333)), 0.001);
diffuseColor.rgb = mix(diffuseColor.rgb, vTon * mix(1.0, licht, 0.7), uTonAn > 1.5 ? 0.0 : uTonAn);   // 1: Einfärbung (Landkarte) über der Zeichnung
float schad = clamp(vSchaden, 0.0, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, uKrank * mix(1.0, licht, 0.5), smoothstep(0.0, 0.85, schad) * 0.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.33))) * 1.12, uBlass * (1.0 - clamp(vGlut * 4.0, 0.0, 1.0)));
float herd = 0.0;
float saum = 0.0;
for (int i = 0; i < ${MAX_HERDE}; i++) {
  if (uHerdAn[i] <= 0.001) continue;
  float d = distance(vOrt, uHerd[i].xyz);
  float rr = uHerd[i].w;
  herd = max(herd, (1.0 - smoothstep(rr * 0.70, rr, d)) * uHerdAn[i]);
  saum = max(saum, (1.0 - smoothstep(rr, rr * 1.30, d)) * uHerdAn[i]);
}
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.30, 0.24), clamp(saum - herd, 0.0, 1.0) * 0.55);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.17, 0.11, 0.13), herd * 0.93);
vec3 grundFarbe = diffuseColor.rgb;
diffuseColor.rgb *= mix(vec3(1.0), mix(uTal, vec3(1.0), smoothstep(0.0, 0.85, aoW)), 1.0 - 0.75 * uGlas);
diffuseColor.rgb *= mix(vec3(1.0), mix(min(uTal * 1.7, vec3(1.0)), vec3(1.0), weit), 1.0 - 0.75 * uGlas);
// Mit Äderchen trägt die Höhe ihre Wölbung (A). Ohne Äderchen (Haut, Knochen, Organe) nur weiche Buckel und Körnung (R, G).
bool geaedert = uFlaeche.z > 0.0;
// Wo ein Bereich kaum Äderchen trägt (Leber, Niere, Auge), bleibt auch ihr Relief flach: sonst wirkt die glatte Kapsel zerkratzt
float flach = 0.3 + 0.7 * min(1.0, vArt.x * 2.5);
float hoehe = (((geaedert ? grob.a : grob.r * 0.6) * uFlaeche.x + (geaedert ? fein.a : fein.g * 0.5) * uFlaeche.y) * flach - rille * 0.0035) / uMuster;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(1.0, roughnessFactor, smoothstep(0.1, 0.7, aoW));
roughnessFactor = clamp(roughnessFactor + (fein.g - 0.5) * 0.3 * uKorn - grob.b * 0.12 * uFlaeche.z - max(kuppe, 0.0) * 0.10 - vArt.z * 0.2, 0.08, 1.0);
roughnessFactor = mix(roughnessFactor, 0.95, max(herd, schad * 0.5));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec3 glatt = normal;        // Flächenrichtung ohne Relief: für das Licht, das durch das Gewebe wandert
vec3 reliefVoll = normal;   // volles Relief: für den nassen Film
{ // Relief: die Höhe aus der Textur kippt die Flächenrichtung (Steigung in Modell-Einheiten, unabhängig vom Zoom)
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 kipp = sign(det) * (dFdx(hoehe) * r1 + dFdy(hoehe) * r2) * (1.0 - 0.6 * uGlas);
  reliefVoll = normalize(abs(det) * normal - kipp);
  // Das Gewebe darunter bekommt nur einen Teil des Reliefs (uWeich): weich wie Gewebe, nicht hart wie Gummi.
  normal = normalize(abs(det) * normal - kipp * uWeich);
}
if (uGlas > 0.001) {
  float rand = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.7);
  float frei = smoothstep(0.30, 0.62, vAo); // nur die freie Außenfläche zählt, die Zwischenwände der Windungen nicht
  float deck = min(1.0, mix(0.035, 0.5, rand) * frei * uGlasKraft);
  deck = max(deck, max(vGlut * 0.78, max(schad * 0.72 * max(frei, 0.25), max(herd, saum * 0.5))));
  diffuseColor.a *= mix(1.0, deck, uGlas);
}`)
      .replace('#include <clearcoat_normal_fragment_maps>', `#include <clearcoat_normal_fragment_maps>
#ifdef USE_CLEARCOAT
  clearcoatNormal = normalize(mix(clearcoatNormal, reliefVoll, 0.8)); // der nasse Film folgt dem Relief: der Glanz bricht in kleine Lichter auf
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += uGlutFarbe * vGlut * (0.42 + 0.38 * uPuls) * uGlutKraft;`)
      .replace('#include <opaque_fragment>', `float fest = 1.0 - uGlas;
outgoingLight *= mix(mix(0.30, 1.0, smoothstep(0.0, 0.7, aoW)) * mix(0.5, 1.0, weit), 1.0, uGlas);
float schraeg = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
outgoingLight += uSchimmer * pow(schraeg, 2.6) * smoothstep(0.1, 0.8, aoW) * fest;          // Gewebe scheint zum Rand hin rötlich durch
float nlS = dot(glatt, uLichtHer);
float streu = clamp((nlS + 0.6) / 1.6, 0.0, 1.0) - clamp(nlS, 0.0, 1.0);                     // am größten an der Schattengrenze
outgoingLight += uStreu * streu * mix(0.3, 1.0, smoothstep(0.0, 0.7, aoW)) * mix(0.5, 1.0, weit) * fest;
outgoingLight *= mix(1.0, mix(1.0, 0.5, pow(schraeg, 1.6)), uRohr);                          // Gefäße: zum Rand dunkler, das macht sie rund
float fern = smoothstep(0.3, 1.0, clamp((vViewPosition.z - uDunst.x) / max(uDunst.y - uDunst.x, 0.001), 0.0, 1.0));
outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(0.3, 0.5, 0.2))) * vec3(0.92, 0.94, 1.0), fern * uDunst.z * 0.45) * (1.0 - fern * uDunst.z * 0.55); // was weiter hinten liegt, tritt zurück
outgoingLight = mix(outgoingLight, vec3(0.085, 0.05, 0.065), herd * 0.88);
if (uSchnitt > 0.5 && !gl_FrontFacing) outgoingLight = mix(uSchnittFarbe, grundFarbe, 0.6) * (0.86 + (grob.r - 0.5) * 0.16 + (fein.g - 0.5) * 0.08);
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'gewebe10-' + (fein ? 'f' : 'g');
  return m;
}

/** Tiefenwirkung: Das Material erfährt, wo das Modell steht und wie groß es ist. Was von der Kamera aus hinten liegt, tritt zurück. */
export function tiefe(material, mitte, radius, kraft) {
  material.userData.raum = { mitte, radius };
  if (kraft != null) material.userData.u.uDunst.value.z = kraft;
}

/** Setzt je Bereich einen Wert in einem der Felder uSchaden/uGlut/uWeg. */
export function setze(material, feld, index, wert) {
  material.userData.u[feld].value[index] = wert;
}

/** Glas an/aus: durchsichtig, Tiefe nicht schreiben, Rückseiten weg. */
export function glas(material, an) {
  const u = material.userData.u;
  u.uGlas.value = an ? 1 : 0;
  material.transparent = !!an;
  material.depthWrite = !an;
  material.side = THREE.FrontSide;
  material.needsUpdate = true;
}

/** Schnitt an/aus: Schnittebene, Rückseiten als helle Schnittfläche. */
export function schnitt(material, ebene) {
  const u = material.userData.u;
  u.uSchnitt.value = ebene ? 1 : 0;
  material.clippingPlanes = ebene ? [ebene] : [];
  material.side = ebene ? THREE.DoubleSide : THREE.FrontSide;
  material.needsUpdate = true;
}

/** Vergleich: Das Material zeichnet nur noch auf einer Seite der Trennlinie. Mehrere Materialien teilen sich denselben Vektor. */
export function teile(material, vektor) {
  const u = material.userData.u || material.uniforms;
  u.uTeil.value = vektor;
}

/** Punktwolke für Eiweiß-Ablagerungen (Symbolbild). Wandert mit dem Schwund der Rinde mit. */
export function punkteMaterial(farbe, groesse) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uStand: { value: 0 },
      uFarbe: { value: new THREE.Color(farbe) },
      uGroesse: { value: groesse },
      uSchaden: { value: new Float32Array(MAX_REG) },
      uVerzug: { value: new Float32Array(MAX_REG) },
      uSchwund: { value: 0.02 },
      uPixel: { value: 1 },
      uTeil: { value: new THREE.Vector2(0, 0) },
      uEbene: { value: new THREE.Vector4(0, 0, 0, 99) },   // Schnittebene (Normale, Abstand); Abstand ab 90 heißt: kein Schnitt
      uZug: { value: 0 },                                  // 1: die Punkte tragen die Schrumpf-Richtung ihrer Fläche (aZug)
    },
    vertexShader: `
attribute float aReg;
attribute float aZufall;
uniform float uStand;
uniform float uGroesse;
uniform float uSchaden[${MAX_REG}];
uniform float uVerzug[${MAX_REG}];
uniform float uSchwund;
uniform float uPixel;
uniform vec4 uEbene;
uniform float uZug;
attribute vec3 aZug;
varying float vDa;
void main() {
  int r = int(aReg + 0.5);
  vec3 p = position + normal * 0.006 - mix(normal, aZug, uZug) * (uSchaden[r] * uSchwund);
  // Punkte auf der weggeschnittenen Seite gibt es nicht (sonst schweben sie vor der Schnittfläche)
  if (uEbene.w < 90.0 && dot(uEbene.xyz, (modelMatrix * vec4(p, 1.0)).xyz) + uEbene.w < 0.0) { vDa = 0.0; gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float schwelle = uVerzug[r] + aZufall * (1.0 - uVerzug[r]);
  vDa = smoothstep(schwelle, schwelle + 0.06, uStand);
  float sicht = step(0.0, dot(normalize(normalMatrix * normal), normalize(-mv.xyz)));
  gl_PointSize = uGroesse * uPixel * vDa * sicht * (0.7 + 0.6 * aZufall) / max(0.2, -mv.z);
  gl_Position = projectionMatrix * mv;
}`,
    fragmentShader: `
uniform vec3 uFarbe;
uniform vec2 uTeil;
varying float vDa;
void main() {
  if (uTeil.y != 0.0 && (gl_FragCoord.x - uTeil.x) * uTeil.y < 0.0) discard;
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  if (d > 0.5 || vDa < 0.01) discard;
  float kern = smoothstep(0.5, 0.15, d);
  gl_FragColor = vec4(uFarbe * (0.75 + 0.45 * kern), kern * 0.95);
  #include <colorspace_fragment>
}`,
    transparent: true,
    depthWrite: false,
  });
}
