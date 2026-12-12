# File format

A Modular Papers project is a folder of plain-text files. Everything the app does is
saved back into these files, so you can edit them in any editor, keep them in git and
review changes like code.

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
format: 1                      # the version of the file format: 1, or 2 once a figure uses shapes (see Format version)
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
```

Affiliations are printed under the author names, numbered (¹, ²) when there is more than one.
The byline marks a `corresponding` author \*, and the line under the affiliations reads
"\*Correspondence:" with each corresponding author's name and `email`. Authors with
`equalContribution` are marked †, with the note "†These authors contributed equally to this
work." An `orcid` prints as an **iD** after the name, linked to the author's ORCID record; its
last character is checked as the iD's check digit. An author key of the wrong form (an `orcid`
that fails the check, `corresponding: yes please`) is reported, and the author is printed
without it.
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

The tests open a paper made with each format, frozen in `packages/core/test/format-1/` and
`packages/core/test/format-2/`, and check that each reads as it did when it was frozen.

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

### Bibliography entries from Zotero and EndNote

An entry the citation dialog adds from Zotero or EndNote names its record in a field of its
own, which pandoc leaves aside:

```bibtex
@article{chen2021hypoxia,
  title = {Hypoxia rewires central metabolism},
  author = {Chen, Li},
  year = {2021},
  zotero = {users/0/items/ABCD2345}
}

@article{okafor2022lactate,
  author = {Okafor, Ben and Ruiz, Ana},
  title = {Lactate shuttles in hypoxic growth},
  endnote = {Lab Library.enl:1}
}
```

`zotero` holds the library (`users/0` for My Library, `groups/<id>` for a group library) and
the item key; `endnote` holds the library's file name and the record number. While the paper
is open, entries with either field are rewritten from their records when those change, the
citation key kept. Remove the field to keep an entry as it is.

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
    source: growth.pzfx        # optional: the Illustrator (.ai) or Prism (.pzfx, .prism) file behind it
    data: [growth.csv, growth.xlsx]  # optional: its data files, one name or a list
    caption: Growth curves under normoxia and hypoxia.
    alt: Growth curves; cells at 1% oxygen leave lag phase sooner.  # optional: alt text for screen readers
    width: 89mm                # optional: the printed width, in mm, cm or % of the page width
    supplementary: true        # optional: number this figure in the S series
  - id: fig:model
    file: model.ai             # PNG, JPG, SVG, PDF, Illustrator (.ai) or TIFF
    page: 2                    # optional: the page or artboard of a PDF or .ai file (default 1)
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
        - name: micrographs
          file: cells.tif
          at: [92, 0, 88, 60]
          letterColour: white  # optional: black (default) or white for a dark image
          editedFrom: cells-raw.pdf  # optional: the original of an edited copy (see Edited copies)
        - name: key
          file: key.png
          at: [0, 62, 30, 10]
          letter: false        # optional: a panel with no letter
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
figure as a PNG made from it (at 300 dpi for Word and HTML), and the LaTeX engines get the
PDF itself or a PDF of the page that `page:` names (and a PNG of a TIFF); the other
`pdf.engine` programs get PNGs, and typst the files themselves. These PNG and PDF copies are
kept in this computer's cache folder (`~/Library/Caches/Modular Papers/renditions` on a Mac,
`%LOCALAPPDATA%\Modular Papers\Cache\renditions` on Windows,
`~/.cache/modular-papers/renditions` on Linux), outside the paper folder. An image in module
text, `![caption](modules/x/plot.pdf)`, is converted the same way. EPS files reach the LaTeX
engines unchanged.

A figure's `source:` names the editable file behind it, in the module's folder: the
Illustrator (.ai) or Prism (.pzfx, .prism) file from which `file:` was exported. Its `data:`
names its data files there (CSV files, Excel workbooks, Prism projects): one file name, or a
list of them (a path below the folder works too, such as `data/plate-1.csv`). The editor has a
field for each, and saving there keeps both as written. In the desktop app, the editor's
**Edit source** button opens the source file in Illustrator or Prism, and **Open** opens the
figure file in the app the computer uses for its type.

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
- The keys `colour` and `letterColour` and the value `centre` keep the spelling of the
  format's first version. A color is a name (black, white, gray or grey, red, blue, green,
  orange, magenta, yellow, cyan) or a hex value such as `#1f77b4`.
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
    table: column              # column | grouped | xy | survival | contingency
    shape: wide                # wide (default) | long, with its columns named by role:
    # columns: { group: Strain, y: Weight }
    paired: false              # rows are matched subjects: paired or repeated measures
    exclude: [B4]              # cells left out of graphs and tests
    summary: mean ± sd         # how @data: prints a group
    tests:
      - id: stat:growth-anova
        test: anova
        compare: tukey         # comparisons after a test of three or more groups
