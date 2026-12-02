# -*- coding: utf-8 -*-
"""Vertont alle Krankheiten (Körper) und alle Demenzformen (Gehirn) mit Stephans ElevenLabs-Stimme.

  python ton/erzeugen.py plan             zeigt Stücke, Zeichen und was schon da ist (kostet nichts)
  python ton/erzeugen.py text <schlüssel>  zeigt den Sprechtext eines Stücks (kostet nichts)
  python ton/erzeugen.py los [n]          erzeugt, was fehlt (höchstens n Stücke); schon Erzeugtes wird nie neu bezahlt
  python ton/erzeugen.py fertig           wandelt nach AAC, misst die Dauer, schreibt src/ton.json
  python ton/erzeugen.py hoeren [n]       hört mit Whisper gegen (alle oder n Stücke) und nennt die schlechtesten

Der Schlüssel steht NUR in der Windows-Variable ELEVENLABS_API_KEY und wird nie ausgegeben.
Stimme und Einstellungen: Warum so: reference_koerper_3d_blender.md §Ton."""
import sys, os, json, hashlib, pathlib, time, subprocess, shutil, urllib.request, urllib.error, concurrent.futures, re, difflib

sys.stdout.reconfigure(encoding="utf-8")
H = pathlib.Path(__file__).parent
P = H.parent
sys.path.insert(0, str(H))
from sprechtext import abschnitt, sprechtext
import sprechtext_en

STIMME = "YOUR_VOICE_ID"  # put the id of your own ElevenLabs voice here
MODELL = "eleven_multilingual_v2"
EINST = {"stability": 0.55, "similarity_boost": 0.85, "style": 0.2, "use_speaker_boost": True}
ROH, AAC = H / "roh", H / "aac"
KOPF = {"was": "Was ist das?", "wie": "Wie entsteht es?", "warum": "Warum schadet es?", "erkennen": "Woran erkenne ich es?",
        "betreuung": "Für die Betreuung.", "zahlen": "In Zahlen."}
KOPF_FORSCHUNG = {"was": "Was man früher versucht hat.", "wie": "Was es heute gibt.", "warum": "Woran geforscht wird: Tau und Coburg.",
                  "erkennen": "Was noch offen ist.", "betreuung": "Für die Betreuung."}
FELDER = ["was", "wie", "warum", "erkennen", "betreuung", "zahlen"]
# Englisch: gleiche Überschriften wie im Wörterbuch der Oberfläche (src/gehirn/ui.en.js)
KOPF_EN = {"was": "What is it?", "wie": "How does it develop?", "warum": "Why does it do harm?", "erkennen": "How do I recognise it?",
           "betreuung": "For carers.", "zahlen": "In numbers."}
KOPF_FORSCHUNG_EN = {"was": "What was tried in the past.", "wie": "What is available today.",
                     "warum": "What research is working on: tau and Coburg.", "erkennen": "What is still open.", "betreuung": "For carers."}


def stuecke():
    """Alle Stücke: {schlüssel: sprechtext}. Schlüssel = werk:eintrag:feld (k = Körper, g = Gehirn)."""
    lies = lambda p: json.loads((P / p).read_text(encoding="utf-8"))
    aus = {}

    def eintrag(werk, e, kopf):
        for feld in FELDER:
            inhalt = e["text"].get(feld) if feld != "zahlen" else e.get("zahlen")
            if not inhalt:
                continue
            vorspann = sprechtext(e["name"]) + "." if feld == "was" else ""
            aus[f"{werk}:{e['id']}:{feld}"] = abschnitt(kopf[feld], inhalt, vorspann)

    for e in lies("src/koerper/inhalt.alt.json")["krankheiten"]:
        eintrag("k", e, KOPF)
    for e in lies("src/gehirn/inhalt.alt.json")["formen"]:
        eintrag("g", e, KOPF)
    for e in lies("src/gehirn/forschung.json")["eintraege"]:
        eintrag("g", e, KOPF_FORSCHUNG)

    # Englisch (nur das Gehirn): eigene Texte, eigene Sprechregeln, Schlüssel „ge“
    def eintrag_en(e, kopf):
        for feld in FELDER:
            inhalt = e["text"].get(feld) if feld != "zahlen" else e.get("zahlen")
            if not inhalt:
                continue
            vorspann = sprechtext_en.sprechtext(e["name"]) + "." if feld == "was" else ""
            aus[f"ge:{e['id']}:{feld}"] = sprechtext_en.abschnitt(kopf[feld], inhalt, vorspann)
    if (P / "src/gehirn/inhalt.en.json").exists() and (P / "src/gehirn/forschung.en.json").exists():
        for e in lies("src/gehirn/inhalt.en.json")["formen"]:
            eintrag_en(e, KOPF_EN)
        for e in lies("src/gehirn/forschung.en.json")["eintraege"]:
            eintrag_en(e, KOPF_FORSCHUNG_EN)
    return aus


