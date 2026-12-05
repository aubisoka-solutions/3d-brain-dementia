// Liest ein Modell-Paket (blender/gemeinsam.py, Klasse Paket) und baut daraus three.js-Geometrien.
// Das Paket steckt als Base64 in einer .js-Datei, weil der Vibelearner-Rahmen fetch() sperrt (connect-src 'none').
import * as THREE from 'three';

export function ladePaket(schluessel) {
  const p = window.VL3D_MODELLE && window.VL3D_MODELLE[schluessel];
  if (!p) throw new Error('Modell „' + schluessel + '“ fehlt');
  const roh = atob(p.daten);
  const n = roh.length;
  const bytes = new Uint8Array(n);
  for (let i = 0; i < n; i++) bytes[i] = roh.charCodeAt(i);
  p.daten = null; // Speicher freigeben, die Geometrien halten ab jetzt alles
  const teile = {};
  for (const t of p.kopf.teile) {
    const stueck = (feld) => bytes.buffer.slice(t[feld][0], t[feld][0] + t[feld][1]);
    const q = new Uint16Array(stueck('pos'));
    const pos = new Float32Array(t.punkte * 3);
    for (let i = 0; i < t.punkte; i++) {
      for (let k = 0; k < 3; k++) pos[i * 3 + k] = t.min[k] + (q[i * 3 + k] / 65535) * t.groesse[k];
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aAo', new THREE.BufferAttribute(new Uint8Array(stueck('ao')), 1, true));
    // Zweiter Wert je Punkt: beim Gewebe die weite Schattierung, bei Gefäßen die Dicke. Fehlt er (altes Paket), gilt überall 1.
    g.setAttribute('aTief', new THREE.BufferAttribute(t.zwei ? new Uint8Array(stueck('zwei')) : new Uint8Array(t.punkte).fill(255), 1, true));
    // Dritter Wert je Punkt: die Wölbung (0,5 = eben). Fehlt er, gilt überall „eben“.
    g.setAttribute('aKuppe', new THREE.BufferAttribute(t.drei ? new Uint8Array(stueck('drei')) : new Uint8Array(t.punkte).fill(128), 1, true));
    // Vierter Wert je Punkt (nur Rinde): Richtung und Stärke des Zugs beim Schwund. Fehlt er, zieht der Betrachter entlang der Normale.
    if (t.vier) g.setAttribute('aZug', new THREE.BufferAttribute(new Int8Array(stueck('vier')), 3, true));
    // Bemalung je Punkt (Farbe als sRGB und Deckung): Rötung der Haut, Nägel, Knorpel, Gallenblase. Fehlt sie, bleibt uMalAn im Material 0.
    if (t.farbe) g.setAttribute('aFarbe', new THREE.BufferAttribute(new Uint8Array(stueck('farbe')), 4, true));
    const reg = t.reg ? new Uint8Array(stueck('reg')) : new Uint8Array(t.punkte);
    g.setAttribute('aReg', new THREE.BufferAttribute(reg, 1, false));
    g.setIndex(new THREE.BufferAttribute(t.index32 ? new Uint32Array(stueck('idx')) : new Uint16Array(stueck('idx')), 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    g.computeBoundingBox();
    const mitten = [];
    if (t.regionen) {
      const summe = t.regionen.map(() => [0, 0, 0, 0]);
      for (let i = 0; i < t.punkte; i++) { const s = summe[reg[i]]; if (s) { s[0] += pos[i * 3]; s[1] += pos[i * 3 + 1]; s[2] += pos[i * 3 + 2]; s[3]++; } }
      for (const s of summe) mitten.push(s[3] ? [s[0] / s[3], s[1] / s[3], s[2] / s[3]] : [0, 0, 0]);
    }
    teile[t.name] = { geometrie: g, regionen: t.regionen || null, mitten, info: t };
  }
  return { kopf: p.kopf, teile };
}

/** Zufällige Punkte auf der Oberfläche (für die Eiweiß-Punkte). Nur gut sichtbare Flächen (Schattierung über `minAo`). */
export function streuePunkte(geometrie, anzahl, minAo, saat) {
  let s = saat || 12345;
  const zufall = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pos = geometrie.attributes.position, nor = geometrie.attributes.normal, ao = geometrie.attributes.aAo, reg = geometrie.attributes.aReg;
  const zug = geometrie.attributes.aZug || null;   // Schrumpf-Richtung der Fläche: die Punkte wandern beim Schwund mit ihr
  const idx = geometrie.index.array;
  const kandidaten = [];
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  let gesamt = 0;
  for (let f = 0; f < idx.length; f += 3) {
    const i = idx[f], j = idx[f + 1], k = idx[f + 2];
    if ((ao.getX(i) + ao.getX(j) + ao.getX(k)) / 3 < minAo) continue;
    a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, j); c.fromBufferAttribute(pos, k);
    const flaeche = b.clone().sub(a).cross(c.clone().sub(a)).length() / 2;
    gesamt += flaeche;
    kandidaten.push(f, gesamt);
  }
  const p = new Float32Array(anzahl * 3), nn = new Float32Array(anzahl * 3), rr = new Float32Array(anzahl), zz = new Float32Array(anzahl);
  const zg = zug ? new Float32Array(anzahl * 3) : null;
  for (let m = 0; m < anzahl; m++) {
    const ziel = zufall() * gesamt;
    let lo = 0, hi = kandidaten.length / 2 - 1;
    while (lo < hi) { const mi = (lo + hi) >> 1; if (kandidaten[mi * 2 + 1] < ziel) lo = mi + 1; else hi = mi; }
    const f = kandidaten[lo * 2];
    const i = idx[f], j = idx[f + 1], k = idx[f + 2];
    let u = zufall(), v = zufall();
    if (u + v > 1) { u = 1 - u; v = 1 - v; }
    const w = 1 - u - v;
    for (let d = 0; d < 3; d++) {
      p[m * 3 + d] = pos.array[i * 3 + d] * w + pos.array[j * 3 + d] * u + pos.array[k * 3 + d] * v;
      nn[m * 3 + d] = nor.array[i * 3 + d] * w + nor.array[j * 3 + d] * u + nor.array[k * 3 + d] * v;
      if (zg) zg[m * 3 + d] = zug.getComponent(i, d) * w + zug.getComponent(j, d) * u + zug.getComponent(k, d) * v;
    }
    rr[m] = reg.getX(i);
    zz[m] = zufall();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nn, 3));
  g.setAttribute('aReg', new THREE.BufferAttribute(rr, 1));
  g.setAttribute('aZufall', new THREE.BufferAttribute(zz, 1));
  if (zg) g.setAttribute('aZug', new THREE.BufferAttribute(zg, 3));
  return g;
}
