# File format

A Modular Papers project is a folder of plain-text files. Everything the app does is
saved back into these files, so you can edit them in any editor, keep them in git and
review changes like code. The citation library has a folder of its own, which
[citation-manager/library-format.md](citation-manager/library-format.md) describes.

```
my-project/
  project.yaml              # title, authors, bibliography, default citation style
  references.bib            # BibTeX / BibLaTeX, e.g. exported from Zotero
  modules/                  # every .md file below here is a module (except .md table files, see below)
    sections/introduction.md
    results/growth/module.md
    results/growth/growth.png
    results/growth/rates.csv
  documents/                # one manifest per output document
    journal.yaml
    thesis-ch3.yaml
  responses/                # letters of response to reviewers, one per submission
  cover-letters/            # the cover letter of each document
  graphical-abstracts/      # the graphical abstract of each document that has one
  build/                    # exports (safe to delete, ignore in git)
```

## project.yaml

```yaml
format: 1                      # the version of the file format, 1 to 6 (see Format version)
title: Hypoxia rewires central metabolism in Escherichia coli
authors:
  - name: Ana Ferreira
    affiliation: Institute of Example Microbiology   # or a list of several
    orcid: 0000-0002-1825-0097   # optional; or https://orcid.org/0000-0002-1825-0097
    email: ana.ferreira@example.org   # optional
    corresponding: true        # optional; one or more authors
    equalContribution: true    # optional; marks the author †
    roles: [Conceptualization, Investigation]   # optional; CRediT roles (see Statements)
  - Tomás Lindqvist            # a plain string works too
bibliography: references.bib   # default
csl: nature                    # a bundled style's name, or the path of a .csl file (see Citation style)
modulesDir: modules            # default
documentsDir: documents        # default
graphs:                        # optional: the style of every graph drawn from data (see Graph styles)
  colours: ["#0072B2", "#D55E00"]
  fill: gray
  fontSize: 8
```

