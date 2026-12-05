// Schnittflächen: Wo die Schnittebene durch einen geschlossenen Körper geht, liegt eine echte Fläche in seiner Farbe.
// Vorher war die Schnittfläche ein Trick (die Innenseite des Körpers, eingefärbt): Sie schwamm beim Drehen und zerfiel im
// Querschnitt in Scherben. Jetzt zählt die Grafikkarte je Bildpunkt, ob die Ebene dort im Inneren eines Körpers liegt
// (Schablone: Rückseiten zählen hoch, Vorderseiten herunter), und zeichnet nur dort die Fläche auf die Ebene.
// So werden Rinde (grau) und Marklager (weiß) als das sichtbar, was der Atlas hergibt, und der Schwund zeigt sich im Schnitt.
import * as THREE from 'three';
import { MAX_REG } from './gewebe.js';

const ZAEHL_V = `
attribute float aAo;
attribute vec3 aZug;
attribute float aReg;
uniform float uZug;
uniform vec4 uReg[${MAX_REG}];
uniform vec3 uMitte[${MAX_REG}];
uniform vec3 uRuck[${MAX_REG}];
uniform float uSchwund;
uniform float uFurche;
uniform float uBlaehen;
varying float vWeg;
varying float vRegion;
#include <clipping_planes_pars_vertex>
void main() {
  int r = int(aReg + 0.5);
  vec4 rg = uReg[r];
  vWeg = rg.z;
  vRegion = aReg;
  // dieselbe Formänderung wie im Gewebe-Material (Schwund, Furche, Wachsen, Zittern), sonst passt die Fläche nicht zum Körper
  vec3 p = position - mix(normal, aZug, uZug) * (rg.x * uSchwund) - normal * (uFurche * (1.0 - aAo) * (1.0 - aAo) - uBlaehen);
  p += (p - uMitte[r]) * rg.w + uRuck[r];
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}`;
const ZAEHL_F = `
uniform float uNur;
uniform vec2 uTeil;
varying float vWeg;
varying float vRegion;
#include <clipping_planes_pars_fragment>
void main() {
  #include <clipping_planes_fragment>
  if (uTeil.y != 0.0 && (gl_FragCoord.x - uTeil.x) * uTeil.y < 0.0) discard;
  if (vWeg > 0.5) discard;
  if (uNur >= 0.0 && abs(vRegion - uNur) > 0.5) discard;
  gl_FragColor = vec4(0.0);
}`;
const FLAECHE_V = `
varying vec3 vWelt;
varying vec3 vSicht;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWelt = w.xyz;
  vec4 mv = viewMatrix * w;
  vSicht = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const FLAECHE_F = `
