# -*- coding: utf-8 -*-
"""Englische Fassung von sprechtext.py: macht aus dem englischen Text den Text, den die Stimme spricht.
Gleiche Regeln wie im Deutschen: Quellenangaben in Klammern fallen weg, Zahlen werden Wörter, Kürzel werden sprechbar.
import re
from num2words import num2words

# Angaben in Klammern, die nur Quelle sind: Sie werden nicht vorgelesen. Bei gemischten Klammern fällt nur der Quellen-Teil weg.
QUELLE = re.compile(r"^(Alzheimer Forschung Initiative|BMG|DAlzG|Infoblatt \d+a?|DGPPN und DGN|DGPPN and DGN|EMA|Hochschule Coburg|"
                    r"Coburg University of Applied Sciences|May 2024|Mai 2024|MSD Manual|Schneider et al\. 2007|Abbildung 3 im DAlzG-Heft|"
                    r"Figure 3 in the DAlzG booklet|Stiftung Gesundheitswissen|alz\.org|Brain Tour Teil 2|Brain Tour Part 2|link below|"
                    r"see the entry below|see the link below|"
                    # deutsche Eigennamen und Rechtsbegriffe: stehen zum Lesen da, gesprochen stören sie nur
                    r"Deutsche Alzheimer Gesellschaft|G-BA|in Germany: .+|Geschäftsfähigkeit and Testierfähigkeit)$", re.I)
ERSETZEN = [
    ("vitamin B1", "vitamin B one"), ("Vitamin B1", "Vitamin B one"), ("TDP-43", "T-D-P forty-three"), ("FUS", "F-U-S"), ("TIA", "T-I-A"),
    ("FTD", "F-T-D"), ("MRI", "M-R-I"), ("G-BA", "G-B-A"), ("mmHg", "millimetres of mercury"), ("112", "one, one, two"),
    ("EU", "E-U"), ("%", " percent"), ("e.g.", "for example"), ("i.e.", "that is"), ("yes/no", "yes or no"), (" & ", " and "),
]


def _klammern(text):
    def eine(m):
        teile = [t.strip() for t in m.group(1).split(",")]
        bleibt = [t for t in teile if not QUELLE.match(t)]
        return "" if not bleibt else "(" + ", ".join(bleibt) + ")"
    text = re.sub(r"\(([^()]*)\)", eine, text)
    return text.replace("(", ", ").replace(")", ",")


def _zahl(m):
    roh = m.group(0)
    if re.fullmatch(r"\d{1,3}(,\d{3})+", roh):                        # 445,000
        return num2words(int(roh.replace(",", "")), lang="en")
    if "." in roh:                                                     # 1.8
        vor, nach = roh.split(".")
        return num2words(int(vor), lang="en") + " point " + " ".join(num2words(int(z), lang="en") for z in nach)
    n = int(roh)
    if 1800 <= n <= 2099:                                              # Jahreszahl
        return num2words(n, lang="en", to="year")
    return num2words(n, lang="en")


def sprechtext(text):
    """Ein Absatz oder ein Listenpunkt als Sprechtext."""
    t = text.replace("—", ",").replace("–", ",")
    t = t.replace("„", "").replace("“", "").replace("”", "").replace('"', "").replace("‘", "").replace("’", "'")
    t = _klammern(t)
    for alt, neu in ERSETZEN:
        t = t.replace(alt, neu)
    t = re.sub(r"\d{1,3}(?:,\d{3})+|\d+\.\d+|\d+", _zahl, t)
    t = t.replace(";", ".")
    t = re.sub(r"\s+,", ",", t)
    t = re.sub(r",\s*,", ",", t)
    t = re.sub(r",\s*([.:!?])", r"\1", t)
    t = re.sub(r"([!?:]),", r"\1", t)
    t = re.sub(r"\s+([.:!?])", r"\1", t)
    t = re.sub(r"\.\s*\.", ".", t)
    t = re.sub(r"\s{2,}", " ", t).strip(" ,")
    t = re.sub(r"(^|[.!?]\s+)([a-z])", lambda m: m.group(1) + m.group(2).upper(), t)
    return t


def abschnitt(ueberschrift, inhalt, vorspann=""):
    """Ein ganzer Abschnitt: Überschrift, dann Absatz oder Liste (jeder Punkt ein Satz)."""
    teile = [vorspann] if vorspann else []
    teile.append(ueberschrift)
    for punkt in (inhalt if isinstance(inhalt, list) else [inhalt]):
        s = sprechtext(punkt)
        teile.append(s if s[-1] in ".!?" else s + ".")
    return " ".join(t.strip() for t in teile if t.strip())
