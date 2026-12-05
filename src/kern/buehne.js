// Die 3D-Bühne: Renderer, Kamera, freie Steuerung (drehen, zoomen, verschieben), Antippen, Kamerafahrten.
// Gezeichnet wird nur, wenn sich etwas ändert (schont den Akku am Handy).
import * as THREE from 'three';
import { t } from './sprache.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const weich = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export class Buehne {
  constructor(huelle, opt = {}) {
    this.huelle = huelle;
    this.radius = opt.radius || 1;
    this.radiusHoch = opt.radiusHoch || this.radius; // das Modell ist flacher als breit: im Querformat näher heran
    this.mitte = new THREE.Vector3(...(opt.mitte || [0, 0, 0]));
    this.tippbar = [];
    this.hoerer = { tipp: [], bild: [], bewegt: [] };
    this.laeuft = new Set(); // Namen laufender Animationen: solange nicht leer, wird jedes Bild gezeichnet
    this.fahrt = null;
    this.brauchtBild = true;
    this.zeit = 0;

    // stencil: die Schablone brauchen die Schnittflächen (kern/kappen.js)
    const r = (this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' }));
    r.setClearColor(0x000000, 0);
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.NeutralToneMapping;
    r.toneMappingExposure = opt.belichtung || 0.98;
    r.localClippingEnabled = true;
    this.pixel = Math.min(window.devicePixelRatio || 1, opt.maxPixel || 2);
    r.setPixelRatio(this.pixel);
    huelle.appendChild(r.domElement);
    r.domElement.style.touchAction = 'none';
    r.domElement.setAttribute('aria-label', t(opt.beschreibung || '3D-Modell. Mit dem Finger drehen, mit zwei Fingern zoomen und verschieben.'));
    r.domElement.setAttribute('role', 'img');

    this.szene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r);
    this.szene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();

    this.kamera = new THREE.PerspectiveCamera(opt.blickwinkel || 30, 1, this.radius * 0.02, this.radius * 60);
    this.szene.add(this.kamera);
    // Hauptlicht hängt an der Kamera: die Glanzlichter wandern beim Drehen mit, das Modell bleibt immer plastisch
    // opt.licht = 'plastisch': das Hauptlicht kommt mehr von der Seite, die Aufhellung ist schwächer. Windungen, Relief und
    // Gefäße bekommen so eine Licht- und eine Schattenseite (Gewebe-Runde 03.12.2026). Ohne die Angabe bleibt das weiche Licht.
    const plastisch = opt.licht === 'plastisch';
    const haupt = new THREE.DirectionalLight(0xfff1e6, plastisch ? 2.25 : 2.0);
    this.lichtOrt = plastisch ? [-2.1, 2.0, 0.45] : [-1.5, 1.7, 0.9];   // Platz des Hauptlichts an der Kamera, auch für Gewebe und Schnittflächen
    haupt.position.set(...this.lichtOrt);
    this.kamera.add(haupt);
    const fuell = new THREE.DirectionalLight(0xd9e6ff, plastisch ? 0.34 : 0.5);
    fuell.position.set(1.6, -0.4, 0.5);
    this.kamera.add(fuell);
    const kante = new THREE.DirectionalLight(0xffffff, plastisch ? 0.95 : 0.7); // Streiflicht von hinten oben: löst das Modell vom Grund
    kante.position.set(0.4, 1.2, -1.6);
    this.kamera.add(kante);
    this.szene.add(new THREE.HemisphereLight(0xffffff, 0x7d6f69, plastisch ? 0.16 : 0.22));

    this.wurzel = new THREE.Group();
    this.szene.add(this.wurzel);

    const c = (this.steuerung = new OrbitControls(this.kamera, r.domElement));
    c.enableDamping = true;
    c.dampingFactor = 0.09;
    c.rotateSpeed = 0.85;
    c.zoomSpeed = 0.9;
    c.panSpeed = 0.8;
    c.screenSpacePanning = true;
    c.minDistance = this.radius * (opt.nah || 0.25);
    c.maxDistance = this.radius * (opt.fern || 9);
    c.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
    c.target.copy(this.mitte);
    c.addEventListener('change', () => { this.brauchtBild = true; });
    c.addEventListener('start', () => {
      this.fahrt = null;
      if (c.autoRotate) { c.autoRotate = false; this.laeuft.delete('drehen'); }
      this.hoerer.bewegt.forEach((f) => f());
    });

    this._antippen();
    this.groesse();
    this.ansicht(opt.start || [1, 0.18, 0.55], 0);
    new ResizeObserver(() => this.groesse()).observe(huelle);
    this._uhr = performance.now();
    // Ein Bild nach dem anderen: Das nächste wird erst gezeichnet, wenn die Grafikkarte das vorige fertig hat (Sync-Marke).
    // Ohne das stauen sich an schwachen Rechnern die Bilder, bis Windows die Grafik zurücksetzt und die Bühne leer bleibt
    // (D3D11 „device hung“, gemessen 03.12.2026, Falle 31). Nebenbei fällt die echte Zeichenzeit ab: gpuMs.
    const gl = r.getContext();
    const mitMarke = typeof gl.fenceSync === 'function';
    this.gpuMs = 0;
    let marke = null, markeAb = 0;
    const schleife = (jetzt) => {
      this._raf = requestAnimationFrame(schleife);
      if (marke) {
        if (gl.clientWaitSync(marke, 0, 0) === gl.TIMEOUT_EXPIRED && jetzt - markeAb < 5000) return;   // voriges Bild noch in Arbeit
        gl.deleteSync(marke); marke = null;
        this.gpuMs = Math.max(0, jetzt - markeAb);
      }
      const dt = Math.min(0.1, (jetzt - this._uhr) / 1000);
      this._uhr = jetzt;
      this.zeit += dt;
      this._fahren(dt);
      const bewegt = c.update();
      if (bewegt || this.brauchtBild || this.laeuft.size) {
        this.hoerer.bild.forEach((f) => f(dt, this.zeit));
        r.render(this.szene, this.kamera);
        this.brauchtBild = false;
        if (mitMarke && !gl.isContextLost()) { marke = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); markeAb = performance.now(); }
        this._tempo(Math.min(0.1, Math.max(dt, this.gpuMs / 1000)));
      } else this._lauf = 0;
    };
    this._raf = requestAnimationFrame(schleife);
  }

  /** Ruckelt es (unter rund 33 Bildern je Sekunde über 40 Bilder am Stück), wird die Auflösung eine Stufe gesenkt.
   *  Wichtiger als Schärfe ist, dass sich das Modell am Handy flüssig drehen lässt. */
  _tempo(dt) {
    if (this.zeit < 4 || dt > 0.15) { this._lauf = 0; return; } // Start und einzelne Hänger (Shader wird übersetzt) zählen nicht
    this._lauf = (this._lauf || 0) + 1;
    this._summe = this._lauf === 1 ? dt : this._summe + dt;
    if (this._lauf < 40) return;
    const mittel = this._summe / this._lauf;
    this._lauf = 0;
    this._langsam = mittel > 0.03 ? (this._langsam || 0) + 1 : 0;
    if (this._langsam >= 2 && this.pixel > 1) {
      this._langsam = 0;
      this.pixel = Math.max(1, this.pixel - 0.5);
      this.renderer.setPixelRatio(this.pixel);
      this.groesse();
      this.hoerer.pixel && this.hoerer.pixel.forEach((f) => f(this.pixel));
    }
  }

  bei(art, f) { (this.hoerer[art] = this.hoerer[art] || []).push(f); return this; }
  bild() { this.brauchtBild = true; }

  /** Sanftes Drehen als Einladung, bis jemand das Modell anfasst. */
  dreheSanft(an) {
    this.steuerung.autoRotate = an;
    this.steuerung.autoRotateSpeed = 0.9;
    if (an) this.laeuft.add('drehen'); else this.laeuft.delete('drehen');
    this.bild();
  }

  groesse() {
    const b = this.huelle.clientWidth, h = this.huelle.clientHeight;
    if (!b || !h) return;
    this.renderer.setSize(b, h, false);
    this.renderer.domElement.style.width = b + 'px';
    this.renderer.domElement.style.height = h + 'px';
    // Wird die Bühne schmaler oder flacher, rückt die Kamera so nach, dass das Modell gleich gut ins Bild passt
    const alt = this._passung;
    this.kamera.aspect = b / h;
    this.kamera.updateProjectionMatrix();
    this._passung = this.abstandFuer(this.radius, this.radiusHoch);
    if (alt && this.steuerung && !this.fahrt) {
      const v = this.kamera.position.clone().sub(this.steuerung.target);
      this.kamera.position.copy(v.multiplyScalar(this._passung / alt).add(this.steuerung.target));
    } else if (alt && this.fahrt) this.fahrt.zuAbst *= this._passung / alt;
    (this.hoerer.groesse || []).forEach((f) => f(b, h));
    this.bild();
  }

  /** Abstand, bei dem eine Kugel mit Radius r ganz ins Bild passt (Hoch- wie Querformat). */
  abstandFuer(r, rHoch) {
    const v = THREE.MathUtils.degToRad(this.kamera.fov) / 2;
    const h = Math.atan(Math.tan(v) * this.kamera.aspect);
    // Handy-Bühne (kern/handy.js): ganze Kugel auch in der Höhe, sonst stößt das Modell quer oben an und liegt unter den Knöpfen
    const handy = this.huelle.closest && this.huelle.closest('.handy');
    return Math.max(r / Math.sin(h), (handy ? Math.max(r, rHoch || r) : (rHoch || r)) / Math.sin(v)) * 1.06;
  }

  /** Kamerafahrt: Blickrichtung (vom Ziel zur Kamera), Ziel und Radius des Ausschnitts. */
  ansicht(richtung, dauer = 0.9, ziel = null, radius = null) {
    const z = ziel ? new THREE.Vector3(...ziel) : this.mitte.clone();
    const d = this.abstandFuer(radius || this.radius, radius || this.radiusHoch);
    const pos = new THREE.Vector3(...richtung).normalize().multiplyScalar(d).add(z);
    if (!dauer) {
      this.fahrt = null; this.laeuft.delete('fahrt');   // ein Sprung beendet eine laufende Fahrt, sonst fährt sie danach weiter an ihr altes Ziel
      this.kamera.position.copy(pos);
      this.steuerung.target.copy(z);
      this.steuerung.update();
      this.bild();
      return;
    }
    // Auf einem Bogen um das Ziel fahren, nicht auf der Geraden durch das Modell hindurch
    const vonZiel = this.steuerung.target.clone();
    const vonRicht = this.kamera.position.clone().sub(vonZiel);
    const vonAbst = vonRicht.length();
    this.fahrt = { t: 0, dauer, vonZiel, zuZiel: z, vonRicht: vonRicht.normalize(), zuRicht: pos.clone().sub(z).normalize(), vonAbst, zuAbst: d };
    this.laeuft.add('fahrt');
  }

  _fahren(dt) {
    const f = this.fahrt;
    if (!f) { this.laeuft.delete('fahrt'); return; }
    f.t = Math.min(1, f.t + dt / f.dauer);
    const k = weich(f.t);
    const ziel = f.vonZiel.clone().lerp(f.zuZiel, k);
    const q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion().setFromUnitVectors(f.vonRicht, f.zuRicht);
    const richt = f.vonRicht.clone().applyQuaternion(q0.slerp(q1, k));
    const abst = f.vonAbst + (f.zuAbst - f.vonAbst) * k;
    this.kamera.position.copy(richt.multiplyScalar(abst).add(ziel));
    this.steuerung.target.copy(ziel);
    if (f.t >= 1) { this.fahrt = null; this.laeuft.delete('fahrt'); }
    this.bild();
  }

  zoom(faktor) {
    const c = this.steuerung;
    const v = this.kamera.position.clone().sub(c.target);
    const neu = THREE.MathUtils.clamp(v.length() * faktor, c.minDistance, c.maxDistance);
    this.kamera.position.copy(v.setLength(neu).add(c.target));
    this.bild();
  }

  _antippen() {
    const el = this.renderer.domElement;
    let start = null;
    el.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    el.addEventListener('pointerup', (e) => {
      if (!start) return;
      const weit = Math.hypot(e.clientX - start.x, e.clientY - start.y);
      const lang = performance.now() - start.t;
      start = null;
      if (weit > 7 || lang > 600) return;
      const treffer = this.treffer(e.clientX, e.clientY);
      this.hoerer.tipp.forEach((f) => f(treffer));
    });
  }

  /** Was liegt unter dem Finger? Liefert {mesh, region, punkt} oder null. */
  treffer(x, y) {
    const k = this.renderer.domElement.getBoundingClientRect();
    const maus = new THREE.Vector2(((x - k.left) / k.width) * 2 - 1, -((y - k.top) / k.height) * 2 + 1);
    const strahl = new THREE.Raycaster();
    strahl.setFromCamera(maus, this.kamera);
    const liste = this.tippbar.filter((m) => m.visible && (!m.userData.tippAus));
    const treffer = strahl.intersectObjects(liste, false);
    for (const t of treffer) {
      const m = t.object;
      const ebenen = m.material.clippingPlanes || [];
      if (ebenen.some((p) => p.distanceToPoint(t.point) < 0)) continue; // weggeschnittene Seite
      const reg = m.geometry.attributes.aReg ? m.geometry.attributes.aReg.getX(t.face.a) : 0;
      if (m.material.userData.u && m.material.userData.u.uWeg.value[reg] > 0.5) continue; // ausgeblendeter Bereich
      return { mesh: m, region: reg, punkt: t.point.clone() };
    }
    return null;
  }

  /** Bildschirmlage eines Raumpunkts (für Etiketten), relativ zur Bühne. */
  aufSchirm(v) {
    const p = (v.isVector3 ? v.clone() : new THREE.Vector3(...v)).project(this.kamera);
    return { x: (p.x * 0.5 + 0.5) * this.huelle.clientWidth, y: (-p.y * 0.5 + 0.5) * this.huelle.clientHeight, vorn: p.z < 1 };
  }
}
