// Zeitraffer-Daten je Demenzform: welche Bereiche wann betroffen sind, Phasen, Ereignisse, Schema-Kurve.
// Regel: Die REIHENFOLGE und alle Aussagen stehen in den Quellen (je Phase genannt). Die MONATSZAHLEN sind ein
// Beispielverlauf innerhalb der genannten Spannen, das sagt das Werkzeug an jeder Form laut (Feld „hinweis“).

/** Deutsche Namen der Bereiche im Modell (Anatomie nach Z-Anatomy; Zusätze in Klammern aus den Kurstexten). */
export const NAMEN = {
  praefrontal: 'Stirnlappen', orbitofrontal: 'Stirnlappen (Unterseite)', broca: 'Unterer Stirnlappen',
  praezentral: 'Bewegungsrinde', postzentral: 'Fühlrinde', scheitel_oben: 'Oberer Scheitellappen',
  scheitel_unten: 'Unterer Scheitellappen', precuneus: 'Scheitellappen (Innenseite)',
  schlaefe_oben: 'Oberer Schläfenlappen (Hören)', schlaefe_seite: 'Seitlicher Schläfenlappen', schlaefenpol: 'Vorderer Schläfenlappen',
  schlaefe_innen: 'Mittlerer Schläfenlappen (Gedächtnisbereich)', schlaefe_unten: 'Unterer Schläfenlappen',
  hinterhaupt: 'Hinterhauptslappen (Sehrinde)', guertel: 'Gürtelwindung (limbisches System)', insel: 'Inselrinde',
  'l:broca': 'Broca-Areal (Sprechen)', 'l:schlaefe_oben': 'Wernicke-Areal (Sprache verstehen)',
  'tief:hippocampus': 'Hippocampus', 'tief:mandelkern': 'Mandelkern (Amygdala)', 'tief:thalamus': 'Thalamus',
  'tief:mamillar': 'Mammillarkörper', 'tief:streifen': 'Basalganglien', 'tief:balken': 'Balken (verbindet die Hirnhälften)',
  'tief:fornix': 'Gewölbe (Fornix)', 'tief:hypothalamus': 'Hypothalamus', 'tief:sehbahn': 'Sehbahn',
  'stamm:mittelhirn': 'Mittelhirn (mit der Schwarzen Substanz)', 'stamm:bruecke': 'Brücke', 'stamm:mark': 'Verlängertes Mark',
  'kammern:seitenkammer': 'Hirnkammern (mit Hirnwasser gefüllt)', 'kammern:mittelkammer': 'Hirnkammern (mit Hirnwasser gefüllt)',
  kleinhirn: 'Kleinhirn', mark: 'Marklager (weiße Substanz)',
  'arterien:vordere': 'Vordere Hirnarterie', 'arterien:mittlere': 'Mittlere Hirnarterie', 'arterien:hintere': 'Hintere Hirnarterie',
  'arterien:stamm': 'Arterien für Hirnstamm und Kleinhirn', 'arterien:hals': 'Innere Halsschlagader',
};

const STIRN = ['praefrontal', 'orbitofrontal', 'broca', 'praezentral'];
const SCHEITEL = ['postzentral', 'scheitel_oben', 'scheitel_unten', 'precuneus'];
const SCHLAEFE = ['schlaefe_oben', 'schlaefe_seite', 'schlaefenpol', 'schlaefe_innen', 'schlaefe_unten'];
export const RINDE_ALLE = [...STIRN, ...SCHEITEL, ...SCHLAEFE, 'hinterhaupt', 'guertel', 'insel'];

/** Kurs-Bereiche (aus den geprüften Texten) → Teile im Modell. */
export const ZIELE = {
  stirnlappen: STIRN, scheitellappen: SCHEITEL, schlaefenlappen: SCHLAEFE, hinterhauptslappen: ['hinterhaupt'], sehrinde: ['hinterhaupt'],
  hippocampus: ['tief:hippocampus'], kleinhirn: ['kleinhirn'], hirnstamm: ['stamm:mittelhirn', 'stamm:bruecke', 'stamm:mark'],
  sprachzentren: ['l:broca', 'l:schlaefe_oben'], bewegungsrinde: ['praezentral'], schwarzeSubstanz: ['stamm:mittelhirn'],
  marklager: ['mark'], zwischenhirn: ['tief:thalamus', 'tief:mamillar', 'tief:hypothalamus'], rindeGesamt: RINDE_ALLE,
  infarktHerde: [], infarktGross: [],
};
/** Teil im Modell → Kurs-Bereich mit Erklärtext (für das Antippen). */
export const ZU_BEREICH = Object.fromEntries([
  ...STIRN.map((r) => [r, 'stirnlappen']), ...SCHEITEL.map((r) => [r, 'scheitellappen']), ...SCHLAEFE.map((r) => [r, 'schlaefenlappen']),
  ['hinterhaupt', 'hinterhauptslappen'], ['tief:hippocampus', 'hippocampus'], ['kleinhirn', 'kleinhirn'],
  ['stamm:mittelhirn', 'hirnstamm'], ['stamm:bruecke', 'hirnstamm'], ['stamm:mark', 'hirnstamm'],
]);
/** Blick auf einen Kurs-Bereich: Richtung vom Modell zur Kamera (x = linke Seite, y = oben, z = vorn) und Ansicht. */
export const BLICK = {
  stirnlappen: { r: [0.75, 0.25, 1], modus: 'aussen' }, scheitellappen: { r: [0.8, 0.75, -0.35], modus: 'aussen' },
  schlaefenlappen: { r: [1, -0.1, 0.35], modus: 'aussen' }, hinterhauptslappen: { r: [0.6, 0.2, -1], modus: 'aussen' },
  hippocampus: { r: [0.9, -0.6, 0.5], modus: 'durchsicht' }, kleinhirn: { r: [0.7, -0.15, -1], modus: 'aussen' },
  hirnstamm: { r: [1, -0.1, 0.05], modus: 'schnitt' },
};
/** Farben der Landkarte (Hausfarben und zwei Abstufungen davon). */
export const LANDKARTE = {
  stirnlappen: '#4FA283', scheitellappen: '#B8996A', schlaefenlappen: '#5F8794', hinterhauptslappen: '#8ACDAB',
  guertel: '#D8C9AF', insel: '#D8C9AF',
};

