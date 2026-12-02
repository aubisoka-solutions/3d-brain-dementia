// Lichtkranz: ein weicher Lichthof um eine betroffene Stelle, dazu ein Ring, der langsam nach außen läuft und verblasst.
// Er liegt über dem Modell (keine Tiefenprüfung), damit man die Stelle auch hinter Knochen und Glas-Haut sofort findet.
// Die Mitte des Hofs bleibt fast klar, das Organ selbst wird nicht überfärbt.
import * as THREE from 'three';

const TEX = {};
/** Runde Verlaufstextur aus dem Browser (keine Datei). stufen: [[Ort 0..1, Deckkraft 0..1], …] */
function textur(name, stufen) {
  if (TEX[name]) return TEX[name];
  const n = 256, c = document.createElement('canvas');
  c.width = c.height = n;
  const g = c.getContext('2d'), v = g.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
  for (const [ort, deck] of stufen) v.addColorStop(ort, `rgba(255,255,255,${deck})`);
  g.fillStyle = v;
  g.fillRect(0, 0, n, n);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return (TEX[name] = t);
}
const HOF = [[0, 0.03], [0.34, 0.06], [0.54, 0.52], [0.66, 0.3], [0.82, 0.1], [1, 0]];
const RING = [[0, 0], [0.8, 0], [0.9, 0.7], [0.95, 0.25], [1, 0]];

export class Kranz {
  constructor(eltern, anzahl = 16) {
    this.plaetze = [];
    this.aktiv = 0;
    for (let i = 0; i < anzahl; i++) {
      const stoff = (tex) => new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      const hof = new THREE.Sprite(stoff(textur('hof', HOF))), ring = new THREE.Sprite(stoff(textur('ring', RING)));
      hof.visible = ring.visible = false;
      hof.renderOrder = 8; ring.renderOrder = 9;
      eltern.add(hof, ring);
      this.plaetze.push({ hof, ring, r: 0.1, kraft: 1, versatz: (i * 0.37) % 1 });
    }
  }

  /** stellen: [{ mitte: [x, y, z], radius, kraft }] · farbe: Farbe des Lichts */
  setze(stellen, farbe) {
    this.aktiv = Math.min(stellen.length, this.plaetze.length);
    this.plaetze.forEach((p, i) => {
      const s = stellen[i];
      p.hof.visible = p.ring.visible = !!s;
      if (!s) return;
      p.r = s.radius; p.kraft = s.kraft ?? 1;
      p.hof.position.set(s.mitte[0], s.mitte[1], s.mitte[2]);
      p.ring.position.copy(p.hof.position);
      p.hof.material.color.set(farbe); p.ring.material.color.set(farbe);
    });
  }

  /** Je Bild: Der Hof atmet leicht, der Ring läuft alle 2,6 Sekunden nach außen. */
  bild(t) {
    for (let i = 0; i < this.aktiv; i++) {
      const p = this.plaetze[i];
      const atem = 0.5 + 0.5 * Math.sin(t * 2.2 + p.versatz * 6.28);
      const d = p.r * 4;   // Der helle Rand des Hofs sitzt bei 54 % seines Halbmessers: so liegt er knapp außerhalb der Stelle
      p.hof.scale.setScalar(d * (1 + 0.04 * atem));
      p.hof.material.opacity = (0.7 + 0.2 * atem) * p.kraft;
      const k = (t / 2.6 + p.versatz) % 1;
      p.ring.scale.setScalar(d * (0.5 + 0.55 * k));
      p.ring.material.opacity = Math.pow(1 - k, 1.5) * 0.55 * p.kraft;
    }
  }
}