def kennung(text):
    return hashlib.sha1(json.dumps([STIMME, MODELL, EINST, text], ensure_ascii=False, sort_keys=True).encode("utf-8")).hexdigest()[:14]


def sprich(text, ziel):
    """Ein Aufruf bei ElevenLabs. Gibt None zurück oder eine Fehlermeldung (ohne Schlüssel)."""
    koerper = json.dumps({"text": text, "model_id": MODELL, "voice_settings": EINST}, ensure_ascii=False).encode("utf-8")
    anfrage = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{STIMME}?output_format=mp3_44100_128", data=koerper,
                                     headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json", "Accept": "audio/mpeg"})
    for versuch in range(4):
        try:
            with urllib.request.urlopen(anfrage, timeout=180) as a:
                daten = a.read()
            if len(daten) < 2000:
                return "Antwort zu klein (%d Bytes)" % len(daten)
            ziel.write_bytes(daten)
            return None
        except urllib.error.HTTPError as f:
            try:
                d = json.loads(f.read().decode("utf-8", "replace")).get("detail", {})
                meldung = (d.get("status", "") + ": " + d.get("message", "")) if isinstance(d, dict) else str(d)
            except Exception:
                meldung = ""
            if f.code in (429, 500, 502, 503) and versuch < 3:
                time.sleep(4 * (versuch + 1)); continue
            return f"HTTP {f.code} {meldung}"[:300]
        except Exception as f:
            if versuch < 3:
                time.sleep(4 * (versuch + 1)); continue
            return "Verbindung: " + str(f)[:200]


def ffmpeg():
    w = shutil.which("ffmpeg") or "ffmpeg"
    if not pathlib.Path(w).exists() and not shutil.which("ffmpeg"):
        sys.exit("ffmpeg nicht gefunden. Nichts umgewandelt.")
    return w