const wellen = (von, bis, start, ende, hub, takt) => {
  const p = [];
  for (let m = von; m <= bis; m += takt / 4) {
    const k = (m - von) / (bis - von);
    p.push([m, Math.max(0.04, start + (ende - start) * k + Math.sin((m / takt) * Math.PI * 2) * hub * (1 - 0.5 * k))]);
  }
  return p;
};
const treppe = (stufen, start) => {
  const p = [[stufen[0][0] - 1000, start]];
  let w = start;
  for (const [m, tiefe] of stufen) { p.push([m, w]); w = Math.max(0.05, w - tiefe); p.push([m + 0.4, w]); }
  return p;
};
const malNehmen = (spur, f) => Object.fromEntries(Object.entries(spur).map(([k, v]) => [k, v.map(([m, w]) => [m, w * f])]));

const ALZ_SPUR = {
  'tief:hippocampus': [[-120, 0], [0, 0.4], [36, 0.7], [96, 1]],
  'tief:mandelkern': [[-60, 0], [36, 0.5], [96, 0.9]],
  schlaefe_innen: [[-120, 0], [0, 0.4], [36, 0.7], [96, 1]],
  schlaefe_unten: [[-36, 0], [36, 0.5], [96, 0.95]],
  schlaefenpol: [[-24, 0], [36, 0.45], [96, 0.9]],
  schlaefe_seite: [[-12, 0], [48, 0.5], [96, 0.9]],
  schlaefe_oben: [[0, 0], [60, 0.5], [96, 0.85]],
  scheitel_unten: [[6, 0], [60, 0.55], [96, 0.9]],
  scheitel_oben: [[12, 0], [66, 0.5], [96, 0.85]],
  precuneus: [[6, 0], [60, 0.5], [96, 0.85]],
  guertel: [[6, 0], [60, 0.4], [96, 0.8]],
  praefrontal: [[30, 0], [72, 0.4], [96, 0.75]],
  orbitofrontal: [[30, 0], [72, 0.4], [96, 0.7]],
  broca: [[30, 0], [72, 0.4], [96, 0.7]],
  insel: [[30, 0], [96, 0.6]],
  hinterhaupt: [[60, 0], [96, 0.4]],
  praezentral: [[72, 0], [96, 0.3]],
  postzentral: [[72, 0], [96, 0.3]],
  kammern: [[0, 0], [96, 1]],
};
const ALZ_STILL = {
  id: 'still', von: -180, bis: 0, ton: 0, name: 'Stille Phase', kurz: 'Eiweiße lagern sich ab, noch merkt niemand etwas',
  text: 'Die ersten Veränderungen im Gehirn beginnen viele Jahre und sogar Jahrzehnte vor den ersten Gedächtnisproblemen (DAlzG, Infoblatt 2). Zuerst sammelt sich das Eiweiß Amyloid zu Plaques zwischen den Nervenzellen. In den Zellen verklumpt das Tau-Eiweiß zu Fibrillen, zuerst im Hippocampus, dem Bereich für Gedächtnis und Lernen (Alzheimer Forschung Initiative). Der Alltag läuft noch ganz normal.',
  erkennen: ['Von außen ist nichts zu bemerken', 'Im Modell: Die Punkte stehen für Amyloid-Plaques. Der Hippocampus innen verfärbt sich zuerst'],
  betreuung: ['Gefäßschutz lohnt sich in jeder Phase: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp (DAlzG)'],
  modus: 'durchsicht', zeige: { text: 'Hippocampus: hier beginnt es', anker: 'tief:hippocampus' },
};