figures:
  - id: fig:growth
    caption: Growth under hypoxia. Mean ± s.d., n = 5.
    graph:
      data: data:growth
      kind: dot                # see the table of graphs below
      error: sd                # sd | sem | ci95 | range | none
      points: true
      size: [60, 45]           # millimeters; default 60 × 45; a panel's frame sets it instead
      y: { title: "OD~600~", min: 0 }
      show: [stat:growth-anova]   # tests drawn as brackets (comparisons) or lines (fits)
      marks: stars             # stars (default) | p
```

**Tables.** A `wide` table has a column for each group, as in Prism: the first row holds the
groups' names, and each row below holds one value of each group (one subject, with `paired:
true`). A `long` table has a row for each value, as in R, and `columns` names its columns by
role: `y`, `x`, `group`, `row`, `subject`, `time`, `event` and `count`. The kinds of table:

| `table` | Wide layout | Graphs (`kind`) | Tests (`test`) |
|---|---|---|---|
| `column` | a column per group | `bar`, `dot`, `box`, `violin`, `before-after` | `welch-t`, `student-t`, `paired-t`, `one-sample-t`, `mann-whitney`, `wilcoxon`, `one-sample-wilcoxon`, `anova`, `welch-anova`, `rm-anova`, `kruskal-wallis`, `friedman`, `normality`, `equal-variance` |
| `grouped` | row titles in column A; each group's replicates in columns under its name | `grouped-bar`, `grouped-dot` | `two-way-anova`, `rm-two-way-anova` |
| `xy` | X in column A; each series' replicates in columns under its name | `xy` | `pearson`, `spearman`, `linear-regression`, `dose-response` |
| `survival` | time in column A; a column per group with 1 for an event and 0 for censored | `survival` | `log-rank` |
| `contingency` | row titles in column A; a column per outcome, with counts | `counts` | `fisher`, `chi-square` |

A test's `groups` names the groups (or series) it reads, in order; by default it reads all of
them. `compare` follows a test of three or more groups: `tukey`, `dunnett` (against `control`, by
default the first group), `dunn`, `holm-sidak`, `sidak`, `holm`, `bonferroni`, `bh` or `none`. A
two-way ANOVA compares the groups within each row, with `sidak` (the default), `holm-sidak`,
`holm`, `bonferroni`, `bh` or `none`. A comparison's confidence interval matches its correction,
as in Prism: Tukey's, Dunnett's, Bonferroni's and Šidák's intervals cover the comparisons
together at 95%, and the step-wise `holm`, `holm-sidak` and `bh` give no interval. `mu` is the
value a one-sample test compares with (default 0), `hill1: true` fits a dose–response curve with
a Hill slope of 1, and `correct: false` leaves out Yates's correction of a 2 × 2 chi-square
test. A dose–response curve is fitted on the log10 of the doses in X, without a dose of 0, as
R's drc package fits it; an X with negative values, or a title that names logs, such as
`log[dose]`, holds log10 doses already (log molar, as in Prism), and the curve is fitted on X as
it is. The tests follow R's methods and defaults, and the app's tests check them against R's
results: P values are two-tailed, and a t test is Welch's unless the test says `student-t`.

**Graphs** use Arial at 7 points, lines of 0.5 to 0.75 points, and Okabe and Ito's colors, which
people with color blindness tell apart; `colours` gives each group's color in their place. `groups`
draws only these groups, in this order. A bracket shows a comparison's adjusted P value as
stars, by GraphPad's thresholds (ns, \* below 0.05, \*\* below 0.01, \*\*\* below 0.001,
\*\*\*\* below 0.0001), or with `marks: p` as the P value in the document's style. Every
output draws a graph as it draws a figure arranged from panels: as a vector drawing, checked for
text size and line width as other figures are. *Figures for submission* adds each graph's data
file to the zip, as it does a figure's `data:` files.

A dataset's file is read again whenever it changes, so a workbook saved in Excel updates its
graphs and the results in the text. A CSV or TSV file's numbers use a decimal comma when more of
them show one than show a decimal point: 3,14 and 1.234,5, or in a file of commas a quoted
"0,512" or "1,5" (a quoted "1,234" there is 1234). A column whose values show the other mark, and
none the file's, is read with its own mark, and the Problems list names the column. A Prism project saved as a Prism XML file (`.pzfx`) gives
each data table as a sheet, with the values Prism excludes left out; Prism 10's `.prism` files
cannot be read yet.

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
| `@stat:growth-t/n` | *n* = 4 per group | |
| `@stat:growth-t/estimate` | −10.7 (95% CI −13.6 to −7.8) | A difference of means, slope, correlation, EC50, hazard ratio or odds ratio |
| `@data:growth/hypoxia` | 32.8 ± 1.5 | A group, by the dataset's `summary`; very small or large values with a power of ten, as (1.45 ± 0.06) × 10⁻¹¹ |
| `@data:growth/hypoxia/n` | 4 | Also `mean`, `sd`, `sem`, `median`, `min` and `max` |
| `@fig:missing` | Fig. ?? | Reported in Problems |

Group and comparison names are written as the editor shows them in `@` references: in lowercase,
with a hyphen in place of each space or sign ("Hypoxia + drug" is `hypoxia-plus-drug`). A result that cannot
be computed prints "??", and Problems says why.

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
| PDF made by typst, ConTeXt and the other engines | after the equation |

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
  engine: chromium             # or xelatex / lualatex / tectonic / typst … if installed (a program name on the PATH, not a path)
  paper: a4                    # a4 | letter; also the page of Word exports
  fontSize: 11pt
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
  zenodo:                 # the deposit on Zenodo; sandbox: holds the trial run's
    id: 1234567
    doi: 10.5281/zenodo.1234567
    conceptDoi: 10.5281/zenodo.1234566   # after publishing: the DOI of every version
    url: https://zenodo.org/records/1234567
    published: true
```