def main():
    befehl = sys.argv[1] if len(sys.argv) > 1 else "plan"
    ROH.mkdir(exist_ok=True); AAC.mkdir(exist_ok=True)
    alle = stuecke()
    ids = {k: kennung(t) for k, t in alle.items()}
    fehlt = [k for k in alle if not (ROH / (ids[k] + ".mp3")).exists()]

    if befehl == "plan":
        z = lambda ks: sum(len(alle[k]) for k in ks)
        je = lambda kz: sum(1 for k in alle if k.split(":")[0] == kz)
        print(f"Stücke: {len(alle)} ({je('k')} Körper, {je('g')} Gehirn deutsch, {je('ge')} Gehirn englisch)")
        print(f"Zeichen gesamt: {z(alle)}  (rund {round(z(alle) / 15 / 60)} Minuten Sprechzeit)")
        print(f"Schon erzeugt: {len(alle) - len(fehlt)} Stücke. Noch zu erzeugen: {len(fehlt)} Stücke, {z(fehlt)} Zeichen (das kostet bei ElevenLabs so viele Zeichen).")
        print("Stimme", STIMME, "| Modell", MODELL, "| Schlüssel in der Umgebung:", "ja" if os.environ.get("ELEVENLABS_API_KEY") else "NEIN")
        return
    if befehl == "text":
        for k in sys.argv[2:]:
            print(f"--- {k} ({len(alle[k])} Zeichen, {ids[k]})\n{alle[k]}\n")
        return
    if befehl == "los":
        if not os.environ.get("ELEVENLABS_API_KEY"):
            sys.exit("ELEVENLABS_API_KEY fehlt in der Umgebung. Nichts erzeugt.")
        grenze = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else len(fehlt)
        auswahl = [k for k in fehlt if (len(sys.argv) < 4 or k in sys.argv[3:])][:grenze] if len(sys.argv) < 4 else [k for k in sys.argv[3:] if k in fehlt]
        print(f"Erzeuge {len(auswahl)} Stücke, {sum(len(alle[k]) for k in auswahl)} Zeichen …", flush=True)
        ok, fehler, stopp = 0, [], False

        def eins(k):
            return k, sprich(alle[k], ROH / (ids[k] + ".mp3"))
        with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
            laeufe = [pool.submit(eins, k) for k in auswahl]
            for l in concurrent.futures.as_completed(laeufe):
                k, f = l.result()
                if f:
                    fehler.append((k, f))
                    if "quota" in f.lower() or "401" in f:
                        stopp = True
                        for r in laeufe:
                            r.cancel()
                else:
                    ok += 1
                    if ok % 20 == 0:
                        print(f"  {ok} fertig", flush=True)
        print(f"ERZEUGT: {ok} von {len(auswahl)}. Fehler: {len(fehler)}")
        for k, f in fehler[:8]:
            print("  FEHLER", k, "→", f)
        if stopp:
            print("ABGEBROCHEN: Guthaben oder Rechte bei ElevenLabs reichen nicht. Das Erzeugte bleibt erhalten, ein neuer Lauf macht dort weiter.")
        return
    if befehl == "fertig":
        ff = ffmpeg()
        probe = str(pathlib.Path(ff).with_name("ffprobe.exe")) if ff.lower().endswith(".exe") else "ffprobe"
        manifest, sekunden, fehlend = {}, 0.0, []
        for k, t in alle.items():
            mp3, mp4 = ROH / (ids[k] + ".mp3"), AAC / (ids[k] + ".mp4")
            if not mp3.exists():
                fehlend.append(k); continue
            if not mp4.exists():
                r = subprocess.run([ff, "-y", "-v", "error", "-i", str(mp3), "-af", "loudnorm=I=-18:TP=-1.5:LRA=11", "-ar", "44100", "-ac", "1",
                                    "-c:a", "aac", "-b:a", "56k", "-movflags", "+faststart", str(mp4)], capture_output=True, text=True)
                if r.returncode:
                    sys.exit(f"ffmpeg ist bei {k} gescheitert: {r.stderr[:300]}")
            d = float(subprocess.run([probe, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)], capture_output=True, text=True).stdout.strip() or 0)
            manifest[k] = {"id": ids[k], "s": round(d, 1)}
            sekunden += d
        ziel = P / "src" / "ton.json"
        ziel.write_text(json.dumps({"stimme": "Stephan (ElevenLabs)", "modell": MODELL, "stuecke": manifest}, ensure_ascii=False, indent=0), encoding="utf-8")
        gr = sum((AAC / (m["id"] + ".mp4")).stat().st_size for m in manifest.values())
        print(f"FERTIG: {len(manifest)} Stücke, {sekunden / 60:.1f} Minuten, {gr / 1e6:.1f} MB AAC → {ziel}")
        if fehlend:
            print(f"UNVOLLSTÄNDIG: {len(fehlend)} Stücke haben noch keinen Ton, z. B. {fehlend[:5]}. Im Werkzeug fehlt dort der Vorlese-Knopf.")
        return
    if befehl == "hoeren":
        from faster_whisper import WhisperModel
        try:  # Grafikkarte, sparsam (int8): andere Programme teilen sich den Speicher
            modell = WhisperModel("medium", device="cuda", compute_type="int8")
            list(modell.transcribe(str(next(ROH.glob("*.mp3"))), language="de", beam_size=1)[0])
            print("Whisper medium auf der Grafikkarte", flush=True)
        except Exception as f:
            print("Grafikkarte nicht nutzbar (" + str(f)[:80] + "), nehme den Prozessor mit dem kleineren Modell", flush=True)
            modell = WhisperModel("small", device="cpu", compute_type="int8")
        norm = lambda s, en: re.sub(r"[^a-zäöüß ]", " ", (sprechtext_en.sprechtext if en else sprechtext)(s).lower().replace("-", " ")).split()
        vorhanden = [k for k in alle if (ROH / (ids[k] + ".mp3")).exists()]
        if len(sys.argv) > 2 and sys.argv[2].isdigit():
            vorhanden = vorhanden[:: max(1, len(vorhanden) // int(sys.argv[2]))][: int(sys.argv[2])]
        elif len(sys.argv) > 2 and sys.argv[2] in ("k", "g", "ge"):   # nur eine Tonspur
            vorhanden = [k for k in vorhanden if k.split(":")[0] == sys.argv[2]]
        elif len(sys.argv) > 2:
            vorhanden = [k for k in sys.argv[2:] if k in vorhanden]
        ergebnis = {}
        for i, k in enumerate(vorhanden):
            en = k.startswith("ge:")
            teile, _ = modell.transcribe(str(ROH / (ids[k] + ".mp3")), language="en" if en else "de", beam_size=3)
            gehoert = " ".join(t.text for t in teile)
            a, b = norm(alle[k], en), norm(gehoert, en)
            sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
            abw = [(" ".join(a[i1:i2]), " ".join(b[j1:j2])) for art, i1, i2, j1, j2 in sm.get_opcodes() if art != "equal"]
            ergebnis[k] = {"quote": round(sm.ratio(), 3), "abweichungen": abw[:12]}
            if (i + 1) % 25 == 0:
                print(f"  {i + 1} gehört", flush=True)
        (H / "pruefung.json").write_text(json.dumps(ergebnis, ensure_ascii=False, indent=1), encoding="utf-8")
        reihe = sorted(ergebnis.items(), key=lambda x: x[1]["quote"])
        mittel = sum(v["quote"] for v in ergebnis.values()) / max(1, len(ergebnis))
        print(f"GEHÖRT: {len(ergebnis)} Stücke, mittlere Übereinstimmung {mittel:.3f}, schlechtestes {reihe[0][1]['quote'] if reihe else '-'}")
        for k, v in reihe[:10]:
            print(f"  {v['quote']:.3f} {k}: " + " | ".join(f"„{x}“→„{y}“" for x, y in v["abweichungen"][:5]))
        return
    sys.exit("Unbekannter Befehl. Möglich: plan, text, los, fertig, hoeren")


if __name__ == "__main__":
    main()