Affiliations are printed under the author names, numbered (¹, ²) when there is more than one.
An author with a list of affiliations carries each of their numbers, separated by commas.
The byline marks a `corresponding` author \*, and the line under the affiliations reads
"\*Correspondence:" with each corresponding author's name and `email`. Authors with
`equalContribution` are marked †, with the note "†These authors contributed equally to this
work." An `orcid` prints as an **iD** after the name, linked to the author's ORCID record; its
last character is checked as the iD's check digit. An author key of the wrong form (an `orcid`
that fails the check, `corresponding: yes please`) is reported, and the author is printed
without it. A key of your own under an author, such as `phone:`, stays in the file when the
editor saves the list.
`bibliography` may also name a `.bib` file outside the paper folder, such as `../library.bib`,
which several papers can share. The app reads it, adds references to it and keeps its earlier
versions, provided that its name ends in `.bib` and that it is on a drive of the computer (see
[Files outside the paper folder](#files-outside-the-paper-folder)).
Hidden folders (names starting with a dot) and `node_modules` are skipped when looking for modules.

### Format version

`format` is the version of the paper's file format, which this file describes. Papers made with
1.0 are format 1, and so are papers made with the betas, which keep no `format` key. Later
versions of the app open every paper of format 1:

- A key that a later version adds, and that an earlier version may pass over, keeps the format
  number. An earlier version then leaves the key as written when it saves the file.
- A change that would make an earlier version misread a paper raises the number. The later
  version upgrades each older paper as it opens it, after copying the paper's text files (YAML,
  Markdown, BibTeX, CSV and TSV, among others) to `.modpaper/upgrades/<time> format <number>/`.
- A version leaves a paper of a newer format than its own as it is: it names the paper's format
  and asks for the newer version. Should a co-author's newer version raise the format of a paper
  open in an earlier one, the earlier one saves nothing more to it.
- A project.yaml with a mistake in its YAML, such as the marks of a Git merge, still shows its
  `format:` lines. The highest number counts.
- Changes wait while project.yaml is there and cannot be read.

**Format 2** adds the figure composer's `shapes:`, a `panel:` that a label, an arrow or a shape
moves with, and an arrow's `dash:` and `opacity:` (see
[Figures arranged from panels](#figures-arranged-from-panels)); and a module's `datasets:`, a
figure's or a panel's `graph:`, and the `@stat:` and `@data:` references that print results in
the text (see [Data, tests and graphs](#data-tests-and-graphs)); and a figure's `planned: true`,
for a figure still to be made. Version 1.0 would print such a
figure without them, so a paper becomes format 2 only once it uses one of these keys, and opening
it changes nothing. The first save of a module with one of them copies the paper's text files to
`.modpaper/upgrades/<time> format 1/`, then writes `format: 2` to project.yaml before the module.
A paper without them stays format 1 and opens in version 1.0. A format-1 paper whose modules hold
these keys, typed in by hand, is reported until project.yaml says `format: 2`.

Version 1.2 adds a graph's `style:` and project.yaml's `graphs:` (see
[Graph styles](#graph-styles)), which version 1.1 passes over, so they keep the format number:
version 1.1 draws such a graph in the house style, from the same data, and keeps both keys as
written when it saves the module or project.yaml. Versions after 1.3 add `colours:` to the style,
which earlier versions pass over in the same way: they draw the paper's graphs in the house
colors. A graph's own `colours:` dates from 1.1, so every version draws it.

**Format 3** adds the `fit` test, a curve fitted to an XY table, with its `model:` or `equation:`, `params:`,
`weights:`, `ci:`, `band:`, `range:`, `shared:`, `against:`, `differs:`, `dilution:` and `robust:`; the `deming`
test, with `sdRatio:`; a dataset of a fit's values, with
`from:` and `value:` in place of `file:`; and the `residuals` graph (see
[Data, tests and graphs](#data-tests-and-graphs)). Version 1.2 cannot
read a fit, so a paper becomes format 3 as a module first saves one, after its text files are
copied to `.modpaper/upgrades/<time> format <number>/`, and version 1.2 then leaves it closed. A
paper without a fit keeps its format. A paper whose modules hold a fit, typed in by hand, is
reported until project.yaml says `format: 3`.

**Format 4** adds an `xy` table entered as means (`entered:` on an `xy` dataset), the
`lognormality` test, the error bars `iqr` and `geometric-sd`, the transform steps of X,
curves, z-scores, pruning and transposing, tables of many variables (`table: variables`) with
their `scatter`, `roc`, `forest`, `heatmap`, `scree`, `biplot` and `residuals` graphs and their
regressions, `multifactor-anova`, `correlation-matrix`, `pca`, `hierarchical-clustering` and
`kmeans`, `simple-logistic`, `gehan-wilcoxon`, `trend: true` on a survival test,
`bland-altman` with its graph, and tables of parts of a whole (`table: parts`) with their `pie`,
`donut` and `parts-bar` graphs, `fraction-of-total` and `goodness-of-fit` (see
[Data, tests and graphs](#data-tests-and-graphs)). Version 1.3 cannot read them, so a paper
becomes format 4 as a module first saves one, as for format 3, and version 1.3 then leaves it
closed. A paper whose modules hold them, typed in by hand, is reported until project.yaml says
`format: 4`.

**Format 5** adds a panel's `image:`, which shows a microscope file through its planes, colors,
display ranges and declared steps, and a module's `imageSets:` and `measurements:` (see
[Images and measurements](#images-and-measurements)). Version 1.4 would print such a panel
without its colors and display ranges. A paper therefore becomes format 5 as a module first saves
one of these keys, as for format 3, and version 1.4 then leaves it closed. A paper whose modules
hold them, typed in by hand, is reported until project.yaml says `format: 5`.

**Format 6** adds steps to an image or a measurement that version 1.5 cannot read: those on the stack
and its size, new channels from two others or from the colors of a photograph, calculations, and
black and white images (see [Images and measurements](#images-and-measurements)). It also adds
`through:`, a profile's `points:` and `fractal:` to a measurement, and PNG and JPEG files with an
`image:` or a measurement. A paper becomes format 6 as a module first saves one of these, as for
format 3, and version 1.5 then leaves it closed.

The tests open a paper made with each format, kept in `packages/core/test/format-1/` to
`format-6/`, and check that each reads as it did when it was frozen. The paper of format 5 is frozen
with version 1.5.0, and the paper of format 6 with version 1.6.0.

### Live editing

```yaml
live:
  relay: wss://relay.your-lab.org     # where the relay listens (wss://, https://, ws:// or http://)
  key: 3q2-7wEXAMPLEkey0Y1mJ4u9n1u8zL5pXz0b2cRvT6s   # 43 characters, made by Start live editing
```

This version of the app leaves live editing out and opens a paper with this setting as usual,
through the shared folder. A later version may bring live editing back, through a relay or a
hosted service.

With `live:`, a server started with live editing on (as the tests start one)
joins the paper's live session on each computer that opens it. The key encrypts every message,
and derives the session's name on the relay; the relay sees neither the key nor the text.
Removing the setting ends the session on every computer. Each computer's choice to stay out,
and the name shown beside its cursor, are kept with that computer's preferences, outside the
paper folder.

### Bibliography entries from the library, Zotero and EndNote

An entry the citation dialog adds from the app's citation library, Zotero or EndNote names its
record in a field of its own, which pandoc leaves aside:

```bibtex
@article{okafor2023salt,
  author = {Okafor, Chidi},
  title = {Salt tolerance of bacteria},
  journal = {mBio},
  year = {2023},
  library = {0b6f3c1e-5d7a-4c1e-9a53-7d1f0c2b9e44/7QK3M0ZT}
}

@article{chen2021hypoxia,
  title = {Hypoxia rewires central metabolism},
  author = {Chen, Li},
  year = {2021},
  zotero = {users/0/items/ABCD2345}
}

@article{duncan2022lactate,
  author = {Duncan, Ben and Ruiz, Ana},
  title = {Lactate shuttles in hypoxic growth},
  endnote = {Lab Library.enl:1}
}
```

`library` holds the id of the citation library (`id` in its `library.json`) and the record's key;
`zotero` holds the library (`users/0` for My Library, `groups/<id>` for a group library) and
the item key; `endnote` holds the library's file name and the record number. While the paper
is open, entries with one of these fields are rewritten from their records when those change, the
citation key kept. An entry whose record was merged into another one follows that one. Remove the
field to keep an entry as it is.

BibLaTeX has a field `library` too, for the name of a library with a shelf mark. The app follows a
record only where the field holds an id and a key, and leaves any other text alone.

### Files outside the paper folder

A paper reads and writes files in its own folder. A path that leads out of the folder (`../x.csv`,
`/home/me/x.csv`), or a symbolic link that does, is left out and reported. The app writes nothing
through such a link. A link to another place in the same paper works as usual, and so does a paper
folder that is itself reached through a link.

These settings also take a file elsewhere on the computer, by its ending:

| Setting | Ending |
|---|---|
| `bibliography`, such as `../library.bib` | `.bib` |
| `csl` | `.csl` |
| `referenceDoc` | `.docx` or `.dotx` |
| the `model` of a measurement | `.onnx` |

A symbolic link in the paper folder may stand for such a file. The app adds your references to the
bibliography wherever it is. It only reads the other three.

An image set's `folder` and a thesis chapter's `paper` may be anywhere on the computer too. Files
on a server need a connected drive (a drive letter on Windows, a folder under `/Volumes` on a
Mac): a path that begins with `\\server` is refused for all of these except an image set, unless
the paper itself is on that server. The app looks into an image set's folder on `\\server` once you
open the set in the Measure window.

## Modules

A module is a Markdown file with YAML front matter. It owns its figures and tables, so
wherever the module goes, they go too.

```markdown
---
id: res-growth                 # default: the folder name (module.md) or file name
type: result                   # result | section
title: Hypoxia accelerates early growth
status: draft                  # free text; draft / review / final get colors
owner: Ana Ferreira            # optional: the author writing it, shown in the Tasks tab
due: 2027-01-15                # optional: the day it is due, YYYY-MM-DD
tags: [growth, physiology]
figures:
  - id: fig:growth             # must start with fig:
    file: growth.png           # relative to this module file
    source: growth.pzfx        # optional: the Illustrator (.ai) or Prism (.pzfx, .prism) file behind it, or a link
    data: [growth.csv, growth.xlsx]  # optional: its data files, one name or a list
    caption: Growth curves under normoxia and hypoxia.
    alt: Growth curves; cells at 1% oxygen leave lag phase sooner.  # optional: alt text for screen readers
    width: 89mm                # optional: the printed width, in mm, cm or % of the page width
    supplementary: true        # optional: number this figure in the S series
  - id: fig:model
    file: model.ai             # PNG, JPG, SVG, PDF, Illustrator (.ai) or TIFF
    page: 2                    # optional: the page or artboard of a PDF or .ai file (default 1)
    drawing: true              # optional: a drawing, which comes without data files (see Raw files)
    caption: The proposed model.
  - id: fig:knockout
    planned: true              # format 2: a figure still to be made, with no file, panels or graph
    supplementary: true
    caption: Growth of the knockout strain.  # numbered and referred to as any figure
  - id: fig:yields
    file: yields-edited.pdf    # a copy saved by Edit drawing
    editedFrom: yields.pdf     # optional: the original the copy was made from (see Edited copies)
    caption: Acetate yields.
  - id: fig:panels
    caption: Growth under hypoxia.  # the legend's opening; panel lines follow it
    layout:                    # in place of file: panels arranged by the figure composer
      width: 183               # page width in mm (Nature 89 / 120 / 183, PLOS 132 / 190)
      height: 120              # optional: page height in mm (default: just tall enough)
      letters: { size: 8, offset: [0, 0] }  # optional: letter size in pt; place from each panel's top left in mm
      panels:
        - name: growth-curves  # used in the text: @fig:panels/growth-curves prints "Fig. 1a"
          file: growth.pdf     # in this folder: PDF, .ai, TIFF, PNG, JPEG or SVG
          page: 1              # optional: page or artboard
          at: [0, 0, 88, 60]   # x, y, width, height in mm from the page's top left
          crop: [0.02, 0, 0.98, 0.95]  # optional: left, top, right, bottom as fractions
          legend: Growth curves at 21% and 1% oxygen.  # the panel's legend line
          raw: growth-counts.xlsx  # optional: the panel's raw files, one name or a list (see Raw files)
        - name: micrographs
          file: cells.tif
          at: [92, 0, 88, 60]
          raw: [field-07.czi, field-07.tif]
          placeholder: true    # optional: this picture stands in for the final one
          letterColour: white  # optional: black (default) or white for a dark image
          letterOffset: [-3, 0]  # optional: this panel's letter, moved from the figure's place in mm
          editedFrom: cells-raw.pdf  # optional: the original of an edited copy (see Edited copies)
        - name: key
          file: key.png
          at: [0, 62, 30, 10]
          letter: false        # optional: a panel with no letter
          drawing: true        # optional: a drawing, which comes without raw files
      labels:                  # optional: text, with **bold**, *italic*, ^sup^ and ~sub~
        - { text: "1% O~2~", at: [10, 4], size: 7, align: left, rotate: 0, colour: black }
      arrows:                  # optional: arrows, or lines with head: none
        - { from: [40, 30], to: [48, 22], width: 0.75, head: end, colour: white }
        - { from: [10, 50], to: [80, 50], head: none, dash: [3, 2], opacity: 0.5, panel: growth-curves }  # format 2
      shapes:                  # optional (format 2): rect, ellipse, path or bracket, drawn in this order
        - { kind: rect, at: [60, 8, 20, 14], fill: orange, stroke: none, opacity: 0.4, panel: growth-curves }
        - { kind: ellipse, at: [120, 20, 12, 8], stroke: white, width: 1, dash: [3, 2] }
        - { kind: path, points: [[5, 50], [15, 45], [25, 52]], smooth: true }
        - { kind: bracket, points: [[20, 8], [40, 8]], text: "**", size: 7, legs: 1 }
      scalebars:               # optional: on TIFF, PNG and JPEG panels
        - { panel: micrographs, length: 20, unit: µm, umPerPx: 0.32, label: true, colour: white }
tables:
  - id: tbl:rates              # must start with tbl:
    file: rates.csv            # .csv (comma or semicolon), .tsv (tab), first row = header;
                               # or .md (a pipe table; it then belongs to this module and is not a module itself)
    caption: Fitted growth parameters.
    notes: "μ, growth rate; λ, lag time."   # optional: printed in small type under the table
    landscape: true            # optional: on a page of its own turned sideways
  - id: tbl:inline
    markdown: |                # or write the table inline
      | a | b |
      |---|---|
      | 1 | 2 |
    caption: A small table.
---
Cells grew faster under hypoxia (@fig:growth/a; @tbl:rates) [@dubois2020].

::: {.part name="methods" title="Growth assays"}
Overnight cultures were diluted to OD600 0.02 …
:::

::: {.part name="discussion"}
The faster early growth suggests …
:::
```

A module's `owner` names one author, as the author list writes the name, and its `due` is a day
written year-month-day. A module is done once its `status` is `final`; the Tasks tab lists the
others by owner and date, and the Problems list names each one past its `due` day. A value of
another shape is a warning, and the module loads without it.

A table's `notes` print under it in the preview, PDF and HTML, and in Word as paragraphs in the
*Table Notes* style. With `landscape: true`, Word puts the table, its caption and its notes in
a section of their own with the page turned sideways, and the Chromium PDF prints them on a
landscape page. Columns of means with their spread (`43.8 ± 2.1`) are aligned right, with
no-break spaces around the ±.

A figure's `width` in millimeters or centimeters (`89mm`, `8.9cm`) is its printed width, and the
Problems list names a PNG or JPEG figure with fewer pixels than 300 dpi needs at
that width.

Figure files can be PNG, JPG, SVG, PDF, Illustrator (.ai, saved with "Create PDF Compatible
File" checked) or TIFF. The preview, Word, HTML and Chromium PDF show a PDF, .ai or TIFF
figure as a PNG made from it (at 300 dpi for Word and HTML), and the LaTeX engines and typst get
the PDF itself or a PDF of the page that `page:` names (and a PNG of a TIFF); the other
`pdf.engine` programs get PNGs. These PNG and PDF copies are
kept in this computer's cache folder (`~/Library/Caches/Modular Papers/renditions` on a Mac,
`%LOCALAPPDATA%\Modular Papers\Cache\renditions` on Windows,
`~/.cache/modular-papers/renditions` on Linux), outside the paper folder. An image in module
text, `![caption](modules/x/plot.pdf)`, is converted the same way. EPS files reach the LaTeX
engines unchanged.

The Markdown export names each figure's own file. A photograph that the camera stored on its side
shows upright in a browser or a Markdown viewer, and lies on its side in a Word file that pandoc
makes from the `.md`. The app's own Word export shows it upright.

The path of an image in module text starts at the paper folder, also in a raw `<img>`. Each
output shows the image, and an export reports a path that leads to no file.

An image in module text may also have a web address, `![caption](https://example.org/plot.png)`.
Word, PDF and web page exports download the picture (up to 50 MB) from public sites and name its
address in a note. A picture on this computer or its local network, such as
`http://localhost/plot.png`, is left out and reported. Raw HTML in module text may hold any tag
except those that bring in another page or a style sheet (`iframe`, `frame`, `object`, `embed`,
`applet`, `portal`, `link` and `base`). A piece of HTML with one of them is left out and reported,
and so is a style that names a `.css` file. Each tag stands in one piece, from its `<` to its `>`,
and a `<style>` with its `</style>`: a piece that ends inside one is left out and reported. Pictures, HTML and TeX commands in the entries of the
bibliography follow the same rules.

A figure's `source:` names the editable file behind it, in the module's folder: the
Illustrator (.ai) or Prism (.pzfx, .prism) file from which `file:` was exported. Its `data:`
names its data files there (CSV files, Excel workbooks, Prism projects): one file name, or a
list of them (a path below the folder works too, such as `data/plate-1.csv`). The editor has a
field for each, and saving there keeps both as written. In the desktop app, the editor's
**Edit source** button opens the source file in Illustrator or Prism, and **Open** opens the
figure file in the app the computer uses for its type.

For a figure drawn in a web service, `source:` holds the link to its drawing there, starting
`http://` or `https://`, such as `source: https://app.biorender.com/illustrations/…`. The
editor opens the link in the browser, and `file:` stays the file exported from the service. A
link takes no file in the module's folder, so the check for a missing source file passes it by. A
link to BioRender adds a note to the Problems list while the figure's legend leaves BioRender's
credit out.

Export → *Figures for submission* (`modpaper figures`) adds the data files to the zip it makes
for the journal, named after the figure as the document numbers it: "Source Data Fig. 1.xlsx",
or "Source Data Fig. 1 (1).xlsx", "Source Data Fig. 1 (2).csv" for several files. The Problems
list names each `source:` or `data:` file missing from the module's folder.

### Figures arranged from panels

A figure's `layout:` takes the place of its `file:`: the panels, labels, arrows and scale bars
that the figure composer arranges on a page. The editor writes it, and the keys above read as
follows:

- Positions and sizes are in millimeters from the page's top left corner; text sizes and line
  widths are in points. A label's `at` is the left end of its baseline (its center or right end
  with `align: centre` or `right`), and `rotate` turns it counterclockwise in degrees.
- Each panel's image fits inside its frame (`at`), keeping its shape, centered.
- What is anchored to a panel (`panel:`), and a scale bar placed by hand, keep their place on the
  panel's image when the editor moves or resizes its frame.
- The keys `colour` and `letterColour` and the value `centre` keep the spelling of the
  format's first version. A color is a name (black, white, gray or grey, red, blue, green,
  orange, magenta, yellow, cyan) or a hex value such as `#1f77b4`.
- A letter's top left corner is its panel frame's top left corner, moved by `letters.offset`
  and then by the panel's `letterOffset`. Versions up to 1.4.2 pass over `letterOffset`, so the
  paper keeps its format number, and print the letter at the figure's place.
- **Raw files** (from 1.4.4). A panel's `raw:` names the files behind it, in
  the module's folder: the uncropped blot, the original micrograph, the table of measured
  values. It takes one name or a list. Each panel that shows data names its own raw files; a
  graph panel has its dataset. `drawing: true` marks a panel that shows a drawing, which comes
  without raw files. `placeholder: true` marks a picture that stands in for the final one. A
  figure without panels takes `drawing:` and `placeholder:` itself and names its files under
  `data:`. Earlier versions keep the three keys as written, so the paper keeps its format
  number. The figure files for a journal carry each raw file as "Source Data Fig. 2b.tif", after
  its panel's letter.
- Letters run in reading order: rows from top to bottom, then left to right. The document's
  `refStyle.panelLetters` sets their case.
- A panel's `name` has two characters or more: letters, digits, `-` and `_`, starting with a
  letter. A reference by name, `@fig:panels/growth-curves`, prints the panel's current letter.
  A reference by letter, `@fig:panels/b`, names the panel that has the letter now, printed in
  the document's case.
- The legend is `caption` followed by each lettered panel's `legend`, in letter order:
  "**a**, Growth curves." with lowercase letters, "(A) Growth curves." with uppercase.
- A scale bar's length comes from `umPerPx`, or else from the pixel size in a TIFF saved by
  Fiji, ImageJ or as an OME-TIFF. Its default place is the image's bottom right corner; `at`
  names the left end of the bar in millimeters.
- Every output draws the layout as one PDF, kept in the cache folder named above: panels from
  PDF and .ai files stay vector drawings, and text uses Arial (Liberation Sans on a computer
  without Arial). Word, HTML and Chromium PDF exports get a 300 dpi PNG of it, LaTeX engines
  the PDF, and *Figures for submission* a TIFF, PDF or PNG.
- A figure with both `file:` and `layout:` was finished in Illustrator: the outputs show its
  file, and its panel names still give the letters in references and the legend.
- `shapes` are drawn over the panels, in their order. A `rect` or `ellipse` fills its frame
  `at`, with `radius` rounding a rectangle's corners in millimeters. A `path` runs through its
  `points`; `closed: true` returns it to the first point, and `smooth: true` draws a curve
  through them. A `bracket` joins its two `points` with `legs` (default 1 mm) towards what it
  spans, and centers its `text` above it at `size` points (default 7).
- A shape's `fill` defaults to none and its `stroke` to black, with `width` 0.75 pt. `dash`
  lists the lengths drawn and left out, in points, and `opacity` runs from 0 (see-through) to 1
  (solid, the default). Arrows take `dash` and `opacity` as well.
- `panel:` on a label, an arrow or a shape names the panel it moves with: when the composer
  moves or resizes that panel, the item keeps its place on the panel's picture. Its position
  stays in millimeters on the page. A `panel:` that names none of the figure's panels is
  reported, and the item stays where it is.

### Images and measurements

A panel's `image:` shows a TIFF, .czi, .nd2 or .lif file of the module's folder (format 5), or a PNG or
JPEG file (format 6). The
file keeps the values that the microscope wrote. The app draws the panel from the file and these
keys at each export:

```yaml
panels:
  - name: merge
    file: ftsz-01.czi
    at: [0, 0, 40, 30]
    image:
      series: 1                   # the image of a file that holds several, from 1
      plane:
        z: max                    # a slice from 1, or max | min | average | sum | median | sd of every slice
        t: 12                     # a frame, from 1
        section: { along: x, at: 240 }   # a side view of the stack, along x or y (in place of z)
      channels:                   # in the file's order; a missing entry keeps the file's own color
        - { name: Membrane, colour: magenta, range: [310, 2650] }
        - { name: FtsZ-GFP, colour: green, range: [150, 2000], gamma: 0.8 }
        - { show: false }         # left out of this panel
      steps:                      # corrections and filters, run on the file's own values
        - { op: drift }
        - { op: ratio, channels: [1, 2], calibration: { name: Calcium, unit: µM, midpoint: 0.22, low: 0.4, high: 6 } }
        - { op: subtract-background, radius: 50 }
        - { op: gaussian, sigma: 1, channel: 2 }
        - { op: median, radius: 1 }
        - { op: unsharp, sigma: 1, weight: 0.6 }
      flip: horizontal            # horizontal | vertical, before the turn
      rotate: 90                  # degrees clockwise
      crop: [412, 228, 640, 480]  # x, y, width and height in pixels, after the turn
      enlarge: 4                  # pixels made from each pixel, 2 to 16
      smooth: true                # interpolate the enlarged pixels
      compare: FtsZ-GFP           # panels of one group share their display ranges
      bar: { channel: 2, place: top-right, length: 12, width: 2, label: a.u. }   # an intensity bar
      movie: { file: ftsz-01.mp4, from: 1, to: 60, every: 2, fps: 10, time: true, bar: 5, names: true }
```

- `z` also takes a part of the stack: `z: { project: max, from: 3, to: 9 }`.
- `colour` is gray, green, magenta, cyan, yellow, red, blue, `#rrggbb` or one of ImageJ's lookup
  tables, such as `fire`, or `inverted gray` for white to black. `range` holds the values shown as black and as the full color. Without
  a range, a channel runs from its smallest value to its largest.
- A step without `channel` runs on every channel. `subtract-background` takes `light: true` for a
  light ground and `paraboloid: true` for a sliding paraboloid. The other filters are `mean`,
  `minimum` and `maximum` (`radius`), `outliers` (`radius`, `threshold` and `which: bright | dark`),
  `top-hat` (`radius`, `light`), `difference` (`small` and `large`, two sigmas), `denoise`
  (`strength`), `deconvolve` (`sigma`, `iterations`) and `edges`.
- The corrections run ahead of the projection and the filters, in their order: `flat-field`
  (`sigma`, `dark`), `drift` (`to: previous | first`, and `most`, the longest shift), `align`
  (`channel`, `to`, and `x` and `y` for a shift by hand), `bleach` (`method: ratio | exponential`,
  `ground`; the exponential has an offset, as in ImageJ), `unmix` (`channel`, `from`, `share`)
  and `ratio`. `ratio` adds a channel after the file's own. It takes a `name`, the two channels' `ground`, `least` (the share of its brightest
  pixels at which the second channel is bright enough, 0.1 by default) and a `calibration`.
  In a panel, the other pixels stay black. A measurement leaves them out of its means. Without
  `least`, it reads each pixel whose light stands ten times the noise over the background.
- Format 6 adds further steps. These run with the corrections, in the order of the list:
  - `scale` (`umPerPx`, `umPerSlice`, `secondsPerFrame`) gives the scale in place of the file's own.
  - `arrange` (`channels`, `slices`, `frames`, `order`) says what the images of the file are. `order` names
    what changes fastest first, such as `czt`, the default, or `tcz`.
  - `keep` (`channels`, `slices`, `frames`) keeps parts of the stack in the order given, as text:
    `"1-10"`, `"1, 3, 5"`, `"1-99/2"`, `"7-"` or `"10-1"`.
  - `bin` (`size`, `slices`, `frames`, `by: average | sum | median | minimum | maximum`) joins neighbors.
  - `resize` (`factor`, `by: bilinear | bicubic | none`), `rotate-3d` (`axis: x | y`, `angle`, `total`,
    `by: maximum | average`), `spectrum`, and `filter-3d` (`by: gaussian | mean | median | minimum |
    maximum | variance`, `radius`, `depth`).
  - `calculate` (`do`, `channels`, `name`) adds a channel. `do` is `add`, `subtract`, `multiply`, `divide`,
    `difference`, `average`, `minimum`, `maximum`, `and`, `or` or `xor`.
  - `color` (`as: gray | hsb | lab | stains | range`) adds channels from the colors of a photograph.
    `stains` is `h-e`, `h-dab` or `h-e-dab`. `hue`, `saturation` and `brightness` give a range of
    colors, each from 0 to 255. A range of hues such as `[230, 20]` runs through red.
- These run with the filters: `variance` (`radius`), `convolve` (`kernel`, rows of numbers as text, and
  `normalize`), `bandpass` (`large`, `small`, `stripes: horizontal | vertical`, `tolerance`), `math` (`do`,
  `value`), `contrast` (`by: equalize | local`, `size`, `limit`), `mask` (`threshold`, as in a measurement)
  and `binary` (`do`, `times`). `do` of `math` is `add`, `subtract`, `multiply`, `divide`, `minimum`,
  `maximum`, `gamma`, `log`, `exp`, `square`, `square-root`, `reciprocal`, `absolute`, `invert` or
  `optical-density`. `do` of `binary` is `erode`, `dilate`, `open`, `close`, `fill-holes`, `outline`,
  `skeletonize`, `watershed`, `distance-map`, `ultimate-points` or `voronoi`.
- A TIFF that the app writes holds one line of its own in its description, `modpaper={…}`. The line
  names the channels, their colors, and the files and steps the image came from. ImageJ passes over it.
- `calibration` turns the ratio into what the probe reports. `name` and `unit` say what that is,
  and `midpoint` is its value halfway along the curve, such as a Kd. `scale: log` marks values
  that are logs already, such as pH, whose midpoint is a pKa. `low` and `high` are the ratios at
  the two ends of the curve, and `hill` is its slope, 1 by default.
  `fit: "stat:bcecf"` names the curve fit that gave these values, or
  `fit: "stat:bcecf/wt"` for one series of several. Problems says when that fit gives other values.
- `bar` draws a strip of a channel's colors with the display range at its two ends. `place` is
  top-right, top-left, bottom-right, bottom-left or `beside`, which stands right of the picture.
  `length` and `width` are in millimeters. `colour` is the color of its text and outline: white
  inside the picture and black beside it by default. `bar: { place: top-right }` is enough.
- `movie` holds the movie made from the panel's time series: its .mp4 file beside the module, the
  frames it shows (`from`, `to`, `every`), the frames per second, and what it carries. `bar` is the
  length of its scale bar in µm, or `false`.
- `ratio` with `as: polarization` gives the generalized polarization (A − G × B) / (A + G × B) of
  its two channels, where `factor` is G, 1 by default.
- `stitched` says how the file was joined from overlapping fields: the `set` and the `files`, the
  `columns` and `rows`, the `order` (`rows`, `rows-snake`, `columns` or `columns-snake`), the
  `overlap` as a share, and how many `pairs` of neighbors `matched`.
- A turn by quarters moves pixels whole. Another angle interpolates them.
- `from:` marks a panel whose file keeps the shown planes of an image of a set:
  `from: { set: "images:division", file: day2/WT/01.tif, sha256: …, chosen: nearest-median, measure: length (µm) }`.
  `chosen` is `nearest-median` or `by-hand`. `applied` lists the corrections that the kept planes
  already hold, such as a drift worked out over the whole movie.
- A panel with `image:` serves as its own raw file.

**Image sets.** A module's `imageSets:` name the folders of its experiments:

```yaml
imageSets:
  - id: images:division
    folder: /Volumes/lab/2026-03-division   # a full path, or a path from the module's folder
    match: "*.czi"                          # default: each microscope file, in subfolders too
    conditions: { from: folder }            # or { from: name, pattern: "(?<condition>.+)_(?<replicate>\\d+)" }
    list: division-images.csv
```

The images stay in their folder. `list` is a table beside the module with one row for each image:
its path, size, SHA-256 fingerprint, day, condition, replicate and `modified`, the moment the file
was last written. With `from: folder`, an image
at `day1/WT/01.czi` has the condition WT and the replicate day1. A condition or a replicate
corrected in the list stays as corrected.

**Measurements.** A module's `measurements:` keep the settings of each measurement. The app writes
the results as tables beside the module, and `datasets:` read those tables as any other file:

```yaml
measurements:
  - id: measure:cells
    kind: cells             # regions | objects | cells | counts | profile | over-time | gel | colocalization |
                            # spots | filaments | volumes | coverage | radial | orientation | zones | quality
    image: images:division  # a set, or a file of the module's folder
    series: 1
    plane: { z: max }       # as in a panel
    channel: 1
    steps:                  # corrections and filters ahead of the measurement
      - { op: subtract-background, radius: 50 }
    regions: cells-regions.yaml
    background: background  # a region whose mean is subtracted
    through: slices         # regions: a row for each slice or frame (slices | frames; format 6)
    cells:
      type: rods            # rods | cocci | yeast | nuclei
      find: threshold       # threshold | crowded | model | hand
      threshold: { method: Otsu, bright: true, offset: 40 }   # or { lower: 400, upper: 9000 }
      edge: half            # half | threshold
      smooth: 1
      split: true           # cut touching cells apart
      excludeEdges: true
      limits: { area: [0.5, 12], width: [0.5, 1.6] }
      kinds:
        - { name: long, limits: { length: [6, 100] } }
      foci:
        - { channel: 2, prominence: 400 }         # or signalToNoise: 6
      septum: { channel: 1 }
      constriction: { depth: 0.1 }
      polarity: { channel: 2 }
      demograph: { channel: 2 }
      average: { channels: [1, 2], scale: each }
      straightened: { channel: 2, tracks: [1, 4] }
      stalk: { channel: 1, length: 0.5, score: 5 }
      branches: true
      neighbors: 2
      localization:
        - { channel: 2, rim: 0.2 }
      track:
        maxMove: 1.5
        gapFrames: 1
        divisions: true
        events:
          - { name: first septum, measure: septa, atLeast: 1 }
    table: cells.csv
    summaries:
      - { measure: length (µm), statistic: mean, file: cells-length.csv }
    measured: { fingerprint: 5f0c…, images: 6, rows: 71, on: 2026-12-22 }
```

- Times come from the file. The app reads the time of each frame from .czi, .nd2 and .lif files and
  from OME-TIFFs, and otherwise counts with the even interval that the file states.
- Lengths are in µm where the file states its pixel size, and in pixels otherwise. Limits read
  `[smallest, largest]`. A note names the images without a pixel size where a set mixes both.
- `objects` holds `threshold`, `fillHoles`, `watershed`, `size`, `circularity` and
  `excludeEdges`. `profile` holds `line: [x1, y1, x2, y2]`, `width` and `kymograph`. `gel` holds
  `lanes` as rectangles, their `names`, `darkBands`, `baseline`, `prominence`, `bands` (each with
  `name`, `at` and `loading`) and the `control` lane. `colocalization` holds two `channels`, a
  `region`, `thresholds` (`costes` or two values), `block` and `shuffles`. `measure` lists the
  columns of a table of regions or objects by ImageJ's headings.
- `spots` holds `sigma` in pixels, `signalToNoise`, `partner` (`channel`, `within`) and `track`
  (`maxMove`, `gapFrames`, `shortest`). `filaments` holds `threshold`, `fillHoles`, `prune` and
  `shortest`. `volumes` holds `threshold`, `watershed`, `size` and `excludeEdges`. `coverage`
  holds `threshold`, `texture`, `fillHoles`, `smallest` and `everyFrame`. `radial: { normalize: true }`
  runs each profile from 0 to 1. `orientation: { scale: 2 }` sets the size of the structures in
  pixels, and `zones: { disc: 6 }` the diameter of a disc in mm.
- `ratio: { channels: [1, 2], calibration: … }` adds the ratio of two channels to a table of
  regions or cells. `as: polarization` and `factor` work as in a panel's step.
- `examples: { certainty: 60, channels: [1, 2] }` finds cells, objects or covered area by the
  strokes painted in the regions file, in place of the threshold. `certainty` is in percent, 50 by
  default. `channels` are those the app learns from, by default the channel measured.
- `average` draws the mean light of the cells of each condition on one cell of average shape.
  With `scale: each`, each cell counts alike, and a channel leaves out the cells without a clear
  signal in it. With `none`, every cell counts, and brighter cells count more.
- An `over-time` measurement takes `normalize: { baseline: [1, 5], as: change }`, where `as` is
  `fold` (F/F0) or `change` (ΔF/F0), and `frap: { reference: unbleached, before: [1, 5],
  bleached: 6 }`.
- A `profile` measurement takes `profile: { line: [x1, y1, x2, y2], width: 3, kymograph: true }`. `points`
  adds the corners of a bent line, from one end to the other (format 6).
- `coverage: { fractal: true }` adds the fractal dimension of the covered area (format 6).
- `localization` compares a channel's light within `rim` of the outline with the light inside, and
  gives the share at each pole.
- `offset` moves the level that the method finds, in the file's own values. Objects take it too.
- `edge` says where a cell's outline runs: `half`, at half the height of the cell's own edge, or
  `threshold`, at the threshold's level.
- `stalk` finds the thin line that leaves a rod's pole and lists its length. `length` is the
  shortest stalk that counts, and `score` says how clearly it stands out of its ground.
  `branches` counts and measures the branches of each rod.
- `straightened` lays each cell out straight in one channel, frame by frame in a movie. `tracks`
  names the cells of a movie to show.
- `events` name the first frame in which a cell's value in a column lies within `atLeast` and
  `atMost`.
- `find: crowded` finds cells packed side by side, by comparing each pixel with the light around it.
  `crowded: { width: 0.9, bright: false }` gives the cells' width and names dark cells.
- `find: model` reads `model: { file: ../../models/bacteria.onnx, diameter: 24, trainedOn: 30 }`.
  `family` is cellpose, the default, or omnipose.
  `probability`, `flow` and `probabilityChannel` tune how its output becomes cells.
- `summaries` are tables for graphs and tests: one column for each condition, and one row for each
  replicate. `statistic` is mean, median, count or sum.
  Nothing found gives a count and a sum of 0, and a note names a replicate without a mean or median.
- More tables take the main table's name and a word: `cells-foci.csv`, `cells-classes.csv`,
  `cells-demograph.csv`, `cells-lineages.csv`, `cells-events.csv`, `blot-profiles.csv`,
  `spots-pairs.csv`, `spots-tracks.csv`, `spots-msd.csv`, `intensity-frap.csv`,
  `fibers-directions.csv` and `coverage-rates.csv`. Pictures
  do the same: `cells-lineages.svg`, `spots-tracks.svg`, `cells-straightened.tif`, `cells-demograph-WT.tif`, `cells-foci-map-WT.tif`, `cells-average-cell-WT.tif`, `profile-kymograph.tif` and
  `colocalization-scatter.tif`. A set adds each image's path to the name of its trees, paths and
  straightened cells, such as `cells-lineages-day1-WT-01.svg`.
- `measured` holds the fingerprint of the images, the regions and the settings at the last run.
  Problems names a measurement whose fingerprint differs from the present one. The fingerprint
  also changes where a later version of the app corrects its reading of the images or the numbers
  of that kind of measurement.
- A named band of a gel goes to the found band nearest its place. A lane without that band has no
  row for it, and a note after **Measure** names the lane.

**Regions** are a text file beside the module, in pixels. `edits` holds the author's corrections
of the cells found in each image:

```yaml
regions:                      # in every image
  - { name: background, type: rect, at: [12, 20, 40, 40] }
  - { name: ring, type: composite, parts: [{ type: oval, at: [10, 10, 40, 40] }, { type: oval, at: [20, 20, 20, 20] }] }
  - { name: dividing, type: point, points: [[40, 81], [202, 17]] }
images:                       # in single images of a set
  day1/WT/01.tif:
    - { name: pole, group: old, type: polygon, points: [[60, 10], [90, 10], [90, 38]] }
edits:
  day1/WT/01.tif:
    - { op: set-aside, at: [30, 26] }
    - { op: split, line: [[50, 60], [58, 71]], frame: 3 }
examples:                     # strokes painted as examples, with their width in pixels
  day1/WT/01.tif:
    - { on: object, width: 6, points: [[30, 26], [38, 28]] }
    - { on: ground, width: 6, points: [[30, 40], [60, 40]], frame: 3 }
```

The types are `rect`, `oval`, `polygon`, `freehand`, `traced` (from the wand), `line`,
`polyline`, `point` and `composite`. A `composite` region has several outlines as its `parts`, as
ImageJ's combined selections do: a part inside another part is a hole. `regions:`
also takes an ImageJ .roi or .zip file.

### Edited copies

Edit drawing saves its changes to a figure's or a panel's PDF, Illustrator or SVG file as a copy
beside it, `<name>-edited.pdf`. A page after the first adds its number (`multi-p2-edited.pdf`),
and an Illustrator or SVG file adds its kind (`growth-ai-edited.pdf`), so each page and each file
gets a copy of its own; a name that another figure or panel of the folder already shows takes a
number (`growth-edited-2.pdf`). The editor then sets the figure's (or the panel's) `file:` to the
copy and `editedFrom:` to the original, and drops its `page:`, as the copy has one page. The
copy's document information names the original by its SHA-256 (`ModularPapersSource`), and the
Problems list says when the original no longer matches, such as after a new export from Prism.

A copy edited again keeps its name; the copy before goes to `.modpaper/edits/<time> <name>`,
where the five newest of each name stay. Back to the original writes the original's name in
`file:` again and drops `editedFrom:`. The key belongs to format 1: version 1.0 shows the copy
as a plain figure file.

### Data, tests and graphs

A module's `datasets:` name tables of data in files of its folder, with the statistical tests run
on each. A figure's `graph:` (in place of its `file:`), or a panel's `graph:` in a figure arranged
from panels, draws one of them. The editor writes both.

```yaml
datasets:
  - id: data:growth
    file: growth.xlsx          # .csv, .tsv, .xlsx or .pzfx in the module's folder
    sheet: Hypoxia             # optional: a sheet, or a Prism data table by its title
    range: A1:D12              # optional: only these cells
    table: column              # column | grouped | xy | survival | contingency | nested | variables
    shape: wide                # wide (default) | long, with its columns named by role:
    # columns: { group: Strain, y: Weight }
    paired: false              # rows are matched subjects: paired or repeated measures
    exclude: [B4]              # cells left out of graphs and tests
    summary: mean ± sd         # how @data: prints a group
    n: mice                    # optional: what n counts, for @stat:…/n and the Methods
    entered: mean-sd-n         # optional: each group's or X's mean, SD and n (mean-sem-n with SEMs)
    formulas:                  # optional: calculated columns, after the file's own
      - { name: Ratio, of: B / A }
    # variables:               # a table of many variables: the columns whose kind is set
    #   - { name: Stage, kind: category, reference: I }
    transform: [log10]         # optional: steps applied in order before graphs and tests
    tests:
      - id: stat:growth-anova
        test: anova
        compare: tukey         # comparisons after a test of three or more groups
        # mixed: true          # repeated measures: a mixed-effects model (see below)
        # ddf: satterthwaite   # a mixed-effects model: kenward-roger | satterthwaite | legacy
        # variance: negative   # a variance between subjects of zero: restrict | remove | negative
        # sphericity: true     # repeated-measures ANOVA without the Greenhouse–Geisser correction
figures:
  - id: fig:growth
    caption: Growth under hypoxia. Mean ± s.d., n = 5.
    graph:
      data: data:growth
      kind: dot                # see the table of graphs below
      error: sd                # sd | sem | ci95 | range | iqr | geometric-sd | none
      points: true             # each value as a point; on an XY graph, each replicate behind its mean (default off)
      size: [60, 45]           # millimeters; default 60 × 45; a panel's frame sets it instead
      y: { title: "OD~600~", min: 0 }
      show: [stat:growth-anova]   # tests drawn as brackets (comparisons) or lines (fits); stat:growth-anova/wt-vs-ko draws one comparison
      marks: stars             # stars (default) | p
      # horizontal: true       # bars, dots, boxes and violins across (see Graph layouts)
      style:                   # optional: the graph's own style, in place of the paper's
        symbols: [circle, open-square]
        fill: outline
```

**Graph layouts.** A grouped graph's `arrange:` stands its bars or dots `interleaved` (side by
side in each row, the default), `separated` (a block for each data set, with a bar for each row
in the row's color) or `stacked` (grouped bars only: each row's means stacked in one bar, with
each segment's error bar at its top; with `percent: true`, each row's segments as percentages of
the row's total, without error bars). `horizontal: true` draws bars, dots, boxes, violins and
counts across, with the categories down the left, the values along the bottom and the brackets
at the right. A stacked graph draws no brackets. An axis's `break: [50, 400]` leaves out the
values from 50 to 400 of a linear axis, which is drawn in two segments with the lower one taking
`share:` of its length (default 2/3): a bar or an error bar across the break is drawn in two
pieces, and a value in the break is drawn at it. `y:` takes a break on the graphs of groups and
of XY tables, and `x:` on XY graphs. An axis's `min:` and `max:` cut the graph at its edge: points
beyond them are left out, and lines, bars and error bars end there. A logarithmic axis sets
aside a limit of 0 or below, and the means and error bars on it still count values of 0 or less.
A survival graph's `atRisk: true` draws the number at risk
under its time axis: a row for each group, counting under each tick the subjects whose time is
at or past it. On an XY graph, `right: [Glucose]` draws the series it names
against a right Y axis, which `y2:` sets as `y:` sets the left one: its title (by default the
name of its one series), its limits, a log scale and a break. Version 1.3 passes over these keys,
as over any key it does not know, and draws the graph side by side, upright, unbroken, with one
Y axis and without the number at risk, so they keep the paper's format.

**Brackets.** `show:` draws each comparison of a test it names as a bracket. To draw some of them,
it names each one by the key that a reference to it uses: `[stat:growth-anova/wt-vs-ko,
stat:growth-anova/wt-vs-rescue]`. The brackets stand over what the graph draws: the points that
show, the bar or box, and the error bar. The value axis keeps at least a quarter of the graph's
height (its width, drawn across). Where the brackets need more, the graph draws the narrowest ones
that fit, and Problems says how many are missing.

**Several datasets on one graph.** `groups:` names the groups or series a graph draws, in order:
by default all of them, in the data's order. `with: [data:knockout]` draws the groups or series of
other datasets of the module after the dataset's own, as Prism adds a data set to a graph, each
in the next color; `show:` can name their tests too, such as a curve fit of each file, and
`groups:` can name and order every group or series the graph draws. A dataset read as another
kind of table, or as means where the graph's holds each value, is left out, as is a series whose
name the graph already draws. The tests of a series left out are left out with it. Column, grouped, XY and survival tables join this way. Version 1.3
passes over `with:` and draws the dataset's own series.

**Tables.** A `wide` table has a column for each group, as in Prism: the first row holds the
groups' names, and each row below holds one value of each group (one subject, with `paired:
true`). A `long` table has a row for each value, as in R, and `columns` names its columns by
role: `y`, `x`, `group`, `row`, `subject`, `time`, `event` and `count`. Two columns with one title
hold replicates, as do two rows of a long table with one subject and group; a test of matched data
averages the replicates of each subject in a group first. An empty cell, or NA
as R writes it, is a missing value; in a long table, a row whose group, row level or subject is
NA, N/A, #N/A or NaN is left out, as R leaves it out. The kinds of table:

| `table` | Wide layout | Graphs (`kind`) | Tests (`test`) |
|---|---|---|---|
| `column` | a column per group | `bar`, `dot`, `box`, `violin`, `before-after`, `qq`, `histogram`, `estimation`, `bland-altman` | `welch-t`, `student-t`, `paired-t`, `one-sample-t`, `mann-whitney`, `wilcoxon`, `one-sample-wilcoxon`, `anova`, `welch-anova`, `rm-anova`, `kruskal-wallis`, `friedman`, `normality`, `equal-variance`, `descriptive`, `outliers`, `ratio-paired-t`, `ks-two-sample`, `brown-forsythe-anova`, `bland-altman` |
| `grouped` | row titles in column A; each group's replicates in columns under its name | `grouped-bar`, `grouped-dot`, `volcano` | `two-way-anova`, `rm-two-way-anova`, `descriptive`, `row-t` |
| `xy` | X in column A; each series' replicates in columns under its name; a row with Y and no X, its name in column A or none, is an unknown that a curve fit reads | `xy`, `residuals` | `pearson`, `spearman`, `linear-regression`, `dose-response`, `fit`, `auc`, `simple-logistic` |
| `survival` | time in column A; a column per group with 1 for an event and 0 for censored | `survival` | `log-rank`, `gehan-wilcoxon` |
| `contingency` | row titles in column A; a column per outcome, with counts. An empty cell counts as 0, with a warning. A row with an excluded cell or NA is left out | `counts` | `fisher`, `chi-square`, `mcnemar`, `chi-square-trend` |
| `nested` | a column per subject under its group's title, which a blank title continues; an optional second row names the subjects | `nested-dot` | `nested-t`, `nested-anova` |
| `variables` | a row per subject and a column per variable, each named in row 1; an optional first column names the subjects | `scatter`, `roc`, `forest`, `heatmap`, `scree`, `biplot`, `residuals` | `multiple-regression`, `logistic-regression`, `poisson-regression`, `cox-regression`, `multifactor-anova`, `correlation-matrix`, `pca`, `hierarchical-clustering`, `kmeans` |
| `parts` | a part on each row, its name in column A; a column per whole, such as a sample, under its title | `pie`, `donut`, `parts-bar` | `fraction-of-total`, `goodness-of-fit` |

A survival table's `event` column holds 1 (or yes, true, dead) for an event and 0 (or no, false,
censored) for a censored subject. Two kinds of column read another way, with a warning on the
dataset: a column titled Censored, where 1 is a censored subject and 0 an event, and a column of 1
and 2, where 2 is the event, as in R.

A test's `groups` names the groups (or series) it reads, in order; by default it reads all of
them. `compare` follows a test of three or more groups: `tukey`, `dunnett` (against `control`, by
default the first group), `dunn`, `holm-sidak`, `sidak`, `holm`, `bonferroni`, `bh`, `lsd`
(Fisher's LSD test: uncorrected t tests on the pooled SD, after a one-way ANOVA) or `none`. A
two-way ANOVA compares the groups within each row, with `sidak` (the default), `holm-sidak`,
`holm`, `bonferroni`, `bh` or `none`. A comparison's confidence interval matches its correction,
as in Prism: Tukey's, Dunnett's, Bonferroni's and Šidák's intervals cover the comparisons
together at 95%, and the step-wise `holm`, `holm-sidak` and `bh` give no interval. `mu` is the
value a one-sample test compares with (default 0), `hill1: true` fits a dose–response curve with
a Hill slope of 1, and `correct: false` leaves out Yates's correction of a 2 × 2 chi-square
test. A dose–response curve is fitted on the log10 of the doses in X, without a dose of 0, as
Prism fits it (R's drc package keeps a dose of 0 in the fit, so on data with zero doses its
EC50 can differ by a few percent); an X with negative values, or a title that names logs, such as
`log[dose]`, holds log10 doses already (log molar, as in Prism), and the curve is fitted on X as
it is. The tests follow R's methods and defaults, and the app's tests check them against R's
results: P values are two-tailed, and a t test is Welch's unless the test says `student-t`.

**Curve fits.** `fit` fits a curve of the catalog below to each series of an XY table (or each
series `groups` names) by least squares, as Prism's nonlinear regression does, and a paper with
a fit is format 3 (see [Format version](#format-version)). `model` names the curve; `params` sets
a parameter by its key: `constant` holds it at a value, `start` gives the fit's starting value in
place of the one the app works out from the data, and `min` and `max` keep it within limits;
`weights` weights each point by `1/y`, `1/y^2`, `1/x` or `1/x^2` of its own values (default
`none`); and `ci: profile` gives each parameter's 95% CI by profile likelihood, in place of the
asymptotic CI from its SE (`ci: asymptotic`, the default, as Prism and R's `nls` give it). On a
graph that shows the fit, `band` draws the 95% `confidence` band of the curve or the
`prediction` band of a new point about it (default none), and `range: [from, to]` draws the
curve over that X, in the units of the data's X, in place of the data's own, widening the axis to
hold it.

```yaml
    tests:
      - { id: stat:km, test: fit, model: michaelis-menten }
      - id: stat:ki
        test: fit
        model: competitive-one-site-ki
        params:
          hot: { constant: 1 }       # the radioligand's concentration, nM
          hotkd: { constant: 0.4 }   # its Kd, nM
          bottom: { min: 0 }
        weights: 1/y^2
        ci: profile
        band: confidence
        range: [0.01, 1000]
```

A model's values marked "given" are values the author knows, such as a radioligand's
concentration, which the fit holds and never estimates: write each as `{ constant: … }`. Curves
of log(agonist) or log(inhibitor), and competitive binding, are fitted on the log10 of X, as a
dose–response curve is. `@stat:id` cites the model's main value, in the last column below, with
its CI; `@stat:id/key` cites any parameter or derived value by its key, such as `@stat:ki/ic50`.
A derived value's CI comes from its parameter's (an EC50's from the CI of LogEC50), and a half-life
whose rate constant's CI reaches zero has no upper limit. The result's notes give each parameter
and R², the parameters held constant, and, when the fit is unsure, how it ended: **ambiguous**
(the data leave a parameter undefined), at a limit, or not converged, with what to try. A graph
that shows the fit draws its curve. A `residuals` graph of the same data draws each point less the
curve of the fit it shows, against X, about a line at zero; it draws the residuals of a linear
regression or a dose–response curve too.

**Several series.** A fit of several series fits each on its own, as Prism fits each data set,
unless `shared` names parameters by key: then every series is fitted at once, with each shared
parameter one value for all and each other parameter a value for each series (a global fit, as
Prism's "shared" parameters fit it), and the series share the fit's residual variance and
degrees of freedom, from which each series' CIs and band come. `@stat:id/key` cites a shared
parameter, or a value worked out from shared parameters alone, and `@stat:id/series/key` a
series' own, by the series' reference name, such as `@stat:states/treated/vmax`. `@stat:id`
cites the model's main value where it is one for all the series; otherwise it asks which
series'. A graph that shows the fit draws each series' curve, and a `residuals` graph each
series' residuals. The Methods name a global fit and its shared parameters: "global fit with Km
shared". A parameter held `constant` is the same in every series already, and is not shared;
`shared` on a fit of one series is refused.

```yaml
      - id: stat:states
        test: fit
        model: michaelis-menten
        shared: [km]              # one Km for both series; a Vmax for each
        band: confidence
```

**Comparing fits.** `against` names a second model, by its id or as an equation, fitted to the
same points with the settings of the parameters it shares with the fit, and compares the two
fits; `params` may set the second model's own parameters too. Where one model of the catalog holds
the other as a special case, such as Michaelis–Menten (the allosteric curve with h = 1), one site
and two sites, a fixed Hill slope and a variable one, or the four-parameter logistic and the
asymmetric five, the fits compare by the extra sum-of-squares F test, as R's anova of two nls
fits gives it, and the fuller model is preferred where P < 0.05. Otherwise, and for an equation,
they compare by AICc, and the fit with the lower AICc is preferred, with the probability that it
is the better (Akaike's weights). Both models read X alike: a model on the log of the dose
compares with another on the log. On several series, `differs` names parameters to test for a
difference between the series, as Prism tests them: the fit with each a value for every series
against the fit with each shared, by the F test. A fit takes `against` or `differs`, not both.

```yaml
      - { id: stat:allosteric, test: fit, model: michaelis-menten, against: allosteric-sigmoidal }
      - { id: stat:km-differs, test: fit, model: michaelis-menten, differs: [km] }
```

A comparison by the F test makes the fit a test with a P value: `@stat:id` prints P, and
`@stat:id/full` F and P, such as `F(1, 19) = 1.72, P = 0.21`; the fit's own value is cited as
`@stat:id/estimate` or by its key. `@stat:id/comparison` prints the comparison by either method:
`F(1, 19) = 1.72, P = 0.21`, or `ΔAICc = 2.68, probability 79%`. The notes give each fit's sum
of squares and degrees of freedom, and the fit preferred. A comparison of several series fitted
each on its own adds their sums of squares, points and parameters, as one fit of every series
with one variance, as Prism compares global fits.

**Standard curves.** A row of an XY table with Y values and no X is an unknown, as a sample on
an ELISA plate is: its name is the text in its X cell, or its row, such as Row 12, where the cell
is empty. A curve fit reads each unknown's X from its series' curve, the X at which the curve
gives the mean of its Y values, with a 95% CI by the delta method: the SE of a new mean of that
many values at that X, the curve's and the values' own, divided by the curve's slope there (the
Wald interval of inverse estimation, as R's investr gives it). Rows of the same name are one
unknown's replicates. `dilution` multiplies each X and its CI. An unknown beyond the standards'
X is read and marked as extrapolated; one whose Y the curve never reaches has no X, and the
notes say why. `@stat:id/x/name` cites an unknown's X by its reference name, such as
`@stat:elisa/x/control-1`, or `@stat:id/series/x/name` on a fit of several series. Other tests
pass over unknowns, and transform steps change them as they change the standards, with the
standards' own range and baselines.

```yaml
  - id: data:elisa
    file: elisa.csv            # standards with their concentration; samples named in column A
    table: xy
    tests:
      - { id: stat:standard, test: fit, model: log-agonist-variable, dilution: 20 }
  - id: data:il6
    from: stat:standard        # each sample's concentration, in groups by name: Control, Treated
    table: column
    tests:
      - { id: stat:il6-t, test: welch-t }
```

**Straight lines.** The `line` model fits Y = YIntercept + Slope × X, as R's lm does, with the
keys of any fit: `differs: [slope]` compares the slopes of the series by the F test, each series
with its own intercept, as R's `anova(lm(y ~ x + series), lm(y ~ x * series))`;
`shared: [slope]` with `differs: [intercept]` compares their intercepts with one slope for all, as
`anova(lm(y ~ x), lm(y ~ x + series))`; `params: { intercept: { constant: 0 } }` fits a line
through the origin, as `lm(y ~ 0 + x)`; `against: polynomial-2` tests for a bend; and unknowns are
read from the line. The `deming` test fits Deming regression to one series, for X measured with
error as Y is: `sdRatio` is the SD of Y's error over the SD of X's (default 1, orthogonal
regression). It gives `slope` and `intercept`, with SEs by the jackknife and 95% CIs from t with
n − 2 degrees of freedom; `@stat:id` prints the slope with its CI. The graph draws its line
without a band.

```yaml
      - { id: stat:methods, test: deming, sdRatio: 1.5 }
      - { id: stat:slopes, test: fit, model: line, differs: [slope] }
```

**Robust fits and checks.** `robust: true` finds outliers by ROUT (Motulsky and Brown 2006), as
**Identify outliers** finds them in a column: the curve is fitted again with each point weighted
by 1 / (1 + (r / RSDR)²), with RSDR the 68.27th percentile of the residuals' sizes times
N / (N − K), until the parameters stop moving; each residual of that fit is tested, t = |r| / RSDR
on N − K degrees of freedom, by Benjamini and Hochberg's false discovery rate at `q` percent
(default 1); and the outliers are left out and the rest fitted by least squares. Each series is
judged on its own, and the points of a global fit together. The notes list the outliers, the
graph draws them open and leaves them out of the means, and the Methods add "outliers found by
ROUT (Q = 1%) and left out". `q` without `robust` is refused.

Every fit is checked, as Prism checks one: the runs test of each series' residuals in the order
of X (the exact P of that many runs or fewer, given the points above and below the curve), the
replicates test for lack of fit where some X has replicates (F of the scatter about the curve
against the scatter about the replicates' means, as R's anova of the fit against
`lm(y ~ factor(x))`), and the Shapiro–Wilk test of the residuals, weighted as the fit weights
them. A check with P below 0.05 adds a note. `@stat:id/runs`, `@stat:id/replicates` and
`@stat:id/normality` cite them, such as `7 runs, P = 0.61`, `F(5, 16) = 1.88, P = 0.15` or
`W = 0.942, P = 0.17`, with the series first on a fit of several: `@stat:id/wt/runs`. A global
fit's replicates test and normality test read every point together.

```yaml
      - { id: stat:robust, test: fit, model: log-agonist-variable, robust: true }   # q: 5 for Q = 5%
```

**Every series.** A dataset with `from` in place of `file` holds the values a fit of several
series in the same module gives each series, one row for each: a column table to graph, test
and cite as any other, as Prism tabulates the results of fitting many data sets. `value` names
the value by its key; by default it is the value the fit cites, or the parameter on a log scale
it comes from, such as `logec50` for an EC50, so that tests read the LogEC50, whose spread is
even. A series' group is its name less a closing number, so WT 1, WT-2 and WT rep 3 are WT;
series named without numbers are a group each. The table's columns are Series, Group and the
value's name, so `exclude: [C3]` leaves the second series out. From a fit that reads unknowns,
the dataset lists each unknown's X by default (`value: x`), with the columns Sample, Group and
the title of X, grouped by the unknowns' names less a closing number. A value the series share, or one
held constant, is one value for all and gives no dataset. The Methods name what the tests read:
"Welch's two-tailed t test of the LogEC50 fitted to each series".

```yaml
  - id: data:experiments
    file: experiments.csv      # an XY table, a series for each experiment: WT 1, WT 2, KO 1…
    table: xy
    tests:
      - { id: stat:each, test: fit, model: log-agonist-variable }
  - id: data:potency
    from: stat:each            # each series' LogEC50, in the groups WT and KO
    # value: hill              # another value each series fits
    table: column
    n: independent experiments
    tests:
      - { id: stat:genotype, test: welch-t }
```

| `model` | Curve | Parameters | Derived | Cited |
|---|---|---|---|---|
| `log-agonist` | log(agonist) vs. response, Hill slope 1 (three parameters) | `bottom`, `top`, `logec50` | `ec50`, `span` | `ec50` |
| `log-agonist-variable` | log(agonist) vs. response, variable slope (four parameters) | `bottom`, `top`, `logec50`, `hill` | `ec50`, `span` | `ec50` |
| `log-inhibitor` | log(inhibitor) vs. response, Hill slope −1 (three parameters) | `bottom`, `top`, `logic50` | `ic50`, `span` | `ic50` |
| `log-inhibitor-variable` | log(inhibitor) vs. response, variable slope (four parameters) | `bottom`, `top`, `logic50`, `hill` | `ic50`, `span` | `ic50` |
| `log-agonist-normalized` | log(agonist) vs. normalized response, Hill slope 1 | `logec50` | `ec50` | `ec50` |
| `log-agonist-normalized-variable` | log(agonist) vs. normalized response, variable slope | `logec50`, `hill` | `ec50` | `ec50` |
| `log-inhibitor-normalized` | log(inhibitor) vs. normalized response, Hill slope −1 | `logic50` | `ic50` | `ic50` |
| `log-inhibitor-normalized-variable` | log(inhibitor) vs. normalized response, variable slope | `logic50`, `hill` | `ic50` | `ic50` |
| `asymmetric-5` | Asymmetric sigmoidal, five-parameter logistic | `bottom`, `top`, `logec50`, `hill`, `s` | `ec50`, `span` | `ec50` |
| `michaelis-menten` | Michaelis–Menten | `vmax`, `km` | — | `km` |
| `substrate-inhibition` | Substrate inhibition | `vmax`, `km`, `ki` | — | `km` |
| `allosteric-sigmoidal` | Allosteric sigmoidal | `vmax`, `h`, `khalf` | — | `khalf` |
| `one-site-specific` | One site, specific binding | `bmax`, `kd` | — | `kd` |
| `one-site-total` | One site, total binding | `bmax`, `kd`, `ns`, `background` | — | `kd` |
| `two-sites-specific` | Two sites, specific binding | `bmaxhi`, `kdhi`, `bmaxlo`, `kdlo` | `bmax` | `kdhi` |
| `competitive-one-site-ki` | Competitive binding, one site, Ki by Cheng–Prusoff | `bottom`, `top`, `logki`, `hot` (given), `hotkd` (given) | `ki`, `ic50`, `span` | `ki` |
| `exponential-growth` | Exponential growth | `y0`, `k` | `doubling` | `doubling` |
| `one-phase-decay` | One-phase decay | `y0`, `plateau`, `k` | `halflife`, `tau`, `span` | `halflife` |
| `one-phase-association` | One-phase association | `y0`, `plateau`, `k` | `halflife`, `tau`, `span` | `halflife` |
| `two-phase-decay` | Two-phase decay | `y0`, `plateau`, `percentfast`, `kfast`, `kslow` | `halflifefast`, `halflifeslow`, `span` | `halflifefast` |
| `gaussian` | Gaussian | `amplitude`, `mean`, `sd` | — | `mean` |
| `boltzmann` | Boltzmann sigmoid | `bottom`, `top`, `v50`, `slope` | — | `v50` |
| `line` | Straight line | `intercept`, `slope` | — | `slope` |
| `polynomial-2` | Second-order polynomial (quadratic) | `b0`, `b1`, `b2` | — | `b2` |
| `polynomial-3` | Third-order polynomial (cubic) | `b0`, `b1`, `b2`, `b3` | — | `b3` |

**An equation of your own.** In place of `model`, `equation` fits a curve the author writes, in
the language of a dataset's formulas: numbers, `+ - * / ^`, parentheses, and `log` or `log10`
(base 10), `ln`, `exp`, `sqrt` and `abs`. It starts with `Y =`; `X` is the data's X, and every
other name is a parameter to fit, with letters, digits and `_`. A parameter's key is its name in
lower case, so `params:` sets `LogEC50` as `logec50`, and `@stat:id/logec50` cites it; `@stat:id`
cites the first parameter the equation names. The fit is the same as a model's, with exact
derivatives worked out from the equation. Its result keeps the equation, which the card shows
set as mathematics and the Methods name as `curve fit, the equation Y = Top × X / (K + X)`, with
× for `*` and a true minus sign.

```yaml
      - id: stat:own
        test: fit
        equation: Y = Bottom + (Top - Bottom) * X^H / (EC50^H + X^H)
        params:
          h: { start: 1, min: 0 }
```

The app works out a start from the data for parameters named as the models name them: `Top`,
`Max`, `Vmax`, `Bmax`, `Plateau`, `Amplitude` or `A` start at the highest Y; `Bottom`, `Min`,
`Background`, `NS` or `C` at the lowest; `Y0` at the Y of the lowest X; `Span` at the range of Y;
`EC50`, `IC50`, `Kd`, `Ki`, `Km`, `Khalf`, `V50` or `Mean` (with `Log` before them or not) at the
middle X; `HillSlope`, `Hill`, `Slope`, `H`, `N` or `B` at 1; `K` or `Rate` at ln 2 over half the
span of X; and `SD`, `Width`, `Tau` or `HalfLife` at a quarter of it. Any other name needs a
`start` in `params`, and the fit says so. A curve of the author's own is fitted on X as it is:
for a dose–response curve on the logs of the doses, write the logs in X, or write the equation
on X itself, as the example above does. An equation and a model together are refused.

**Nested data** hold several values of each subject, such as cells counted in each animal or
technical replicates of each culture, and several subjects in each group, as Prism's nested
tables hold them. A long nested table names the columns `group`, `subject` and `y`; a subject's
name needs to be unique within its group only. Nested data are a kind of table of their own, and
not a column table with a subject column, for three reasons: the wide layout has a column per
subject, where a column table has a column per group; the values of one subject are not
independent, so the column tests, which count each value as a subject, are not offered on them;
and n has two levels, which the tests, the graph and `@data:` name. `nested-t` (two groups) and
`nested-anova` (two or more) fit a linear mixed model with the group as a fixed effect and a
random intercept for each subject, as Prism's nested t test and nested one-way ANOVA fit it (R:
`lmer(y ~ group + (1 | subject))`), by REML, with Kenward and Roger's degrees of freedom
(pbkrtest's method, and Prism 11.2's default; see **Choices of a mixed-effects model** below).
Their n is the number of subjects in each group, and the results say the number of
values too. `nested-anova` compares the groups' means from the model with `tukey` (the default),
`dunnett`, `holm-sidak`, `sidak`, `holm`, `bonferroni`, `bh` or `none`, each comparison on its
own degrees of freedom, as emmeans gives them. The results add the SD between subjects and its
share of the variance, and a likelihood ratio test of whether the subjects differ. When the
subjects' variance is estimated as zero (a singular fit), the result says so, and `variance:`
chooses what the model does then. The `nested-dot` graph draws each subject's values in a column of
their own with a tick at the subject's mean, alternately filled and open, the mean of the
subjects' means across each group, and the error bar of the subjects' means to their right;
`points: false` draws each subject's mean alone.

**Tables of many variables** hold a row per subject, such as a patient or an animal, and a column
per variable measured on it, as Prism's multiple variables tables hold them: each column's name
in row 1, and below, each subject's values. Each column is read as `number`, `category` or
`binary` (yes or no), from its values: a column of numbers is a number, a column of 0 and 1, of
yes and no, of true and false, of positive and negative or of present and absent is yes or no, and
a column of words is a category, whose levels keep the order in which they first appear. A
column mostly of numbers is a number, and its other words are reported and left out. A first
column of words that names each row once names the subjects (`id`); without one, a subject is
named by its row, such as Row 4. `variables:` sets a column's `kind` by its name, and its
`reference`: the level of a category that the others are compared with, the first by default,
or the value of a yes-or-no column that counts as no. A yes-or-no column set as such may hold any
two values. An empty cell, NA or an excluded cell is missing, and a subject keeps its other
values. The table has one layout, so `shape:` does not apply, and the transform steps do not
apply to it. The `scatter` graph draws one variable against another, a point for each subject
with both values: `x: { variable: Age }` and `y: { variable: Glucose }` name them (by default
the first two variables of numbers, then of yes and no), and `by: Sex` colors the points by the
levels of a category or a yes-or-no variable, with a legend. Each axis takes a title, limits, a
log scale and a break, as an XY graph's do, its title being the variable's name by default.

**Multiple linear regression.** `multiple-regression` fits an `outcome`, a variable of numbers,
to its `predictors` by least squares, as R's `lm` fits them, on the subjects with a value of
each; the result says how many were left out. Without `predictors`, every other variable of the
table predicts it, and without `outcome`, the last variable of numbers is the outcome. A number
enters the model as it is, a yes-or-no variable as 1 for yes, and a category as a term for each
of its levels but the reference, compared with the reference. `interactions:` lists the pairs of
predictors whose effects depend on each other, such as `[[Age, Sex]]`, which adds the product of
their terms. The result gives each term's coefficient with its 95% CI and its t test, R² and the
adjusted R², the SD of the residuals, and the F test of the whole model, which is the test's P.
The variance inflation factors of the predictors, the generalized ones of a category as car's
`vif` gives them, say how much each predictor overlaps the others; a note names any above 5,
reading a category's as GVIF^(1/df), the scale of one term's VIF. With interactions the factors
say little, and the result leaves them out. Each predictor that no interaction contains is tested
by dropping it from the model, as R's `drop1` tests it: an F test here, and a likelihood-ratio
test in the regressions below, of all of a category's terms at once.

```yaml
tests:
  - id: stat:glucose-model
    test: multiple-regression
    outcome: Glucose (mM)
    predictors: [Age, Sex, Stage, Smoker]
    interactions: [[Age, Sex]]
```

`@stat:id` prints the model's P, `@stat:id/full` its F test, and `@stat:id/r2` R². A term is
cited by its key: a predictor's name in lower case, with words joined by hyphens, as
`@stat:glucose-model/age` cites Age's coefficient with its CI; a category's level after a slash,
as `@stat:glucose-model/sex/f`; and an interaction as its terms joined by a colon, as
`@stat:glucose-model/age:sex/f`. `/p` after a term's key prints its P, and `/full` its
coefficient, CI, t test and P, as β = −0.481 (95% CI −0.856 to −0.105), *t*(23) = −2.65, *P* =
0.014. The test's card lists each term with its key. `@stat:id/stage/test` prints the test of a
predictor, by its key, or of an interaction, by its two keys joined by a colon, such as *F*(2, 23)
= 8.97, *P* = 0.0013.

**Logistic and Poisson regression.** `logistic-regression` models an outcome of yes or no, and
`poisson-regression` an outcome that counts events, whole numbers of 0 or more, each on its
`predictors` and `interactions` as above, by maximum likelihood, as R's `glm` fits them. Without
`outcome`, the last yes-or-no variable, or the last variable of numbers, is the outcome. A term's
estimate is its odds ratio (logistic) or rate ratio (Poisson), the exponent of its coefficient,
with the 95% CI from the profile likelihood, as R's `confint` gives it, and the Wald z test of the
coefficient, as R's `summary` gives it; `/full` prints OR = 0.745 (95% CI 0.132 to 3.92), *z* =
−0.346, *P* = 0.73. The test's P is the likelihood-ratio test of the model against one with no
predictors. A logistic model adds the area under its ROC curve (`@stat:id/auc`), with DeLong's
95% CI as R's pROC gives it, and Tjur's R² (`tjur-r2`); a Poisson model its dispersion, the
Pearson χ² over its degrees of freedom, which a note flags above 1.5; and both the AIC (`aic`). A
note also says when fewer than 10 subjects of the rarer outcome come to each term, and when a
predictor separates the outcomes, so that the fitted probabilities reach 0 or 1. The `roc` graph
draws the ROC curve of the logistic regressions its `show:` names, or else of every one of its
dataset, over the diagonal of a model that predicts nothing.

**Cox regression.** `cox-regression` models the time to an event: `outcome` names the event, a
yes-or-no variable whose yes is the event and whose no is a time censored before it, and `time`
the time to the event or to the end of follow-up. Without them, the variables whose names say so
are read, such as Died and Days, or else the last yes-or-no variable is the event. An outcome
titled Censored, or one whose yes is the word censored or alive, has its event where it says no.
The test fits each predictor by partial likelihood, as R's `coxph` fits it, with Efron's method for tied times. A
term's estimate is its hazard ratio with the Wald 95% CI and z test, as R's `summary` gives them;
`/full` prints HR = 1.93 (95% CI 0.762 to 4.87), *z* = 1.39, *P* = 0.17. The test's P is the
likelihood-ratio test of the model, each predictor is tested by dropping it, as above, and the
result adds the number of events (`events`), the concordance (`concordance`, Harrell's C, as R's
`concordance` gives it) and the AIC. Whether each hazard ratio stays the same over the follow-up
is tested as R's `cox.zph` tests it, against a coefficient that changes with the Kaplan–Meier
estimate: `@stat:id/ph` prints the test of the model, and `@stat:id/sex/ph` a predictor's. Notes
say when one of them fails, when fewer than 10 events come to each term, and when a hazard ratio
runs off to 0 or infinity because no subject on one side of a predictor has the event.

```yaml
tests:
  - id: stat:survival-model
    test: cox-regression
    time: Days
    outcome: Died
    predictors: [Age, Sex, Stage]
```

The `forest` graph draws the terms of a regression, the first its `show:` names or else the
dataset's first: each term's estimate as a square, with its 95% CI as a line and its value on the
right, beside a dashed line of no effect, at 1 on a logarithmic axis for odds, rate and hazard
ratios and at 0 for a linear model's coefficients. The `residuals` graph of a table of many
variables draws a multiple linear regression's residuals against its fitted values.

**Multifactor ANOVA.** `multifactor-anova` compares the outcome, a number variable named by
`outcome` (by default the last), across the groups its factors set: `predictors` names the
factors, each a category or a yes-or-no variable (by default every one). Each effect, the main
effect of a factor or the interaction of several, is tested by its type III sum of squares with
sum-to-zero contrasts, as R's `car::Anova(type = 3)` gives it; `order: 2` keeps the interactions
of up to two factors, and `order: 1` the main effects alone (by default every interaction). An
effect is cited by its factors' keys joined by colons, `@stat:id/sex:diet/full` printing *F*(2,
315) = 7.92, *P* = 0.00044, and `@stat:id/sex/effect` its partial η² with the 95% CI that R's
effectsize gives. The test's P is the F test of the whole model, and the result adds `r2` and
`sd`, the SD of the residuals. An interaction with a combination of levels that no subject has
cannot be estimated: the test says which, and a lower `order` leaves it out.

```yaml
tests:
  - id: stat:mass-anova
    test: multifactor-anova
    outcome: Body mass (g)
    predictors: [Species, Sex, Year]
```

**Correlation matrix.** `correlation-matrix` correlates each pair of the number variables that
`predictors` names (by default every one), as R's `cor.test` does: Pearson's r with its 95% CI
from Fisher's z, or with `method: spearman`, Spearman's ρ, whose P is exact for up to 1290
subjects without ties in the ranks and otherwise from the t approximation, as R gives it. Each
pair counts the subjects with a value of both, and a note says when the pairs' n differ. A pair is
cited by its variables' keys joined by a colon, in either order: `@stat:id/age:glucose-mm` prints
r with its CI, `/p` its P, and `/full` both, *r* = 0.583 (95% CI 0.275 to 0.782), *P* = 0.00091.
The test has no P of its own, so `@stat:id` alone asks for a pair.

```yaml
tests:
  - id: stat:cohort-correlations
    test: correlation-matrix
    predictors: [Age, Glucose (mM), Dose (mg)]
```

The `heatmap` graph draws a correlation matrix, the first its `show:` names or else the
dataset's first: a cell for each pair, colored from the graph's first color at −1 through white
at 0 to its second at +1, with r printed in each cell where it fits, and a color bar.

**Principal component analysis.** `pca` finds the principal components of the number variables
that `predictors` names (by default every one), on the subjects with a value of each, as R's
`prcomp` does: each standardized to a mean of 0 and an SD of 1, or with `standardize: false` only
centered. It keeps the components whose eigenvalue is above 1, Kaiser's rule (above the mean
eigenvalue when only centered), or the first `components`. A component's sign is arbitrary, so
each is turned to make its largest coefficient positive. Each component is cited by its key, `pc1`,
`pc2` and so on: `@stat:id/pc1/eigenvalue`, `/pc1/variance` (its percentage of the variance),
`/pc1/cumulative` (that of it and those before it), and `/pc1/age`, the loading of a variable, its
coefficient times the square root of the eigenvalue. The test has no P.

```yaml
tests:
  - id: stat:cohort-pca
    test: pca
    predictors: [Age, Glucose (mM), Days]
    components: 2
```

The `scree` graph draws each component's eigenvalue, the components kept filled and the rest
open, with a dashed line at the cut of Kaiser's rule. The `biplot` graph draws each subject's
scores on PC1 and PC2, colored by the category `by:` names, with each variable's loadings on the
two as an arrow from the origin, scaled to the spread of the scores. Each draws the first PCA its
`show:` names, or else the dataset's first. Without `by:`, a biplot whose `show:` also names a
k-means clustering, or a hierarchical clustering cut into clusters, colors each subject by its
cluster.

**Clustering.** `hierarchical-clustering` joins the subjects with a value of each number variable
that `predictors` names (by default every one), by Euclidean distance between their values, each
standardized to a mean of 0 and an SD of 1 or, with `standardize: false`, as it is, as R's
`hclust` does. `method` sets the linkage: `complete` (the default), `average`, `single` or `ward`,
R's `ward.D2`. It clusters the variables too, on the same values, for the heat map's columns.
`clusters: k` cuts the subjects' tree into k clusters, numbered as R's `cutree` numbers them, in
the order their first subjects appear in the table. `kmeans` divides the subjects into `clusters`
clusters (2 by default) by Lloyd's algorithm from 25 starts chosen by k-means++, keeping the start
with the least sum of squares within the clusters, numbered in the order their first subjects
appear. Each cluster is cited by its key, `cluster-1` and so on: `@stat:id/cluster-1/n` prints its
number of subjects, and for k-means `@stat:id/cluster-1/age` its mean of a variable, in the
variable's units, and `@stat:id/between` the percentage of the sum of squares between the
clusters. Neither test has a P.

```yaml
tests:
  - id: stat:cohort-clusters
    test: hierarchical-clustering
    predictors: [Age, Glucose (mM), Days, Dose (mg)]
    method: average
    clusters: 3
```

The `heatmap` graph of a hierarchical clustering draws a row for each subject and a column for
each variable, each in the order of its tree, with each cell's value colored on a scale through
white at 0 when standardized, and from white up when not; the subjects' tree runs down the left,
the variables' across the top, and a strip of the clusters' colors, with a key, beside the rows.
A heat map draws the first correlation matrix or hierarchical clustering its `show:` names, or
else the dataset's first.

**Bland–Altman analysis.** `bland-altman` compares two methods that measured the same samples:
the two groups of a column table whose rows are matched (`paired: true`), each sample on a row.
For each sample it takes the difference, the first group less the second, or with `method: ratio`
their ratio, or with `method: percent` their difference as a percentage of their average, as
Prism's Bland–Altman analysis does. The bias is the mean of these, with its 95% CI from the t
distribution, and the 95% limits of agreement are the bias ± 1.96 SD. `@stat:id` prints the bias
with its CI, as `@stat:id/bias` does without its name; `/sd` prints the SD, and `/lower` and
`/upper` the limits. The test has no P.

```yaml
datasets:
  - id: data:peak-flow
    file: peak-flow.csv
    table: column
    paired: true
    tests:
      - { id: stat:peak-flow-agreement, test: bland-altman }
```

The `bland-altman` graph draws each sample's difference, ratio or % difference against the average
of its two values, with a solid line at the bias, dashed lines at the limits of agreement, each
named at the right with its value, and a dotted line at no difference. It draws the first
Bland–Altman analysis its `show:` names, or else the dataset's first.

**Parts of a whole.** A `parts` table holds a part on each row, its name in column A, and a whole
in each column, such as the cells counted in each phase of the cell cycle in each sample, as
Prism's parts of whole table holds them. An empty cell counts as 0. So do a
value below 0, NA and an excluded cell, each with a warning.
`fraction-of-total` gives each part's percentage of its whole, of each
whole its `groups` name or of every one, and when every value is a whole number, each
percentage's 95% CI by Wilson's score method, as R's `prop.test(x, n, correct = FALSE)` gives it.
`@stat:id/whole/part` prints a percentage with its CI and its % sign, or `@stat:id/part` with one
whole, each name in its key form. `goodness-of-fit` is the chi-square goodness-of-fit test of one
whole's counts, the first its `groups` names or the table's first, against `expected:`, a
proportion for each part in the table's order, relative to their sum, or against equal
proportions without it, as R's `chisq.test(x, p = )` runs it. `@stat:id/full` prints χ² with
its df and P, and `@stat:id/part/expected` a part's expected count.

```yaml
datasets:
  - id: data:cell-cycle
    file: cell-cycle.csv
    table: parts
    tests:
      - { id: stat:cycle-fractions, test: fraction-of-total }
      - { id: stat:cycle-fit, test: goodness-of-fit, groups: [Treated], expected: [60, 20, 20] }
```

The `pie` graph draws a pie of each whole its `groups` name, or of every one, side by side, each
under its name, each part a slice clockwise from the top in the table's order with its
percentage in it, or beside the pie with a line to the slice when the slice is too thin, and a
key of the parts. `donut` draws a ring in place of each pie, and `parts-bar` a bar of each whole
with its parts stacked to 100%, which `horizontal: true` draws across.

`simple-logistic` models an XY table's Y, 0 for no and 1 for yes, on its X: the odds ratio for a
unit of X (`@stat:id/estimate`), with its profile-likelihood CI, the likelihood-ratio test, and
the area under the ROC curve (`@stat:id/auc`). Shown on the graph, it draws the probability of a
yes as a curve through the points.

**Repeated measures with missing values.** Repeated-measures ANOVA needs a value of every subject
in every condition. With a value missing, `rm-anova` and `rm-two-way-anova` fit a mixed-effects
model in its place, which keeps every value, and their result says so: `y ~ condition + (1 |
subject)` for one factor, and `y ~ group * row + (1 | subject)` for two, with type III F tests
on Kenward and Roger's degrees of freedom, as lmerTest's `anova` gives them with
`ddf = "Kenward-Roger"`; the result lists the
F tests of the fixed effects and the variances, as Prism's mixed-effects analysis does. `mixed: true` fits the model on complete data too, where
its F test of the repeated factor equals the uncorrected repeated-measures F; `mixed: false`
keeps repeated-measures ANOVA, which leaves out each subject with a missing value (one factor)
or asks for complete data (two factors). Without a value missing and without `mixed`, the
results are those of repeated-measures ANOVA, with the Greenhouse–Geisser correction for one
factor, which `sphericity: true` leaves out. The model's comparisons are t tests of its means, each on its own degrees of freedom:
after one factor, every pair of conditions with `holm` (the default), `holm-sidak`, `sidak`,
`bonferroni`, `bh` or `none`; after two, the groups within each row, with `sidak` (the default),
`holm-sidak`, `holm`, `bonferroni`, `bh` or `none`, corrected over every row together.

**Choices of a mixed-effects model.** The tests that fit a mixed-effects model (`nested-t`,
`nested-anova`, and `rm-anova` and `rm-two-way-anova` when they fit the model) take two keys,
the choices Prism 11.2 offers:

- `ddf:` the denominator degrees of freedom. `kenward-roger` (the default) adjusts cov(β) and
  chooses the degrees of freedom by Kenward and Roger's method, from the expected information, as
  pbkrtest's `KRmodcomp` and emmeans' `lmer.df = "kenward-roger"` give them; `satterthwaite` keeps
  cov(β) and takes Satterthwaite's degrees of freedom from the observed information, as lmerTest
  gives them, and as Modular Papers 1.4.1 and earlier computed every such test; `legacy` takes
  the F or t of `satterthwaite` on whole numbers from the design, as Prism did before 11.2: the
  subjects less the groups for the nested tests, and for repeated measures the values less the
  fixed effects less the subjects' degrees of freedom, with the subjects less the groups for the
  groups' effect of `rm-two-way-anova`. Every comparison takes the test's number under `legacy`,
  and a number of its own under the others. On complete, balanced data the three agree. The
  test's method names the one used, as in *mixed-effects model, REML, Kenward and Roger's degrees
  of freedom*.
- `variance:` what the model does when the subjects' variance is estimated as zero. `restrict`
  (the default) keeps the term at zero, as lme4 does; `remove` drops it, so the tests are those of
  ordinary least squares on n − p degrees of freedom, whatever `ddf` says, and the notes say so;
  `negative` lets the variance fall below zero, down to the bound −σ²/k of the largest subject's
  k values, as SAS's `NOBOUND` does. On complete, balanced data `negative` gives the results of
  classical ANOVA. Where the variance is above zero, the three give the same result.

`sphericity: true` on `rm-anova` of complete subjects tests on (k − 1, (n − 1)(k − 1)) degrees of
freedom, without the Greenhouse–Geisser correction; the notes still give ε. Versions 1.4.1 and
earlier pass over these three keys, and compute the tests on Satterthwaite's degrees of freedom
with the variance kept at zero and the Greenhouse–Geisser correction.

**Distributions.** `descriptive` describes each group of a column table, or each cell of a
grouped table: n, mean, SD, SEM, the 95% CI of the mean, median, 25th and 75th percentiles,
minimum, maximum, range, geometric mean with its 95% CI (for values above 0), coefficient of
variation, skewness and kurtosis. Where Prism's definitions differ from R's defaults, they follow
Prism: percentiles by the (n + 1)p rule (R's `quantile` type 6, where R's default is type 7),
skewness and kurtosis corrected for the sample's size (G1, and G2 as excess kurtosis, 0 for a
normal distribution: type 2 in R's e1071, as in SAS and Excel), the coefficient of variation as
the SD over the mean, and the geometric mean's CI as the CI of the mean of the logs, transformed
back. `normality` takes a `method`: `shapiro` (Shapiro–Wilk, the default), `dagostino`
(D'Agostino–Pearson omnibus K², from 8 values), `anderson` (Anderson–Darling, as R's
`nortest::ad.test`, from 8 values) or `ks` (Kolmogorov–Smirnov with the Lilliefors P value, from 5
values: by the formula of Dallal and Wilkinson up to P = 0.09, as R's `nortest::lillie.test`, and from
simulated samples above it). `lognormality` runs the same `method` on the natural
logs of each group's values, which must all be above 0, as Prism's lognormality test does, and
weighs a lognormal distribution against a normal one: the likelihood of the values under each,
fitted by maximum likelihood, gives the probability of each, which `@stat:id/group/lognormal`
and `@stat:id/group/normal` cite. `outliers` marks outliers in each group, with `method:
rout` (the default) or `grubbs`, for the author to add to the dataset's `exclude` list:

```yaml
    tests:
      - { id: stat:growth-desc, test: descriptive }
      - { id: stat:growth-normality, test: normality, method: dagostino }
      - { id: stat:growth-outliers, test: outliers, method: rout, q: 1 }
```

ROUT (Motulsky and Brown, 2006) fits each group's center robustly, with the Lorentzian
distribution's weights, and marks the values whose residuals the false discovery rate `q`, in
percent (default 1), finds too large. In this version, the robust SD of the residuals (RSDR) is
the 68.27th percentile of their absolute values, by Prism's percentile rule, times N / (N − 1);
the fit starts at the median and moves the center to the mean weighted by 1 / (1 + (r / RSDR)²),
with RSDR found again at each step, until the center stays; each residual's t = |r| / RSDR has a
two-tailed P on N − 1 degrees of freedom, and Benjamini and Hochberg's procedure at Q marks the
outliers. `grubbs` runs Grubbs' two-sided test at α = 0.05 and repeats it on the values left
after each outlier, as Prism does. A test leaves out the cells the dataset excludes, as every
test does.

`qq` draws a normal QQ plot, as R's `qqnorm`: each group's values in increasing order against
their normal quantiles, (i − a) / (n + 1 − 2a) with a = 3/8 for 10 values or fewer and 1/2 above,
with the line R's `qqline` draws through the first and third quartiles. `histogram` counts the
values of the groups in shared bins, each from its start up to, but not including, its end;
`bins` sets their width and the first bin's start:

```yaml
    graph: { data: data:growth, kind: histogram, bins: { width: 2.5, start: 0 } }
```

By default the bins are as wide as the Freedman–Diaconis rule asks, 2 × IQR / ∛n, rounded
to the nearest of 1, 2, 2.5 and 5 times a power of ten, and the first starts at the multiple of
that width at or below the smallest value (Sturges' rule sets the width of values whose IQR is
0). The tests check each method against R, the D'Agostino–Pearson test, ROUT and the bins against
their formulas written out in R.

**Multiple t tests** (`row-t`, as Prism's multiple t tests) compare two groups of a grouped table
in each row, such as one row per gene, and correct across the rows. `rowTest` is the test of each
row: `welch` (the default), `student`, `paired` (matched rows: the second replicate of one group
with the second of the other in a wide table, or the same `subject` in a long one) or
`mann-whitney`. Multiple t tests correct across rows with `bky` (the default), `bh`,
`holm-sidak`, `sidak`, `holm`, `bonferroni` or `none`. `bky` is the two-stage step-up method of
Benjamini, Krieger and Yekutieli (2006), Prism's default; it and `bh` control the false discovery
rate at `fdr`, Q (default 0.01, 1%, as in Prism), and give each row a q value: the smallest Q at
which the row is a discovery. The others hold the family-wise error rate at `alpha` (default
0.05), and a row is a discovery when its adjusted P is at most alpha. Each row is a comparison,
cited by its row name, with the difference of the first group less the second (of medians for
Mann–Whitney), its interval where the correction gives one (`none`, `bonferroni` and `sidak`,
after t tests), and its q value or adjusted P. A **volcano plot** (`kind: volcano`) draws the
rows of a dataset's multiple t tests, the difference against −log10 of P before the correction:
discoveries in the color of the group they are higher in, the others gray, a dashed line at the P
below which rows are discoveries, and with `difference`, dashed lines at ± that difference,
inside which a discovery is drawn gray.

A 2 × 2 table's `fisher` and `chi-square` tests also report the **relative risk** of the first
outcome, the first row's risk over the second's, with Koopman's asymptotic score interval, and
the **sample odds ratio** (ad/bc) with Baptista and Pike's exact interval, which agrees with
Fisher's test: the intervals Prism gives. Fisher's `estimate` stays the conditional
maximum-likelihood odds ratio, as R's fisher.test gives it. `mcnemar` is McNemar's test of
matched pairs, the rows one measurement and the columns the other, with the continuity
correction unless `correct: false`, as R's mcnemar.test. `chi-square-trend` tests a trend in the
proportion of the first column across three or more rows, in their order, scored 1, 2, 3…, as
R's prop.trend.test.

**Area under the curve** (`auc`) adds the trapezoids under each series of an XY table, from the
means at each X, above a `baseline` (default Y = 0); the area below the baseline is left out,
and a curve that crosses it is cut where it crosses. Each region above the baseline is a peak
when its highest point is at least `minPeak` (default 0.1, 10%) of the distance from the lowest
Y to the highest. With two or more replicates at every X and a curve that stays above its
baseline, the area has an SE, as Prism computes it (Gagnon and Peterson 1998), and a 95% CI by
t with the sum of each X's degrees of freedom. An XY graph that shows the test shades the
regions and draws the baseline.

After a one-way ANOVA, `pairs: [[Control, Drug A], [Control, Drug B]]` compares these pairs alone,
each as the first group minus the second, with the correction applied over the pairs chosen:
`sidak` (the default with `pairs`), `holm-sidak`, `holm`, `bonferroni`, `bh`, `lsd` or `none`.
Tukey's and Dunnett's tests compare families of their own, every pair or each group with the
control, so they take no `pairs`. `trend: true` adds a test for linear trend across the groups in
their order: the contrast of the scores 1, 2, …, k, centered, over its sum of squares, which
estimates the slope of the means per group, tested on the ANOVA's pooled SD and degrees of
freedom (its t and P are those of the linear polynomial contrast in R's emmeans).

A survival table's `log-rank` is the Mantel–Cox test, and `gehan-wilcoxon` the
Gehan–Breslow–Wilcoxon test, which weights each time of death by the number still at risk, so
that the early deaths count the most. `trend: true` on either adds a test for trend across three
or more groups in their order: the groups scored 1, 2, …, k against each group's observed less
expected deaths and their covariance, a χ² on 1 degree of freedom (on the log-rank test, the
test for trend of SAS's LIFETEST). The order is the dataset's, or the test's `groups:`.

Three of the tests, in more detail:

- `brown-forsythe-anova`: Brown and Forsythe's ANOVA of means (1974), for groups with unequal
  variances, F* = Σ nᵢ(ȳᵢ − ȳ)² / Σ (1 − nᵢ/N) sᵢ² with Satterthwaite's degrees of freedom; for
  two groups it is Welch's t test. Welch's t tests follow it, as they follow Welch's ANOVA. It
  differs from `equal-variance`, whose Brown–Forsythe test compares the groups' variances.
- `ratio-paired-t`: the paired t test of the logarithms of matched values, all above zero; its
  estimate is the geometric mean of the ratios (second group / first) with its 95% CI.
- `ks-two-sample`: the two-sample Kolmogorov–Smirnov test of two groups' distributions, as R's
  ks.test (R 4.3): exact when the groups' sizes multiply to less than 10000, with or without
  ties, and asymptotic above that.

**Effect sizes.** Each test below reports effect sizes with their 95% CIs beside its P value,
computed as R's effectsize package (0.8) computes them, with these options:

| Test | Effect size | effectsize |
|---|---|---|
| `student-t` | Cohen's d and Hedges' g, of the second group minus the first, over the pooled SD | `cohens_d`, `hedges_g` |
| `welch-t` | Cohen's d and Hedges' g over √((s₁² + s₂²)/2) | `pooled_sd = FALSE` |
| `paired-t` | Cohen's d of the differences, d_z | `cohens_d` of the differences |
| `one-sample-t` | Cohen's d against `mu` | `cohens_d(x, mu = mu)` |
| `mann-whitney`, `wilcoxon`, `one-sample-wilcoxon` | the rank-biserial correlation r; differences of zero left out | `rank_biserial` (of the differences for `wilcoxon`) |
| `anova`, `welch-anova` | η² and ω² (from Welch's F for `welch-anova`) | `eta_squared`, `omega_squared` |
| `rm-anova` | η² and ω² of the total variance, subjects' included (for one factor, the generalized η²) | `partial = FALSE` |
| `kruskal-wallis` | ε² of ranks, H/((n² − 1)/(n + 1)), without a CI | `rank_epsilon_squared` |
| `two-way-anova`, `rm-two-way-anova` | partial η² of each effect: `interaction`, `rows` and `columns` | `eta_squared(partial = TRUE)` |
| `chi-square` | φ for a 2 × 2 table, Cramér's V for a larger one, from χ² without Yates's correction | `phi`, `cramers_v` with `adjust = FALSE` |

Every interval is two-sided (`alternative = "two.sided"`). effectsize's default interval for η²,
ω², φ and V is one-sided, with an upper end of 1; the app's two-sided interval gives an upper end
that tells as much as the lower one, and its lower end is that of a one-sided 97.5% interval.
Intervals of d and g invert the noncentral t, those of η² and ω² the noncentral F, and those of φ
and V the noncentral χ², each end solved to 1e-13 where effectsize's optim stops near 1e-7 (and,
where the lower end is 0, can miss the upper end by a few percent). effectsize finds the
interval of ε² by bootstrap, which differs from run to run, so the app gives ε² alone.

**Graphs** use Arial at 7 points, lines of 0.5 to 0.75 points, filled circles, pale fills with
colored outlines, and Okabe and Ito's colors, which people with color blindness tell apart;
`colours` gives each group's color in their place, as hex values such as `"#0072B2"` in the
order of the groups, and a style changes the rest (see [Graph styles](#graph-styles)).
A group past the graph's list takes the paper's color for its place, and past that the house
color. `groups` draws only these groups, in this order. A bracket shows a comparison's adjusted P value as
stars, by GraphPad's thresholds (ns, \* below 0.05, \*\* below 0.01, \*\*\* below 0.001,
\*\*\*\* below 0.0001), or with `marks: p` as the P value in the document's style. Every
output draws a graph as it draws a figure arranged from panels: as a vector drawing, checked for
text size and line width as other figures are. An `estimation` graph (Gardner and Altman's) draws
two groups' values and, on an axis of its own at the right whose zero sits at the first group's
mean, the difference between the means with its 95% CI: from the t test the graph shows (`show:`
a `welch-t`, `student-t` or `paired-t`), or else from Welch's t test of its first two groups.
Paired values are joined subject by subject. *Figures for submission* adds each graph's data
file to the zip, as it does a figure's `data:` files.

**Means with SD or SEM and n.** `entered: mean-sd-n` (or `mean-sem-n`) reads a `column`,
`grouped` or `xy` table in the wide layout as summaries: each group's title over three columns that hold
its mean, its SD (or SEM) and its n, as Prism's "Mean, SD, N" subcolumns lay them out. A row under
the titles may name the three columns, Mean, SD (or SEM) and N, in any order. A column table
reads one row; a grouped table reads a row for each row title in column A. A Prism table entered
as mean, SD and N (or SEM and N, or %CV and N) reads so without the key. Graphs draw the means as
bars or dots with their error bars, and no points. The tests that summaries allow run on them as
they run on values with those means, SDs and n: `welch-t`, `student-t`, `one-sample-t`,
`equal-variance` (of two groups), `anova` with `tukey`, `dunnett`, `holm-sidak`, `sidak`,
`holm`, `bonferroni`, `bh` or `none`, `welch-anova`, and `two-way-anova`. A test that ranks,
pairs or reads each value names what it needs. `@data:` prints each group as entered: mean ± SD,
or mean ± SEM for SEMs, and a median, quartile or range names what it needs.

An `xy` table of summaries holds X in column A and a row for each X, with each series' title over
its mean, SD (or SEM) and n; a row without an X is left out. An `xy` graph draws the means with
their error bars. `fit`, `linear-regression`, `dose-response`, `pearson` and `auc` run on values
that have each X's mean, SD and n, which least squares, Pearson's r and the area under the means
read as they read the values themselves. A fit's checks are the replicates test alone; `robust`,
`weights` other than `none`, `spearman` and `deming` need each value.

**Formulas** add columns worked out row by row from the file's columns and the formulas before
them. Each has a `name`, which titles its column and names it in graphs, tests and later
formulas, and `of`, what it calculates:

| In `of` | Means |
|---|---|
| `2.5`, `1e-3` | numbers, with a decimal point |
| `+ - * / ^`, `× ÷ −`, `**` | arithmetic and powers (`^` and `**` before `-`, so `-A^2` is −(A²)) |
| `( )` | grouping |
| `B`, `Control`, `[Body weight]` | a column by its letter, or by its title (in brackets for a title with spaces or symbols) |
| `log(x)`, `log10(x)`, `ln(x)`, `exp(x)`, `sqrt(x)`, `abs(x)` | functions of a value; `log` is base 10, as in Excel and Prism |
| `mean(A)`, `sd(A)`, `sem(A)`, `sum(A)`, `min(A)`, `max(A)`, `median(A)`, `n(A)` | a column's mean, SD and so on over its rows, the same in every row |

A row without a value it reads (empty, excluded or not a number) has no value, and so does a row
where the formula divides by zero, or takes the log of zero or a negative number or the square
root of a negative number; the Problems list names those rows. A title over several columns (a
group's replicates) asks for one column's letter. The app reads a formula as a formula and runs
none of it as code; a formula it cannot read names what to fix. The file keeps its values as
measured; the grid shows calculated columns shaded and read only. With `range:`, the calculated
columns join the range.

**Transform** lists steps applied in order to the table's values before its graphs and tests;
the file keeps its values as measured. A step works within each data set: a group of a column
table, a data set of a grouped table, a series of an XY table.

| Step | Does |
|---|---|
| `log10`, `ln`, `reciprocal`, `sqrt` | Y as log10 Y, ln Y, 1/Y or √Y; a value outside the function's domain is left out |
| `{ multiply: K }`, `{ add: K }` | Y × K, Y + K |
| `normalize` | 0% at each data set's smallest value, 100% at its largest |
| `{ normalize: [0, 250] }` | 0% and 100% at given values; either can be `smallest` or `largest` |
| `{ percent: first-row }` | each column's first value as 100% |
| `{ percent: Control }` | the mean of a group as 100% (in the same row of a grouped table, at the same X of an XY table) |
| `fraction` | each value as a fraction of its data set's total |
| `{ subtract: 0.5 }`, `{ subtract: first-row }`, `{ subtract: Control }` | a value, each column's first value, or a group's mean subtracted |
| `replicate-means` | one value per row: the mean of a group's replicates in that row (a long column table needs its `subject` column) |
| `zscore` | each value as (Y − the data set's mean) / its SD; a data set of one value, or of one value repeated, is left out |
| `x-log10`, `x-ln`, `x-reciprocal` | an XY table's X as log10 X, ln X or 1/X; a point outside the function's domain is left out, and the X title gains log, ln or 1/ |
| `{ x-multiply: K }`, `{ x-add: K }` | X × K, X + K, such as minutes from hours with `{ x-multiply: 60 }` |
| `{ smooth: K }` | each X's mean averaged with its K neighbors on each side (1 to 10), fewer at the ends |
| `derivative` | each series' slope dY/dX at each X: the mean of the slopes to its two neighbors, the one slope at either end; a second `derivative` gives the second derivative |
| `integral` | each series' area under its curve from the first X to each X, by the trapezoid rule |
| `{ x-range: [0, 60] }` | only the points with X from 0 to 60 |
| `{ every: K }` | only every Kth row, from the first (1 to 100) |
| `transpose` | a grouped table's rows and data sets swapped; a table of matched subjects is read as independent |

The steps of X, `smooth`, `derivative`, `integral` and `x-range` take an XY table, and
`transpose` a grouped one; on another table the step names the table it needs. `smooth`,
`derivative` and `integral` work on each series' mean at each X, in the order of X, and leave one
point per X. A standard curve's unknowns, which have no X, keep their values through the steps of
X, `x-range` and `every`.

In a long table, `first-row` is each group's first value. A test of transformed values says so
in its method, and so in `@stat:…/method` and the Methods: "Welch's two-tailed t test on
log10-transformed values", "one-way ANOVA on values normalized to each group's smallest (0%) and
largest (100%) value, followed by Tukey's multiple comparisons test". `@data:` prints the
transformed values. A table of summaries keeps its values as entered.

These three keys keep the paper at format 2, and the steps from `zscore` down in the table above
raise it to format 4. Version 1.1 passes over them, as over any key it does not know: it reads the dataset's file as measured values, without its formulas and steps,
and so draws and prints that dataset's graphs and results from those values.

A dataset's file is read again whenever it changes, so a workbook saved in Excel updates its
graphs and the results in the text. A CSV or TSV file's numbers use a decimal comma when more of
them show one than show a decimal point: 3,14 and 1.234,5, or in a file of commas a quoted
"0,512" or "1,5" (a quoted "1,234" there is 1234). A column whose values show the other mark, and
none the file's, is read with its own mark, and the Problems list names the column. A Prism project saved as a Prism XML file (`.pzfx`) gives
each data table as a sheet, with the values Prism excludes left out; Prism 10's `.prism` files
cannot be read yet.

**What n counts.** A dataset's optional `n:` says what each of its values is, in words: `mice`,
`cultures`, `independent experiments`. `@stat:…/n` prints it after the number (*n* = 4 mice per
group), the statistics paragraph says it, and the legend checks read it in a legend (see
Problems that are reported). Without `n:`, `@stat:…/n` prints the number alone.

**Which test? and the checks of the data.** The graph window's guide suggests a test from the
dataset's kind of table, its matched rows and its number of groups, with an answer or two from the
author: compare groups, compare one group with a set value or relate two measures; means or ranks.
It reads the catalog of tests, so that each test is offered where its table, groups and matched
rows fit. The checks of the data read each group's values: the Shapiro–Wilk test of each group (of
the differences, for two matched groups), its skewness, and the ratio of the largest SD to the
smallest. A test's card advises where the data suit another test: SDs that differ two-fold or
more for a test that assumes equal SDs, a group that departs from a normal distribution (Shapiro–
Wilk *P* below 0.01) for a test of means, matched rows tested as independent groups, and a rank
test whose smallest possible *P* with so few values is above 0.05. The author decides: the guide
adds a test on request, and the advice leaves the tests as they are.

**The statistics paragraph and the reporting form.** The module editor writes, at the cursor, a
Methods paragraph from the paper's analyses: the app and its version, each test with the figures
that show it, that *P* values are two-sided, how comparisons were corrected, the checks of
assumptions, what the graphs show, the significance level (0.05) and the stars' thresholds, and
what *n* counts, from each dataset's `n:`. Passages in square brackets ask for what the analyses
cannot tell. The paragraph is text with references, which the author edits. The reporting form
lists, for each test, the items of the statistics section of a journal's reporting form, such as
Nature Portfolio's reporting summary: *n* and what it counts, distinct samples or repeated
measurements, the test and its sides, covariates, assumptions and corrections, the statistic, the
estimate with its 95% CI, exact *P* values and an effect size where the test computes one.

#### Graph styles

A graph's `style:` sets its point shapes, fills, line weight and text, and project.yaml's
`graphs:` sets the same keys for every graph of the paper, and the colors of its groups. Each key
a graph's `style:` sets takes precedence over the paper's; each one neither sets keeps the house
style, so a paper that sets nothing draws its graphs as version 1.1 drew them. A graph keeps its
own colors in its `colours:`, beside its `style:`.

```yaml
style:
  colours: ["#0072B2", "#CC79A7"]   # each group's color, in order (project.yaml's graphs:)
  symbols: [circle, open-square, triangle]   # each group's point shape, in order
  fill: gray                   # tint (default) | outline | gray
  lineWidth: 1                 # points, from 0.5 (default) to 2
  fontSize: 8                  # points, from 6 to 12; default 7, or the journal's nearest size
  font: Arial                  # the font every export embeds
```

| Key | What it sets |
|---|---|
| `colours` | The color of each group or series, in order, as hex values: `"#0072B2"` or the short `"#07B"`, in quotes, since YAML reads `#` as the start of a comment. A group past the list takes the house color of its place, so `["#7A1F5C"]` recolors the first group alone. A graph's own `colours:` takes precedence, group by group. With `fill: gray`, bars, boxes and violins draw in grays and black whatever the colors. Under a graph's `style:`, `colours` works as the graph's own `colours:` does, which takes precedence over it. |
| `symbols` | The shape of each group's or series' points, in order: `circle` (default), `square`, `triangle` or `diamond`, filled, or open with `open-` before the shape (`open-circle`). The list repeats for more groups, so `[open-circle]` draws every group in open circles. Points over bars, boxes and violins, dot plots, before–after graphs and XY graphs take them, and so do the legends. |
| `fill` | How bars, boxes, violins and bars of counts are filled: `tint`, a pale tint of the group's color with the color as outline (stacked counts take the color itself, outlined in black); `outline`, the outline in the group's color, without a fill; `gray`, a shade of gray for each group (white, then lighter to darker grays), outlined in black, with black points, for a journal printed in black and white. XY and survival graphs, which have no fills, keep their colors. |
| `lineWidth` | The weight of the axes and their ticks, the error bars, the brackets and the outlines, in points. Fitted lines, survival curves and the lines of means and medians are half as heavy again: 0.75 points by default. Open points take the weight up to 1 point. |
| `fontSize` | The size of the graph's text, in points: tick labels, axis titles, legends and the marks over brackets. Without one, in the paper's style and the graph's own, a graph takes 7 points, or the size nearest to 7 that the document's journal takes for figure text: 8 for *PLOS ONE*, whose guide asks for 8 to 12 points. |
| `font` | The font of the graph's text. Every output shows a graph as a vector drawing that embeds its font: Arial where the computer has it, and elsewhere Liberation Sans, which ships with Modular Papers and has Arial's letter widths. Arial is the font every export embeds, so it is the one choice for now. |

The figure checks read each graph's text and lines at the sizes its style gives them, and compare
them with the smallest text and the thinnest lines the document's journal takes.

### Figure files for a journal

Export → *Figures for submission* and `modpaper figures [document] -f tiff|pdf|png [--dpi 300]
[--naming label|short] [--no-legends] [--no-data] [--tables] [-o out.zip]` make one zip with:

- one file per figure, in the order the document numbers them (main text, then supplement),
  named as the document's labels read ("Figure 1.tif", "Supplementary Figure S1.tif", "Fig.
  2.tif") or, with `short`, "Fig1.tif", "FigS1.tif";
  - `tiff`: 8-bit RGB with LZW compression and the resolution tags set, at 300 dpi or the one
    asked for (72 to 1200);
  - `pdf`: one page per figure; the page of a PDF or .ai file (`page:`) as it is, an SVG
    printed by Chromium at its size, and a PNG or JPEG image as it is, at the size its
    resolution gives;
  - `png`: at the resolution asked for, with a pHYs chunk;

  PDF, Illustrator and SVG figures are drawn at the resolution; a PNG, JPEG or TIFF image keeps
  its pixels, reduced to the resolution when it states a higher one, and gets the resolution
  when it states none;
- "Figure legends.docx" and "Figure legends.txt": each figure's label and caption, with the
  citation numbers of the paper, in the document's Word layout;
- the source data files (`data:`);
- with `--tables`, each table as "Table 1.docx";
- the document's `graphicalAbstract`, as "Graphical abstract.png" (or the type of its picture).

### References in the text

| You write | You get (journal style) | Notes |
|---|---|---|
| `@fig:growth` | Fig. 2 | Linked to the figure in HTML/PDF |
| `@fig:growth/b` | Fig. 2b | Any panel label after `/` |
| `@fig:panels/growth-curves` | Fig. 1a | A panel's name in a composed figure prints its current letter |
| `[@fig:growth/b; @fig:growth/c]` | Fig. 2b,c | Panels of one figure are merged |
| `[@fig:a; @fig:b]` | Figs. 1 and 2 | Plural is automatic |
| `[@fig:a; @fig:b; @fig:c]` | Figs. 1–3 | Runs of 3+ become ranges |
| `@tbl:rates` | Table 1 | |
| `@fig:replicates` | Supplementary Fig. S1 | When the figure is supplementary |
| `@eq:monod` | Eq. 1 | A labeled equation (see [Equations](#equations)) |
| `[@eq:monod; @eq:yield]` | Eqs. 1 and 2 | Ranges as for figures |
| `[@smith2020]`, `[@a; @b, p. 3]` | ¹ / [1] / (Smith, 2020) | Pandoc citations, styled by the CSL file |
| `@stat:growth-t` | *P* = 0.0031 | A test's P value, in the document's style of P values |
| `@stat:growth-t/full` | *t*(5.84) = 4.21, *P* = 0.0031 | The statistic, its degrees of freedom and P |
| `@stat:growth-anova/hypoxia-vs-normoxia` | *P* = 0.012 | A comparison's adjusted P; `/full` adds the difference, of means or, after Dunn's test, of mean ranks |
| `@stat:growth-2way/interaction/full` | *F*(2, 54) = 4.11, *P* = 0.022 | An effect of a two-way ANOVA: `rows`, `columns` or `interaction` |
| `@stat:growth-t/method` | Welch's two-tailed *t* test | For the legend or the Methods |
| `@stat:growth-t/n` | *n* = 4 per group | With the dataset's `n: mice`, *n* = 4 mice per group; nested data, *n* = 4 subjects per group (20 values each) |
| `@stat:growth-t/estimate` | −10.7 (95% CI −13.6 to −7.8) | A difference of means, slope, correlation, EC50, hazard ratio or odds ratio |
| `@stat:growth-desc/control/median` | 10.4 | A statistic of a group from `descriptive`: `n`, `mean`, `sd`, `sem`, `ci`, `median`, `p25`, `p75`, `min`, `max`, `range`, `gmean`, `gmean-ci`, `cv` (as a percentage), `skewness` or `kurtosis`; a grouped table's cell as row/group; the group alone prints mean ± SD |
| `@stat:growth-normality/control` | *K*² = 3.21, *P* = 0.20 | A group's normality test, with its method's statistic |
| `@stat:growth-outliers/method` | ROUT method (Q = 1%) | An outlier test prints its method; its marks are for the author to exclude |
| `@stat:genes-rows/gapdh` | *q* = 0.0042 | A row of multiple t tests: its q value, or its adjusted P after a correction of the error rate; `/full` adds the difference |
| `@stat:genes-rows` | 12 discoveries in 2000 rows | Also `@stat:genes-rows/discoveries`, the number alone |
| `@stat:outcome-fisher/relative-risk` | 2.00 (95% CI 1.17 to 3.69) | A 2 × 2 table's relative risk, or its `odds-ratio` |
| `@stat:dose-auc/drug` | 12.4 (95% CI 11.1 to 13.7) | A series' area under the curve, with its CI when it has one; `drug/peaks` counts its peaks, and `drug/peak-2` is the second peak's area |
| `@stat:glucose-model/sex/f` | −0.481 (95% CI −0.856 to −0.105) | A regression's term, by its key; `/p` prints its P and `/full` adds its test; an odds, rate or hazard ratio for those models |
| `@stat:glucose-model/stage/test` | *F*(2, 23) = 8.97, *P* = 0.0013 | A predictor's test, dropping it from the model: χ² for a logistic or Poisson model |
| `@stat:survival-model/ph` | χ²(4) = 4.65, *P* = 0.33 | A Cox model's test of proportional hazards; `sex/ph` a predictor's |
| `@stat:cohort-correlations/age:glucose-mm` | 0.583 (95% CI 0.275 to 0.782) | A pair of a correlation matrix, in either order; `/p` prints its P and `/full` adds *r* or ρ |
| `@stat:cohort-pca/pc1/variance` | 59.4 | A component's percentage of the variance; `pc1/eigenvalue`, `pc1/cumulative`, and `pc1/age` for a loading |
| `@stat:cohort-kmeans/cluster-2/age` | 69.0 | A k-means cluster's mean of a variable; `cluster-2/n` its subjects, as for a cut tree, and `between` the % of the sum of squares between the clusters |
| `@stat:peak-flow-agreement/lower` | −78.1 | A Bland–Altman analysis's lower limit of agreement; `upper`, `sd`, and `bias` with its CI |
| `@stat:cycle-fractions/control/g2-m` | 18.4% (95% CI 15.2 to 22.0%) | A part's percentage of a whole by fraction of total; `@stat:id/g2-m` with one whole |
| `@stat:growth-t/effect` | −7.70 (95% CI −12.3 to −3.13) | The test's main effect size with its CI: d, r, η², ε², φ or V |
| `@stat:growth-t/effect/full` | *d* = −7.70 (95% CI −12.3 to −3.13) | With its symbol; `effect/g`, `effect/omega2` and the like name another of the test's effect sizes |
| `@stat:growth-2way/interaction/effect/full` | partial η² = 0.132 (95% CI 0.00147 to 0.295) | The partial η² of an effect of a two-way ANOVA |
| `@stat:growth-anova/trend/full` | slope 0.247 (95% CI −0.0390 to 0.533), *t*(27) = 1.77, *P* = 0.088 | A one-way ANOVA's test for linear trend (`trend: true`); `/trend` alone prints its P; a survival test's prints χ²(1) = 3.15, *P* = 0.076 |
| `@data:growth/hypoxia` | 32.8 ± 1.5 | A group, by the dataset's `summary`; very small or large values with a power of ten, as (1.45 ± 0.06) × 10⁻¹¹ |
| `@data:growth/hypoxia/n` | 4 | Also `mean`, `sd`, `sem`, `median`, `min` and `max` |
| `@data:cells/knockout/n` | 5 subjects (18 values) | A group of nested data: its summary is of the subjects' means; `subjects` and `values` print each count alone |
| `@fig:missing` | Fig. ?? | Reported in Problems |

Group and comparison names are written as the editor shows them in `@` references: in lowercase,
with a hyphen in place of each space ("Hypoxia + drug" is `hypoxia-plus-drug`). Greek letters and
signs are spelled out: "IL-1α" is `il-1-alpha`, "−1" is `minus-1` and "<5 µM" is `less-than-5-um`.
A letter of another script is written by its code, which the editor's copy buttons fill in.
Keys written with version 1.5 or earlier left Greek letters and most signs out, as in `il-1` for
"IL-1α". Such a key works where it fits one group. One that fits several prints "??", and Problems
lists the keys to choose from. Problems also names a key that printed another result up to version
1.5: `1` stood for the first of the rows −1 and 1, and now stands for 1. A result that
cannot be computed prints "??", and Problems says why.

Numbers are never written by hand. Each document numbers its own figures and tables in
order of **first mention** in its text, as journals require. Figures that are never
mentioned come last (and are reported). Supplementary figures and tables get their own S
series.

### Footnotes and comments

A footnote is written inline, right after its word: `growth^[Measured at 37 °C.]`. Footnotes
are numbered 1, 2, 3 in documents whose citation style cites by author and year. Where the
style numbers its citations (its `citation-format` is `numeric`, as in Nature or Vancouver),
they are marked \*, †, ‡, §, ‖ and #, then doubled (\*\*, ††): Word files get Word's own
symbol numbering, and the preview, HTML and Chromium PDF the same marks.

A comment on the text is a span before the words it marks, and an empty span after them, with
the same `id`:

```markdown
Cells grew [Give the rates here.]{.comment-start id="c1" author="Ana Ferreira" date="2026-11-28T10:15:00Z"}faster[]{.comment-end id="c1"} under hypoxia.
```

A reply is a `comment-start` span with `parent="c1"` and its own `id`. Word exports carry the
comments as Word comments; the preview, the other exports and the word counts leave them out.

A comment on a figure is an entry of the figure's `comments:` list, beside its `caption:`, so
the caption holds the caption alone:

```yaml
figures:
  - id: fig:growth
    file: growth.png
    caption: Growth under normoxia and hypoxia.
    comments:
      - id: c1
        author: Ana Ferreira
        date: "2026-12-18T10:15:00Z"
        text: Show the 4 h time point too.
      - id: c2
        author: Tomás Lindqvist
        date: "2026-12-18T11:02:00Z"
        text: Say which strain.
        quote: Growth under normoxia
      - id: c3
        author: Tomás Lindqvist
        date: "2026-12-18T11:05:00Z"
        text: Added in panel a.
        parent: c1
```

A comment with a `quote` is on those words of the caption, and one without is on the figure. A
reply names the comment it answers in `parent`. A Word export writes them as Word comments on
the legend: on the figure's label, or on the quoted words where the caption still has them.
Versions before 1.4.3 pass over the list and keep it in the file, so the format number stays.

### Equations

A display equation with a label after its closing `$$`, on the same line or the line below,
takes a number:

```markdown
$$ \mu = \mu_{max} \frac{S}{K_s + S} $$ {#eq:monod}

$$
Y = \frac{X}{S}
$$
{#eq:yield}
```

Labels start with `eq:`. Equations take numbers in the order the document prints them: the
abstract first, then the modules, with collected parts where they are collected. Equations in
supplementary modules take the S series. An equation without a label prints without a number,
and so does a second equation with a label already in use.

Each output places the number at the right of its equation:

| Output | Number |
|---|---|
| Preview, HTML and the Chromium PDF | at the right margin, level with the equation |
| Word | in the right cell of a borderless table with the equation in its middle cell; the table style "Equation Table" can be restyled in a Word template |
| PDF made by LaTeX, and the Markdown export | as `\tag{1}` |
| PDF made by typst and the other engines | after the equation |

`refStyle.eq` sets the label of references to equations (default "Eq."), and
`refStyle.eqParentheses: true` sets their numbers in parentheses: "Eq. (1)".

### Parts

A fenced div with the `.part` class and a `name` is a *part*. If a document has a
`collect` node for that name, the part moves there, in the order the modules appear in that
document. Otherwise it stays inside the module where it was written. This is how each
result's methods paragraph ends up in the Methods section, in results order, and moves
when the results move. `title` (optional) becomes the part's subheading in the collected
section; without it, the module's title is used (`showTitles: false` on the collector hides
both).

## Document manifests

```yaml
id: journal                    # default: the file name; no / or \, and not starting with "."
title: Hypoxia rewires central metabolism in Escherichia coli
subtitle: ...                  # optional
runningTitle: Hypoxia and metabolism in E. coli   # optional; the short title in page headers
authors: [...]                 # optional, overrides project.yaml
authorLayout: horizontal       # optional; vertical (default): one author per line; horizontal: all on one line
date: 2026-11-27               # optional
abstract: ...                  # optional; may reference figures and cite like the main text
keywords: [hypoxia, metabolism, oxygen sensing]   # optional; a comma-separated string works too
graphicalAbstract:             # optional; the Title page sets it
  file: graphical-abstracts/journal.png   # PNG, JPEG, TIFF or PDF, in the paper folder
  alt: Oxygen in, faster growth out.      # optional: alt text for screen readers
journal: nature                # optional; a journal profile (see Journal profiles)
statements:                    # optional (see Statements)
  data: The data are available in Zenodo at https://doi.org/10.5281/zenodo.1234567.
  funding:
    - { funder: Wellcome Trust, grant: 212345/Z/18/Z }
  competing: The authors declare no competing interests.
wordLimits:                    # optional; each in place of the journal's limit
  abstract: 250                # the Title page and the Problems list count the abstract's words against it
  main: 3000                   # the Problems list counts the main text against it
csl: plos-one                  # overrides project.yaml (see Citation style)
bibliography: other.bib        # overrides project.yaml; citations are checked against this file
referenceDoc: manuscript       # Word layout: standard | manuscript | a .docx or .dotx file
docx:
  figures: embedded            # embedded | legends: Word exports show each figure's legend alone
  styles:                      # optional, with a journal template: Word style → template style
    Heading 1: Els-1storder-head
figurePlacement: module-end    # module-end | first-mention | document-end
numberSections: false
referencesTitle: References
supplementaryTitle: Supplementary Information
refStyle:
  fig: Fig.                    # default "Figure"; plural "Figs." is automatic
  tbl: Table
  suppFig: Supplementary Fig.  # default "Supplementary Figure"
  suppTbl: Supplementary Table
  suppPrefix: S
  captionSeparator: '|'        # "Fig. 1 | Caption"; default "." gives "Figure 1. Caption"
  link: true                   # in-text references link to the float
  panelLetters: lower          # composed figures: lower (a, b, c) | upper (A, B, C)
  eq: Eq.                      # references to equations; default "Eq."
  eqParentheses: false         # true gives "Eq. (1)"
  pValue:                      # results in the text: default *P* = 0.012, exact down to 0.0001
    letter: P                  # P | p
    italic: true
    leadingZero: true          # false gives P = .012
    floor: 0.0001              # below it, "P < 0.0001"
  # labels can also be given as { one: Abb., many: Abbn. }
pdf:
  engine: chromium             # or xelatex / lualatex / tectonic / typst … if installed (a program name on the PATH, not a path; see PDF engines)
  paper: a4                    # a4 | letter; also the page of Word exports
  fontSize: 11pt               # a number with a unit: pt, px, mm, cm, in, pc, em, rem or %
structure:
  - section: Introduction
    children:
      - module: introduction
  - section: Results
    showModuleTitles: true     # module titles become subheadings (also in nested subsections)
    children:
      - module: res-growth
      - module: res-metabolism
        showTitle: false       # per-module override
  - section: Discussion
    children:
      - module: discussion
      - collect: discussion
        showTitles: false
  - section: Methods
    children:
      - collect: methods       # gather every included module's methods part
        from: all              # all | main | supplementary
      - module: statistics
        showTitle: true
supplementary:                 # rendered after the references, S-numbered
  - module: res-media
```

Sections can be nested (`children` may contain more sections). A module can appear in any
number of documents, but only once per document.

The byline prints each author on a line of their own. With `authorLayout: horizontal` it prints
them all on one line, separated by commas with "and" before the last, in every export.

The `keywords` follow the abstract as "Keywords: …", and Word files and HTML pages keep them in
their properties as well. The `runningTitle` prints at the top of each page of a Word export
whose layout has no header of its own (a journal template's header stays as it is), and at the
top of each page of a PDF made with the `chromium` engine. HTML and the preview show it above
the title. The LaTeX and Typst engines keep it as the document's `running-title` metadata only.

A figure's `alt` goes into PDF (tagged), Word and HTML exports with its picture, where screen
readers read it in place of the picture; without one, they read the caption. The
`graphicalAbstract` is sent with the figures for submission (see Figure files for a journal) and
printed in no export. The Title page saves its picture as `graphical-abstracts/<document>.png`
(or `.jpg`, `.tif`, `.pdf`), in place of the document's earlier one, and the Problems list says
when a PNG or JPEG picture has fewer pixels than the journal asks for, or another shape.

### PDF engines

`pdf.engine` is `chromium`, or a program installed on the computer that makes the PDF: `pdflatex`,
`xelatex`, `lualatex`, `latexmk`, `tectonic`, `typst`, `weasyprint`, `wkhtmltopdf`, `prince` or
`pdfroff`. ConTeXt is left out, as the text of a paper could start programs through it. pagedjs-cli
is left out as well, as it runs scripts in the text, and these could read files of the computer.

The LaTeX engines read and write files in their own working folder and in TeX's folders alone. TeX
commands in module text that read or write files, run Lua or build the name of another command
(`\input`, `\write`, `\directlua`, `\csname`, `\catcode` and others) are left out of the PDF and
reported. Formulas, `\newcommand` and layout commands work as usual.

typst runs in a working folder of its own, which holds copies of the document's pictures. Raw
typst text can read nothing else: a `#read` or `#image` that names a file, of the paper folder
too, stops the export with typst's own message. Write the picture into the text as an image, or
give it to a figure. A PDF made by typst needs pandoc 3.8 or later, which the desktop app has.

### Theses

A thesis is a document with `chapters:` in place of `structure:`: each chapter is a document of
this paper, or of another paper folder, built as its paper builds it.

```yaml
title: Oxygen and the bacterial cell
numberSections: true            # numbers each chapter's sections: 2.1, 2.2
csl: apa                        # the citation style, labels and figure placement of every chapter
chapters:
  - document: journal           # a document of this paper
  - paper: ../growth-paper      # another paper's folder, from this paper's folder (or a full path)
    document: journal
    title: Growth under low oxygen   # optional; default: the document's title, without "Chapter 3:"
thesis:
  degree: Doctor of Philosophy  # "A thesis submitted for the degree of Doctor of Philosophy"
  institution: University of Example
  department: Department of Microbiology
  declaration: I declare that this thesis is my own work.   # a page of its own after the title page
  references: end               # end: one list after the last chapter | chapter: a list after each
  lineSpacing: 1.5              # 1 to 3
  margins: { top: 25, right: 25, bottom: 25, left: 35 }     # millimeters, 5 to 80; left is the binding edge
```

The title page, the declaration, the abstract and the contents come first, each on a page of its
own; then each chapter on a new page, headed "Chapter 2" and its title, with its figures, tables
and equations numbered after it (Figure 2.3) and its ids given the prefix `ch2-` in the HTML.
A chapter takes the thesis's `csl`, `refStyle`, `figurePlacement`, `referencesTitle`, `docx`
and `pdf`, and leaves out its document's `journal` and `wordLimits`. With `references: end`, the
works of all chapters' bibliographies form one list; a citation key that two papers give to
different works is a problem (`thesis-cite-clash`). The PDF contents give each heading's page,
and the Word file holds a contents field (levels 1 and 2) filled with linked headings.

### Journal profiles

`journal` names the journal the document is written for, by its profile's name: `biophysical-journal`,
`cell`, `current-biology`, `elife`, `journal-of-biological-chemistry`, `nature`,
`nature-communications`, `nucleic-acids-research`, `plos-biology`, `plos-one`, `pnas`, `science`,
`the-embo-journal` or `the-protein-journal` (`modpaper journals` lists them). A profile holds the
journal's citation style, figure label, caption style, panel letters, figure placement, section
numbers and Word layout at first submission. While `journal` names a profile, those values take
the place of the manifest's own `csl`, `refStyle` (`fig`, `suppFig`, `captionSeparator`,
`panelLetters`), `figurePlacement`, `numberSections`, `docx.figures` and `referenceDoc` keys,
wherever the paper is built: Document settings show them locked. A `referenceDoc` naming a Word
template file stays, as the journal's own layout, and so does each key the profile leaves open.
Document settings write the journal's values into those keys when the journal is chosen, and
keep them there when the journal goes, so the manifest's own keys then give the same format.

`modpaper check`, the Problems list and every export compare the document with the profile's
limits, where the journal sets them: the title's characters or words (the document's `title`, or
project.yaml's), the abstract's words, the main text's words as the journal counts them (for
example without the Methods and the legends), each main figure or table legend's words, the
figures and tables of the main text, the references cited, the number of keywords and the running
title's characters. Where the journal asks for an abstract of a range of words, as
`the-protein-journal` does, an abstract with fewer words is reported too. `wordLimits` replaces the journal's limit for the abstract (`abstract`) and
the main text (`main`); `main` without a journal counts the main text apart from the abstract,
the Methods, the legends and the references. A `journal` that names no profile is reported.

Each profile records the day its values were checked against the journal's instructions for
authors, which Document settings link to. The profiles of `current-biology`, `elife`,
`journal-of-biological-chemistry`, `nucleic-acids-research` and `the-embo-journal` hold the
citation style alone until their guides are checked: they set `csl` and check no limits.

For a profile whose guide is checked, `modpaper check` and the Problems panel add a submission
checklist: the title, authors with affiliations, a corresponding author's email, the abstract,
keywords and running title, the limits above, the sections the journal asks for (matched among
the main text's headings, without their numbers), the statements it prints, figures and tables
cited, figures at 300 dpi or more, citations found in the bibliography, the cover letter and
suggested reviewers where the journal asks for them (from `cover-letters/<document>.md`), and what
the journal takes beside the manuscript, such as a reporting summary. The checklist reports; it
adds no problems.

### Statements

`statements` holds the statements journals ask for, each as Markdown: `data` (data
availability), `code` (code availability), `competing` (competing interests), `ethics` (ethics
approval), `contributions` (author contributions) and `funding`. `funding` is either the
statement's text or a list of grants, each a `funder` with an optional `grant` number, which
prints as "This work was supported by Wellcome Trust (grant 212345/Z/18/Z) and EMBO."
Without `contributions`, the author contributions are written from each author's `roles`, the
CRediT roles in any spelling of their dashes and "and" ("Writing - review and editing"), with
roles outside the taxonomy printed as written: "Ana Ferreira: Conceptualization, Investigation."

Each statement with text prints as an unnumbered section, under the headings "Data
availability", "Code availability", "Author contributions", "Funding", "Competing interests" and
"Ethics approval" in that order, before the references. A document's journal profile sets its own
headings and order, puts some statements after the references (`nature`, `science`), prints
those it gives one heading as one section (the data and code availability of `cell` and
`biophysical-journal`), prints them all under one heading with each under its own subheading
(`the-protein-journal`: "Statements and Declarations") and leaves out those the journal takes in
its submission form (`plos-one`, `plos-biology`). Keys the Title page does not edit are kept.

### Deposits

`deposit` holds what Export ▾ → Deposit data and code… and `modpaper deposit` send to Zenodo,
and the record Zenodo gives back. The app writes it at each upload.

```yaml
deposit:
  license: cc-by-4.0      # cc-by-4.0 | cc0-1.0 | mit
  files:                  # files of the paper folder beside the figures' source data
    - data/counts.csv
  code: analysis          # a folder of the paper, deposited as code.zip
  imageSets: false        # leaves the image sets out; they go in by default
  zenodo:                 # the deposit on Zenodo; sandbox: holds the trial run's
    id: 1234567
    doi: 10.5281/zenodo.1234567
    conceptDoi: 10.5281/zenodo.1234566   # after publishing: the DOI of every version
    url: https://zenodo.org/records/1234567
    published: true
    sent:                 # the last upload: its license, and each file with its MD5 checksum
      license: cc-by-4.0
      files:
        counts.csv: 0cc175b9c0f1b6a831c399e269772661
```

`sent` lets the app compare a draft with the paper before it publishes the draft. An upload that
stops before its end adds `incomplete: true`, and the next upload to the same draft removes it. The
record of a published deposit stays, and its `sent` gains the files of such an upload.

A deposit holds each figure's `data` files, named as for a journal ("Source Data Fig. 1.csv"),
then `files`, then `code.zip`. Each image set of the document's modules goes in as one archive,
`Images division.zip`, with its images, its list, its measured tables and its regions. Its title is "Source data and code for" and the paper's title;
its creators, affiliations, ORCID iDs and keywords come from the authors and keywords. An upload
to Zenodo writes the DOI into `statements.data`, and with `code` into `statements.code`. It takes
the place of the DOI of the document's earlier upload. Every other DOI stays as written. A document
made from a copy keeps the record, and the app asks whether its upload updates that deposit or
makes a new one. An upload after publishing starts a new
version. The token stays out of the paper folder: the app keeps it on the computer, and
`modpaper deposit` reads `ZENODO_TOKEN` or `ZENODO_SANDBOX_TOKEN`.

### Citation style

`csl`, in project.yaml or a document's manifest (which takes precedence), names the citation
style (Document settings → *Citation style*):

- The name of a style bundled with Modular Papers, its file name without `.csl`: `nature`,
  `cell`, `science`, `plos-one`, `elife`, `pnas`, `the-lancet`, `american-medical-association`,
  `american-chemical-society`, `apa`, `chicago-author-date` and about 30 more, listed in
  [packages/core/styles/README.md](../packages/core/styles/README.md). `vancouver`, the earlier
  name of `nlm-citation-sequence`, works as well.
- The path of a `.csl` file, relative to the paper folder, e.g. `styles/cell-reports.csl`.
  Document settings download the styles chosen through *Search all styles* into `styles/`.
  A name without an extension is read as a bundled style's name, even where the paper has a file
  or folder of that name.

A dependent style holds a journal's title and links to the independent style whose rules it uses
(`<link rel="independent-parent" href="http://www.zotero.org/styles/cell"/>`). Exports take those
rules from the parent's file: `<name>.csl` in the dependent style's folder, then in `styles/`,
then among the bundled styles. Where the dependent style's `default-locale` differs from the
parent's, the parent's rules are used in the dependent style's locale.

A `csl` that names no file, or a dependent style whose parent is in none of those places, is
reported. The preview then shows citations in pandoc's default style (Chicago author-date), and
Word, PDF and HTML exports stop with a message naming the file. The Markdown export keeps its
citations as `[@key]` and goes ahead.

### Word layout

`referenceDoc` sets the layout of Word exports (Document settings → *Word layout*):

- `standard`, or no `referenceDoc`: the single-spaced layout that comes with Modular Papers,
  with black serif text, bold headings, upright captions and tables ruled above, below and
  under the header row.
- `manuscript`: the manuscript layout for review that comes with Modular Papers. It has
  double-spaced text, line numbers that run through the whole document, page numbers in the
  footer and 2.5 cm (1 in) margins.
- Any other value is the path of a journal's Word template (`.docx` or `.dotx`), relative to the
  paper folder, e.g. `templates/journal.docx`. Choosing a template in Document settings copies
  it into `templates/`. pandoc takes the template's styles, margins, header and footer
  (`--reference-doc`), and skips its sample text.

The two built-in layouts print on `pdf.paper`, as does a template without a page size of its
own.

With a template, each style of the Word file (*Title*, *Heading 1*, *Body Text*, *Image
Caption*, *Table*…) takes the look of the template style with the closest name. `docx.styles`
replaces these automatic matches: each line names a style of the Word file and the template
style for it, as Document settings → *Template styles* writes them. A line whose template style
is missing from the template falls back to the automatic match. When the template's table style
draws no lines, tables get a rule above, below and under the header row. With a two-column
template, the title block (title, authors, date and abstract) stays one column wide, and figures
fit the column.

### Figures in Word

`docx.figures` sets what Word exports show for each figure (Document settings → *Figures in
Word*):

- `embedded`, the default: the picture, with its label and legend below it.
- `legends`: the label and legend alone, as a paragraph where the figure is placed, for
  journals that take the figures as separate files (see [Figure files for a
  journal](#figure-files-for-a-journal)). With `figurePlacement: document-end` the legends
  follow the references under "Figure legends". Reviews of such a Word file read each legend as
  its figure's caption. The PDF, HTML and Markdown exports keep their figures.

### Figure placement

- `module-end`: each figure and table follows the module it belongs to.
- `first-mention`: each figure and table is moved to just after the paragraph that first cites it.
- `document-end`: all figures and tables come after the references, as many journals ask
  for at submission.

With `module-end` and `first-mention`, supplementary floats belonging to main-text modules
are listed at the start of the supplement, and floats of supplementary modules follow those
modules. With `document-end`, all supplementary floats are listed together at the start of
the supplement.

The word "and" in grouped references ("Figs. 1 and 2") and the "Figures"/"Tables" headings
used by `document-end` are in English; labels themselves (`refStyle`) can be in any language.

## Word reviews

Two folders support importing co-authors' edited copies of a Word export (see the user guide,
*Co-authors who use Word*):

- `.modpaper/exports/<document>/<export id>.json.gz`: written with every Word export, compressed
  with gzip (records written by earlier versions, `<export id>.json`, are read as well). It records
  what the file contained: its text as Word reads it back, where each paragraph came from, and
  the figure and citation numbers. The Word file carries the export id as a document property,
  so a reviewed copy can be matched to its export; copies that lost the property are matched by
  their text. Records are kept for 12 months, and always the newest 30 of each document whatever
  their age, but no more than 500 per document. An export's time is read from its id, which
  starts with it (`20261130T011226-79fde2`, in UTC), not from the file's date, which sync
  services change. A copy of an export that is no longer kept is refused. Commit this folder if
  you share the paper with git, so that co-authors can import reviews of each other's exports.
  The Word file of a thesis carries the properties `modpaper-thesis` and `modpaper-document`, no
  export id and no record: a review goes into one paper, so the import refuses a thesis.
- `reviews/<id>.json`: one file per imported review. It lists the changes, comments, conflicts
  and by-hand items with their status (`pending`, `accepted`, `rejected`, `done`, `failed`), and
  the text each change applies to, so changes can be accepted later or in any order. `matchedBy`
  says how the copy was matched to its export: `id` or `text`, or, for a copy whose export record
  was gone and that was imported anyway, `earlier-export` (compared with the export named in
  `comparedWith`) or `current-text` (compared with the paper's text at the import). A review with
  `matchedBy: manuscript` holds the tracked changes and comments of the Word manuscript the paper
  was imported from; it has no export, and the editor opens it with the paper until one of its
  items is settled. A list the file lacks counts as empty. A file that does not fit is left out,
  and Problems names it.

## Submissions and responses to reviewers

Two folders hold what the user guide describes in *Submit to a journal and revise*:

- `.modpaper/submissions/<document>/<id>.json.gz`: written by **Submit → Mark as submitted…**,
  compressed with gzip. The id is the submission's date and name, such as
  `2026-06-01-submitted-to-nature`. The record holds `label`, `date` (YYYY-MM-DD), `createdAt`
  and the document as prepared for export, in pandoc's JSON, with its citations and reference
  list as the citation style printed them and a fingerprint of each figure's files. The record
  is complete in itself: the Word file of changes compares the document with it, whatever
  changed in the bibliography or the figure files since. That Word file carries the submission
  id as the document property `modpaper-changes-since`, and no export id; to import a
  co-author's edits, use a copy of a plain Word export. Commit this folder if you share the
  paper with git, so that co-authors compare with the same submissions.
- `responses/<document>/<submission id>.md`: the letter of response to the reviewers of that
  submission. Its front matter names the `document`, `submission`, `label` and `date`. Text
  before the first heading opens the letter, and each `#` heading starts a reviewer. Under a
  heading, each quoted passage (lines starting with `>`) is one of the reviewer's points, and
  the Markdown after it, up to the next quoted passage or heading, is the reply. A line of a
  reply that starts with `>` or `#` is written with a backslash in front (`\>`).

```markdown
---
document: journal
submission: 2026-06-01-submitted-to-nature
label: Submitted to Nature
date: 2026-06-01
---

Dear Dr Lee, we thank the reviewers for their careful reading.

# Reviewer 1

> 1. The growth curves rest on two replicates.

We added a third replicate (Fig. 1b).
```

- `cover-letters/<document>.md`: the document's cover letter. Its front matter names the
  `document`, the `editor` the letter greets ("Dear Dr Jane Smith,", or "Dear Editor," without
  one), the `reviewers` the authors suggest and those to `exclude`, each with `name`,
  `institution`, `email`, `orcid` and `reason`. The Markdown after it is the letter's
  paragraphs; the date, the greeting and the signature of the corresponding authors are added
  when it is exported. A passage in square brackets, such as `[Why the finding matters.]`, is
  left to write, and the submission checklist names it. Keys of your own in the front matter and
  under a reviewer stay when the editor saves the letter.

```markdown
---
document: journal
editor: Dr Jane Smith
reviewers:
  - name: Ravi Patel
    institution: University of Example
    email: ravi.patel@example.edu
    reason: Works on bacterial metabolism under low oxygen
---

Please consider our manuscript, “Hypoxia rewires central metabolism in Escherichia coli”, for
publication as an Article in Nature.
```

## Sync conflicts

When a sync service (Dropbox, OneDrive, iCloud, Google Drive, Syncthing, Nextcloud) leaves a file
in two versions, the copy is recognized by its name, such as `module (Ana's conflicted copy
2026-11-28).md`, `module-ANA-LAPTOP.md`, `module-Anas-MacBook-Pro.md`,
`module.sync-conflict-20261128-101500-ABCDEFG.md`, `module [Conflict].md` or `module 2.md`, and
modules and documents also by having the same `id` as another file. The original is always the one used. Settling a conflict in the editor (or with
`modpaper conflicts --keep`) saves both versions and a `log.json` in
`.modpaper/conflicts/<date and time>/` before writing the result and removing the copy.

The two versions of a document manifest whose `structure` or `supplementary` both changed are
merged entry by entry, each entry named by its section title, module id or collector: an entry
keeps the place and the fields of the version that changed them, a section renamed in one
version is matched by the entries it holds, and entries added in either version join. The rest
of the manifest is merged line by line. Where both versions moved one entry to different
places, or changed one field differently, the two outlines are offered as a single choice. A
merged manifest that lists a module twice, or holds a key twice, is refused.

To merge the two versions against the one they started from, each computer keeps a short history
of the paper's text files outside the shared folder: in the desktop app's settings folder, or
else in the user's data folder (`~/.local/state/modular-papers/history`,
`~/Library/Application Support/Modular Papers Server/history`,
`%LOCALAPPDATA%\Modular Papers\Data\history`). A merge reads the last 50 versions of up to 60
days. The history keeps more for the author: the newest 50 versions of each file, then one an hour
for a week and one a day for a year, tables and regions files included, and the figure and data
files that uploads replaced. The `drafts` folder beside it holds copies of work the editor has yet
to save.

## Authors files

Beside each module file the editor keeps `<name>.authors.json` (`discussion.authors.json` next to
`discussion.md`, `module.authors.json` in a result's folder). It records who wrote which part of
the module text, for the author colors in the editor (see the user guide, *See who wrote what*).
Each save from the editor updates it, recording the words the save added under the user's name.
It holds:

- `authors`: the names, in the order their text first appears.
- `runs`: `[author, length]` pairs that cover the text from start to end. `author` is an index
  into `authors`, or `null` where the author is unknown: text written before authors were
  recorded, or in another app. Lengths count UTF-16 code units.
- `text`: the module text the runs describe, after the front matter, with `\n` line ends. When
  the module file has changed since (edited in another app, or synced in ahead of its authors
  file), the runs are carried over to the module's text word by word, and words added meanwhile
  count as by an unknown author.
- `from` (from 1.4.3): the versions of the module file this record's version was made from,
  newest first and starting with the version itself. Each is named by a hash: the first 16
  hexadecimal digits of the SHA-1 of the whole module file, read as UTF-8 with `\n` line ends and
  no byte order mark. A co-author's computer reads from this list whether a version that arrives
  includes the versions it has, whoever saved them; a version made without them is combined with
  them (see the user guide, *Two people writing in one module at the same moment*). Earlier versions of the app leave
  the key out and read the file without it.

Exports read the module files alone, and deleting an authors file forgets its authors. A copy
made by a sync service (`discussion.authors-ANA-LAPTOP.json`) is joined into the authors file
by the editor and removed, with no conflict to settle. Each computer also keeps two notes per
module beside its history, outside the shared folder: its own copy of the record, which fills
gaps when a sync service replaces the authors file with an older version, and the module text as
the editor there last showed it, against which a co-author's new text is found.

## Reference checks

`.modpaper/reference-check.json` keeps what Crossref and doi.org answered when the author last
clicked **Check references** in the References tab. Nothing else in the app reaches them. It is
plain JSON, shared with co-authors who share the folder; delete it to forget the answers.

- `dois`: by DOI in small letters, each with `checked` (the day, YYYY-MM-DD) and `status`:
  `crossref` (Crossref holds the work), `elsewhere` (doi.org resolves it through another agency,
  such as DataCite) or `missing` (doi.org knows no such DOI). A work Crossref holds adds its
  `title`; its `fields` as BibTeX names them (`journal`, `year`, `volume`, `number`, `pages`);
  and `notices`, each with `type` (`retraction`, `partial-retraction`, `withdrawal`, `removal`
  or `expression-of-concern`), the notice's `doi` and its `date`, as publishers and Retraction
  Watch record them.
- `documents`: by document id, the day of its last check.

The findings are read again from the `.bib` file each time: a corrected entry loses its finding,
and a cited DOI that has no answer yet is listed as added since the check.

## Integrity checks

The folder `integrity/` (from 1.4.4) keeps what people wrote and signed about
the flags of **Submit → Integrity checks…**. The flags themselves are in no file: each computer
works them out from the pictures, the data files and the text of a document. Earlier versions of the app leave
the folder alone. Share it with the paper folder, and commit it if you share the paper with git.

- The checks take a document's panel and figure pictures, each raw picture that a panel's `raw:`
  names, and the tables among the datasets, the figures' `data:` and the panels' `raw:`. A panel
  and its own raw file count as one picture in two states, and so do two raw files of one panel.
  The comparison covers up to 1,500 columns of measurements. The files with the fewest columns
  come first, and the report names each file with columns left for a person to compare.
  The checks also read the body of each module of the document for a test statistic typed with
  its P value and for counts typed with their percentage.
- A flag's id is the first 32 hexadecimal digits of a SHA-256 hash of what raised it: the
  contents of the pictures and their places, the values of the columns, the formulas, or the
  typed statistic with its module. A changed file therefore raises a flag with another id.
- `roster.json`: who confirms. `paper` is an id made with the list, `owner` is the person who
  set it up and `confirmers` are the people that person named; each has `name`, `key` (the
  public half of an Ed25519 key, in base64) and `on` (a time). `signed` is the time of the last
  change, and `signature` the owner's signature over all of these.
- `requests/<key id>.json`: a person who asks to confirm, with `name`, `key` and `on`. A key's id
  is the first 16 hexadecimal digits of the SHA-256 hash of its public half, which the app shows
  in groups of four.
- `answers/<flag id>.json`: an author's explanation, with `flag`, `summary` (the flag's title as
  the author saw it), `explanation`, `by` and `on`. It carries no signature.
- `confirmations/<flag id>.<key id>.json`: a confirmer's signature, with `flag`, `answer` (a hash
  of the answer file's fields), `by`, `key`, `on` and `signature`, which covers the paper's id,
  the flag, the answer's hash, the key and the time.

Anyone with the folder can change these files, so the app counts a confirmation only where the
signatures hold: the roster's under its owner's key, and the confirmation's under a key of the
roster, for the answer as it stands, by a person with another name than the answer's author. A
removed answer opens its flag again; a changed answer or roster leaves the flag waiting for
confirmation.

The private half of a key stays outside the paper folder, with the app's other secrets on the
computer that made it, encrypted under the person's passphrase. Each computer also remembers the
owner's key of the first roster it saw for a paper folder and the time the newest one was signed.
It warns when a later roster carries another key, and when an earlier roster of the same owner is
back in the folder. Confirmations wait until the computer's user accepts such an earlier roster.

A submission's record (see [Submissions and responses to
reviewers](#submissions-and-responses-to-reviewers)) holds the flags as they stood, each with its
explanation and confirmations, as `integrityReport`.

## The paper's own words

`.modpaper/spelling.txt` (from 1.4.3) keeps the words that **Add to
dictionary** in **Check spelling** added: genes, reagents and surnames that the app's
dictionaries leave out. It is plain text, a word to a line in alphabetical order, shared with
co-authors who share the folder. A line may hold several words, and `#` starts a note. The app
writes the words it adds above the first note, and leaves the lines from that note on as they
are but for a word removed from the dictionary. The check
takes each word as written, with a capital at the start of a sentence, and with its plural in
*s*. A copy made by a sync service (`spelling-ANA-LAPTOP.txt`) is read with it, and joined into
it at the next word added. Exports read no word of it; delete it to forget the words.

## Problems that are reported

`modpaper check`, the Problems panel and every export report:

- unknown or duplicate module ids, duplicate figure/table ids, and an equation label that two
  equations share;
- references to floats and equations that are not defined anywhere;
- references to floats and equations whose module is not in this document;
- citation keys missing from the document's bibliography, a missing bibliography file, and an
  entry of a `.bib` file that lacks its closing brace;
- a project.yaml, bibliography or folder of the paper that cannot be read;
- a module, an outline or a `.bib` file in the older encoding Windows-1252 in place of UTF-8;
- a file or link that leads out of the paper folder (see
  [Files outside the paper folder](#files-outside-the-paper-folder));
- figures and tables never referenced;
- a planned figure (`planned: true`), still to be made;
- a panel or a figure that shows a placeholder (`placeholder: true`);
- a panel's raw file (`raw:`) missing from the module's folder;
- missing image, table and source data files, citation styles (and the parent of a dependent
  style), and Word templates or layouts;
- a figure's `source:` file missing from the module's folder;
- a figure whose `source:` is a link to BioRender and whose legend lacks BioRender's credit (a
  note);
- figure files to export again: EPS files (for every engine besides LaTeX), Illustrator files
  saved without PDF content and damaged files; and a `page:` past the last page of its file;
- panel files missing from the module's folder, references to a panel a composed figure
  lacks, and panels first mentioned out of letter order;
- labels, arrows and shapes that move with a panel the figure lacks, and keys of format 2 in a
  paper of format 1;
- a dataset whose file is missing, outside the paper folder or unreadable, a table with text
  among its numbers or a group too small for its test, a test that cannot be computed and why,
  a graph that names a dataset or test its module lacks, and a dataset or test id used twice;
- a test that treats a dataset's matched rows (`paired: true`) as independent groups, such as
  Welch's t test where the paired t test uses the pairing;
- an edited copy whose original changed after the copy was made;
- an author's `orcid` of another form, or with a check digit that shows a typing error;
- a PNG or JPEG figure with fewer pixels than 300 dpi needs at its printed width in mm or cm;
- a `graphicalAbstract` whose picture is not in the paper folder, or, as a PNG or JPEG picture,
  has fewer pixels or another shape than the document's journal asks for;
- module text that prints otherwise than it reads: a line indented by a tab or four spaces
  (printed as code), a paragraph joined to the list item above it, the starter text of
  earlier versions, and front matter below an empty line or without its closing `---`
  (printed as text);
- a table whose box holds no cells, or text that is not a table;
- a module whose `title` is an empty string;
- what runs over the limits of the document's journal or its own `wordLimits` (see Journal
  profiles), and a `journal` that names no profile;
- `collect` nodes with nothing to collect, unclosed parts, comments and code blocks, invalid YAML;
- in a thesis, a chapter whose folder holds no paper, whose document is not in its paper or is a
  thesis itself, a thesis with no chapters, and each chapter's own problems after "Chapter 2:";
- as information, the consistency of the writing, read in the order the paper prints it (the
  supplement and the abstract on their own): an abbreviation used before its definition, defined
  twice, defined and not used again, or in capitals and used without a definition (apart from
  common ones such as DNA and PCR); a number set against its unit, a u for micro, and a unit written two
  ways (°C, ml and mL); a species in roman, or a species or gene in italics in one place and in
  roman in another; and a word spelled two ways, British and American or hyphenated and joined;
- as information, the statistics reporting of each figure drawn from data, whole or as a panel,
  read from its legend in the forms people write it (n = 6, six mice, mean ± s.e.m., error bars
  show the SD, Welch's t test): a legend that leaves out what the error bars show (or the boxes and
  whiskers), the n of each group or what n counts, or the test of its brackets or fitted line; a
  legend that names other error bars than the graph draws; and brackets that show stars where
  neither the legend nor the text gives the test's exact *P* value. Each names the figure (or
  panel) and what to add, and the Problems panel's **Add to the legend** adds it at the legend's
  end with references (`@stat:…/n`, `@stat:…/method`), which print the values.

The Problems panel also lists what the last **Check references** found (see Reference checks).

`modpaper check` and the Problems panel also check each figure the document prints, at the size
it prints: text smaller than the journal's smallest (5 pt without a journal) and lines thinner
than its thinnest (0.25 pt without one), read from PDF and Illustrator files and from a composed
figure's letters, labels, arrows and scale bars; and, in every figure, colors that readers with
red–green color blindness take for one another. A figure prints at its `width` in mm, cm or
inches; without one, a graph prints at its `size`, a figure arranged from panels at its layout's
`width`, and a PDF figure up to 190 mm wide at its own size. A panel prints at the size its frame
gives it.
