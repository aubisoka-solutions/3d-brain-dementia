// Gewebe-Material: PBR-Material von three.js, erweitert um das, was ein Lehrmodell braucht.
//  - eingerechnete Furchen-Schattierung (aAo) statt Texturen
//  - je Bereich (aReg): Schaden (Farbe + Schwund), Leuchten (Auswahl), Einfärbung (Landkarte), Sichtbarkeit
//  - Herde (abgestorbenes Gewebe bei Gefäßverschluss), Glas-Ansicht, Schnittfläche
import * as THREE from 'three';

export const MAX_REG = 24;
export const MAX_HERDE = 14;

let RAUSCH = null;
/** Kleine Rausch-Textur (64 x 64, im Browser erzeugt, keine Datei): liefert die feine Körnung des Gewebes. */
function rauschTextur() {
  if (RAUSCH) return RAUSCH;
  const n = 64, d = new Uint8Array(n * n * 4);
  let s = 20261202;
  for (let i = 0; i < d.length; i++) { s = (s * 1664525 + 1013904223) >>> 0; d[i] = s >>> 24; }
  RAUSCH = new THREE.DataTexture(d, n, n, THREE.RGBAFormat);
  RAUSCH.wrapS = RAUSCH.wrapT = THREE.RepeatWrapping;
  RAUSCH.magFilter = THREE.LinearFilter;
  RAUSCH.minFilter = THREE.LinearMipmapLinearFilter;
  RAUSCH.generateMipmaps = true;
  RAUSCH.needsUpdate = true;
  return RAUSCH;
}

export function gewebe(opt = {}) {
  const fein = opt.fein !== false;
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(opt.farbe || '#e2b3a2'),
    roughness: opt.rauheit ?? 0.46,
    metalness: 0,
    clearcoat: opt.lack ?? 0.4,
    clearcoatRoughness: 0.38,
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
    uRausch: { value: rauschTextur() },
    uTeil: { value: new THREE.Vector2(0, 0) },   // Vergleich: x = Trennlinie in Bildpunkten des Zeichenpuffers, y = 0 aus, +1 nur rechts davon, -1 nur links davon
  };
  m.userData.u = u;
  const gepackt = new Float32Array(MAX_REG * 4);
  const uReg = { value: gepackt };
  // Vor jedem Bild die vier Felder zusammenpacken (96 Zahlen, das kostet nichts)
  m.onBeforeRender = () => {
    const a = u.uSchaden.value, b = u.uGlut.value, c = u.uWeg.value, d = u.uHub.value;
    for (let i = 0; i < MAX_REG; i++) { gepackt[i * 4] = a[i]; gepackt[i * 4 + 1] = b[i]; gepackt[i * 4 + 2] = c[i]; gepackt[i * 4 + 3] = d[i]; }
  };
  m.onBeforeCompile = (sh) => {
    const { uSchaden, uGlut, uWeg, uHub, ...rest } = u; // diese vier reisen gepackt in uReg
    Object.assign(sh.uniforms, rest, { uReg });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute float aAo;
attribute float aReg;
uniform vec4 uReg[${MAX_REG}]; // x Schaden, y Glut, z Weg, w Hub
uniform vec3 uMitte[${MAX_REG}];
uniform vec3 uRuck[${MAX_REG}];
uniform vec3 uTon[${MAX_REG}];
uniform float uSchwund;
varying float vAo;
varying float vSchaden;
varying float vGlut;
varying float vWeg;
varying vec3 vTon;
varying vec3 vOrt;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
int r = int(aReg + 0.5);
vec4 rg = uReg[r];
vSchaden = rg.x;
vGlut = rg.y;
vWeg = rg.z;
vTon = uTon[r];
vAo = aAo;
vOrt = transformed;
transformed -= objectNormal * (vSchaden * uSchwund);
transformed += (transformed - uMitte[r]) * rg.w + uRuck[r];`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying float vAo;
varying float vSchaden;
varying float vGlut;
varying float vWeg;
varying vec3 vTon;
varying vec3 vOrt;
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
uniform vec2 uTeil;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
if (uTeil.y != 0.0 && (gl_FragCoord.x - uTeil.x) * uTeil.y < 0.0) discard;
if (vWeg > 0.5) discard;
// Glas: die Zwischenwände der Windungen gar nicht erst berechnen (sonst viele unsichtbare Lagen je Bildpunkt)
if (uGlas > 0.5 && vAo < 0.3 && vGlut < 0.01 && vSchaden < 0.01) discard;
float aoW = mix(1.0, pow(clamp(vAo, 0.0, 1.0), 1.9), uAoKraft);
vec3 kornA = texture2D(uRausch, vOrt.xy * 0.9 + vOrt.z * 0.37).rgb; // grobe Flecken
vec3 kornB = texture2D(uRausch, vOrt.zy * 6.0 + vOrt.x * 2.3).rgb;  // feine Körnung
float fleck = kornA.r * 0.6 + kornB.g * 0.4;
diffuseColor.rgb *= 1.0 + (fleck - 0.5) * 0.2 * uKorn;
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.04, 0.90, 0.88), smoothstep(0.5, 0.85, kornA.b) * 0.35 * uKorn);
diffuseColor.rgb = mix(diffuseColor.rgb, vTon, uTonAn);
float schad = clamp(vSchaden, 0.0, 1.0);
diffuseColor.rgb = mix(diffuseColor.rgb, uKrank, smoothstep(0.0, 0.85, schad) * 0.9);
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
diffuseColor.rgb *= mix(vec3(1.0), mix(uTal, vec3(1.0), smoothstep(0.0, 0.85, aoW)), 1.0 - 0.75 * uGlas);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(1.0, roughnessFactor, smoothstep(0.1, 0.7, aoW));
roughnessFactor = clamp(roughnessFactor + (kornB.b - 0.5) * 0.24 * uKorn, 0.08, 1.0);
roughnessFactor = mix(roughnessFactor, 0.95, max(herd, schad * 0.5));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = normalize(normal + (kornB - 0.5) * 0.2 * uKorn);
if (uGlas > 0.001) {
  float rand = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 1.7);
  float frei = smoothstep(0.30, 0.62, vAo); // nur die freie Außenfläche zählt, die Zwischenwände der Windungen nicht
  float deck = min(1.0, mix(0.035, 0.5, rand) * frei * uGlasKraft);
  deck = max(deck, max(vGlut * 0.78, max(schad * 0.72 * max(frei, 0.25), max(herd, saum * 0.5))));
  diffuseColor.a *= mix(1.0, deck, uGlas);
}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += uGlutFarbe * vGlut * (0.42 + 0.38 * uPuls) * uGlutKraft;`)
      .replace('#include <opaque_fragment>', `outgoingLight *= mix(mix(0.36, 1.0, smoothstep(0.0, 0.7, aoW)), 1.0, uGlas);
outgoingLight = mix(outgoingLight, vec3(0.085, 0.05, 0.065), herd * 0.88);
if (uSchnitt > 0.5 && !gl_FrontFacing) outgoingLight = mix(uSchnittFarbe, grundFarbe, 0.6) * 0.92;
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'gewebe-' + (fein ? 'f' : 'g');
  return m;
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
varying float vDa;
void main() {
  int r = int(aReg + 0.5);
  vec3 p = position + normal * (0.006 - uSchaden[r] * uSchwund);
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
