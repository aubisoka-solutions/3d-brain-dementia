// Vorlesen: eine aufgenommene Stimme je Textabschnitt (KI-Stimme, erzeugt aus Stephans Stimme).
// Stücke und Dauer: src/ton.json (schreibt ton/erzeugen.py). Dateien: ton/<id>.mp4 im Paket; die Ein-Datei-Fassung trägt sie in window.VL3D_TON.
import TON from '../ton.json';
import { el, icon, knopf, fuelle } from './ui.js';
import { t } from './sprache.js';

const adresse = (id) => (window.VL3D_TON && window.VL3D_TON[id] ? 'data:audio/mp4;base64,' + window.VL3D_TON[id] : 'ton/' + id + '.mp4');
export function minuten(sekunden) {
  const s = Math.round(sekunden);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' ' + t('Min.');
}

/** Spielt eine Reihe von Stücken nacheinander. reihe: [{ eintrag, feld, titel }]. beiWechsel(art): stueck, pause, stopp, ende, fehler. */
export class Sprecher {
  constructor(werk, beiWechsel) {
    this.werk = werk; this.beiWechsel = beiWechsel || (() => {});
    this.reihe = []; this.i = -1; this.laeuft = false; this.fehler = false;
    this.audio = typeof Audio === 'function' ? new Audio() : null;
    if (this.audio) {
      this.audio.preload = 'auto';
      this.audio.addEventListener('ended', () => { if (this.i >= 0) this._starte(this.i + 1); });
      this.audio.addEventListener('error', () => { if (this.i >= 0) this._scheitert(); });
    }
  }
  get kann() { return !!this.audio; }
  stueck(eintrag, feld) { return TON.stuecke[this.werk + ':' + eintrag + ':' + feld] || null; }
  gibt(eintrag, feld) { return !!this.stueck(eintrag, feld); }
  sekunden(reihe) { return reihe.reduce((s, r) => s + ((this.stueck(r.eintrag, r.feld) || {}).s || 0), 0); }
  get jetzt() { return this.i >= 0 ? this.reihe[this.i] : null; }
  spiele(reihe, ab) {
    this.reihe = reihe.filter((r) => this.gibt(r.eintrag, r.feld));
    this.fehler = false;
    this._starte(Math.max(0, ab || 0));
  }
  _starte(i) {
    if (!this.audio || i >= this.reihe.length) return this.stopp(true);
    this.i = i; this.laeuft = true;
    const r = this.reihe[i];
    this.audio.src = adresse(this.stueck(r.eintrag, r.feld).id);
    const lauf = this.audio.play();
    if (lauf && lauf.catch) lauf.catch((f) => { if (f && f.name !== 'AbortError' && this.reihe[this.i] === r) this._scheitert(); });
    this.beiWechsel('stueck');
  }
  umschalten() {
    if (!this.jetzt) return;
    if (this.laeuft) this.audio.pause();
    else { const lauf = this.audio.play(); if (lauf && lauf.catch) lauf.catch(() => {}); }
    this.laeuft = !this.laeuft;
    this.beiWechsel('pause');
  }
  stopp(zuEnde) {
    const war = this.i >= 0;
    this.i = -1; this.reihe = []; this.laeuft = false;
    if (this.audio) this.audio.pause();
    if (war) this.beiWechsel(zuEnde ? 'ende' : 'stopp');
  }
  _scheitert() {
    this.i = -1; this.reihe = []; this.laeuft = false; this.fehler = true;
    this.beiWechsel('fehler');
  }
}

/** Leiste „Vorlesen“. start(): Die App startet selbst, weil nur sie weiß, ab welchem Stück. Gibt null zurück, wenn es zu keinem Stück Ton gibt. */
export function tonLeiste(sp, reihe, start, wort) {
  const da = reihe.filter((r) => sp.gibt(r.eintrag, r.feld));
  if (!sp.kann || !da.length) return null;
  const e = el('div.ton', { role: 'group', 'aria-label': 'Vorlesen' });
  e.mal = () => {
    const j = sp.jetzt;
    const nr = j ? da.findIndex((r) => r.eintrag === j.eintrag && r.feld === j.feld) : -1;
    e.classList.toggle('ton-an', nr >= 0);
    if (nr < 0) {
      fuelle(e, el('button.kn.kn-ton', { type: 'button', onclick: start }, icon('laut'), el('span', { text: wort || 'Vorlesen' })),
        sp.fehler ? el('span.ton-text.ton-fehler', { text: 'Der Ton lässt sich gerade nicht abspielen.' })
          : el('span.ton-text', { text: minuten(sp.sekunden(da)) + ' · ' + t('KI-Stimme von Stephan') }));
      return;
    }
    fuelle(e, el('button.kn.kn-ton', { type: 'button', onclick: () => sp.umschalten() }, icon(sp.laeuft ? 'pause' : 'play'), el('span', { text: sp.laeuft ? 'Pause' : 'Weiter' })),
      knopf('rund', 'Vorlesen beenden', 'stopp', null, () => sp.stopp()),
      el('span.ton-text', { 'aria-live': 'polite', text: t('Teil') + ' ' + (nr + 1) + ' ' + t('von') + ' ' + da.length + (da[nr].titel ? ': ' + da[nr].titel : '') }));
  };
  e.mal();
  return e;
}
