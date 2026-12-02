// Marke: Logos, Urheberzeile und das Fenster „Über dieses Werkzeug“.
// Nur wenn die Seite window.VL3D_MARKE setzt (offene Fassung, Website, Pflavi-App). Die Kurs-Decks im Vibelearner bleiben ohne.
// Wer das Werkzeug übernimmt, tauscht die Logos in branding.js. Die Urheberzeile bleibt (Lizenz: Namensnennung).
import { el, fenster } from './ui.js';

export function marke() {
  const m = window.VL3D_MARKE;
  if (!m || !Array.isArray(m.logos) || !m.logos.length) return { ecke: null, laden: null };
  // mass: Höhe eines Logos im Verhältnis zu den anderen (eine Wortmarke ohne Unterzeile wirkt sonst zu groß)
  // kurz: Fassung ohne Unterzeile für die kleine Ecke auf der Bühne (die Unterzeile wäre dort nicht lesbar)
  const bilder = (klasse, mitLink, kurz) => m.logos.map((l) => {
    const nimmKurz = kurz && l.kurz;
    const bild = el('img.' + klasse, { src: nimmKurz ? l.kurz : l.bild, alt: l.name, style: '--mass:' + (nimmKurz ? (l.massKurz || 0.8) : (l.mass || 1)) });
    return mitLink && l.link ? el('a.marke-link', { href: l.link, target: '_blank', rel: 'noopener noreferrer' }, bild) : bild;
  });
  const verweis = (adresse, text) => el('a', { href: adresse, target: '_blank', rel: 'noopener noreferrer' }, document.createTextNode(text));
  function zeige() {
    fenster('Über dieses Werkzeug', [
      el('div.marke-reihe', {}, bilder('marke-logo-gross', true)),
      el('p', {}, el('b', {}, 'Erstellt von'), document.createTextNode(' ' + (m.urheber || ''))),
      el('p', { text: 'Dieses Werkzeug ist frei nutzbar. Alzheimer-Gesellschaften und andere gemeinnützige Organisationen dürfen es kostenlos einsetzen und die Logos durch ihr eigenes ersetzen.' }),
      el('p', { text: 'Bitte nenne den Urheber, im Werkzeug oder in deinem Quellenverzeichnis: Stephan Förster, Aubisoka.' }),
      m.kontakt ? el('p', {}, 'Anpassungen gegen ein faires Honorar, zum Beispiel weitere Sprachen, eigene Inhalte oder dein Design:', document.createTextNode(' '), verweis('mailto:' + m.kontakt, m.kontakt)) : null,
      el('h3', { text: 'Lizenz' }),
      el('p.klein', { text: 'Texte, Ton und 3D-Modell: Creative Commons Namensnennung, Weitergabe unter gleichen Bedingungen 4.0 (CC BY-SA 4.0). Programmcode: MIT-Lizenz. Die Logos gehören Aubisoka und sind nicht Teil der freien Lizenz.' }),
      m.quelle ? el('p.klein', {}, 'Quelltext und Download:', document.createTextNode(' '), verweis(m.quelle, m.quelle.replace('https://', ''))) : null,
      el('p.klein', { text: 'Die Stimme ist eine KI-Stimme, erzeugt aus der Stimme von Stephan Förster. Das Werkzeug ersetzt keine ärztliche Beratung.' }),
    ]);
  }
  return {
    ecke: el('button.marke-ecke', { type: 'button', 'aria-label': 'Über dieses Werkzeug', title: 'Über dieses Werkzeug', onclick: zeige }, bilder('marke-logo', false, true)),
    laden: el('div.marke-laden', {}, bilder('marke-logo-gross', false)),
    zeige,
  };
}
