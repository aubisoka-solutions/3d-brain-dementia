// Auswahlmenü: Zu sehen ist nur der aktive Eintrag. Ein Tipp klappt die Liste darunter auf, die Wahl klappt sie wieder zu.
// Solange die Liste offen ist, tritt der Text darunter zurück (Stil: .wahl.offen~*), so reicht am Handy der Platz.
import { el, icon } from './ui.js';

let fokusFuer = null;   // nach einer Wahl mit der Tastatur baut die Ansicht das Menü neu: der Fokus soll wieder auf seinem Knopf landen

/** opt: { name: Kennung, art: kleine Zeile über dem Namen („Demenzform“), platz: Text ohne Auswahl,
 *         leer: { titel, unter } für „nichts gewählt“ (nur zu sehen, wenn etwas gewählt ist),
 *         gruppen: [{ titel, punkte: [{ id, titel, unter }] }], aktiv: id oder null, beiWahl(id oder null), beiAuf(offen) } */
export function auswahl(opt) {
  const aktiv = opt.gruppen.flatMap((g) => g.punkte).find((p) => p.id === opt.aktiv) || null;
  const gruppe = aktiv && opt.gruppen.find((g) => g.punkte.includes(aktiv));   // über dem Namen steht, wozu der Eintrag gehört
  const idListe = 'wahl-' + opt.name;
  const kn = el('button.wahl-kn', { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': idListe },
    el('span.wahl-text', {}, el('span.wahl-art', { text: gruppe && gruppe.titel ? gruppe.titel : opt.art }), el('span.wahl-name', { text: aktiv ? aktiv.titel : opt.platz }),
      aktiv && aktiv.unter ? el('span.wahl-unter', { text: aktiv.unter }) : null),
    icon('runter'));
  const punkt = (p, leer) => el('button.wahl-punkt', { type: 'button', role: 'option', 'aria-selected': String(leer ? !aktiv : !!aktiv && p.id === aktiv.id),
    'data-id': leer ? '' : p.id, onclick: () => waehle(leer ? null : p.id) },
  el('span.wahl-ptext', {}, el('b', { text: p.titel }), p.unter ? el('span', { text: p.unter }) : null), icon('haken'));
  const liste = el('div.wahl-liste', { id: idListe, role: 'listbox', 'aria-label': opt.art, hidden: true },
    opt.leer && aktiv ? punkt(opt.leer, true) : null,
    opt.gruppen.map((g) => el('div.wahl-gruppe', { role: 'group', 'aria-label': g.titel }, el('div.wahl-gt', { text: g.titel }), g.punkte.map((p) => punkt(p)))));
  const wurzel = el('div.wahl' + (aktiv ? '' : '.wahl-leer'), { 'data-wahl': opt.name }, el('h2.wahl-kopf', {}, kn), liste);

  const aussen = (e) => {
    if (!wurzel.isConnected) return document.removeEventListener('pointerdown', aussen, true);
    if (!wurzel.contains(e.target)) setze(false);
  };
  /** Rückt einen Punkt in die Mitte des rollenden Blatts (ohne scrollIntoView: das würde im Kursrahmen die ganze Seite verschieben). */
  const zeigePunkt = (z) => {
    const c = wurzel.parentElement;
    if (!c) return;
    const a = z.getBoundingClientRect(), b = c.getBoundingClientRect();
    if (a.top < b.top + 4 || a.bottom > b.bottom - 4) c.scrollTop += a.top - b.top - (b.height - a.height) / 2;
  };
  function setze(offen, fokus) {
    if (offen === !liste.hidden) return;
    liste.hidden = !offen;
    kn.setAttribute('aria-expanded', String(offen));
    wurzel.classList.toggle('offen', offen);
    if (opt.beiAuf) opt.beiAuf(offen);
    if (offen) {
      document.addEventListener('pointerdown', aussen, true);
      const z = liste.querySelector('[aria-selected="true"]') || liste.querySelector('.wahl-punkt');
      if (z) { z.focus({ preventScroll: true }); requestAnimationFrame(() => zeigePunkt(z)); }
    } else {
      document.removeEventListener('pointerdown', aussen, true);
      if (fokus) kn.focus({ preventScroll: true });
    }
  }
  let perTaste = false;
  function waehle(id) {
    setze(false);
    if (perTaste) { fokusFuer = opt.name; setTimeout(() => { fokusFuer = null; }, 600); }
    opt.beiWahl(id);
  }
  kn.addEventListener('click', () => setze(liste.hidden));
  liste.addEventListener('pointerdown', () => { perTaste = false; });
  kn.addEventListener('keydown', (e) => {
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && liste.hidden) { e.preventDefault(); setze(true); }
    else if (e.key === 'Escape' && !liste.hidden) { e.preventDefault(); setze(false); }
  });
  liste.addEventListener('keydown', (e) => {
    const p = [...liste.querySelectorAll('.wahl-punkt')], i = p.indexOf(document.activeElement);
    perTaste = e.key === 'Enter' || e.key === ' ';
    const geh = (n) => { e.preventDefault(); const z = p[Math.max(0, Math.min(p.length - 1, n))]; z.focus({ preventScroll: true }); zeigePunkt(z); };
    if (e.key === 'ArrowDown') geh(i + 1);
    else if (e.key === 'ArrowUp') geh(i - 1);
    else if (e.key === 'Home') geh(0);
    else if (e.key === 'End') geh(p.length - 1);
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setze(false, true); }
    else if (e.key === 'Tab') setze(false);
  });
  if (fokusFuer === opt.name) { fokusFuer = null; requestAnimationFrame(() => { if (kn.isConnected) kn.focus({ preventScroll: true }); }); }
  wurzel.auf = () => setze(true);
  wurzel.zu = () => setze(false);
  return wurzel;
}
