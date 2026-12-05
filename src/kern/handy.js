// Handy-Bühne: Am kleinen Bildschirm gehört die Bühne dem Modell. Es schweben nur zwei Knöpfe:
// links oben das Menü (Kopfknöpfe, Ansichten, Werkzeuge ein- und ausblenden), rechts oben Vollbild.
// Die Beschreibung (Blatt) bleibt: hochkant unten, quer rechts.
import { el, icon, fuelle } from './ui.js';
import { t } from './sprache.js';

// Gleiche Grenze wie in stil.css (#app.handy): schmal ODER flach (Handy quer)
export const HANDY = window.matchMedia('(max-width:760px),(max-height:520px)');

export function handyBuehne({ wurzel, kopf, buehne }) {
  const imRahmen = window.parent !== window;
  const doc = document, html = doc.documentElement;
  const fsElement = () => doc.fullscreenElement || doc.webkitFullscreenElement || null;
  const fsKann = !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
  let rahmenKann = false, rahmenVoll = false;   // Ersatz ohne Vollbild-Schnittstelle (iPhone): die Seite drumherum vergrößert den Rahmen

  const kMenue = el('button.kn.rund.schwebe.schwebe-menue', { type: 'button', 'aria-expanded': 'false', onclick: () => setzeMenue(!offen()) });
  const kVoll = el('button.kn.rund.schwebe.schwebe-voll', { type: 'button', hidden: true, onclick: vollbild });
  buehne.append(kMenue, kVoll);
  const heim = kopf.parentNode, nach = kopf.nextSibling;

  const offen = () => wurzel.classList.contains('menue-offen');
  function setzeMenue(an) {
    wurzel.classList.toggle('menue-offen', an);
    kMenue.setAttribute('aria-expanded', String(an));
    const name = t(an ? 'Menü schließen' : 'Menü öffnen');
    kMenue.setAttribute('aria-label', name); kMenue.title = name;
    fuelle(kMenue, icon(an ? 'zu' : 'menue'));
  }
  const istVoll = () => !!fsElement() || rahmenVoll;
  function malVoll() {
    const v = istVoll(), name = t(v ? 'Vollbild beenden' : 'Vollbild');
    kVoll.setAttribute('aria-label', name); kVoll.title = name; kVoll.setAttribute('aria-pressed', String(v));
    fuelle(kVoll, icon(v ? 'klein' : 'gross'));
    kVoll.hidden = !(fsKann || rahmenKann);
  }
  function vollbild() {
    if (fsKann) {
      if (fsElement()) (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc);
      else {
        const r = (html.requestFullscreen || html.webkitRequestFullscreen).call(html, { navigationUI: 'hide' });
        if (r && r.catch) r.catch(() => { if (rahmenKann) rahmenUmschalten(); });
      }
    } else if (rahmenKann) rahmenUmschalten();
  }
  function rahmenUmschalten() { rahmenVoll = !rahmenVoll; window.parent.postMessage({ typ: 'vl3d-vollbild', an: rahmenVoll }, '*'); malVoll(); }
  doc.addEventListener('fullscreenchange', malVoll);
  doc.addEventListener('webkitfullscreenchange', malVoll);
  // Die Seite drumherum meldet, dass sie den Rahmen groß machen kann (aubisoka.de), und wenn sie ihn selbst wieder klein macht
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!imRahmen || !d || d.typ !== 'vl3d-rahmen') return;
    if (typeof d.vollbild === 'boolean') rahmenKann = d.vollbild;
    if (typeof d.an === 'boolean') rahmenVoll = d.an;
    malVoll();
  });
  doc.addEventListener('keydown', (e) => { if (e.key === 'Escape' && offen() && !doc.querySelector('.fenster-grund')) setzeMenue(false); });

  // Am Handy wandert der Kopf als Menüleiste auf die Bühne (zwischen die beiden Knöpfe), sonst steht er oben im Raster
  function lage() {
    const h = HANDY.matches;
    wurzel.classList.toggle('handy', h);
    if (h && kopf.parentNode !== buehne) buehne.insertBefore(kopf, kVoll.nextSibling);
    else if (!h && kopf.parentNode !== heim) heim.insertBefore(kopf, nach);
    if (!h) setzeMenue(false);
  }
  HANDY.addEventListener ? HANDY.addEventListener('change', lage) : HANDY.addListener(lage);
  setzeMenue(false); malVoll(); lage();
  return { setzeMenue, offen };
}