export const VERLAUF = {
  alzheimer: {
    blick: [0.95, -0.4, 0.5], modus: 'durchsicht', plaques: true,
    achse: { von: -180, bis: 96, start: -180, bezug: 'den ersten Anzeichen', sekunden: 40 },
    hinweis: 'Beispielverlauf über 8 Jahre. Im Mittel dauert die Krankheit nach der Diagnose etwa acht Jahre, Studien nennen gut drei bis knapp zwölf Jahre (DAlzG). Leichtes und mittleres Stadium dauern zusammen meist 2 bis 10 Jahre, das schwere 1 bis 5 Jahre (Alzheimer’s Association). Die Übergänge sind fließend, jeder Verlauf ist anders.',
    phasen: [
      ALZ_STILL,
      { id: 'leicht', von: 0, bis: 36, ton: 1, name: 'Leichte Demenz', kurz: 'Neues bleibt nicht hängen, gelegentliche Hilfe', aus: 'stadium_leicht', modus: 'durchsicht', zeige: { text: 'Hippocampus', anker: 'tief:hippocampus' } },
      { id: 'mittel', von: 36, bis: 72, ton: 2, name: 'Mittelschwere Demenz', kurz: 'Hilfe bei einfachen Verrichtungen', aus: 'stadium_mittel', modus: 'aussen' },
      { id: 'schwer', von: 72, bis: 96, ton: 3, name: 'Schwere Demenz', kurz: 'vollständig pflegebedürftig', aus: 'stadium_schwer', modus: 'aussen' },
    ],
    spur: { ...ALZ_SPUR, plaques: [[-180, 0], [-60, 0.45], [36, 0.85], [96, 1]] },
    kurve: [[-180, 1], [-12, 0.98], [0, 0.93], [36, 0.66], [72, 0.3], [96, 0.07]],
  },

  ftd_verhalten: {
    blick: [0.75, 0.2, 1], modus: 'aussen',
    achse: { von: 0, bis: 96, bezug: 'den ersten Zeichen' },
    hinweis: 'Beispielverlauf über 8 Jahre. Von den ersten Symptomen bis zum Tod werden im Mittel 8 Jahre angegeben, mit sehr raschen Verläufen (2 Jahre) und sehr langsamen (15 Jahre) (DAlzG, Infoblatt 11).',
    phasen: [
      { id: 'frueh', von: 0, bis: 36, ton: 1, zeige: { text: 'Stirnhirn: hier beginnt es', anker: 'rinde_l:praefrontal' }, name: 'Beginn: Verhalten und Persönlichkeit', kurz: 'oberflächlich, sorglos, taktlos; das Gedächtnis ist noch gut',
        text: 'Zuerst fallen Veränderungen der Persönlichkeit und des Verhaltens auf. Der Stirnlappen ist die Bremse: Fällt sie aus, wird der Mensch oberflächlich und sorglos, vernachlässigt Pflichten, zieht sich zurück oder wird taktlos und reizbar. Die meisten halten sich selbst für gesund (DAlzG, Infoblatt 11).',
        ausErkennen: 'ftd_verhalten', ausBetreuung: 'ftd_verhalten' },
      { id: 'mitte', von: 36, bis: 66, ton: 2, name: 'Im Verlauf: Sprache und Gedächtnis', kurz: 'Wörter fehlen, später lässt auch das Gedächtnis nach',
        text: 'Im Verlauf entwickeln sich Störungen der Sprache: Wörter fehlen, Benennen und Verstehen fallen schwer, manche verstummen ganz. Danach wird auch das Gedächtnis schwächer, lange aber nicht so stark wie bei der Alzheimer-Krankheit. Der Alltag gelingt immer weniger allein (DAlzG, Infoblatt 11).',
        erkennen: ['Wortfindung, Benennen und Sprachverständnis lassen nach', 'Weniger Bedürfnis, sich mitzuteilen', 'Der Alltag braucht zunehmend Hilfe'],
        betreuung: ['Zeit lassen, Ja-Nein-Fragen und Zeigen anbieten', 'Klare Abläufe, Reize und Verlockungen aus dem Weg räumen', 'Angehörige entlasten: Das Verhalten ist Krankheit, keine Absicht'] },
      { id: 'spaet', von: 66, bis: 96, ton: 3, name: 'Spät: körperliche Zeichen', kurz: 'Inkontinenz, Gang- und Schluckstörungen',
        text: 'Im fortgeschrittenen Stadium kommt es zur Inkontinenz. Bei einigen treten Gang- und Bewegungsstörungen wie bei der Parkinson-Krankheit und Schluckstörungen auf. Im Endstadium kann es zu Bettlägerigkeit und völliger Pflegebedürftigkeit kommen. Jetzt ist die Abgrenzung zur Alzheimer-Krankheit häufig nicht mehr möglich (DAlzG, Infoblatt 11).',
        erkennen: ['Inkontinenz', 'Unsicherer Gang, Bewegungsstörungen', 'Schluckstörungen, Husten beim Essen'],
        betreuung: ['Essen und Trinken sicher anreichen, Schlucken beobachten', 'Sturzvorsorge, lagern, Haut schützen', 'Wohlbefinden und Würde stehen jetzt vorn'] },
    ],
    spur: {
      praefrontal: [[0, 0.15], [36, 0.6], [96, 1]], orbitofrontal: [[0, 0.2], [36, 0.65], [96, 1]],
      schlaefenpol: [[0, 0.15], [36, 0.55], [96, 0.95]], insel: [[0, 0.1], [48, 0.5], [96, 0.85]],
      guertel: [[6, 0], [48, 0.4], [96, 0.8]], schlaefe_seite: [[12, 0], [60, 0.45], [96, 0.85]],
      broca: [[18, 0], [60, 0.5], [96, 0.85]], schlaefe_oben: [[24, 0], [66, 0.45], [96, 0.8]],
      schlaefe_innen: [[48, 0], [96, 0.5]], 'tief:hippocampus': [[48, 0], [96, 0.5]], kammern: [[0, 0], [96, 0.8]],
    },
    kurve: [[0, 0.9], [36, 0.62], [66, 0.3], [96, 0.06]],
  },

  ftd_sprache: {
    blick: [1, 0.05, 0.4], modus: 'aussen',
    achse: { von: 0, bis: 96, bezug: 'den ersten Zeichen' },
    hinweis: 'Beispielverlauf über 8 Jahre. Die DAlzG nennt für die Frontotemporale Demenz im Mittel 8 Jahre (2 bis 15). Eine eigene Zahl für die Sprachvarianten steht in den Kursquellen nicht.',
    phasen: [
      { id: 'frueh', von: 0, bis: 36, ton: 1, zeige: { text: 'Vorderer Schläfenlappen, links', anker: 'rinde_l:schlaefenpol' }, name: 'Beginn: die Sprache', kurz: 'Wörter fehlen oder verlieren ihren Sinn; Gedächtnis und Alltag bleiben lange gut',
        text: 'Zwei Unterformen treffen zuerst die Sprache. Bei der nicht-flüssigen Aphasie gelingt das Finden der Wörter kaum noch, das Sprechen ist anstrengend, mit Fehlern in Grammatik und Aussprache. Bei der semantischen Demenz spricht der Mensch flüssig, aber die Bedeutung der Wörter geht verloren. Gedächtnis, Denkvermögen, Orientierung und Alltag bleiben lange erhalten (DAlzG, Infoblatt 11).',
        ausErkennen: 'ftd_sprache', ausBetreuung: 'ftd_sprache' },
      { id: 'mitte', von: 36, bis: 72, ton: 2, name: 'Im Verlauf: Verhalten kommt dazu', kurz: 'Persönlichkeit und Verhalten verändern sich',
        text: 'Spätestens im Verlauf stellen sich bei den meisten auch Veränderungen der Persönlichkeit und des Verhaltens ein, wie bei der Verhaltensvariante. Bei der semantischen Demenz geht später auch das Erkennen vertrauter Gesichter verloren (DAlzG, Infoblatt 11).',
        erkennen: ['Zur Sprachstörung kommen Verhaltensänderungen', 'Vertraute Gesichter werden nicht mehr erkannt (semantische Demenz)'],
        betreuung: ['Bilder, Gesten und Gegenstände als Brücke', 'Verhalten als Krankheit einordnen, nicht persönlich nehmen'] },
      { id: 'spaet', von: 72, bis: 96, ton: 3, name: 'Spät', kurz: 'von der Alzheimer-Krankheit oft nicht mehr zu unterscheiden',
        text: 'Im späteren Stadium ist eine Abgrenzung zur Alzheimer-Krankheit häufig nicht mehr möglich (DAlzG, Infoblatt 11).',
        erkennen: ['Die Bilder der Demenzformen gleichen sich an'], betreuung: ['Spät zählt der einzelne Mensch, nicht das Etikett'] },
    ],
    spur: {
      'l:schlaefenpol': [[0, 0.25], [36, 0.7], [96, 1]], 'r:schlaefenpol': [[0, 0.1], [48, 0.45], [96, 0.85]],
      'l:broca': [[0, 0.2], [36, 0.65], [96, 1]], 'l:schlaefe_oben': [[0, 0.15], [36, 0.55], [96, 0.95]],
      'l:schlaefe_seite': [[6, 0], [48, 0.5], [96, 0.9]], 'l:insel': [[6, 0], [48, 0.45], [96, 0.85]],
      'r:broca': [[36, 0], [96, 0.5]], 'r:schlaefe_seite': [[36, 0], [96, 0.5]],
      praefrontal: [[30, 0], [72, 0.45], [96, 0.8]], orbitofrontal: [[30, 0], [72, 0.45], [96, 0.8]], kammern: [[0, 0], [96, 0.7]],
    },
    kurve: [[0, 0.92], [36, 0.7], [72, 0.34], [96, 0.08]],
  },

  lewy: {
    blick: [0.85, 0.15, -0.8], modus: 'aussen',
    achse: { von: 0, bis: 90, bezug: 'der Diagnose' },
    hinweis: 'Beispielverlauf über 7,5 Jahre. Nach der Diagnose dauert die Krankheit im Mittel 7 bis 8 Jahre (DAlzG, Infoblatt 14). Die Wellen in der Kurve stehen für die Schwankungen über Stunden und Tage.',
    phasen: [
      { id: 'frueh', von: 0, bis: 30, ton: 1, zeige: { text: 'Sehrinde', anker: 'rinde_l:hinterhaupt' }, name: 'Beginn: Schwankungen und Trugbilder', kurz: 'ein Tag klar, der nächste verwirrt; sieht Menschen oder Tiere',
        text: 'Die meisten Betroffenen zeigen auffällige, schnelle Schwankungen ihrer geistigen Fähigkeiten und ihrer Wachheit im Tagesverlauf. Schon früh treten anhaltende optische Halluzinationen auf, meist Menschen oder größere Tiere (DAlzG, Infoblatt 14). Das Gedächtnis steht anfangs nicht im Vordergrund.',
        ausErkennen: 'lewy', ausBetreuung: 'lewy' },
      { id: 'mitte', von: 30, bis: 66, ton: 2, name: 'Im Verlauf: Bewegung und Stürze', kurz: 'Steifheit, kleine Schritte, Stürze; der Alltag gelingt immer weniger',
        text: 'Demenz und Parkinson-Zeichen (Steifheit, kleine Schritte, Zittern) stehen nebeneinander. Die Betroffenen verlieren zunehmend die Fähigkeit, im Alltag zurechtzukommen. Wegen der Sturzneigung werden sie zunächst immobil. Die Sprache ist erst spät im Verlauf beeinträchtigt (DAlzG, Infoblatt 14).',
        erkennen: ['Steifer Gang, kleine Schritte, häufige Stürze', 'Der Alltag braucht immer mehr Hilfe', 'Die Sprache bleibt lange erhalten'],
        betreuung: ['Sturzvorsorge, Zeit beim Gehen und Essen', 'Langsam aufstehen lassen (Blutdruckabfall)', 'Keine Neuroleptika ohne Fachwissen: Sie werden oft schlecht vertragen'] },
      { id: 'spaet', von: 66, bis: 90, ton: 3, name: 'Spät', kurz: 'bettlägerig, Schluckstörungen',
        text: 'Aus der Immobilität wird Bettlägerigkeit. Im Endstadium kommt es zu Schluckstörungen, in der Regel sterben Betroffene an einer Lungenentzündung (DAlzG, Infoblatt 14).',
        erkennen: ['Bettlägerig', 'Schluckstörungen, Husten beim Essen'],
        betreuung: ['Essen und Trinken sicher anreichen, Mundpflege', 'Lagern, bewegen, Haut schützen', 'Über Stimme, Berührung und Musik erreichen'] },
    ],
    spur: {
      rinde: [[0, 0.08], [90, 0.55]], hinterhaupt: [[0, 0.25], [45, 0.5], [90, 0.75]],
      'stamm:mittelhirn': [[0, 0.35], [90, 0.9]], 'stamm:bruecke': [[0, 0.2], [90, 0.6]], kammern: [[0, 0], [90, 0.5]],
    },
    kurve: wellen(0, 90, 0.86, 0.08, 0.11, 6),
  },

  schlaganfall: {
    blick: [1, 0.2, 0.25], modus: 'aussen', gefaesse: true,
    achse: { von: -6, bis: 60, start: -6, stillAnteil: 0.08, bezug: 'dem Schlaganfall', sekunden: 26 },
    hinweis: 'Die Monate sind ein Beispiel für das Muster: plötzlich, dann stabil, dann wieder eine Stufe. Ob und wann ein weiteres Ereignis kommt, lässt sich nicht vorhersagen.',
    phasen: [
      { id: 'vor', von: -6, bis: 0, ton: 0, name: 'Vorher', kurz: 'Risikofaktoren sind oft lange da: Bluthochdruck, Diabetes, Vorhofflimmern, Rauchen',
        text: 'Hinter einem Schlaganfall stehen meist Arteriosklerose, Bluthochdruck, Diabetes, Vorhofflimmern oder Rauchen. Das Gehirn hängt an einem dichten Gefäßnetz: Wo ein Ast verstopft, wird das Gebiet dahinter geschädigt oder stirbt ab.',
        erkennen: ['Bekannte Gefäß-Risikofaktoren in der Vorgeschichte'], betreuung: ['Gefäßschutz ist Demenzschutz: Blutdruck, Zucker, Blutfette, Bewegung, Rauchstopp, verordnete Medikamente zuverlässig (DAlzG)'] },
      { id: 'akut', von: 0, bis: 6, ton: 3, name: 'Schlaganfall und die ersten sechs Monate', kurz: 'plötzlicher Beginn; in dieser Zeit kann eine Demenz auftreten',
        text: 'Ein Gerinnsel verschließt eine Hirnarterie. Dahinter bekommt das Gewebe keinen Sauerstoff und stirbt ab. Welche Fähigkeit ausfällt, hängt allein davon ab, wo das Gebiet liegt. Nach einem größeren Schlaganfall kann innerhalb von sechs Monaten eine Demenz auftreten (MSD Manual).',
        ausErkennen: 'schlaganfall', betreuung: ['Jeder neue Ausfall ist ein Notfall: 112', 'Reha und Logopädie unterstützen, Erfolge sind möglich'] },
      { id: 'plateau', von: 6, bis: 34, ton: 1, name: 'Plateau', kurz: 'es bleibt stabil; Reha kann Fähigkeiten zurückbringen',
        text: 'Anders als bei Alzheimer verläuft es stufenweise: Zwischen den Ereignissen bleibt es stabil. Die Gedächtnisstörung steht oft weniger im Vordergrund als Sprach-, Aufmerksamkeits- und Antriebsstörungen, die Stimmung schwankt.',
        erkennen: ['Stabil über Monate', 'Gefühlsausbrüche, die nicht zu halten sind (MSD Manual)'],
        betreuung: ['Risiko senken hilft weiter: Blutdruck, Zucker, Rauchen, Bewegung, Medikamente regelmäßig', 'Reha und Logopädie weiterführen'] },
      { id: 'stufe', von: 34, bis: 60, ton: 2, name: 'Nach einem weiteren Schlaganfall', kurz: 'wieder eine Stufe tiefer, dann wieder stabil',
        text: 'Nach jedem weiteren Schlaganfall wird es schlechter, dazwischen bleibt es stabil. Jede plötzliche Verschlechterung ist deshalb ein Notfall.',
        erkennen: ['Plötzlich neue Ausfälle: Sprache, Lähmung, Sehen'], betreuung: ['Sofort 112', 'Danach wieder: Gefäßschutz und Reha'] },
    ],
    ereignisse: [{ monat: 0, name: 'Schlaganfall' }, { monat: 34, name: 'Weiterer Schlaganfall (Beispiel)' }],
    herde: [
      { teil: 'rinde_l', bereich: 'scheitel_unten', radius: 0.3, ab: 0 },
      { teil: 'rinde_l', bereich: 'schlaefe_oben', radius: 0.22, ab: 0 },
      { teil: 'rinde_r', bereich: 'praefrontal', radius: 0.2, ab: 34 },
    ],
    aderGlut: [{ gebiet: 'mittlere', von: -1, bis: 6 }],
    spur: { kammern: [[0, 0], [60, 0.25]] },
    kurve: [[-6, 1], [0, 1], [0.4, 0.52], [8, 0.62], [34, 0.62], [34.4, 0.36], [42, 0.4], [60, 0.4]],
  },

  multiinfarkt: {
    blick: [0.9, 0.5, 0.45], modus: 'aussen', gefaesse: true,
    achse: { von: -6, bis: 72, start: -6, stillAnteil: 0.07, bezug: 'dem ersten Infarkt', sekunden: 30 },
    hinweis: 'Die Monate sind ein Beispiel für das Muster: schubweise schlechter, dazwischen stabil. Wann der nächste kleine Infarkt kommt, lässt sich nicht vorhersagen.',
    phasen: [
      { id: 'vor', von: -6, bis: 0, ton: 0, name: 'Vorher', kurz: 'Arteriosklerose, Bluthochdruck, Diabetes, Rauchen, Herzrhythmusstörungen',
        text: 'Gerinnsel oder Ablagerungen verschließen Hirnarterien. Betroffen sind mittelgroße Gefäße, jeder Verschluss hinterlässt einen Infarkt in der Rinde (MSD Manual).',
        erkennen: ['Bekannte Risikofaktoren: Bluthochdruck, Vorhofflimmern, Diabetes'], betreuung: ['Herz-Kreislauf-Behandlung ist Demenz-Behandlung (DAlzG)'] },
      { id: 'stufen', von: 0, bis: 36, ton: 1, name: 'Die ersten Stufen', kurz: 'viele kleine Schlaganfälle, jeder für sich oft unbemerkt',
        text: 'Viele kleine Schlaganfälle summieren sich, jeder für sich oft unbemerkt. Der Verlauf ist treppenförmig: schubweise Verschlechterung, dann Plateau.',
        ausErkennen: 'multiinfarkt', ausBetreuung: 'multiinfarkt' },
      { id: 'summe', von: 36, bis: 72, ton: 2, name: 'Die Stufen summieren sich', kurz: 'verstreute Ausfälle: mal Sprache, mal Gang, mal Aufmerksamkeit',
        text: 'Nach und nach entsteht ein Flickenteppich aus abgestorbenen Stellen in Rinde und Marklager, bis die Leistung des Gehirns insgesamt nachlässt. Welche Fähigkeiten leiden, ist bunt gemischt, weil die Herde verteilt liegen. Häufig sind Mischformen mit Alzheimer.',
        erkennen: ['Verstreute Ausfälle: mal Sprache, mal Gang, mal Aufmerksamkeit', 'Schubweise schlechter, dazwischen stabil'],
        betreuung: ['Jede neue Verschlechterung ärztlich abklären lassen', 'Bewegung, Trinken, Rauchstopp: Das Fortschreiten lässt sich bremsen'] },
    ],
    ereignisse: [0, 9, 17, 28, 36, 47, 58, 66].map((m, i) => ({ monat: m, name: i ? 'Weiterer kleiner Infarkt (Beispiel)' : 'Erster kleiner Infarkt', dauer: 3 })),
    herde: [
      { teil: 'rinde_l', bereich: 'praefrontal', radius: 0.085, ab: 0, saat: 3 }, { teil: 'rinde_r', bereich: 'scheitel_oben', radius: 0.08, ab: 9, saat: 5 },
      { teil: 'rinde_l', bereich: 'schlaefe_seite', radius: 0.09, ab: 17, saat: 8 }, { teil: 'rinde_l', bereich: 'postzentral', radius: 0.075, ab: 28, saat: 11 },
      { teil: 'rinde_r', bereich: 'praefrontal', radius: 0.085, ab: 36, saat: 13 }, { teil: 'rinde_l', bereich: 'scheitel_unten', radius: 0.09, ab: 47, saat: 17 },
      { teil: 'rinde_l', bereich: 'hinterhaupt', radius: 0.08, ab: 58, saat: 19 }, { teil: 'rinde_l', bereich: 'broca', radius: 0.075, ab: 66, saat: 23 },
    ],
    spur: { kammern: [[0, 0], [72, 0.4]], rinde: [[0, 0], [72, 0.18]] },
    kurve: treppe([[0, 0.1], [9, 0.09], [17, 0.11], [28, 0.1], [36, 0.1], [47, 0.11], [58, 0.1], [66, 0.1]], 1),
  },

  binswanger: {
    blick: [1, 0.3, 0.35], modus: 'durchsicht', gefaesse: false, zeigeMark: true,
    achse: { von: 0, bis: 96, bezug: 'den ersten Zeichen' },
    hinweis: 'Zur Dauer nennen die Kursquellen keine Zahl. Die Monate zeigen nur das Muster: langsam über Jahre, nach jahrzehntelangem Bluthochdruck.',
    phasen: [
      { id: 'frueh', von: 0, bis: 40, ton: 1, name: 'Beginn: alles wird langsamer', kurz: 'Denken, Antrieb und Gang werden langsam; das Gedächtnis fällt anfangs weniger auf',
        text: 'Jahrzehntelanger Bluthochdruck und Arteriosklerose verdicken die feinen Arterien im Marklager. Nervenfasern und ihre Isolierschicht gehen verstreut verloren (MSD Manual). Weil die Verbindungen leiden und nicht die Rinde, wird alles langsam.',
        ausErkennen: 'binswanger', ausBetreuung: 'binswanger' },
      { id: 'verlauf', von: 40, bis: 96, ton: 2, name: 'Im Verlauf', kurz: 'Gangstörungen und Stürze, Blasenschwäche, Antriebslosigkeit',
        text: 'Typisch sind Gangstörungen und Stürze, Probleme beim Wasserhalten, Sprachprobleme und Antriebslosigkeit (Stiftung Gesundheitswissen, MSD Manual).',
        erkennen: ['Unsicherer Gang, Stürze', 'Blasenschwäche, Gefühlsausbrüche', 'Verlangsamtes Denken'],
        betreuung: ['Blutdruck ist der Hebel: Medikamente zuverlässig, Kontrollen begleiten', 'Gehen sichern, Toilettengänge planen', 'Zeit geben, Aufgaben in kleine Schritte teilen'] },
    ],
    spur: { mark: [[0, 0.12], [96, 1]], kammern: [[0, 0], [96, 0.6]] },
    herde: [
      { teil: 'mark_l', radius: 0.13, ab: 0, saat: 2, weich: 34, matt: 0.55 }, { teil: 'mark_l', radius: 0.12, ab: 6, saat: 4, weich: 34, matt: 0.55 },
      { teil: 'mark_l', radius: 0.14, ab: 16, saat: 6, weich: 34, matt: 0.55 }, { teil: 'mark_r', radius: 0.13, ab: 22, saat: 9, weich: 34, matt: 0.55 },
      { teil: 'mark_l', radius: 0.15, ab: 34, saat: 12, weich: 34, matt: 0.55 }, { teil: 'mark_l', radius: 0.13, ab: 44, saat: 15, weich: 34, matt: 0.55 },
      { teil: 'mark_r', radius: 0.14, ab: 52, saat: 18, weich: 30, matt: 0.55 }, { teil: 'mark_l', radius: 0.15, ab: 60, saat: 21, weich: 30, matt: 0.55 },
      { teil: 'mark_l', radius: 0.14, ab: 68, saat: 25, weich: 26, matt: 0.55 }, { teil: 'mark_l', radius: 0.13, ab: 74, saat: 28, weich: 22, matt: 0.55 },
    ],
    kurve: wellen(0, 96, 0.9, 0.22, 0.025, 14),
  },

  korsakow: {
    blick: [1, 0.02, 0.15], modus: 'schnitt',
    achse: { von: -3, bis: 24, start: -3, stillAnteil: 0.12, bezug: 'der akuten Phase', sekunden: 20 },
    hinweis: 'Die Monate sind ein Beispiel für das Muster: akuter Beginn, danach bleibt der Zustand meist bestehen (MSD Manual).',
    phasen: [
      { id: 'vor', von: -3, bis: 0, ton: 0, name: 'Vorher', kurz: 'Vitamin-B1-Mangel, meist durch jahrelangen Alkoholkonsum mit einseitiger Ernährung',
        text: 'Ursache ist ein schwerer Mangel an Vitamin B1 (Thiamin), meist durch jahrelangen Alkoholkonsum mit einseitiger Ernährung, seltener durch Magenoperationen, Hungern oder andere Mangelernährung (MSD Manual). Der Alkohol selbst ist nicht die unmittelbare Ursache, der Vitaminmangel ist es.',
        erkennen: ['Alkohol und Mangelernährung in der Vorgeschichte'], betreuung: ['Ernährung und Vitamine im Blick behalten'] },
      { id: 'akut', von: 0, bis: 1, ton: 3, name: 'Akute Phase (Wernicke)', kurz: 'Verwirrtheit, Augenbewegungsstörungen, Gangunsicherheit: jetzt hilft hochdosiertes Vitamin B1',
        text: 'Oft gibt es zuerst eine akute Phase, die Wernicke-Enzephalopathie, mit Verwirrtheit, Augenbewegungsstörungen und Gangunsicherheit. Sie ist mit hochdosiertem Vitamin B1 behandelbar. Kommt das zu spät, bleibt der Endzustand.',
        erkennen: ['Plötzliche Verwirrtheit', 'Störungen der Augenbewegungen', 'Breitbeiniger, unsicherer Gang'],
        betreuung: ['Neue Verwirrtheit sofort ärztlich abklären lassen, im Zweifel Notruf', 'Nichts als „Demenz halt“ abtun'] },
      { id: 'bleibt', von: 1, bis: 24, ton: 2, zeige: { text: 'Mammillarkörper und Thalamus', anker: 'tief:mamillar' }, name: 'Danach: es bleibt', kurz: 'Neues wird nicht mehr gespeichert; die Symptome bleiben meist bestehen',
        text: 'Ohne Vitamin B1 sind Zellen im Zwischenhirn abgestorben, vor allem in den Mammillarkörpern und im Thalamus, dazu in Mittellinienstrukturen des Kleinhirns (MSD Manual). Neues wird nicht mehr gespeichert, weit Zurückliegendes bleibt erhalten. Trotz Behandlung bleiben die Symptome meist bestehen (MSD Manual).',
        ausErkennen: 'korsakow', ausBetreuung: 'korsakow' },
    ],
    ereignisse: [{ monat: 0, name: 'Wernicke-Enzephalopathie' }],
    spur: {
      'tief:mamillar': [[-0.2, 0], [1, 1]], 'tief:thalamus': [[-0.2, 0], [1, 0.75]], kleinhirn: [[-0.2, 0], [1, 0.3]],
    },
    kurve: [[-3, 1], [-0.1, 0.97], [0.6, 0.42], [3, 0.47], [24, 0.47]],
  },
};

