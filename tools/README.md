# Tools

Everything in this folder is optional. The finished tool is in `docs/` and works without any of it.
Source comments are in German, because the tool was first built for a German course.

## build.py

Bundles the viewer (`src/`) into `docs/app.js` and copies the stylesheet.

```
npm install
python tools/build.py
```

## voice/

How the voice-over was made. `sprechtext.py` (German) and `sprechtext_en.py` (English) turn the written text into
the spoken text: source notes in parentheses are dropped, numbers become words, abbreviations become speakable.
`erzeugen.py` sends each section to ElevenLabs, converts the result to AAC and checks it by listening with Whisper.

To use your own voice you need your own ElevenLabs account. The script expects the folder layout of the original
project (`ton/` next to `src/`), a voice id of your own in `STIMME` and your API key in the environment variable
`ELEVENLABS_API_KEY`. Never put the key into a file.

A new language needs three things: the texts (`src/gehirn/inhalt.en.json`, `forschung.en.json`, `verlauf.en.js`
are the pattern), the words of the user interface (`src/gehirn/ui.en.js`) and, if you like, a voice.
If you want us to do that for you: info@aubisoka.de

## blender/

Scripts for Blender 5.x (run without a window) that turn the nervous-system file of
[Z-Anatomy](https://github.com/LluisV/Z-Anatomy) into the model of this tool: split into regions, weld, simplify,
compute the shading and write `modell_gehirn.js`. Order:

```
blender -b --python tools/blender/gehirn_roh.py -- <NervousSystem.fbx> work/gehirn_roh.blend work/pictures
blender -b --python tools/blender/fbx_zu_blend.py -- <CardioVascular.fbx> work/cardio_roh.blend
blender -b work/cardio_roh.blend --python tools/blender/gehirn_adern.py -- <project folder>
blender -b work/gehirn_roh.blend --python tools/blender/gehirn_bauen.py -- <project folder>
```

The scripts expect the folder layout of the original project (`arbeit/`, `web/`). Adjust the paths at the top of
each script. The resulting model stays under CC BY-SA 4.0, like Z-Anatomy.
