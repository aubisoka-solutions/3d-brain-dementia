# -*- coding: utf-8 -*-
"""Build the viewer: bundles src/gehirn/app.js into docs/app.js and copies the stylesheet.

Usage:   npm install
         python tools/build.py

The 3D model (docs/modell.js), the audio files (docs/ton/), the fonts, index.html and branding.js are shipped
ready-made in docs/ and are not rebuilt here. To rebuild the model see tools/blender/, for the voice see tools/voice/.
Source comments are in German, because the tool was first built for a German course."""
import os, sys, shutil, pathlib, subprocess

H = pathlib.Path(__file__).resolve().parent.parent
esbuild = H / "node_modules" / ".bin" / ("esbuild.cmd" if os.name == "nt" else "esbuild")
if not esbuild.exists():
    sys.exit("esbuild not found. Run 'npm install' first.")
r = subprocess.run([str(esbuild), str(H / "src" / "gehirn" / "app.js"), "--bundle", "--format=iife", "--minify", "--target=es2020",
                    "--loader:.svg=text", "--legal-comments=none", f"--outfile={H / 'docs' / 'app.js'}"])
if r.returncode:
    sys.exit("esbuild failed. Nothing was built.")
shutil.copyfile(H / "src" / "kern" / "stil.css", H / "docs" / "stil.css")
print("Built docs/app.js and docs/stil.css. Open docs/index.html to try it.")