VERLAUF.mischform = {
  blick: [1, 0.05, 0.5], modus: 'durchsicht', plaques: true, gefaesse: true,
  achse: { von: -180, bis: 96, start: -180, bezug: 'den ersten Anzeichen', sekunden: 40 },
  hinweis: 'Beispielverlauf: der schleichende Alzheimer-Anteil und dazu die Stufen der Gefäßschäden. Kommen Gefäßerkrankungen dazu, treten die Alzheimer-Symptome früher auf und sind stärker ausgeprägt (DAlzG).',
  phasen: [
    { ...ALZ_STILL, text: 'Im selben Gehirn liegen zwei Ursachen nebeneinander: die Eiweißablagerungen der Alzheimer-Krankheit und geschädigte Gefäße. Beide Prozesse beginnen lange vor den ersten Anzeichen.' , erkennen: ['Von außen ist nichts zu bemerken'], betreuung: ['Gefäßbehandlung ernst nehmen: Sie bremst den behandelbaren Teil'] },
    { id: 'beginn', von: 0, bis: 48, ton: 1, name: 'Schleichend, mit Sprüngen', kurz: 'Vergesslichkeit wie bei Alzheimer, dazwischen plötzliche Verschlechterungen',
      text: 'Das Bild passt in kein Lehrbuch: Gedächtnisstörung wie bei Alzheimer, dazu Verlangsamung oder Gangstörung. Der Verlauf ist schleichend, mit plötzlichen Verschlechterungen dazwischen.',
      ausErkennen: 'mischform', ausBetreuung: 'mischform', modus: 'durchsicht' },
    { id: 'fort', von: 48, bis: 96, ton: 3, name: 'Fortgeschritten', kurz: 'zwei halbe Schäden ergeben eine schwerere Demenz',
      text: 'Beide Prozesse verstärken sich: Zwei halbe Schäden ergeben nicht eine halbe Demenz, sondern eine schwerere. Der Gefäßanteil lässt sich über die Risikofaktoren beeinflussen, der Alzheimer-Anteil lässt sich nicht aufhalten.',
      erkennen: ['Hilfe bei immer mehr Verrichtungen', 'Jede plötzliche Verschlechterung kann zum Gefäßanteil gehören oder ein Delir sein'],
      betreuung: ['Jede plötzliche Verschlechterung abklären lassen', 'Betreut wird, was der Mensch heute braucht'], modus: 'aussen' },
  ],
  ereignisse: [{ monat: 14, name: 'Kleiner Infarkt (Beispiel)', dauer: 3 }, { monat: 40, name: 'Kleiner Infarkt (Beispiel)', dauer: 3 }, { monat: 63, name: 'Kleiner Infarkt (Beispiel)', dauer: 3 }],
  herde: [
    { teil: 'rinde_l', bereich: 'scheitel_oben', radius: 0.085, ab: 14, saat: 31 }, { teil: 'rinde_l', bereich: 'praefrontal', radius: 0.09, ab: 40, saat: 37 },
    { teil: 'rinde_r', bereich: 'schlaefe_seite', radius: 0.085, ab: 63, saat: 41 },
  ],
  spur: { ...malNehmen(ALZ_SPUR, 0.85), plaques: [[-180, 0], [-60, 0.4], [36, 0.8], [96, 1]] },
  kurve: [[-180, 1], [-12, 0.97], [0, 0.9], [14, 0.8], [14.4, 0.7], [40, 0.52], [40.4, 0.42], [63, 0.24], [63.4, 0.15], [96, 0.05]],
};