uniform vec3 uFarbe;
uniform vec3 uKrank;
uniform float uSchaden[${MAX_REG}];
uniform float uGlut[${MAX_REG}];
uniform vec3 uTon[${MAX_REG}];
uniform vec3 uZentrum[${MAX_REG}];
uniform float uTonAn;
uniform float uFest;        // >= 0: die Fläche gehört zu genau diesem Bereich; < 0: der Bereich ergibt sich aus der Lage (nächste Mitte)
uniform float uAnzahl;      // so viele Bereiche hat der Körper
uniform vec3 uGlutFarbe;
uniform float uPuls;
uniform sampler2D uRausch;
uniform vec3 uU;            // zwei Richtungen in der Schnittebene: daraus entsteht die Lage in der Textur
uniform vec3 uV;
uniform vec3 uNormale;      // Richtung der Ebene im Blickraum
uniform vec3 uLichtHer;     // Hauptlicht im Blickraum (es hängt an der Kamera)
uniform vec2 uTeil;
varying vec3 vWelt;
varying vec3 vSicht;
void main() {
  if (uTeil.y != 0.0 && (gl_FragCoord.x - uTeil.x) * uTeil.y < 0.0) discard;
  int r = int(uFest + 0.5);
  if (uFest < 0.0) {   // Bereich nach Lage: bei der Rinde reicht das, die Bereiche sind große zusammenhängende Felder
    float best = 1e9;
    r = 0;
    for (int i = 0; i < ${MAX_REG}; i++) {
      if (float(i) >= uAnzahl) break;
      float d = distance(vWelt, uZentrum[i]);
      if (d < best) { best = d; r = i; }
    }
  }
  vec2 q = vec2(dot(vWelt, uU), dot(vWelt, uV));
  vec4 grob = texture2D(uRausch, q * 1.35 + vec2(0.31, 0.07));
  vec4 fein = texture2D(uRausch, q * 7.3);
  vec3 farbe = mix(uFarbe, uTon[r], uTonAn);
  float schad = clamp(uSchaden[r], 0.0, 1.0);
  farbe = mix(farbe, uKrank, smoothstep(0.0, 0.85, schad) * 0.8);
  farbe *= 1.0 + (grob.r - 0.5) * 0.20 + (fein.g - 0.5) * 0.10;        // Flecken und Körnung wie auf der Oberfläche
  vec3 n = normalize(uNormale);
  vec3 v = normalize(vSicht);
  if (dot(n, v) < 0.0) n = -n;
  n = normalize(n + vec3(fein.r - 0.5, fein.g - 0.5, 0.0) * 0.16);      // die frische Schnittfläche ist nicht spiegelglatt
  vec3 l = normalize(uLichtHer);
  float hell = 0.82 + 0.30 * max(dot(n, l), 0.0);                       // eine Schnittfläche ist hell und gleichmäßig, wie auf dem Präpariertisch
  float glanz = pow(max(dot(n, normalize(l + v)), 0.0), 48.0) * 0.16;   // feuchter Schimmer
  vec3 licht = farbe * hell + vec3(glanz);
  licht += uGlutFarbe * uGlut[r] * (0.42 + 0.38 * uPuls);
  gl_FragColor = vec4(licht, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Dieselben Punkte, aber nur die Dreiecke eines Bereichs. Sonst liefe das Zählen für jeden der neun tiefen Kerne über den
 *  ganzen Körper (18 Durchgänge statt 2), das kostete auf schwacher Grafik spürbar Zeit. */
function teilForm(g, bereich) {
  const reg = g.attributes.aReg, idx = g.index.array, wahl = [];
  const drin = (i) => Math.round(reg.getX(i)) === bereich;
  for (let f = 0; f < idx.length; f += 3) if (drin(idx[f]) || drin(idx[f + 1]) || drin(idx[f + 2])) wahl.push(idx[f], idx[f + 1], idx[f + 2]);
  const t = new THREE.BufferGeometry();
  for (const [name, a] of Object.entries(g.attributes)) t.setAttribute(name, a);
  t.setIndex(new THREE.BufferAttribute(new idx.constructor(wahl), 1));
  return t;
}

/** Kasten und Kugel um die Punkte, die die Dreiecke wirklich benutzen: daraus ergibt sich, ob die Ebene den Körper trifft
 *  (Kasten) und wie groß die Fläche sein muss (Kugel). */
function huelle(g) {
  const pos = g.attributes.position, idx = g.index.array, kasten = new THREE.Box3(), p = new THREE.Vector3();
  for (let i = 0; i < idx.length; i++) kasten.expandByPoint(p.fromBufferAttribute(pos, idx[i]));
  if (kasten.isEmpty()) kasten.set(new THREE.Vector3(), new THREE.Vector3());
  return { kasten, kugel: kasten.getBoundingSphere(new THREE.Sphere()) };
}
// So tief muss die Ebene mindestens in einen Körper schneiden, damit er eine Fläche bekommt (Modell-Einheiten, 0,4 mm).
// Im Längsschnitt streift die Ebene die rechte Rinde nur um 0,06 mm: dafür liefen sonst zwei Durchgänge über 100.000 Dreiecke.
const MIN_TIEFE = 0.004;

export class Kappen {
  /** ebene: die Schnittebene (THREE.Plane, dieselbe wie in den Materialien); lichtHer: Richtung des Hauptlichts im Blickraum */
  constructor(buehne, ebene, lichtHer = [-2.1, 2.0, 0.45]) {
    this.B = buehne; this.ebene = ebene; this.gruppen = []; this.an = false; this._c = new THREE.Vector3();
    this.lichtOrt = lichtHer;                 // Platz des Hauptlichts an der Kamera
    this.lichtHer = new THREE.Vector3(...lichtHer).normalize();   // Richtung zum Licht im Blickraum, je Bild neu (wie im Gewebe-Material)
    this.form = new THREE.PlaneGeometry(8, 8);
    this._n = new THREE.Vector3(); this._u = new THREE.Vector3(); this._v = new THREE.Vector3(); this._q = new THREE.Quaternion();
    this._z = new THREE.Vector3(0, 0, 1); this._m3 = new THREE.Matrix3();
  }

  /** Ein Körper bekommt seine Schnittfläche. opt: farbe, rang (höher = liegt obenauf), bereich (Index, nur dieser Bereich
   *  des Körpers) oder nachLage (true: Bereich aus der Lage, für Schaden und Leuchten), blaehen (Körper für die Fläche um so
   *  viel aufblasen, schließt schmale Spalten zum Nachbarn), krank (Farbe geschädigten Gewebes) */
  dazu(mesh, opt = {}) {
    const stoff = mesh.material, u = stoff.userData.u, i = this.gruppen.length;
    const form = opt.bereich != null ? teilForm(mesh.geometry, opt.bereich) : mesh.geometry;
    const zaehler = (seite, tat) => {
      const m = new THREE.ShaderMaterial({
        uniforms: { uReg: stoff.userData.uReg, uMitte: u.uMitte, uRuck: u.uRuck, uSchwund: u.uSchwund, uZug: u.uZug, uFurche: u.uFurche, uTeil: u.uTeil,
          uNur: { value: opt.bereich ?? -1 }, uBlaehen: { value: opt.blaehen ?? 0 } },
        vertexShader: ZAEHL_V, fragmentShader: ZAEHL_F, clipping: true, clippingPlanes: [this.ebene], side: seite,
        colorWrite: false, depthWrite: false, depthTest: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc,
        stencilFail: tat, stencilZFail: tat, stencilZPass: tat,
      });
      const z = new THREE.Mesh(form, m);
      z.frustumCulled = false; z.visible = false;
      mesh.add(z);   // als Kind: übernimmt Lage und Größe (die Hirnkammern wachsen), und ist nur zu sehen, wenn der Körper es ist
      return z;
    };
    const hinten = zaehler(THREE.BackSide, THREE.IncrementWrapStencilOp), vorn = zaehler(THREE.FrontSide, THREE.DecrementWrapStencilOp);
    const zentren = Array.from({ length: MAX_REG }, (_, k) => new THREE.Vector3(...((opt.mitten && opt.mitten[k]) || [0, 0, 0])));
    const fl = new THREE.Mesh(this.form, new THREE.ShaderMaterial({
      uniforms: {
        uFarbe: { value: new THREE.Color(opt.farbe || '#d8b8a8') }, uKrank: { value: new THREE.Color(opt.krank || '#7b6f7a') },
        uSchaden: u.uSchaden, uGlut: u.uGlut, uTon: u.uTon, uTonAn: { value: 0 }, uZentrum: { value: zentren },
        uFest: { value: opt.bereich ?? (opt.nachLage ? -1 : 0) }, uAnzahl: { value: opt.nachLage ? Math.min(MAX_REG, (opt.mitten || []).length) : 1 },
        uGlutFarbe: u.uGlutFarbe, uPuls: u.uPuls, uRausch: u.uRausch, uTeil: u.uTeil,
        uU: { value: new THREE.Vector3(1, 0, 0) }, uV: { value: new THREE.Vector3(0, 1, 0) },
        uNormale: { value: new THREE.Vector3(0, 0, 1) }, uLichtHer: { value: this.lichtHer },
      },
      vertexShader: FLAECHE_V, fragmentShader: FLAECHE_F, side: THREE.DoubleSide,
      // Alle Flächen liegen in derselben Ebene, sind aber verschieden groß: ohne Staffelung flimmern sie gegeneinander
      // (Streifenmuster). Jede spätere Fläche rückt deshalb einen Hauch näher zur Kamera und liegt sicher obenauf.
      polygonOffset: true, polygonOffsetFactor: -0.25 * (i + 1), polygonOffsetUnits: -3 * (i + 1),
      stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc,
      stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp,
    }));
    fl.frustumCulled = false; fl.visible = false;
    this.B.wurzel.add(fl);
    const rang = 20 + (opt.rang ?? i) * 3;   // nach den Körpern (0), in fester Folge: zählen hinten, zählen vorn, Fläche
    hinten.renderOrder = rang; vorn.renderOrder = rang + 1; fl.renderOrder = rang + 2;
    this.gruppen.push({ mesh, hinten, vorn, fl, ...huelle(form), blaehen: opt.blaehen ?? 0, tonAn: opt.ton ? u.uTonAn : null });
    return this;
  }

  /** Schnittflächen an oder aus (aus: außerhalb des Schnitts kostet der Baustein nichts). */
  zeige(an) { this.an = !!an; this.bild(); }

  /** Vor jedem Bild: Flächen auf die Ebene legen, Sichtbarkeit an den Körper koppeln. */
  bild() {
    const e = this.ebene, n = this._n.copy(e.normal).normalize();
    this._u.set(Math.abs(n.y) > 0.9 ? 1 : 0, Math.abs(n.y) > 0.9 ? 0 : 1, 0).cross(n).normalize();
    this._v.crossVectors(n, this._u).normalize();
    this._q.setFromUnitVectors(this._z, n);
    this.B.kamera.updateMatrixWorld();   // sonst gilt hier noch der Blick des vorigen Bildes
    const blick = this._m3.getNormalMatrix(this.B.kamera.matrixWorldInverse);
    // Das Hauptlicht hängt an der Kamera und zielt auf die Mitte der Welt: seine Richtung im Blickraum hängt vom Abstand ab
    this.lichtHer.set(this.lichtOrt[0], this.lichtOrt[1], this.lichtOrt[2] + this.B.kamera.position.length()).normalize();
    for (const g of this.gruppen) {
      let da = this.an && g.mesh.visible, ab = 0, radius = 0;
      if (da) {
        // Trifft die Ebene den Körper überhaupt? Kugel um den Körper, dort wo er gerade liegt und so groß er gerade ist (die
        // Hirnkammern wachsen). Trifft sie nicht, entfallen Zählen und Fläche. Sonst reicht eine Fläche so groß wie der Schnittkreis:
        // eine bildschirmfüllende Fläche je Körper kostete auf schwacher Grafik spürbar Zeit.
        const m = g.mesh; m.updateMatrix();
        let vor = -Infinity, hinter = Infinity;   // wie weit der Kasten vor und hinter die Ebene reicht
        for (let k = 0; k < 8; k++) {
          const ecke = this._c.set(k & 1 ? g.kasten.max.x : g.kasten.min.x, k & 2 ? g.kasten.max.y : g.kasten.min.y, k & 4 ? g.kasten.max.z : g.kasten.min.z).applyMatrix4(m.matrix);
          const d = n.dot(ecke) + e.constant;
          if (d > vor) vor = d;
          if (d < hinter) hinter = d;
        }
        da = vor + g.blaehen > MIN_TIEFE && -hinter + g.blaehen > MIN_TIEFE;
        const mitte = this._c.copy(g.kugel.center).applyMatrix4(m.matrix);
        radius = (g.kugel.radius * Math.max(m.scale.x, m.scale.y, m.scale.z) + g.blaehen) * 1.15 + 0.03;   // Luft für Wachsen und Zittern
        ab = n.dot(mitte) + e.constant;
        da = da && Math.abs(ab) < radius;
        if (da) g.fl.position.copy(mitte).addScaledVector(n, -ab);   // die Mitte des Körpers, auf die Ebene gelotet
      }
      g.hinten.visible = g.vorn.visible = g.fl.visible = da;
      if (!da) continue;
      g.fl.scale.setScalar(Math.sqrt(radius * radius - ab * ab) / 4);   // die Grundform ist 8 breit
      g.fl.quaternion.copy(this._q);
      const u = g.fl.material.uniforms;
      u.uU.value.copy(this._u); u.uV.value.copy(this._v);
      u.uNormale.value.copy(n).applyMatrix3(blick);
      if (g.tonAn) u.uTonAn.value = g.tonAn.value;
    }
  }
}
