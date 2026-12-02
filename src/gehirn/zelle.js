// Blick in die Zelle: ein Symbolbild aus drei Nervenzellen, im Browser erzeugt (keine Modelldatei).
// Es zeigt, WO die beiden Eiweiße liegen und was folgt, so wie es die Kurstexte sagen (Alzheimer-Eintrag, DAlzG Infoblatt 2):
// Amyloid als Plaques ZWISCHEN den Nervenzellen, Tau als Fadenknäuel IN den Zellen, die Verbindungen reißen, die Zellen sterben.
// Bewusst ohne Maßstab und ohne eigene Zahlen: Wie weit das Bild ist, folgt den Spuren des Zeitraffers (app.js, zellWerte).
import * as THREE from 'three';

const FARBE = { zelle: '#e59f8b', kern: '#a9606c', tau: '#43203a', amyloid: '#d9a02e', tot: '#8d858c', knopf: '#f6d9c8' };
const glatt = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Die drei Zellen sind gestaffelt, damit man im selben Bild frühere und spätere Stände nebeneinander sieht.
// Je Zelle: von wann bis wann sich Tau verknäult, die Verbindung reißt, die Zelle abstirbt (Anteil am Verlauf, 0 bis 1).
// Das ist Bildsprache, keine Messung: Die Reihenfolge stammt aus dem Kurstext, die Abstände sind frei gewählt.
const STUFEN = [
  { tau: [0.05, 0.5], riss: [0.42, 0.62], tod: [0.55, 0.76] },
  { tau: [0.3, 0.7], riss: [0.6, 0.8], tod: [0.72, 0.9] },
  { tau: [0.5, 0.88], riss: [0.78, 0.94], tod: [0.86, 1] },
];

