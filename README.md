<p align="center">
  <a href="https://aubisoka.de"><img src="media/aubisoka-logo.png" alt="Aubisoka: Aufklärung durch Bildung und soziale Kampagnen" height="96"></a>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <a href="https://pflavi.de"><img src="media/pflavi-logo.png" alt="Pflavi" height="64"></a>
</p>

# 3D Brain: Dementia Explained

A free, interactive 3D brain that shows the forms of dementia and how they progress over time.
In English and German, with voice-over. It runs in any browser, on a phone and on a projector.

**[Try the live demo](https://aubisoka-solutions.github.io/3d-brain-dementia/)** ·
**[Download as ZIP](https://github.com/aubisoka-solutions/3d-brain-dementia/releases/latest/download/3d-brain-dementia.zip)** ·
**[Deutsche Fassung dieser Seite](README.de.md)**

<p align="center"><img src="media/demo.gif" alt="Screen recording: turning the 3D brain, playing the Alzheimer's time-lapse and starting the voice-over" width="760"></p>

## Our goal

**Alzheimer societies worldwide should use this for free.**

Dementia is hard to explain with words alone. A brain that you can turn, open and watch over the years makes it
easier to understand what happens, where it starts and why the person changes. That is what this tool is for:
talks, courses for family carers, training for care staff, information stands and websites.

## What it does

- **A real 3D brain.** Turn it with one finger, zoom with two, and move right inside. Three views: outside,
  see-through (hippocampus, ventricles, deep nuclei) and a section through the middle.
- **Time-lapse with a month bar.** Nine courses of disease: Alzheimer's disease, two forms of frontotemporal
  dementia, dementia with Lewy bodies, stroke, multi-infarct dementia, Binswanger's disease, Korsakoff syndrome
  and mixed dementia. The affected regions fade and shrink as the months pass. The time axes are example
  courses within the ranges given by the sources, and they are labelled as such.
- **Healthy next to affected.** One button splits the picture: on the left the healthy brain, on the right the
  stage in the course of the disease. Drag the handle to compare, in every view.
- **A look inside the cell.** For Alzheimer's disease and mixed dementia, a symbolic picture of three nerve cells
  follows the month bar: amyloid plaques between the cells, tau tangles inside them, connections that break,
  cells that die. It is marked as a symbolic picture and not to scale.
- **Plain texts for carers.** For each form: what it is, how it develops, why it does harm, how you recognise it
  and what helps in daily care. Plus seven brain regions and a guided tour in ten steps.
- **Research, honestly.** One entry explains what was tried in the past, what is available today and what
  research is working on, including what is still open.
- **Voice-over in two languages.** Every form of dementia can be read aloud, section by section, in English and
  in German. The voice is an AI voice generated from the author's own voice, and it is labelled as such.
- **Portrait and landscape.** The same file adapts to phones (9:16) and to 16:9 screens and projectors.
- **Private by design.** No tracking, no cookies, no requests to other servers. It works offline.

## How to use it

1. **Just open it:** use the [live demo](https://aubisoka-solutions.github.io/3d-brain-dementia/). Add `?lang=en`
   or `?lang=de` to the address to fix the language.
2. **Offline or on your own website:** download the
   [ZIP](https://github.com/aubisoka-solutions/3d-brain-dementia/releases/latest/download/3d-brain-dementia.zip),
   unzip it and open `index.html`. To put it online, upload the folder to your web server.
3. **Embed it in a page:**
   ```html
   <iframe src="https://your-site.example/3d-brain-dementia/index.html?lang=en"
           style="width:100%;aspect-ratio:16/9;border:0" allow="autoplay" title="3D brain: dementia explained"></iframe>
   ```
4. **Use your own logo:** open `branding.js`, put your logo file into the folder `branding` and change the entry.
   Nothing else needs to be touched.

## Licence and fair play

You may use, share and adapt this tool free of charge, also in your own courses and on your own website.

- **You may replace our logos with your own.**
- **Please give fair-play credit to the person who created it:** *Stephan Förster, Aubisoka (aubisoka.de)*,
  either on the tool itself or in your list of sources.
- Texts, audio and the 3D model are licensed under **CC BY-SA 4.0** (attribution, share alike). If you change
  them and pass them on, please do so under the same licence. Share-alike is required because the 3D model is
  derived from the open atlas Z-Anatomy.
- The program code is licensed under the **MIT License**.
- The names and logos "Aubisoka" and "Pflavi" belong to Aubisoka. They are not part of the free licence.
  You may show them unchanged as part of the tool, or remove them.

Details: [LICENSE](LICENSE) and [CREDITS.md](CREDITS.md).

## Need something adapted?

We offer customisations for a fair fee: further languages, your own content, your own design, integration into
your learning platform. Just contact me here: **[info@aubisoka.de](mailto:info@aubisoka.de)**

## Who we are

For ten years we have been creating media for social organisations that raise awareness of dementia and of the
importance of psychosocial care and support in nursing. We are also glad to support other social and ecological
fringe and niche topics.

We are currently building a learning platform. It is meant to help non-profit associations and NPOs without
political interests to show their commitment and to pass on knowledge in the spirit of education.

And before there was the "Pflegecockpit" in Germany, we had already built a tool of our own: **Pflavi**
([pflavi.de](https://pflavi.de), we are building the website right now).

*Stephan Förster, Aubisoka*

## Please note

- This tool is for education. It does not replace medical advice.
- The content follows German and international sources, among them the information sheets of the German
  Alzheimer Society (DAlzG), the MSD Manual and the Alzheimer's Association. Every statement points to its source with a footnote; the full list is in [SOURCES.md](SOURCES.md).
- Some facts apply to Germany only (figures, approvals, the German guideline). They are marked in the text.
- State of medicine and research: December 2026.
- The English texts are a translation of the German originals. If you find a mistake, please tell us.

## For developers

```
docs/        the finished tool (this folder is the live demo and the content of the ZIP)
src/         source code (three.js viewer, texts in German and English, time-lapse data)
tools/       build script, voice-over scripts, Blender scripts that prepare the 3D model
media/       logos, screenshots, the GIF and the preview image (social-preview.png) for this page
```

Build: `npm install`, then `python tools/build.py`. The result is written to `docs/`.
The Blender scripts need Blender 5.x and the nervous-system file of [Z-Anatomy](https://github.com/LluisV/Z-Anatomy).

## Thanks

The 3D model is based on **Z-Anatomy**, the libre 3D atlas of anatomy (CC BY-SA 4.0), which is derived from
**BodyParts3D**, © The Database Center for Life Science (CC BY-SA 2.1 Japan). The viewer uses **three.js**,
icons from **Heroicons** and the typefaces **Manrope** and **Sora**.
