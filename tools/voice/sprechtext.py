# -*- coding: utf-8 -*-
"""Macht aus einem Kurstext den Text, den die Stimme spricht. Der Inhalt bleibt gleich, geändert wird nur die Form:
Quellenangaben in Klammern fallen weg (sie stehen im Werkzeug zum Lesen), Zahlen werden Wörter, Kürzel werden sprechbar.
Regeln und Gründe:.md."""
import re
from num2words import num2words

# Angaben, die nur Quelle sind: Sie werden nicht vorgelesen.
QUELLE = re.compile(r"^(Alzheimer Forschung Initiative|BMG|DAlzG|Infoblatt \d+a?|DGPPN und DGN|EMA|Hochschule Coburg|Mai 2024|MSD Manual|"
                    r"Schneider et al\. 2007|Abbildung 3 im DAlzG-Heft|Stiftung Gesundheitswissen|alz\.org|Brain Tour Teil 2|Link unten|siehe den Eintrag darunter)$")
# Wörter in Großbuchstaben, die im Text nur betont sind (die Stimme würde sie sonst buchstabieren)
BETONT = ["EINE", "FRÜHER", "HÄUFIGSTE", "KLINISCHE", "NICHT", "REINE", "STÄRKER", "UND", "UNTER", "WELCHE", "WELCHEM", "WIE", "WO", "ZUERST"]
ERSETZEN = [
    ("Vitamin-B1-Mangel", "Vitamin-B-eins-Mangel"), ("Vitamin B1", "Vitamin B eins"), ("TDP-43", "T-D-P dreiundvierzig"), ("FUS", "F-U-S"), ("TIA", "T-I-A"),
    ("mmHg", "Millimeter Quecksilbersäule"), ("Ja/Nein", "Ja-Nein"), ("sofort 112", "sofort eins, eins, zwei"), ("112", "eins, eins, zwei"),
    (" von 100", " von hundert"), ("EU", "E-U"), ("FAST-Test", "Fast-Test"), ("AHA-Zeichen", "Aha-Zeichen"),
]


def _klammern(text):
    def eine(m):
        teile = [t.strip() for t in m.group(1).split(",")]
        bleibt = [t for t in teile if not QUELLE.match(t)]
        return "" if not bleibt else "(" + ", ".join(bleibt) + ")"
    text = re.sub(r"\(([^()]*)\)", eine, text)
    # was an Klammern übrig ist, wird ein Einschub
    text = text.replace("(", ", ").replace(")", ",")
    return text


def _zahl(m):
    roh = m.group(0)
    if re.fullmatch(r"\d{1,3}(\.\d{3})+", roh):                      # 445.000
        return num2words(int(roh.replace(".", "")), lang="de")
    if "," in roh:                                                     # 1,8
        vor, nach = roh.split(",")
        return num2words(int(vor), lang="de") + " Komma " + " ".join(num2words(int(z), lang="de") for z in nach)
    n = int(roh)
    if 1800 <= n <= 2099:                                              # Jahreszahl
        return num2words(n, lang="de", to="year")
    return num2words(n, lang="de")


def sprechtext(text):
    """Ein Absatz oder ein Listenpunkt als Sprechtext."""
    t = text.replace("—", ",").replace("–", ",")
    t = _klammern(t)
    t = t.replace("„", "").replace("“", "").replace("”", "").replace('"', "")
    for wort in BETONT:
        t = re.sub(r"\b" + wort + r"\b", wort.lower(), t)
    for alt, neu in ERSETZEN:
        t = t.replace(alt, neu)
    t = re.sub(r"\d{1,3}(?:\.\d{3})+|\d+,\d+|\d+", _zahl, t)
    t = t.replace(";", ".")
    # Satzzeichen aufräumen, die durch das Entfernen entstanden sind
    t = re.sub(r"\s+,", ",", t)
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r",\s*([.:!?])", r"\1", t)
    t = re.sub(r"([!?:]),", r"\1", t)
    t = re.sub(r"\s+([.:!?])", r"\1", t)
    t = re.sub(r"\.\s*\.", ".", t)
    t = re.sub(r"\s{2,}", " ", t).strip(" ,")
    t = re.sub(r"(^|[.!?]\s+)([a-zäöü])", lambda m: m.group(1) + m.group(2).upper(), t)  # Satzanfang groß
    return t


def abschnitt(ueberschrift, inhalt, vorspann=""):
    """Ein ganzer Abschnitt: Überschrift, dann Absatz oder Liste (jeder Punkt ein Satz)."""
    teile = [vorspann] if vorspann else []
    teile.append(ueberschrift)
    if isinstance(inhalt, list):
        for punkt in inhalt:
            s = sprechtext(punkt)
            teile.append(s if s[-1] in ".!?" else s + ".")
    else:
        s = sprechtext(inhalt)
        teile.append(s if s[-1] in ".!?" else s + ".")
    return " ".join(t.strip() for t in teile if t.strip())