/** Einträge der Liste „Verlauf: die drei Stadien“ springen in den Alzheimer-Zeitraffer. */
export const STADIUM_SPRUNG = { stadium_leicht: ['alzheimer', 14], stadium_mittel: ['alzheimer', 52], stadium_schwer: ['alzheimer', 84] };
/** Gruppen-Einträge zeigen den Zeitraffer einer typischen Form. */
export const GRUPPE_ZEIGT = { gruppe_neuro: 'alzheimer', gruppe_vask: 'multiinfarkt', gruppe_sek: 'korsakow' };

/** Stand der Medizin (geprüft am 02.12.2026). Jede Aussage steht in der genannten Quelle. */
export const STAND_2026 = {
  titel: 'Stand der Medizin 2026',
  punkte: [
    'In der EU sind seit 2025 zwei Antikörper gegen Amyloid zugelassen: Lecanemab und Donanemab. Sie bauen Amyloid-Ablagerungen ab.',
    'Die ärztliche Leitlinie schlägt sie seit März 2026 für die Frühstadien der Alzheimer-Krankheit vor. In Studien verlangsamte sich das Fortschreiten um etwa 30 Prozent.',
    'Sie kommen nur für einen Teil der Betroffenen infrage, nur in erfahrenen Zentren, und können Hirnschwellungen und Blutungen auslösen. Heilen können sie nicht.',
    'Der Gemeinsame Bundesausschuss sah im Februar 2026 für Lecanemab keinen Zusatznutzen. Ob die Kassen die Behandlung dauerhaft bezahlen, ist nicht abschließend geklärt.',
  ],
  quellen: [
    { t: 'Demenzen: Aktualisierte S3-Leitlinie ordnet neue Antikörpertherapien ein (Pressemitteilung, 09.03.2026)', u: 'https://www.dgppn.de/presse/pressemitteilungen/pressemitteilungen-2026/demenzen-aktualisierte-s3-leitlinie-ordnet-neue-antikoerpertherapien-ein.html', von: 'DGPPN und DGN' },
    { t: 'S3-Leitlinie Demenzen, Living Guideline (AWMF-Register 038-013)', u: 'https://register.awmf.org/de/leitlinien/detail/038-013', von: 'AWMF' },
    { t: 'Leqembi (Lecanemab): Anwendungsgebiet und Risiken', u: 'https://www.ema.europa.eu/en/medicines/human/EPAR/leqembi', von: 'Europäische Arzneimittel-Agentur (EMA)' },
  ],
};

/** Die beiden Erklärfilme, die Stephan als Quelle genannt hat, mit Einordnung (geprüft am 02.12.2026). */
export const FILME = [
  { t: 'Alzheimer: Eine dreidimensionale Entdeckungsreise (2013)', u: 'https://www.youtube.com/watch?v=paquj8hSdpc', von: 'Alzheimer Forschung Initiative',
    hinweis: 'Der Film erklärt Plaques und Tau-Fibrillen weiterhin richtig. Überholt ist seine Aussage, das Entfernen der Plaques bringe nichts: Seit 2025 sind zwei Antikörper zugelassen, die genau das tun und den Verlauf im Frühstadium etwas bremsen.' },
  { t: 'Alzheimer, kurz und bündig (2012)', u: 'https://www.youtube.com/watch?v=0J8GY5yWqiI', von: 'Jens Fischer',
    hinweis: 'Kurzer Überblick über Synapsen, Amyloid und Tau. Inhaltlich weiter gültig, aber ohne Diagnose- und Behandlungsstand von heute.' },
];