/** Zufall mit festem Startwert: Das Bild sieht bei jedem Start gleich aus. */
function zufall(saat) {
  let s = saat >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const streu = (z, w) => (z() - 0.5) * 2 * w;

/** Röhre entlang einer Kurve, die zum Ende hin dünner wird (TubeGeometry kennt nur einen festen Radius). */
function fortsatz(punkte, radius, spitze, teile = 26) {
  const kurve = new THREE.CatmullRomCurve3(punkte);
  const g = new THREE.TubeGeometry(kurve, teile, radius, 7, false);
  const pos = g.attributes.position, p = new THREE.Vector3();
  for (let i = 0; i <= teile; i++) {
    const mitte = kurve.getPointAt(i / teile);
    const f = 1 - (1 - spitze) * Math.pow(i / teile, 0.8);
    for (let j = 0; j <= 7; j++) {
      const k = i * 8 + j;
      p.fromBufferAttribute(pos, k).sub(mitte).multiplyScalar(f).add(mitte);
      pos.setXYZ(k, p.x, p.y, p.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

/** Kugel mit sanften Beulen: Zellkörper und Plaque-Klumpen sind nie glatt. */
function beule(geometrie, z, kraft) {
  const pos = geometrie.attributes.position, p = new THREE.Vector3();
  const wellen = Array.from({ length: 5 }, () => [new THREE.Vector3(streu(z, 1), streu(z, 1), streu(z, 1)).normalize(), 2 + z() * 4, z() * 6.28]);
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const n = p.clone().normalize();
    let d = 0;
    for (const [achse, f, phase] of wellen) d += Math.sin(n.dot(achse) * f + phase);
    p.multiplyScalar(1 + (d / wellen.length) * kraft);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  geometrie.computeVertexNormals();
  return geometrie;
}

/** Eine Nervenzelle: Zellkörper (durchscheinend, damit man das Tau im Innern sieht), Zellkern, Fortsätze, ein langer Fortsatz zur Nachbarzelle. */
function nervenzelle(saat, ort, ziel) {
  const z = zufall(saat), gruppe = new THREE.Group();
  gruppe.position.copy(ort);
  const haut = new THREE.MeshPhysicalMaterial({ color: FARBE.zelle, roughness: 0.5, clearcoat: 0.45, clearcoatRoughness: 0.4, transparent: true, opacity: 0.58, depthWrite: false, envMapIntensity: 0.4 });
  const arm = new THREE.MeshPhysicalMaterial({ color: FARBE.zelle, roughness: 0.58, clearcoat: 0.25, clearcoatRoughness: 0.5, envMapIntensity: 0.35, transparent: true, opacity: 1 });
  const kern = new THREE.Mesh(beule(new THREE.IcosahedronGeometry(0.066, 3), z, 0.06), new THREE.MeshPhysicalMaterial({ color: FARBE.kern, roughness: 0.6, transparent: true, opacity: 0.92, envMapIntensity: 0.3 }));
  kern.position.set(streu(z, 0.02), streu(z, 0.02), streu(z, 0.02));
  kern.renderOrder = 1;
  const koerper = new THREE.Mesh(beule(new THREE.IcosahedronGeometry(0.19, 5), z, 0.09), haut);
  koerper.renderOrder = 3;
  gruppe.add(kern, koerper);

  // Tau: ein verschlungener Faden im Zellkörper, der mit dem Verlauf wächst (Zeichenbereich der Röhre)
  const windung = [];
  const a = 2 + Math.floor(z() * 2), b = 3, phase = z() * 6.28;
  for (let i = 0; i <= 150; i++) {
    const t = (i / 150) * Math.PI * 2 * 2.3;
    const r = 0.104 + 0.024 * Math.sin(t * 2.7 + phase);
    windung.push(new THREE.Vector3(Math.sin(a * t + phase) * Math.cos(t * 0.9), Math.sin(b * t) * 0.85, Math.cos(a * t + phase) * Math.cos(t * 0.6 + 1)).multiplyScalar(r));
  }
  const tauG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(windung), 420, 0.0105, 6, false);
  const tau = new THREE.Mesh(tauG, new THREE.MeshPhysicalMaterial({ color: FARBE.tau, roughness: 0.55, clearcoat: 0.25, envMapIntensity: 0.3 }));
  tau.renderOrder = 2;
  tau.userData.voll = tauG.index.count;
  tauG.setDrawRange(0, 0);
  gruppe.add(tau);

  // Kurze Fortsätze in alle Richtungen, jeder mit einem Seitenast
  const arme = new THREE.Group();
  const anzahl = 6, zumZiel = ziel ? ziel.clone().sub(ort).normalize() : null;
  for (let i = 0; i < anzahl; i++) {
    const richt = new THREE.Vector3(Math.cos((i / anzahl) * 6.28 + z()), Math.sin((i / anzahl) * 6.28 + z() * 2) * 0.9, streu(z, 0.55)).normalize();
    if (zumZiel && richt.dot(zumZiel) > 0.7) richt.negate();   // dort verläuft der lange Fortsatz
    const lang = 0.22 + z() * 0.16;
    const quer = new THREE.Vector3(streu(z, 1), streu(z, 1), streu(z, 1)).cross(richt).normalize();
    const p1 = richt.clone().multiplyScalar(0.14), p2 = richt.clone().multiplyScalar(0.14 + lang * 0.45).addScaledVector(quer, 0.04 + z() * 0.035);
    const p3 = richt.clone().multiplyScalar(0.14 + lang).addScaledVector(quer, -0.03 + streu(z, 0.04));
    arme.add(new THREE.Mesh(fortsatz([p1, p2, p3], 0.036, 0.22), arm));
    const ast = p2.clone().addScaledVector(quer, 0.11 + z() * 0.07).addScaledVector(richt, 0.09);
    arme.add(new THREE.Mesh(fortsatz([p2.clone(), p2.clone().lerp(ast, 0.5).addScaledVector(richt, 0.03), ast], 0.019, 0.28, 14), arm));
  }
  gruppe.add(arme);

  // Der lange Fortsatz zur Nachbarzelle mit dem Endknöpfchen: die Verbindung. Reißt sie, zieht er sich zurück.
  let draht = null, knopf = null;
  if (ziel) {
    const weg = ziel.clone().sub(ort), lang = weg.length(), richt = weg.clone().normalize();
    const quer = new THREE.Vector3(0.3, 1, 0.2).cross(richt).normalize();
    const ende = richt.clone().multiplyScalar(lang - 0.23);
    const pk = [richt.clone().multiplyScalar(0.15), richt.clone().multiplyScalar(lang * 0.33).addScaledVector(quer, 0.06), richt.clone().multiplyScalar(lang * 0.66).addScaledVector(quer, -0.045), ende];
    const g = fortsatz(pk, 0.024, 0.7, 60);
    draht = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: FARBE.zelle, roughness: 0.58, clearcoat: 0.25, envMapIntensity: 0.35 }));
    draht.userData.voll = g.index.count;
    knopf = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), new THREE.MeshPhysicalMaterial({ color: FARBE.knopf, roughness: 0.45, clearcoat: 0.4, envMapIntensity: 0.4 }));
    knopf.position.copy(ende);
    gruppe.add(draht, knopf);
  }
  return { gruppe, haut, arm, kern, tau, draht, knopf, arme };
}

/** Ein Plaque: ein unregelmäßiger Klumpen aus mehreren Kugeln. */
function plaque(saat) {
  const z = zufall(saat), g = new THREE.Group();
  const stoff = new THREE.MeshPhysicalMaterial({ color: FARBE.amyloid, roughness: 0.82, clearcoat: 0.06, envMapIntensity: 0.35 });
  const teile = 7 + Math.floor(z() * 4);
  for (let i = 0; i < teile; i++) {
    const m = new THREE.Mesh(beule(new THREE.IcosahedronGeometry(0.03 + z() * 0.028, 2), z, 0.2), stoff);
    m.position.set(streu(z, 0.055), streu(z, 0.05), streu(z, 0.055));
    g.add(m);
  }
  g.scale.setScalar(0.0001);
  g.visible = false;
  return g;
}