A deposit holds each figure's `data` files, named as for a journal ("Source Data Fig. 1.csv"),
then `files`, then `code.zip`. Its title is "Source data and code for" and the paper's title;
its creators, affiliations, ORCID iDs and keywords come from the authors and keywords. An upload
to Zenodo writes the DOI into `statements.data`, and with `code` into `statements.code`, in
place of a Zenodo DOI the statement gives already. An upload after publishing starts a new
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
- `reviews/<id>.json`: one file per imported review. It lists the changes, comments, conflicts
  and by-hand items with their status (`pending`, `accepted`, `rejected`, `done`, `failed`), and
  the text each change applies to, so changes can be accepted later or in any order. `matchedBy`
  says how the copy was matched to its export: `id` or `text`, or, for a copy whose export record
  was gone and that was imported anyway, `earlier-export` (compared with the export named in
  `comparedWith`) or `current-text` (compared with the paper's text at the import). A review with
  `matchedBy: manuscript` holds the tracked changes and comments of the Word manuscript the paper
  was imported from; it has no export, and the editor opens it with the paper until one of its
  items is settled.

## Submissions and responses to reviewers

Two folders hold what the user guide describes in *Submit to a journal and revise*:

- `.modpaper/submissions/<document>/<id>.json.gz`: written by **Export → Mark as submitted…**,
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
  left to write, and the submission checklist names it.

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
2026-11-28).md`, `module-ANA-LAPTOP.md`, `module.sync-conflict-20261128-101500-ABCDEFG.md`,
`module [Conflict].md` or `module 2.md`, and modules and documents also by having the same `id`
as another file. The original is always the one used. Settling a conflict in the editor (or with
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
of the paper's text files (the last 50 versions, at most 60 days) outside the shared folder: in
the desktop app's settings folder, or else in the system cache folder (`~/.cache/modular-papers`,
`~/Library/Caches/Modular Papers`, `%LOCALAPPDATA%\Modular Papers\Cache`).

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

## Problems that are reported

`modpaper check`, the Problems panel and every export report:

- unknown or duplicate module ids, duplicate figure/table ids, and an equation label that two
  equations share;
- references to floats and equations that are not defined anywhere;
- references to floats and equations whose module is not in this document;
- citation keys missing from the document's bibliography, and a missing bibliography file;
- figures and tables never referenced;
- a planned figure (`planned: true`), still to be made;
- missing image, table and source data files, citation styles (and the parent of a dependent
  style), and Word templates or layouts;
- a figure's `source:` file missing from the module's folder;
- figure files to export again: EPS files (for every engine besides LaTeX), Illustrator files
  saved without PDF content and damaged files; and a `page:` past the last page of its file;
- panel files missing from the module's folder, references to a panel a composed figure
  lacks, and panels first mentioned out of letter order;
- labels, arrows and shapes that move with a panel the figure lacks, and keys of format 2 in a
  paper of format 1;
- a dataset whose file is missing, outside the paper folder or unreadable, a table with text
  among its numbers or a group too small for its test, a test that cannot be computed and why,
  a graph that names a dataset or test its module lacks, and a dataset or test id used twice;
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
- `collect` nodes with nothing to collect, unclosed parts, invalid YAML;
- in a thesis, a chapter whose folder holds no paper, whose document is not in its paper or is a
  thesis itself, a thesis with no chapters, and each chapter's own problems after "Chapter 2:";
- as information, the consistency of the writing, read in the order the paper prints it (the
  supplement and the abstract on their own): an abbreviation used before its definition, defined
  twice, defined and not used again, or in capitals and used without a definition (apart from
  common ones such as DNA and PCR); a number set against its unit, a u for micro, and a unit written two
  ways (°C, ml and mL); a species in roman, or a species or gene in italics in one place and in
  roman in another; and a word spelled two ways, British and American or hyphenated and joined.

The Problems panel also lists what the last **Check references** found (see Reference checks).

`modpaper check` and the Problems panel also check each figure the document prints, at the size
it prints: text smaller than the journal's smallest (5 pt without a journal) and lines thinner
than its thinnest (0.25 pt without one), read from PDF and Illustrator files and from a composed
figure's letters, labels, arrows and scale bars; and, in every figure, colors that readers with
red–green color blindness take for one another. A figure prints at its `width` in mm, cm or
inches; without one, a graph prints at its `size`, a figure arranged from panels at its layout's
`width`, and a PDF figure up to 190 mm wide at its own size. A panel prints at the size its frame
gives it.