/**
 * Baut die Szene. Rückgabe: { gruppe, setze({ amyloid, verlauf }), anker, stand }.
 * amyloid (0 bis 1): Menge der Plaques zwischen den Zellen · verlauf (0 bis 1): wie weit Tau, Verbindungsverlust und Zelltod sind.
 */
export function baueZelle() {
  const gruppe = new THREE.Group();
  gruppe.name = 'zelle';
  // Dreieck statt Reihe: füllt die fast quadratische Bühne am Handy und die breite am Rechner
  const orte = [new THREE.Vector3(-0.5, 0.2, 0.02), new THREE.Vector3(0.06, -0.28, 0.14), new THREE.Vector3(0.52, 0.26, -0.1)];
  const zellen = [nervenzelle(7, orte[0], orte[1]), nervenzelle(23, orte[1], orte[2]), nervenzelle(41, orte[2], new THREE.Vector3(2.9, -0.5, 0.1))];   // die dritte verbindet sich mit einer Zelle außerhalb des Bildes
  zellen.forEach((z) => gruppe.add(z.gruppe));
  // Plaques liegen zwischen den Zellen, nie auf einer Verbindung (die soll man reißen sehen). Der erste trägt die Beschriftung.
  const plaqueOrte = [[0.62, -0.36, 0.08], [-0.56, -0.3, 0], [0.02, 0.36, 0.04], [0.3, 0.02, -0.24], [-0.86, 0.0, -0.1], [-0.2, -0.56, 0.1], [0.9, 0.02, 0.12], [-0.12, 0.08, -0.34]];
  const plaques = plaqueOrte.map((o, i) => {
    const p = plaque(100 + i * 13);
    p.position.set(...o); p.rotation.set(i, i * 2.1, i * 0.7);
    p.userData.ab = (i / plaqueOrte.length) * 0.82;
    gruppe.add(p);
    return p;
  });
  const grau = new THREE.Color(FARBE.tot), rosa = new THREE.Color(FARBE.zelle);
  // Ankerpunkte für die Beschriftung: genau auf der gemeinten Stelle (linke Zelle, sie ist als erste betroffen).
  // Das Schild steht daneben, ein Ring markiert die Stelle (kern/zeiger.js).
  const anker = {
    plaque: plaques[0].position.clone(),
    tau: orte[0].clone(),
    verbindung: orte[0].clone().lerp(orte[1], 0.66),
  };
  const stand = { plaque: false, tau: false, verbindung: false };

  function setze({ amyloid = 0, verlauf = 0 }) {
    plaques.forEach((p) => {
      const s = glatt(p.userData.ab, p.userData.ab + 0.18, amyloid);
      p.visible = s > 0.002;
      p.scale.setScalar(Math.max(0.0001, s) * (0.8 + 0.5 * amyloid));
    });
    zellen.forEach((z, i) => {
      const st = STUFEN[i];
      const t = glatt(st.tau[0], st.tau[1], verlauf), riss = glatt(st.riss[0], st.riss[1], verlauf), ende = glatt(st.tod[0], st.tod[1], verlauf);
      z.tau.geometry.setDrawRange(0, Math.floor((z.tau.userData.voll / 6) * t) * 6);
      if (z.draht) {
        z.draht.geometry.setDrawRange(0, Math.floor((z.draht.userData.voll / 42) * (1 - 0.6 * riss)) * 42);
        z.knopf.visible = riss < 0.06;                             // sobald die Verbindung reißt, fehlt das Endknöpfchen
        z.draht.material.color.copy(rosa).lerp(grau, ende * 0.9);
      }
      z.gruppe.scale.set(1 - 0.18 * ende, 1 - 0.26 * ende, 1 - 0.18 * ende);   // die sterbende Zelle fällt in sich zusammen
      z.haut.color.copy(rosa).lerp(grau, ende * 0.92);
      z.arm.color.copy(rosa).lerp(grau, ende * 0.92);
      z.arm.opacity = 1 - 0.5 * ende;
      z.arme.scale.setScalar(1 - 0.3 * ende);
      z.kern.material.opacity = 0.92 - 0.62 * ende;
      if (i === 0) { stand.tau = t > 0.12; stand.verbindung = riss > 0.3; }
    });
    stand.plaque = plaques[0].visible && plaques[0].scale.x > 0.45;
    return stand;
  }
  setze({});
  // Zellkörper und Plaques sollen unter keinem Schild verschwinden
  const meide = [...orte.map((o) => ({ punkt: o, radius: 0.2 })), ...plaques.map((p) => ({ punkt: p.position, radius: 0.1 }))];
  return { gruppe, setze, anker, stand, meide };
}
