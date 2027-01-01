# Modular Papers user guide

This guide takes you from installing Modular Papers to submitting a paper with it. It is
written for researchers, not programmers: when a step needs the command line, the exact
command is given. If you prefer to watch first, there is a
9-minute video guide (captions on screen, no sound): in the app, choose **Help → Video Guide**,
or [download the video](https://github.com/wsmiles86/modular-papers-downloads/raw/main/docs/video/modular-papers-video-guide.mp4) (MP4, 31 MB).

**Contents**

1. [The idea in five minutes](#1-the-idea-in-five-minutes)
   ([Coming from Word](#coming-from-word))
2. [Install (once)](#2-install-once)
3. [Start a project for your paper](#3-start-a-project-for-your-paper)
4. [A tour of the screen](#4-a-tour-of-the-screen)
5. [Write modules](#5-write-modules)
6. [Arrange the paper](#6-arrange-the-paper)
7. [Check your work](#7-check-your-work)
8. [Format for a journal](#8-format-for-a-journal)
9. [Several versions of one paper](#9-several-versions-of-one-paper)
10. [Export PDF and Word](#10-export-pdf-and-word)
11. [Recipes for common revisions](#11-recipes-for-common-revisions)
12. [Working with co-authors](#12-working-with-co-authors)
13. [The citation library](#13-the-citation-library)
14. [Settings that live only in the files](#14-settings-that-live-only-in-the-files)
15. [Troubleshooting](#15-troubleshooting)
16. [Cheat sheet](#16-cheat-sheet)

---

## 1. The idea in five minutes<a id="the-idea"></a>

You write your paper as **modules** and arrange them in **documents**.

- A **module** is one self-contained piece of the paper, usually one result: a few
  paragraphs plus the figures and tables that go with them. Introductions, discussions and
  general methods are modules too. Each module is a file you own; the app never hides it in
  a database.
- A **document** is one arrangement of modules: which sections the paper has, which modules
  go in each, and in what order. A journal article, a preprint, a thesis chapter and a
  grant report can all be documents built from the same modules.

You **never type a number**. Instead of "Figure 3b" you write `@fig:volcano/b`; instead of
"[12]" you write `[@smith2020]`. When you move a module, every number is recomputed for
that document:

| What moves | What updates automatically |
|---|---|
| A result module up or down | Figure and table numbers (in order of first mention), every "Fig. 2b" in the text and captions, citation numbers |
| A result into the supplement | Its figures become Supplementary Fig. S1, S2…, and the main figures close the gap |
| A result with a methods paragraph | That paragraph moves within the Methods section, so Methods stays in results order |
| Anything | The bibliography order, the live preview and the problem list |

### Coming from Word

Modular Papers does the jobs you do in Word, with the paper split into small files that the app
puts together. Each Word habit has its place here:

| In Word | In Modular Papers |
|---|---|
| A document (`.docx`) | A **paper folder**: `project.yaml` holds the title and authors, each module is a file of its own, and each document (an article, a thesis chapter) is a file in `documents/` |
| The Navigation pane | The **Outline**: drag a section or a result to a new place, and every figure, table and citation renumbers |
| Styles (Heading, Bold, Caption …) | Markdown marks such as `**bold**` and `*italic*`, written by the editor's **toolbar** and Word's shortcuts (**⌘B**, **⌘I**; **Ctrl+B**, **Ctrl+I** on Windows). The journal's look comes with each export |
| References from Zotero, EndNote or Mendeley | `[@key]` in the text, typed or chosen with **Insert citation**, which also searches Zotero and EndNote and keeps those entries up to date (see [Cite straight from Zotero or EndNote](#cite-from-zotero-or-endnote)). The app has a [citation library](#citation-library) of its own too, which cites in Word as well |
| Track Changes and comments | **Export ▾ → Word** for your co-authors; their tracked changes and comments come back with **Import Word review…** (see [Co-authors who use Word](#co-authors-who-use-word-import-their-edits)). A manuscript you import keeps its tracked changes and comments in the Review tab (see [Start from a Word manuscript](#start-from-a-word-manuscript)) |
| Insert Caption and Cross-reference | A figure added in the module editor, with its caption, cited as `@fig:growth`: figures are numbered in the order the text first cites them |
| Save | The module editor and the Title page save as you type, as Word does in OneDrive; **⌘S** (**Ctrl+S** on Windows) saves at once. The Outline saves each move as soon as you drop the card |
| Save As… for a second version | A second **document** (**+** next to the document menu) built from the same modules, so a correction reaches every version |
| The zoom slider | The magnifiers at the top of the **preview**, or **⌘** (**Ctrl** on Windows) with the mouse wheel over a figure (see [Preview](#preview)) |
| A template (`.dotx`) | The document's **Word layout** in **⚙**: *Manuscript for review*, or your journal's own template |
| Share in OneDrive or SharePoint | Keep the **paper folder** in OneDrive, where **New paper** suggests a `Modular Papers` folder, and share that folder; each co-author opens it from the link with **Open a shared paper…** |

**Figures from Illustrator and Prism.** Keep drawing figures where you draw them today:

1. Export the figure as a PDF (Illustrator: *File → Save a Copy…* with *Adobe PDF*; Prism:
   *File → Export…* with *PDF*), or save the `.ai` file with **Create PDF Compatible File**
   checked.
2. In the module editor, drop that file on the figure's thumbnail, or click the thumbnail and
   choose the file.
3. To update the figure, export it again under the same name into the module's folder (the
   module editor shows the folder): the preview and the next export show the new version.

More in [Figures from Illustrator and Prism](#figures-from-illustrator-and-prism).

**Figures of several panels.** **New figure from panels** arranges Prism graphs and micrographs
on one page inside the app, with letters that follow the panels and the text's references (see
[Arrange a figure from panels](#arrange-a-figure-from-panels)).

## 2. Install (once)<a id="install"></a>

Modular Papers runs **on your own computer**. Your papers are ordinary folders that never
leave it.

### Download the app (Mac and Windows)

Download the latest version from the
**[Releases page](https://github.com/wsmiles86/modular-papers-downloads/releases/latest)**.
Everything it needs (including pandoc, which typesets Word and PDF) is built in.

| Your computer | File to download |
|---|---|
| Mac with Apple silicon (M1 or newer) | `Modular-Papers-…-mac-arm64.dmg` |
| Mac with an Intel processor | `Modular-Papers-…-mac-x64.dmg` |
| Windows 10 or 11 | `Modular-Papers-…-win-x64.exe` |

Not sure which Mac you have? Apple menu → **About This Mac**: a line called **Chip** means
Apple silicon; **Processor** means Intel.

**On a Mac**

1. Open the downloaded `.dmg` and drag **Modular Papers** onto the **Applications** folder.
2. Open **Modular Papers** from Applications. macOS asks whether to open an app downloaded
   from the internet: click **Open**. The app is signed and notarized by Apple, so macOS asks
   this once.

**On Windows**

1. Run the downloaded `.exe`. The Windows app is not yet signed, so Windows may show
   "Windows protected your PC": click **More info**, then **Run anyway**. This appears once.
2. The installer works in one click: it installs Modular Papers for your user account only,
   without administrator rights, adds a desktop shortcut and a Start menu entry, and starts it.

**Your invite code.** The app asks for the invite code you were sent the first time it starts.
Paste the whole code (line breaks from an email don't matter) and click **Start**. It is
remembered, also across updates. A co-author
opens a paper you share with them without a code of their own: **Open a shared paper…** on the
invite screen opens it from a link, and **Choose a folder…** from its folder. Recent papers
lists it from then on. New papers, imported manuscripts and the
demo paper need a code: with a shared paper open, **Enter Invite Code…** in their message closes
the paper, after asking about unsaved edits, and shows the invite screen.

**Updates.** The app keeps itself up to date. It looks for a new version when it starts and
every few hours, downloads it in the background, and asks whether to restart: **Restart Now**
finishes the update, and with **Later** the new version installs when you quit Modular Papers.
Your papers are saved first and stay as they are. Help → **Check for Updates…** checks on
demand. On a Mac, keep the app in the Applications folder, where it can update itself. The
Windows app checks the signature of each update first. An update without a matching signature gets a
**Download** button, for an install by hand. Version 1.0.0-beta.8 and earlier offer a **Download**
button too: install the new version over the old one, once, and later versions arrive by
themselves. **Check for Updates Automatically** in the same menu switches the looks by itself on and
off. **Check for Updates…** works in both cases.

### The start window

The app opens on a start window:

- **New paper**: choose **Journal article** or **Thesis chapter** (see
  [Create the project folder](#create-the-project-folder)), then a name and a place. The app
  suggests a `Modular Papers` folder in your OneDrive, or in Documents on a computer without
  OneDrive. It creates the folder with a starter project and opens it.
- **Open paper…**: choose a folder that contains a `project.yaml` (a paper made with
  Modular Papers). For a folder with a paper inside it, the app offers to open that paper (for a
  folder with more than three, **Choose One…** opens the folder to pick from), and for a folder
  with a Word manuscript, to import the manuscript. You can also drop a paper's
  folder on the start window to open it, or a `.docx` file to import it.
- **Open a shared paper…**: paste the link that a co-author sent you, and open the paper once it
  arrives (see [Open a paper from a link](#open-a-paper-from-a-link)).
- **Import Word manuscript…**: make a new paper from a `.docx` file, with its sections,
  figures, tables and Zotero or EndNote citations (see
  [Start from a Word manuscript](#start-from-a-word-manuscript)).
- **Recent papers**: click to reopen; the × removes a paper from the list (it doesn't
  delete it). A paper on a drive or in a cloud folder that is not connected shows again once
  its folder is back.
- **Try the demo paper** (recommended first): a short, entirely fictional microbiology
  paper is copied to `Documents/Modular Papers/Demo paper` and opened. Drag the result cards
  around and watch the figure numbers and the preview change.

The **File** menu has the same commands, **Open the Demo Paper** among them, plus
**Save** (**⌘S** on a Mac, **Ctrl+S** on Windows) for the module or Title page you are editing,
**Export** (PDF, Word, Web Page, Figures for Submission, Preprint, Slides, Poster, and Deposit
Data and Code, for the document shown), **Import Word Review…**, **Show in Finder/Explorer**
(opens the paper's folder) and **Close Paper** (back to the start window). When you export, the
app asks where to save the file, then names the folder it saved the file in.
**Edit → Find…** (**⌘F**, **Ctrl+F**) searches the module you are editing.

**Help → User Guide** opens this guide in a window of its own, with no internet connection
needed. The first time a paper opens, a short tour points out the parts of the screen, each
compared with Word; **Help → Show the Tour Again** (or **?** → **Show the tour again** in the
editor) repeats it.

**Help → Report a Problem…** (or **?** → **Report a problem…** in the editor) asks what happened,
then opens an email to the developer in your email app, with your description, the app's version
and your computer's system. For the report, the app saves a copy of its log, a file of what went
wrong in the app that also holds your whole description, and shows it in its folder: attach that
file before you send the email. The email goes only when you send it.

**Help → Licenses** opens the folder with the license of Modular Papers and the licenses of the
programs it includes, such as pandoc.

Right-click in a text box for **Cut**, **Copy**, **Paste** and **Select All**, as in Word.
On a word underlined in red, the same menu lists spelling suggestions (click one to replace
the word) and **Add to Dictionary**, which adds the word to the paper's own words. The module
text is checked against the dictionaries that come with the app (see
[Check the spelling](#check-the-spelling)). The smaller text boxes, such as titles, captions
and comments, are checked by your computer: on a Mac, in the languages in System Settings →
Keyboard → Text Input; on Windows, in your system's languages and English.

## 3. Start a project for your paper<a id="start-a-project"></a>

### Create the project folder

In the app, click **New paper** (or File → **New Paper…**) and choose how the paper starts:

| Template | Its first document |
|---|---|
| **Journal article** | Title page with an abstract, Introduction, Results, Discussion and Methods, then the references; Nature citations |
| **Thesis chapter** | Introduction, Results and Discussion with numbered sections, APA (author–date) citations and figures placed where the text first mentions each one |

Both templates hold the same modules, and either paper can gain the other layout later as a
second document (see [Several versions of one paper](#several-versions)).

You get:

```
my-paper/
  project.yaml        ← title, authors, bibliography file, citation style
  references.bib      ← your bibliography
  modules/            ← your modules (Introduction, Discussion and one example result)
  documents/
    paper.yaml        ← your first document (chapter.yaml for a thesis chapter)
```

### Start from a Word manuscript

A paper already in progress in Word can become a Modular Papers paper in one step. Click
**Import Word manuscript…** on the start window (or File → **Import Word Manuscript…**), choose
the `.docx` file, then a name and a place for the new paper; the app suggests the file's name in
the `Modular Papers` folder of your OneDrive, or of Documents. The import writes into a new or
empty folder, and the Word file stays as it was.

The app opens the new paper and shows what came across and what to check. The same summary is
saved as `IMPORT-SUMMARY.md` in the paper's folder.

**What comes across**

| In the Word file | In the paper |
|---|---|
| The Title, Subtitle, Author and Abstract styles, or the lines above the first heading | Title and authors in `project.yaml`, with affiliations matched by their ¹ ² marks; subtitle and abstract in `documents/paper.yaml` |
| A lone heading above the sections (a title in Heading 1 over sections in Heading 2) | The paper's title |
| Each section: Abstract, Introduction, Results, Methods, Discussion …, at the heading level that holds those names | A section module, in an outline section of the same name |
| A section name typed as a line of its own, in bold or in capitals ("**Results**", "MATERIALS AND METHODS"), in a manuscript without heading styles | A section, as for a heading |
| Each heading one level down under **Results**, or each short line in bold there | A result module |
| A **Methods** subsection whose heading shares its words with a result ("Early growth measurements" for "Hypoxia accelerates early growth") | That result's methods part; the outline's Methods section collects the parts in results order |
| The other Methods subsections (Statistics …) | A shared Methods module, in their place |
| A picture with a caption above or below it ("Figure 1. …", or Word's Caption style) | A figure of its module: the picture file is copied next to the module, and the caption text after "Figure 1." becomes the figure's caption |
| A table with a "Table 1. …" caption | A table of its module; a table without a caption stays in the text. A merged cell's text stands in its first cell, and the other cells it covered are empty |
| A cross-reference to a caption (Word's Insert → Cross-reference) | A figure or table reference (`@fig:…`, `@tbl:…`) that renumbers itself; "Figure 1a" becomes `@fig:growth/a` |
| Figure and table numbers typed as text: "Fig. 1A", "Figs. 2 and 3", "Figure 1b–d", "Table 1", "Supplementary Fig. S1" | The same references, matched to the figures and tables by the numbers in their captions; "Fig. 1A, B" becomes `[@fig:growth/A; @fig:growth/B]` |
| Citations inserted with Zotero, Mendeley or EndNote | Citations such as `[@ferreira2019, p. 3]`, each work once in `references.bib`, keyed by first author and year |
| Next to those, citations typed as text, such as "(Ferreira et al., 2019)" or "Ferreira and Chen (2019)" | Citations of the `references.bib` entry with the same first author and year, when exactly one entry has them |
| Bold, italics, super- and subscripts, lists, footnotes, equations | The same, in Markdown |
| The reference list | Rebuilt from the citations; `IMPORT-SUMMARY.md` keeps the Word list. With every citation typed as text, the list stays as a References module, so exports print it. Figures and tables after the list come across in a module named “Figures and tables” |

The citation style starts as APA 7 when the manuscript cites as (Author, year), through Zotero,
Mendeley or EndNote or as typed text, as IEEE when it cites as [1], and as Nature otherwise;
choose your journal's style under **⚙** (see [Format for a journal](#8-format-for-a-journal)).

**Tracked changes and comments**

A co-author's tracked changes and comments come across for you to decide. The paper holds the
text as it read before the changes, and the **Review** tab opens next to the preview with each
tracked change and each comment of the Word file. A change shows its author, the old text struck
through in red and the new text in green; a comment shows the text it marks and its replies.
Click **Accept** or **Reject** for each change, or **Accept all**, as for a
[co-author's Word review](#co-authors-who-use-word-import-their-edits). An accepted change goes
straight into its module, caption, section heading, abstract or title. A citation inserted with
Zotero, Mendeley or EndNote while changes were tracked arrives as a citation, with its reference
already in `references.bib`.

The summary counts the changes and comments. The review stays in the paper's `reviews` folder,
and while items wait, **Export ▾ → Continue:** with the Word file's name reopens the review.
Pictures, tables and whole sections added or deleted in Word, edits inside a table, the subtitle
and the author list arrive as **By hand** items, with the new text shown.

**What to check**

- **Section headings**: when the import finds fewer than two sections, the summary says so and
  the paper has few modules. Apply Heading 1 to each section name in Word and Heading 2 to each
  result's heading, then import the saved file.
- **Citations typed as text**, such as "(Smith, 2020)", "[3]" or a typed superscript number,
  stay as they were typed, and the summary lists each one. Add those references to
  `references.bib` and replace the typed text with `[@key]`; the Word reference list (the
  References module, or the end of `IMPORT-SUMMARY.md`) helps here. Once the citations cite
  `references.bib`, remove the References module: the paper then builds its own list.
- **Typed citations matched by author and year**: the summary lists each one with the
  citation it became; check that each names the right work.
- **Figure and table numbers typed as text** that match no caption, such as "Fig. 5" of
  another paper, stay as typed; the summary quotes them.
- **Methods parts**: the summary names each Methods subsection that moved into a result. To move
  one elsewhere, cut its `::: {.part name="methods"}` block and paste it into the right module.
- **Figures** that came without a caption, and pictures Word stored as EMF or WMF (charts drawn in
  Word or pasted from Excel): add a caption, or save the picture as PNG, JPEG, SVG or PDF.
- **Tables with cells merged over rows**: fill in the empty cells below a merged value where the
  table needs them. The summary names each such table.
- **Text in grouped or rounded shapes, and charts drawn in Word**, stay out of the paper. The
  summary quotes the text of each shape, ready to copy. Save each chart as a picture in Word, and
  add it as a figure.
- **Pictures grouped in Word**: the first picture of a group comes across, and the summary counts
  the others. Ungroup the pictures in Word and import the file again.
- **Problems** lists each figure that the text cites nowhere; cite it with `@fig:…`.
- **Lines above the first heading** that are neither title nor authors (correspondence,
  keywords): the summary quotes them, ready to copy where they belong.

**Tips**

- Insert citations with Zotero, Mendeley or EndNote before you import: their fields come
  across as citations with all their reference data. A typed citation becomes a citation where
  its first author and year match one of those references, and stays as text elsewhere.
- Mention figures and tables with Insert → Cross-reference in Word, or as "Fig. 1A" and
  "Table 1" with captions numbered the same way: those mentions come across as references that
  renumber themselves.
- Give each result a Heading 2 under a Heading 1 named "Results", and name each Methods
  subsection with words from its result's heading: the import then moves each subsection into
  its result.
- Tracked changes and comments can stay in the Word file: they arrive in the Review tab, to
  accept or reject in the app.

### Fill in the title and authors

Open the paper (see below) and click the **Title page** card at the top of the outline, above
the first section. Its editor has:

| Field | What to enter |
|---|---|
| **Title** and **Subtitle** | As they should be printed |
| **Running title** | The short title journals print at the top of each page. PDFs print it at the top of each page, and so do Word files in the built-in layouts (a journal's Word template keeps its own header). The preview shows it above the title |
| **Date** | Any text, e.g. "1 December 2026" or "Draft, December 2026" |
| **Authors** | **Add author** for each person: a name, their affiliations (one per line, as many as the author has), their **ORCID iD** and **Email**. Check **Corresponding author** for each author readers write to, and **Contributed equally** for authors who share a position. **Contributions** lists the 14 CRediT roles, such as *Conceptualization* and *Writing – original draft*: check each author's. The arrows change the order; × removes an author |
| **Byline** | **One author per line** prints each name on a line of its own; **All on one line** prints the names on one line, separated by commas, with *and* before the last |
| **Abstract** | Written as a module's text, with the same toolbar: bold, italics, superscript, **Citation** and **Reference**, and suggestions as you type `@`. It can cite (`[@key]`) and refer to figures (`@fig:id`), and is numbered with the rest of the paper. The count above it shows its words, and the journal's limit once you fill in **Abstract word limit** |
| **Keywords** | Separated by commas, e.g. `hypoxia, metabolism, oxygen sensing` |
| **Graphical abstract** | Where the journal chosen in ⚙ asks for one, such as Cell: **Choose…** a PNG, JPEG, TIFF or PDF picture, and write its alt text (see [Add a graphical abstract](#add-a-graphical-abstract)) |
| **Statements** | The data and code availability, funding, competing interests, ethics approval and author contributions that journals ask for (see [Write the statements](#write-the-statements)) |

The Title page saves as you type, as the module editor does: a few seconds after each pause,
when you close it, and when you switch to another window. **Save** saves at once, and **Done**
closes the editor. The **Save as I type** switch in the footer turns this saving off for both
editors. An author with an ORCID iD of the wrong form, an email address without its domain, or
no name waits in red until the field is complete, and the other fields save meanwhile. Each
value is saved where it belongs:

- The title, subtitle, running title, byline, date, abstract, keywords, word limit, graphical
  abstract and statements belong to the document you are working on (its file in `documents/`), so your article and your thesis
  chapter can each have their own.
- The authors are shared by all documents in the paper (they are saved in `project.yaml`).
  For a document with a different author list, a thesis chapter with only you on it for
  instance, check **Use a different author list for this document**: the list is then saved
  with that document only, and the other documents keep the shared one. Uncheck it to go back
  to the shared list.

When a co-author changes the title page at the same time, in a shared folder, the editor joins
their change with yours. Where you both changed the same line, saving stops and a banner says
so: **Save** then replaces their version with yours.

The byline marks each author as journals do. Affiliations are numbered (¹, ²) when there is
more than one, and printed under the names. An author with several affiliations carries each of
their numbers, separated by commas. A corresponding author is marked \*, and the line
under the affiliations reads *\*Correspondence:* with their name and email address. Authors who
contributed equally are marked †, with the note *†These authors contributed equally to this
work.* An ORCID iD prints as a green **iD** after the name, linked to the author's ORCID record.
The keywords follow the abstract as *Keywords:*. Word files keep the keywords, the authors'
names and the running title in their properties as well (**File → Info** in Word).

### Add a graphical abstract

Cell asks for a graphical abstract, and Biophysical Journal takes one: a single picture that sums
up the paper. With either journal chosen in ⚙, the Title page shows **Graphical abstract** under
the keywords, with the size the journal asks for. Make the picture in PowerPoint, Illustrator or
BioRender, export it as PNG, JPEG, TIFF or PDF, and click **Choose…** (or the empty thumbnail) to
add it. It is copied into the paper's `graphical-abstracts/` folder, named after the document,
and **Replace…** puts a new version in its place. Write its **alt text** below it: a sentence
or two on what the picture shows, for readers who use a screen reader.

**Problems** says when a PNG or JPEG picture has fewer pixels than the journal asks for, or
another shape: Cell asks for a square of 1,200 × 1,200 pixels or more. **Export ▾ → Figures for
submission…** puts the picture in the zip as *Graphical abstract.png* (or .jpg, .tif, .pdf),
ready to upload beside the figures. **Remove** takes it off the Title page, and the file stays
in the folder.

### Write the statements

Under **Statements** on the Title page, write each statement as it should be printed, such as *The
authors declare no competing interests.* For **Funding**, **Add grant** for each grant, with its
funder and number: the paper prints *This work was supported by the Wellcome Trust (grant
212345/Z/18/Z) and EMBO.* The app saves a grant once its funder is named. Left empty, **Author
contributions** is written from each author's checked **Contributions**, as the gray text in the
field shows: *Ana Ferreira: Conceptualization, Investigation. Tomás Lindqvist: Formal analysis.*

The paper prints each statement with text under its own heading, before the references. With a
journal chosen in ⚙, the statements take the journal's headings and order, and those the journal
places after the references print there, as in *Nature*. *The Protein Journal* prints them all
under one heading, *Statements and Declarations*, each under its own subheading. *PLOS ONE* and
*PLOS Biology* take the data availability, funding, competing interests and author contributions
in their submission form, so the paper leaves those out; the Title page says so, and keeps them
ready to copy.

You can also edit `project.yaml` in any text editor (File → **Show in Finder/Explorer** takes
you to the folder); the app notices the change straight away:

```yaml
title: Hypoxia rewires central metabolism in Escherichia coli
authors:
  - name: Ana Ferreira
    affiliation: Institute of Example Microbiology
    orcid: 0000-0002-1825-0097
    email: ana.ferreira@example.org
    corresponding: true
  - name: Tomás Lindqvist
bibliography: references.bib
csl: nature          # a bundled style (nature, cell, plos-one, apa…) or a .csl file
```

### Bring in your bibliography

Replace `references.bib` with your own BibTeX file. From **Zotero**, the best way is the
free *Better BibTeX* plugin: right-click your collection → *Export Collection…* → format
*Better BibTeX*, check **Keep updated**, and save it as `references.bib` in the project
folder. Zotero then rewrites the file whenever you add a reference, and Modular Papers picks
up the change immediately. Add new references to that collection in Zotero, because each export
replaces the whole file. Mendeley, EndNote, Paperpile and JabRef can all export BibTeX
too. The app reads a file saved in UTF-8, UTF-16 or the older encoding Windows-1252. The
**Problems** bar names a `.bib` file or a module in Windows-1252, so that you can check its accented
letters.

Several papers can share one library. Keep the `.bib` file beside the papers' folders and write
its place in `project.yaml`, such as `bibliography: ../library.bib`. References you add join that
file. The app needs a file on your computer whose name ends in `.bib`.

**Capitals in titles.** Many citation styles print article titles in sentence case, and keep a
capital only where the `.bib` file puts the word in braces: `{Escherichia} coli in {Germany}`.
Zotero and Better BibTeX write the braces; some other programs leave them out. When titles
lack them, the **References** tab offers **Protect capitals**, which adds the braces to those
titles in the `.bib` file. References added with **Add by DOI or BibTeX**, or from EndNote, get
them as they are added.

Each entry has a **citation key** (e.g. `smith2020`). That key is what you type in the
text.

### Add references by DOI or BibTeX

To add a few references without a reference manager, open the **References** tab and click
**Add by DOI or BibTeX**. Paste DOIs, one per line (`10.1038/nature12373`, `doi:10.1038/…` or
the `https://doi.org/…` address), and click **Look up**: the app asks doi.org for each
reference, and Crossref when doi.org has no entry, so this lookup needs an internet connection.
BibTeX entries copied from a journal's page or Google Scholar work too, one or many at a time.
The **Insert citation** dialog has the same field under **DOI or BibTeX**, and cites the
references at the cursor once they are added.

Each new entry gets a citation key in the form your `.bib` file already uses (`smith2020`,
`Smith_2020` or `smith2020hypoxia`), and the capitals of its title are protected. A `%`, `#`
or unpaired `$` that a journal's page leaves bare gets a backslash, `30\%`, so that the paper
prints it. An abbreviation such as `journal = jbc` is written out when you paste its `@string`
line too. A reference the file has already keeps its entry, and the app names its key. The app
compares the DOIs. It compares the title, the year and the first author where one of the two
entries lacks a DOI.

### Check references

Before you submit, the **References** tab checks the references the document cites. Click
**Check references**: the app asks Crossref about each reference with a DOI, one after another,
and doi.org about a DOI that Crossref does not hold, so the check needs an internet connection
and takes a moment for each reference. Crossref and doi.org hear from the app only when you
click. The check looks for:

- **Retracted papers**: a paper retracted, partly retracted or withdrawn, from the notices that
  publishers and Retraction Watch give Crossref, such as *alvarez2019 was retracted on 3 May
  2024*. Replace the reference, or say in the text that the paper is retracted. An expression of
  concern is noted as information.
- **DOIs that resolve nowhere**: a DOI that doi.org does not know, often one mistyped.
- **DOIs of another paper**: a DOI whose record at Crossref has another title than the entry.
- **Missing details**: an entry without what its citation prints, such as an article's journal,
  volume or pages, or a book's publisher. Where Crossref has them, **Fill in from Crossref** adds
  them to the .bib file. An entry that follows Zotero or EndNote is filled in there, as the app
  says.

The References tab marks each entry with what the check found, such as **Retracted**, and the
Problems list names it: click a finding there to open the References tab. The answers stay in the paper folder, in `.modpaper/reference-check.json`,
for the next time you open the paper and for co-authors who share the folder. Correct an entry
and its finding goes; a reference added after the check counts as added since, until you check
again. With a journal chosen, the checklist asks for a check, and counts it once a check covers
every cited DOI and finds no retracted paper and no wrong DOI.

### Cite straight from Zotero or EndNote<a id="cite-from-zotero-or-endnote"></a>

The **Insert citation** dialog searches your Zotero or EndNote library too. Click **Zotero**
or **EndNote** at the top of the dialog, type an author, a title word or a year, check the
references you want and click **Add and cite**. Each reference joins the document's `.bib`
file and is cited at the cursor in one step. A work that the file has already is cited by its own
entry.

Each paper has its own list of references, unless papers share one `.bib` file. **This paper** is
therefore almost empty in a new paper. Click **Zotero** or **EndNote** to find the references of your
earlier papers.

- **Zotero 7 or later**, running on the same computer. Turn on Zotero's *Settings → Advanced →
  Allow other applications on this computer to communicate with Zotero* once; the dialog says
  so if the setting is off. My Library and your group libraries are searched. The citation
  key is the one Zotero or Better BibTeX keeps for the reference, or one made from the first
  author, year and title word (`chen2021hypoxia`).
- **EndNote 20, 21 or 2025**, and older versions such as X9 that keep a copy of the library
  in its `.Data` folder. The dialog shows the library it searches, which it finds in your
  Documents folder by itself. To search another library, choose it from the list or type the
  path of its `.enl` file, then click **Use this library**; this computer keeps the choice for
  every paper. EndNote may stay open: the app reads a copy of the library. The search also
  reads the journal and the DOI, and finds a title typed or pasted with other punctuation,
  accents or Greek letters than the library's (TGF-beta finds TGF-β). With more than 50
  matches, the closest 50 show, and the dialog counts the rest.

The dialog starts with **My library** once the app's own [citation library](#citation-library) holds
references. The **References** tab then also shows **Add all … to the citation library**, which copies the
paper's references into the citation library with their citation keys. **Choose…** lets you check the
ones to copy. The app passes over works that the library has already.

**Entries follow their records.** An entry added this way names its record in a `library`, `zotero` or
`endnote` field. While the paper is open, the app compares these entries with the citation library, Zotero and
EndNote every few seconds: correct a title or add a page range there, and the entry in the
`.bib` file changes too, with the citation key the paper already uses. Edit such entries where they
came from; the **References** tab marks them **Zotero** or **EndNote**. Entries you
wrote yourself, or exported with Better BibTeX, stay as they are. So do entries from an EndNote
library the dialog no longer searches; delete the citation of one you added by mistake, and the
bibliography leaves out its entry.

With co-authors, each computer keeps the entries from its own Zotero or EndNote up to date.
Group libraries in Zotero suit a shared reference list best: everyone's Zotero has the same
records.

### Open the paper

In the app, the paper is already open after **New paper**; later, use **Recent papers** or
**Open paper…**.

## 4. A tour of the screen<a id="the-screen"></a>

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Modular Papers · my-paper   [ Document ▾ ] [+] [⚙]   [Submit ▾]  [Export ▾]│
├───────────────┬─────────────────────────────┬───────────────────────────────┤
│ LIBRARY       │ OUTLINE                     │ PREVIEW                       │
│ Modules│Refs  │ [Title page]                │  the typeset paper,           │
│ [search]      │ ▸ Introduction              │  updated after every change   │
│ All│Results…  │     [Introduction card]     │                               │
│ module cards  │ ▸ Results                   │                               │
│               │     [Result A · Fig. 1]     │                               │
│               │     [Result B · Fig. 2]     │                               │
│               │ ▸ Methods                   │                               │
│               │     [Collects "methods"]    │                               │
│               │ Supplementary information   │                               │
├───────────────┴─────────────────────────────┴───────────────────────────────┤
│ PROBLEMS  ✓ None. Every figure, table, citation and number was found.       │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Area | What it is for |
|---|---|
| **Document ▾** (top) | Switch between documents (e.g. article vs thesis chapter) |
| **+** next to it | Create a new document |
| **⚙** | Document settings: citation style, figure labels, figure placement, graph style |
| **Submit ▾** | The steps of sending the paper to a journal: the checklist, integrity checks, cover letter and **Mark as submitted…**, then the Word file with your changes, the response to reviewers and the proof (see [Submit to a journal and revise](#submit-to-a-journal-and-revise)) |
| **Export ▾** | Download PDF, Word, a web page, or the assembled Markdown; make figure files, a preprint, slides or a poster; deposit data; and import a co-author's Word review |
| Magnifier, next to **Submit ▾** | **Find in the whole paper** (⇧⌘F, or Ctrl+Shift+F on Windows): search and replace in every module (see [Write the text](#write-the-text)) |
| **Go to…** | Open a module, a figure, a table or a tool by a part of its name (⌘K, or Ctrl+K on Windows). The arrow keys choose, and Enter opens |
| **A✓**, next to the magnifier | **Check spelling**: every word of the paper against English and scientific dictionaries (see [Check the spelling](#check-the-spelling)) |
| **Panels**, next to the magnifier | Show or hide the modules, the outline and the preview (below) |
| **?** | This user guide, [Coming from Word](#coming-from-word), the keyboard shortcuts, **Show the tour again** and **Report a problem…** |
| **Modules** (left) | All your modules. The *References* tab lists your bibliography |
| **Outline** (middle) | The structure of the current document, with its word counts. Drag cards here. The **Title page** card at the top holds the title, authors, date and abstract |
| **Preview** (right) | What the paper looks like right now |
| **Problems** (bottom) | Anything that needs attention. Click the bar to expand it |

**Size the panels.** Drag the edge between two panels to change their widths. **Panels** in the
top bar hides a panel and shows it again. **Original layout** in the same menu brings back all
three at their first widths. The edge between the open module and the preview moves in the same
way. The app remembers your layout. The arrow keys also move an edge once Tab has reached it.

On a narrow window or a tablet the three panels become tabs (Modules / Outline / Preview)
at the top.

**Messages.** A message about something the app did shows at the bottom right for a few seconds. A
message about an error shows for 12 seconds. The Problems bar then keeps it behind an **error
message** button at its right end. Click this button to read the message again, and close the
message with its **×**.

**With the keyboard.** Press Tab once in a new window for the skip links: **Skip to the
outline**, **Skip to the modules** and **Skip to the preview**. A dialog or menu takes the focus
when it opens, Tab moves around inside it, and Esc closes it and returns you to the button that
opened it. In a menu, the arrow keys, Home and End move between the items. Each card's buttons
name their module for a screen reader, for example *Edit module “Growth under hypoxia”*. A screen
reader also says where a card stands as the arrow keys move it, for example *item 2 of 4 in
“Results”*.

## 5. Write modules<a id="write-modules"></a>

### Decide what a module is

A good rule: **one module per thing you might want to move on its own.**

| Part of the paper | Suggested modules |
|---|---|
| Introduction | One section module (or two, if you may reorder the framing) |
| Results | One result module per main finding, each with its figure(s) |
| Discussion | One section module for the general discussion. Result-specific points go in each result's *discussion part* (below) |
| Methods | Write each result's methods inside that result as a *methods part*; put shared methods (statistics, strains, data availability) in section modules |
| Supplementary notes | Result modules you place in the supplement |

### Create a module

1. In the **Modules** panel, click **+ New**.
2. Type a title and choose **Result (text + figures)** or **Section text**.
3. Leave **Add it to “…”** checked to put the module into the document you see, after the card
   you selected or at the end of the section it belongs in. Clear the check to keep the module
   in the Modules panel alone.
4. Click **Create and edit**. The message that follows says where the module went, and **Undo**
   takes it out of the document again. The Modules panel keeps it.
5. The module editor opens in place of the modules and the Outline, with the preview beside
   it, so you see the paper change as you write. Result modules get their own folder
   (`modules/results/<id>/`) so their figures and data live next to them.

The text starts near the top of the editor. The **Details** line above it holds the title, status,
tags, owner and due date: click it to open or close these fields. The links beside it, **Text**,
**Figures**, **Tables**, **Images** and **Data**, go to each part of the module.

**Focus** at the top of the editor hides the preview and gives the text the whole window;
click it again to bring the preview back. The app remembers the choice. On a narrow window the
editor takes the whole window.

To edit a module later, **double-click** its card (in Modules or in the Outline) or click
its **pencil** icon.

### Write the text

The text box works much like Word. Select some text, then click a button in the toolbar above
the box or press the shortcut Word uses:

| Button | On a Mac | On Windows and Linux | What it does |
|---|---|---|---|
| **B** | ⌘B | Ctrl+B | Bold |
| *I* | ⌘I | Ctrl+I | Italic |
| x² | ⇧⌘= | Ctrl+Shift+= | Superscript, as in 10⁶ |
| x₂ | ⌘= | Ctrl+= | Subscript, as in H₂O |
| **H** | ⌥⌘1 (⌥⌘2 and ⌥⌘3 for smaller ones) | Ctrl+Alt+1 (2 and 3) | A subheading inside the module |
| Bulleted list | ⇧⌘L | Ctrl+Shift+L | Turns the selected lines into a bulleted list |
| Numbered list | ⇧⌘7 | Ctrl+Shift+7 | Turns the selected lines into a numbered list |
| **Insert → Footnote** | ⌥⌘N | Ctrl+Alt+F | A footnote after the word at the cursor, with the cursor inside it for the note's text |
| Comment | ⌥⌘M | Ctrl+Alt+M | A comment on the selected text (below) |
| **Ω** | | | The symbol palette (below) |
| **Citation** | | | Opens **Insert citation** (below) |
| **Reference** | | | Opens **Insert reference** (below) |
| Magnifier | ⌘F, and ⌥⌘F to replace | Ctrl+F, and Ctrl+H to replace | Opens **Find and replace** (below) |
| **Insert → Methods part**, **Insert → Discussion part** | | | See [Methods and discussion parts](#methods-and-discussion-parts) |

**Insert** also holds **Reference** and **Equation**, which leave the toolbar where the module is narrow.

Press a button or its shortcut a second time to remove the formatting again. With nothing
selected, bold, italic, superscript and subscript apply to the word at the cursor, as in
Word; between words, they apply to the text you type next. Each button writes Markdown, a
light formatting syntax, into the text; the table at the end of this section shows what it
writes, and you can also type it yourself. Subscript on a formula subscripts its counts: select
`H2O2` or `CO2`, click **x₂**, and they read H₂O₂ and CO₂.

**How the text reads.** The text box shows the module much as the paper prints it: a figure
reference reads as its number in the open document (*Fig. 2b*), a citation as its number or as
*Dubois et al. 2020*, a test's result as the value it prints (*P* = 0.0031), italics and bold without their marks, a heading without its `#`, and a
methods or discussion part as a labeled box. The Markdown under each of them comes back where
the cursor or the selection touches it, so you can still edit it. **View ▾** above the text
changes how it reads: **Show marks** shows all the Markdown, as the file holds it, and **Code
font** writes in letters of one width, as in a code editor. The app remembers both.

**Symbols.** Click **Ω** for µ, °, °C, ±, ×, the minus sign, ≈, ≤, Greek letters, arrows and
other marks, in groups: Units, Mathematics, Greek, Arrows and Marks. Click one to put it in at
the cursor. As you type, `+-` (or `+/-`) becomes ±, `->` becomes →, `<=` becomes ≤, `>=` becomes
≥ and `!=` becomes ≠. `<->` becomes ↔. `<-` becomes ← once a space or a letter follows, so
“<-5” stays as it is. To type these as written, uncheck **Replace as you type** at the bottom of
the palette; the app remembers it.

**Footnotes.** Choose **Insert → Footnote** after a word: the note's text goes between the brackets of
`^[…]`, and the note prints at the foot of the page in Word and at the end of the paper in the
preview, the PDF and the web page. Footnotes are numbered 1, 2, 3, except in a paper whose
citation style numbers its citations, as Nature and Vancouver do: there the notes are marked
\*, †, ‡, §, ‖ and #, so the notes stand apart from the citation numbers.

**Tab** indents a list item, nesting it under the item above, and Shift+Tab moves it back.
In a paragraph, Tab leaves the text as it is, because an indented paragraph prints as code.
Press Tab again to go on to the next field, or Shift+Tab to go back to the one before.

While the cursor is in the text box, ⇧⌘= (Ctrl+Shift+= on Windows) makes a superscript;
in the preview it enlarges the paper (see [Preview](#preview)), and elsewhere it enlarges the whole
window, like **View → Zoom In**.

**Enter** starts a new paragraph, as in Word: the text shows a blank line between paragraphs.
**Shift+Enter** starts a new line within the same paragraph, and the lines print as one
paragraph. In a bulleted list, **Enter** starts the next item. Inside a footnote's `^[…]` or a
citation's brackets, **Enter** starts a new line, and the note or citation stays whole.

**Pasting from Word** or a web page keeps italics, bold, superscript, subscript, paragraphs and
bulleted lists: "10⁶ cells ml⁻¹" arrives as `10^6^ cells ml^-1^`, and an italic species name as
`*Escherichia coli*`. **Cells pasted from Excel**, Numbers or Google Sheets arrive as a table,
with the first row as its header; for a numbered table with a caption, paste them under
**Tables** instead (see [Add tables](#add-tables)).

**Insert citation.** Click **Citation**, then search the document's bibliography by author,
title, year or key. Check one or several references and click **Insert citation** (or press
**Enter**). They go in at the cursor as one citation, `[@smith2020; @lee2021]`. With the cursor
inside a citation or right next to one, the new references join it:
`[@smith2020]` becomes `[@smith2020; @lee2021]`.

**Insert reference.** Click **Reference** to pick figures, tables, numbered equations and
results: the tests, comparisons and groups of the paper's data. Each figure, table and equation
shows its current number in this document and its module; each result shows the value it prints,
such as *P* = 0.0031 or 32.8 ± 1.5. The tabs at the top, **All**, **Figures**, **Tables**,
**Equations** and **Results**, narrow the list to one kind, and the search box finds a word of an
id, a caption or a test's name. One figure goes in as `@fig:growth`, several as
`[@fig:growth; @fig:rates]`; a result goes in as `@stat:growth-t`, and prints as its value.

**Type @** for the same lists as you write: a list pops up with every figure, table and
citation key, showing each figure's *current* number in this document. Keep typing to filter;
press **Enter** to insert. A citation goes in with its brackets, `[@smith2020]`, or as
`@smith2020` inside brackets you have opened. For an author–date sentence such as "Smith et al.
(2020) showed…", delete the brackets: `@smith2020 showed…`. The same list opens in a figure's
or a table's caption and in a panel's legend line; there **Enter** or **Tab** picks a
suggestion, and **Esc** closes the list.

**Find and replace.** Click the magnifier (⌘F, or Ctrl+F on Windows). A panel opens above the text:
type a word and every match is highlighted; **Enter** goes to the next one. Fill in **Replace
with**, then click **Replace** or **Replace all**. **Match case**, **Whole words** and **Regular
expression** narrow the search. **Esc** closes the panel.

**Find in the whole paper.** Click the magnifier next to **Submit ▾** (⇧⌘F, or Ctrl+Shift+F on
Windows), also while you write. It searches the titles, text and figure and table captions of every
module, and lists the matches by module in the order the paper prints them. A citation key or a
reference such as `@fig:growth` counts only when you search for it with its `@`, and a part's name
stays as it is. A search for a word also leaves file names, links' addresses, code and math as they
are. A search for one of them, such as `growth.png`, `https://example.org` or `\mu`, finds it
there. Click a match to open its module there. Fill in **Replace with** and click **Replace all…**:
the app says how many matches in how many modules it will change, and **Undo** in the message
afterward brings the text back.

**Comments.** Select some text and click the speech bubble (⌥⌘M, or Ctrl+Alt+M on Windows),
write the comment and click **Add comment**. The text shows a small mark with your initials
where the comment is, and the list under the text shows each comment with the words it is on;
click those words to select them in the text. **Reply** answers a comment, and **Resolve** takes
the comment and its replies out of the text, leaving the text. A Word export carries the
comments to Word's margin, each reply as a comment of its own beside the comment it answers;
the preview, the PDF and the word counts leave them out.

**Comments on a figure.** Under each figure's caption, in the module editor, click **Comment**,
write the comment and click **Add comment**: the comment is on the figure. To comment on words
of the caption, select them in the caption first, then click **Comment**. The list under the
caption shows each comment with *On the figure* or the words it is on; click those words to
select them in the caption. **Reply** answers a comment, and **Resolve** takes it and its
replies off the figure. The caption's text stays as you wrote it. A Word export carries these
comments to Word's margin beside the legend: a comment on the figure sits on its label, such as
"Figure 2.", and a comment on words of the caption sits on those words. The preview, the PDF and
the word counts leave them out. A co-author on Modular Papers 1.4.2 or earlier keeps the
comments in the paper without seeing them.

**Split or merge.** To split a module that has grown into two findings, put the cursor at the
start of the second one, click **Split or merge…** above the text, type a title for the new
module and click **Split**. The text from that line on becomes a new module right after this
one, in every document, and the figures and tables that only that text cites go with it. Data
goes with the graphs that draw it, and a graph stays here when a graph that stays draws the same
data; results in the text of either module still print. To join two modules, open the first one and click **Merge "…" into this**: the next module's
text, figures and tables move to the end of this one, and its module file is deleted. The tags of
both modules join, and the next module's owner, due date and other settings go where this one has
none. This module keeps its own value of a setting that both have, and the message afterward
shows the other value. The next module leaves every document, so where a document uses it without this one, the merge stops and names
that document: add this module to it, or take the next module out of it, then merge again. The
message afterward offers **Undo**.

**Word count.** Below the text box you see the number of words in the module and in the current
selection. The Outline shows the document's counts under its header, split as journals count
words: the main text, the abstract, the Methods, the figure and table legends
and the supplement each on their own, with the reference list left out. Each section card shows
the words in that section. Words are counted as Word counts them, with two choices of our own:
each citation key and each figure or table reference counts as one word (`[@a; @b]` is two
words), and so does each formula.

**Saving.** As in Word with OneDrive, the editor saves as you type: a few seconds after you
stop typing, at least every 30 seconds while you keep on typing, and at once when you close the
editor or switch to another window. The footer says **Saving…** and then **Saved**, and the
preview shows the new text a moment later. If a save fails (the paper's folder is out of reach,
or the disk is full), the footer gives the reason and a **Try again** button, and your text
stays in the editor until a save succeeds. **⌘S** (**Ctrl+S** on Windows and Linux) and the
**Save** button save at once. **Esc** and **Done** save and close the editor.

The Title page, **⚙** Document settings and the window for graphs save in the same way. Their
**Done** button closes the window. **Discard changes** in Document settings, in the graph window
and in **Arrange panels** puts everything back to how it was when the window opened.

To save only when you choose, turn off **Save as I type** in the editor's footer. The app
remembers the switch. It applies to every module, the Title page, Document settings and the
graph window. With it off, **⌘S** or **Save** saves, and closing the editor asks first if there
are unsaved changes. So do **Close Paper**,
**View → Reload** and quitting the app: **Save**, **Don't Save** or **Cancel**. If that save
fails, the app gives the reason: **Go Back** keeps the edits in the editor, and **Close Without
Saving** closes the paper. Your computer then keeps a copy of the edits for the next time you
open the paper (see [Get work back](#get-work-back)). A save that runs long, as on a network
drive, ends before the paper closes: after 5 seconds the app says that it is still saving, and
**Wait** goes on once the edits are saved. A change to several files, such as **Accept all** in a
review, ends before the paper closes too.

Your last edits are saved before the paper's files are read: at each download from **Export ▾** or
**Submit ▾**, at **Mark as submitted**, at a deposit's upload or publication and at **Check
proof**. The app does so with **Save as I type** off too. It names the edits that stay unsaved
after a failed save. You then choose whether to go on with the last saved version.

The app tries a failed save again by itself while **Save as I type** is on: after 5 seconds, then
every 10 to 30 seconds. Your edits stay in the editor meanwhile, and the footer shows the reason.

**Earlier versions.** Click **Earlier versions…** above the text box to see the versions of the
module that this computer keeps: each save made here and each version that arrived from a
co-author or another app. The newest 50 stay, then one for each hour of the last week and one
for each day of the last year. Saves within five minutes of each other count as one version,
and a save that removes most of the text starts a version of its own. Click a version to compare
it with the text in the editor: underlined text comes back when you restore it, and struck-out
text goes. **Restore this version** puts it in the editor, where it saves like your typing, and
the saved text it replaces stays in the list. Each computer keeps its own versions, outside the
paper's folder. The clock button at the top of the window lists the versions of every other file
(see [Get work back](#get-work-back)).

The Markdown behind the buttons, for reference:

| To get | Type |
|---|---|
| *italic*, **bold** | `*italic*`, `**bold**` |
| A subheading inside the module | `# Subheading` (it is placed one level below the module title automatically) |
| A bulleted list | lines starting with `- ` |
| A numbered list | lines starting with `1. `, `2. ` |
| A footnote | `^[The note's text.]` right after the word |
| Superscript / subscript | `10^6^`, `H~2~O` (or type ⁶ and ₂ directly) |
| Math | `$\Delta G = -RT \ln K$` |
| A figure reference | `@fig:growth` → "Fig. 2" |
| A figure panel | `@fig:growth/b` → "Fig. 2b" |
| Several figures or panels | `[@fig:growth; @fig:rates]` → "Figs. 2 and 3"; `[@fig:growth/a; @fig:growth/b]` → "Fig. 2a,b" |
| A table reference | `@tbl:rates` → "Table 1" |
| A citation | `[@smith2020]`; several: `[@smith2020; @lee2021]`; with a page: `[@smith2020, p. 33]` |
| "Smith et al. (2020) showed…" (author–date styles) | `@smith2020 showed…` |

### Numbered equations

Click **Equation** in the text toolbar. Type the equation in TeX, as LaTeX and Word's LaTeX
equations take it, such as `\mu = \mu_{max} \frac{S}{K_s + S}`, and give it a label, such as
`monod`. Click **Insert equation**: the equation goes in at the cursor as a paragraph of its
own, and the text shows its number, "(1)", after it. Text you select before you click becomes
the equation, so an equation typed between `$$` and `$$` becomes a numbered one.

To change an equation, put the cursor in it and click **Equation**. A new label takes this
module's references with it; **Problems** lists references in other modules that still use the
old label.

The button writes the equation as you can also type it: between `$$` and `$$`, with its label in
braces after the closing `$$`, on the same line or the line below:

```
Growth follows the Monod model,

$$ \mu = \mu_{max} \frac{S}{K_s + S} $$ {#eq:monod}

where $S$ is the substrate concentration.
```

The label starts with `eq:`. To refer to the equation, click **Reference** and pick it, or type
`@eq:monod`: it prints "Eq. 1", and `[@eq:monod; @eq:yield]` prints "Eqs. 1 and 2". Equations take numbers in
the order the paper prints them, and equations in the supplement take their own series: S1, S2.
An equation without a label prints without a number. Typing **@** offers each labeled equation
with its current number.

In the preview, the PDF and the web page, the number stands at the right margin. In Word, each
numbered equation is a borderless table with the equation in the middle and its number at the
right, as Word users lay them out. For "Equation (1)" or "Eq. (1)", pick a style under
**Equation references** in **⚙**. **Problems** lists each reference to an unknown equation
label, and each label that two equations share.

### Add figures

1. In the editor, under **Figures**, click **+ Add figure**.
2. Click the empty thumbnail and choose the figure file: PNG, JPG, SVG, PDF, Illustrator
   (.ai) or TIFF. It is copied into the module's folder. You can also drag figure files from
   the Finder or Explorer onto the **Figures** list: each file becomes a new figure.
3. Check the **id**: it must start with `fig:` and is what you will type in the text, e.g.
   `fig:growth`. Pick something meaningful; it never appears in the paper. You can change the
   id later: type the new one and press **Enter**. Every `@fig:…` that cites the figure changes
   with it, in all modules and abstracts of the paper, and **Undo** in the message brings the
   old id back. The id of a table works the same way.
4. Write the **caption** *without* a number. "Fig. 1 |" is added for you. Start it with a
   title for the whole figure, then describe the panels: `Growth under hypoxia. **a**, Growth
   curves. **b**, Doubling times.` Bold works: write `**Growth under hypoxia.**` for a journal
   such as *Science* that sets the title in bold. With a journal chosen in ⚙ whose guide asks
   for a title, **Problems** names a legend that starts with a panel or has no title. The box
   grows as you write, up to about half the window, and then scrolls.
5. Write the **alt text**: what the figure shows, in a sentence or two, for readers who use a
   screen reader, such as *Growth curves; cells at 1% oxygen leave lag phase two hours
   sooner.* PDF, Word and HTML exports carry it with the picture, where screen readers read it
   in place of the picture; a figure without alt text gives its caption instead.
6. Optional: a **printed width**, and the **Supplementary** box for figures that belong to
   this result but should appear in the supplement (as "Supplementary Fig. S1"). The width
   list offers **Page width**, the one-column, 1.5-column and two-column widths of the main
   journals in millimeters, and **Other width…** for your own, such as `80mm` or `80%`. With a
   width in millimeters, **Problems** says when a PNG or JPEG picture has too few pixels for
   300 dpi at that width, and how many it needs.
7. The figure is saved once it has a valid id and an image file, or once it is planned (see
   [Plan a figure still to be made](#plan-a-figure-still-to-be-made)): with **Save as I type**
   on, a few seconds after your last change; otherwise when you click **Save**. Until then, a
   line in red under it says what it still needs, and the rest of the module saves as usual.

The badge next to the id shows the figure's number in the current document. Figures are
numbered in the order the text first cites them. A figure the text has yet to cite takes its
number where its module stands in the outline, after the figures cited before that place, and
its badge reads **not cited yet**: a new paper's figures so count 1, 2, 3 down the outline.
Cite the figure, and it takes its number from its first citation.

The **×** beside the id removes the figure from the module. The message that follows offers
**Undo** for ten seconds, which puts the figure back in its place with its caption and
comments. The figure's file stays in the module's folder. Later, **Earlier versions…** above
the text brings back a version of the module with the figure in it. The **×** of a table, a
dataset or a measurement offers **Undo** in the same way.

> Tip: if your figures come out of a script (R, Python, MATLAB), save them straight into the
> module's folder under the same file name each time. The preview and exports always use
> the latest file.

### Plan a figure still to be made

Refer to a figure before it exists, such as a supplementary figure whose experiment is still
running:

1. Under **Figures**, click **Plan a figure**. A row with a dashed **Planned** box appears.
2. Give it an **id**, such as `fig:knockout`, and a caption. Check **Supplementary** if it
   belongs in the supplement.
3. Refer to it in the text as to any other figure: type `@fig:knockout`, or pick it under
   **Reference**. It takes its number, such as "Supplementary Fig. S2", and the numbers stay in
   order as figures are added.

Until the figure is made, the preview, Word and PDF show a dashed box reading "Planned figure"
with its id, above its numbered legend. **Problems** lists each planned figure. The **Tasks** tab
lists them under **Planned figures**; click one to open its module. **Figures for Submission**
leaves planned figures out and says which.

When the figure is ready, click its **Planned** box and choose the file, or drop the file on
the box. **Arrange panels…** and **Graph from data…** in its row make it from panels or from
data instead. The figure is then no longer planned, and its number stays.

### Figures from BioRender and other web services<a id="figures-from-web-services"></a>

A schematic drawn in BioRender, a graphical abstract from Canva or a diagram from Figma, Google
Drawings, Google Slides or draw.io comes into the paper as the file you export there. The figure
keeps the link to its drawing, so one click takes you back to change it.

1. Under **Figures**, click **Make in…** and choose the service. It opens in your browser, with
   your own account there, and the module gains a planned figure whose **Source** is the
   service's address.
2. Draw the figure, and export it: a PDF where the service offers one, or a PNG at 300 dpi or
   more.
3. Drop the exported file on the figure's **Planned** box. The file is copied into the module's
   folder, as for every figure.
4. Copy the drawing's own address from the browser and paste it under **Source**. **Open in
   BioRender** in the figure's row then opens that drawing.

To change the figure later, click **Open in BioRender**, edit, export under the same file name
and drop the file on the figure's thumbnail. A figure made earlier takes a link the same way:
paste the address under **Source**. A link to another website works too, and its button names
the site.

The paper holds the exported file, so it reads the same offline, for co-authors without an
account, and in the exports. BioRender asks for its credit line in the legend of each published
figure, such as "Created in BioRender", with the citation that BioRender gives the figure:
**Problems** notes a figure with a BioRender link whose legend lacks the credit.

### Figures from Illustrator and Prism

Add the files that Illustrator and Prism save, unchanged. Without Prism, draw the graph in the
app instead (see [Graphs from data](#graphs-from-data)). Each output gets a form it can show:

| Your figure file | Preview, Word, web page and PDF | PDF made by a LaTeX engine |
|---|---|---|
| PDF (from Illustrator or Prism) | a sharp PNG drawn from the PDF | the PDF itself |
| Illustrator file (.ai) | a PNG of its first artboard | a PDF of that artboard |
| TIFF (from Prism) | a PNG with the same pixels and resolution | a PNG |
| PNG, JPG or SVG | the file itself | the file itself |

Word and the web page get PNGs at 300 dpi, which Word places at the figure's real size; the
preview gets a lighter PNG, about 2000 pixels wide. The Markdown export keeps your files.
The app makes each PNG once and keeps it in this computer's cache folder, outside the paper
folder, so your sync service leaves the copies alone. Save a new version of a figure and the
preview shows the new version.

- **Graphs and drawings: export a PDF.** A PDF keeps lines and text sharp at every size. In
  Illustrator choose *File → Save a Copy…* with the format *Adobe PDF*; in Prism choose
  *File → Export…* with the format *PDF*.
- **Illustrator files: check "Create PDF Compatible File"** in the Illustrator Options dialog
  when you save (Illustrator checks it by default). The app reads that PDF content. For an .ai
  file saved without it, the Problems panel asks you to re-save it with the box checked, or to
  export a PDF.
- **Several artboards or pages:** a figure shows page 1 of its file. For another page, add
  `page:` to the figure in the module file, e.g. `page: 2` for the second artboard
  ([file format](format.md#modules)). Saving the figure in the editor keeps that line.
- **TIFF images** keep the resolution Prism gave them, up to 300 dpi in Word and the web
  page. The app converts images of up to 64 million pixels; export larger ones at a lower
  resolution.
- **Photographs from a phone or a camera** show upright in every output. Many cameras store a
  photograph on its side with a note on how they were held. Word and LaTeX read the pixels alone,
  so their files get an upright copy.
- **EPS files** show in LaTeX PDFs only. For the preview, Word and the web page, export a
  PDF from Illustrator or Prism in place of the EPS file.

### Edit a figure in Illustrator or Prism

Name the files behind each figure, and the desktop app opens them from the editor; each new
export of the figure then shows in the editor and the preview by itself.

1. Under the figure, **Source** names the file you edit: the Illustrator file (.ai) or
   the Prism project (.pzfx or .prism) behind the figure. Click **Choose…** to copy it into the
   module's folder, or type the name of a file already there. For a figure drawn in a web
   service, paste the link to its drawing (see [Figures from BioRender and other web
   services](#figures-from-web-services)).
2. **Data files** lists the figure's data: CSV files, Excel workbooks or Prism projects. Click
   **Add…** to copy them into the module's folder. The × next to a name takes the file off the
   list and leaves the file in the folder. A figure of panels keeps the files of each panel
   with that panel (see [Raw files for each panel](#raw-files)).
3. The module file lists them as the figure's `source:` and `data:` once it saves
   ([file format](format.md#modules)).

In the desktop app, each figure has these buttons:

| Button | What it does |
|---|---|
| **Open** | Opens the figure file in the app your computer uses for its type. On a Mac, a PDF opens in Preview. |
| **Edit source** | Opens the source file: an .ai file in Illustrator, a .pzfx or .prism file in Prism. It shows once the figure has a source file. |
| **Show in Finder** (Mac) or **Show in Explorer** (Windows) | Shows the figure file in its folder. |

To change a figure:

1. Click **Edit source**, and edit the figure in Illustrator or Prism.
2. Export it again into the module's folder, under the figure file's name: in Illustrator,
   *File → Save a Copy…* with the format *Adobe PDF*; in Prism, *File → Export…*.
3. Within a moment, the thumbnail in the editor and the preview show the new version, also in
   a folder that OneDrive or Dropbox syncs.

To replace a figure's file with another one, drag the new file from the Finder or Explorer
onto the figure's thumbnail. The thumbnail is outlined while the file is over it, and a file
with the figure file's name takes that file's place. Figures take PNG, JPG, SVG, PDF,
Illustrator, EPS and TIFF files.

The Problems panel names a source or data file that the module's folder lacks, so a co-author
who received the paper knows which file to request.

> Tip: to edit a PDF figure in Illustrator on a Mac, set the figure's source file to the .ai
> file and click **Edit source**: **Open** shows the PDF in Preview, as the Mac does for PDFs.

### Arrange a figure from panels

The figure composer puts a figure of several panels together inside the app, the job
Illustrator does today: Prism graphs, micrographs and blots on one page at the journal's
width, with panel letters, labels, arrows and scale bars. Each panel stays linked to its file,
so a new export from Prism shows in the figure by itself.

1. In the module editor, under **Figures**, click **New figure from panels**. The composer
   opens with an empty page.
2. Choose the page width at the top: **Nature** 89, 120 or 183 mm, **PLOS** 132 or 190 mm,
   or a width of your own. The page grows with the panels unless you set a height.
3. Drag panel files from the Finder or Explorer onto the panel list, or click **Add panel**:
   PDF and Illustrator files from Prism and Illustrator, TIFFs from Fiji or a microscope, and
   PNG or JPEG images. Each file is copied into the module's folder.
4. Drag each panel into place, and drag a corner to resize it (hold Shift to change its
   shape). Panels snap to a 1 mm grid and to each other's edges. The arrow keys move a
   selected panel by 0.5 mm, or by 5 mm with Shift. **Align** lines up the selected panels,
   **Space** sets the gaps between them, and **Grid** sets them out in columns.
5. Write each panel's legend line in the panel list; its box grows to show a long line. The
   figure's legend is the caption followed by the panel lines in letter order: "**a**, Growth
   curves. **b**, Doubling times." for Nature, "(A) Growth curves. (B) Doubling times." for
   PLOS. **Type @** in a legend line to cite a reference or refer to a figure, a table or a
   result, as in the text: "Strain from [@smith2020]" or "quantified in @fig:rates".
   You can also write the legend under the figure in the module editor (below).
6. Click **Done**. The figure saves with the module, and the preview shows it.

**Change the legend under the figure.** The module editor shows a box for each panel's legend line
below the figure's **Legend** box, in letter order. Type there to change a line. **Arrange panels**
shows the same lines, so a change in one place stands in both. **Prints as** shows the whole legend
with its letters and figure numbers. Click any part of it to put the cursor in the box of that part.

**Panels from one Illustrator figure.** Illustrator's *Export for Screens* and *Asset Export*
trim each panel to its own artwork, so panels with cartoons or graphs of different widths
arrive as pages of different sizes. Each panel fits its frame, so in frames of one width each
prints at its own scale, and micrographs of one size in Illustrator no longer line up. PDF,
Illustrator and SVG files added together keep their sizes relative to each other. For panels
already on the page, shift-click the panel at the right size first, then the others, and choose
**Align → Same scale**: each panel then prints at the first panel's scale, with its frame around
its picture. **Align → Right edges** (or **Left edges**) then lines up what sat on one edge in
Illustrator. The panel list shows each drawing's scale, such as "Shown at 64%".

**Even gaps.** Shift-click the panels, choose **Space**, type a gap, such as 2 mm, and click
**Across** or **Down**. Across puts the gap between the pictures side by side in each row, and
Down between the pictures stacked in each column; the first panel of each row or column stays
where it is. **Equal, across** and **Equal, down** make the gaps equal and keep the outer
panels in place. Gaps are measured between the pictures, so a frame made wider than its
picture leaves the gap as it looks on the page.

**Panel letters** run in reading order: rows from top to bottom, then left to right. Move a
panel and the letters follow. The **Panel letters** setting in **⚙** picks bold a, b, c
(Nature) or A, B, C (PLOS, eLife, Cell, Science). A new panel with a dark corner, such as a
fluorescence micrograph, gets a white letter; a panel's own settings change the color, or
leave a color key without a letter.

**Moving a letter.** Drag a panel's letter on the page to move it, such as to the left of a
graph's axis. It snaps to the frame's and the picture's left and top edges. The panel's details
on the right show how far it sits from the corner, **Across** and **Down** in millimeters, and
**Put the letter back** returns it to the corner. The letter keeps its place from the frame's
top left corner as the panel moves or is resized. Co-authors on Modular Papers 1.4.2 or earlier
see the letter at the corner.

**Panels by name.** Each panel has a short name, taken from its file name, such as
`growth-curves`. **Insert reference** lists the panels with their current letters ("Fig. 2b —
growth-curves") and writes `@fig:growth/growth-curves`, which prints "Fig. 2b". When the panel
moves to the place of panel c, every reference to it reads "Fig. 2c". References written with
letters, such as `@fig:growth/b`, keep working; the composer counts them and offers **Use panel
names**, which rewrites them as names so they follow the panels too. Type a new name in the
panel's row of the list and press Enter to rename a panel.

**Letters in the order of the text.** Journals ask for panels lettered in the order the text
first mentions them. When the text mentions panel c before panel b, the Problems panel says
so, and **Match the text order** in the composer swaps the panels' places: the letters then
run in the order of the text, and each reference keeps naming its panel. Labels and arrows
keep their places on the page, so check them after the swap.

**Labels, arrows and scale bars**

- **Text** places a label. Type `**bold**`, `*italic*`, `^superscript^` and `~subscript~`, as
  in `1% O~2~`, and turn a label by 90° for an axis title.
- **Arrow** and **Line** draw from the point you press to the point you release.
- **Scale bar** adds a bar to the selected micrograph. The app reads the pixel size from
  TIFFs saved by Fiji or ImageJ and from OME-TIFFs; for other images, type the micrometers
  per pixel. Choose a length, such as 20 µm, and the bar takes its size from the image's
  printed width. On a dark image the bar and its length come in white.

**Shapes**

- **Rectangle** (M) and **Ellipse** (L) draw from the point you press to the point you
  release. Hold Shift for a square or a circle, or click for a shape 12 × 8 mm.
- **Pencil** (N) draws a line by hand, smoothed when you let go.
- **Bracket** (B) draws a significance bracket over the bars it compares, with its stars or P
  value, such as `**` or `P = 0.003`, centered over it. Hold Shift to keep it level.
- A shape's details on the right set its fill, outline, line width, dashes and opacity. Arrows
  take dashes and an opacity too.

**Several items at once.** Shift-click adds an item to the selection, and a box dragged across
the page selects what it touches. ⌘C and ⌘V (Ctrl on Windows) copy and paste, ⌘D duplicates,
and **To front**, **Forward**, **Backward** and **To back** set the order the items are drawn
in. **Moves with** ties a label, an arrow or a shape to a panel: when the panel moves or is
resized, the item keeps its place on the panel's picture. A frame made wider or taller around
a picture of the same size leaves the item where it is.

> The first shape, item that moves with a panel, or dashed or see-through arrow changes the paper
> to format 2. A notice above the figure says so before anything is saved, and **Save now** or
> **Done** saves the change. Your co-authors then need Modular Papers 1.1 or later. Version 1.0
> shows them a message with **Check for Updates…** and leaves the paper as it is.

**Resolution and scale.** The panel list shows each image's resolution at its printed size;
journals ask for 300 dpi or more for photographs. For a PDF panel it shows the scale, such as
"shown at 64%": the graph's text then prints at 64% of the size Prism gave it, so an 8 pt axis
label prints at about 5 pt. **Trim white edges** removes the margin Prism leaves around a
graph.

**Text at the journal's sizes.** Journals set the sizes of the text in a figure: *Nature* takes
5 to 7 pt, *Science* 6 to 9 pt, *PLOS ONE* 8 to 12 pt. The composer keeps a figure's text at
the sizes of the journal chosen in ⚙, or at 5 pt or more without a journal:

- For a panel from a PDF or Illustrator file, the panel list shows the size its smallest text
  prints at, such as "Smallest text 6.4 pt at this size", with a warning below the journal's
  smallest size. Hover over it to read which text that is.
- With **Hold text at 8 pt or more** checked in the toolbar (the number is the journal's), such
  a panel stops shrinking where its smallest text reaches that size, both when you drag a corner
  and when you type a width or height. A note under the panel's details says when it is held.
  Uncheck the box to make the panel smaller all the same; **Problems** then names the figure.
- New labels and graphs are written at a size in the journal's range, and the text sizes you
  type for a label, a shape, a bracket or the panel letters stay at the journal's smallest size
  or above while the box is checked. In the graph window, the sizes outside the range are
  grayed out.
- **Set text to 8 to 12 pt** appears when text on the page is outside the journal's range, such
  as after you choose another journal. It moves each such size into the range: panel letters,
  labels, the text of shapes and brackets, and the text of graph panels.

The composer reads the text of PDF and Illustrator panels. Text inside a PNG, JPEG, TIFF or SVG
panel is part of its picture, so check those panels by eye.

**What the exports get.** The figure becomes one PDF: Prism and Illustrator panels stay sharp
vector drawings, and letters and labels use Arial (or Liberation Sans, with the same letter
widths, on a computer without Arial). Word, the web page, the PDF and **Export ▾ → Figures for
submission** all take their copy from that PDF. **Exact preview** in the composer shows the
figure as the exports draw it.

**Finish in Illustrator.** For artwork beyond what the composer and
[Edit drawing](#edit-a-figures-drawing) do, click **Finish in Illustrator** in the desktop app.
The app saves the figure as `growth-composed.pdf` in the module's folder, opens it in
Illustrator, and uses that file for the figure from then on: save in Illustrator, and the
preview shows your changes. The layout stays in the module, and **Back to the layout** in the
composer uses the panels again, leaving the Illustrator file in the folder. On Windows, the app
shows the saved PDF in Explorer; open it in Illustrator with *File → Open*.

| In Illustrator | In the composer |
|---|---|
| An artboard at the journal's width | The page, with Nature and PLOS widths ready to choose |
| *File → Place* | **Add panel**, or a file dropped on the panel list |
| Linked files | Every panel: a new export from Prism shows in the figure by itself |
| The Align panel | **Align** and **Grid** |
| The Type tool | **Text**, with superscript and subscript |
| The Line Segment tool with an arrowhead | **Arrow** and **Line** |
| The Rectangle, Ellipse and Pencil tools | **Rectangle**, **Ellipse**, **Pencil** and **Bracket** |
| The Direct Selection tool on a graph from Prism | **Edit drawing…** on the panel |
| Panel letters typed one by one | Letters in reading order, updated as panels move, and printed in the text's references |
| *File → Save a Copy…* as PDF | Each export draws the figure afresh |

### Raw files for each panel<a id="raw-files"></a>

Each panel that shows data names the files behind it: the uncropped blot, the original
micrograph, the table of measured values. A reviewer, a journal and the paper's confirmers then
find the files of panel b under panel b.

1. Open **Arrange panels** and find the panel in the panel list. Its **Raw files** row reads
   *Awaited* until the panel names a file.
2. Click **Add…** and choose the files. The app copies each file into the module's folder. The
   row takes pictures, tables, text files, zip archives and instrument files such as .czi, .nd2,
   .lif, .scn and .fcs.
3. Choose **From the folder…** for a file that the folder already holds. One raw file can serve
   several panels: one membrane often stands behind two blots.
4. Check **Drawing** for a schematic, a map or another drawing. A drawing comes without raw
   files.
5. Check **Placeholder** while a picture stands in for the final one. The panel list marks the
   picture. Problems lists the placeholder as a warning until you add the final picture and
   clear the mark.

A graph drawn from data has its dataset as its raw file. A figure without panels keeps its
files under **Data files**, with **Drawing** and **Placeholder** beside the list. In a figure of
panels, **Data files** holds the files that serve the whole figure, and each panel still names
its own.

A file larger than 500 MB travels by hand. Copy it into the module's folder in the Finder or
Explorer, then choose it under **From the folder…**.

**Where an open panel shows.** The Problems bar counts the figures whose panels await raw files,
and the list carries a note for each one. The journal's checklist counts *Raw files with each panel that shows data* as still to
do. **Mark as submitted…** lists the same figures for every document. Each export stays
available throughout, so a draft reaches your co-authors at any stage.

**What the files then do.** *Figures for submission* adds each raw file to the zip under its
panel's letter, such as *Source Data Fig. 2b.tif*. **Deposit data and code…** sends the same
files to Zenodo. The integrity checks compare the raw pictures and read the raw tables (see
[Check the integrity of pictures and data](#integrity-checks)).

Co-authors on Modular Papers 1.4.3 or earlier keep the raw files and both marks as written.
Their app shows the figure as before.

### Show a microscope image in a panel<a id="microscope-images"></a>

A panel can show the file that your microscope wrote. The app opens files from Zeiss (.czi), Nikon
(.nd2) and Leica (.lif) microscopes, TIFF files, OME-TIFF files, and stacks from Fiji and ImageJ. It
also opens PNG and JPEG pictures, such as a scan from a gel imager.
Your file stays as it is. The app draws the panel from the file and your settings each time you
export the paper.

1. Add the file to a figure with **Add panel** in **Arrange panels**. The **Image** window opens
   for a Zeiss, Nikon or Leica file. For a TIFF, PNG or JPEG file, click **Image…** in the panel's
   row. The same button opens the settings again later.
2. Choose a color for each channel, and set its brightness. **Black at** is the darkest value
   shown, and **Brightest at** is the brightest. **Auto** chooses both for you, and each further
   click makes the image brighter. **Reset** shows the full range of the image.
3. Choose what to show of a stack of slices or a movie: one slice, all slices combined, or one
   frame. **View from** shows a stack from its side.
4. Turn the image if needed. Click **Crop** and draw the part to show. Hold Shift for a square.
5. Check **Show which value each color stands for** if readers need to compare brightness. The panel
   then carries a color bar with its darkest and brightest value.
6. Add a correction or a filter if the picture needs one (see
   [Correct and filter an image](#correct-images)).
7. Click **Save**.

**Look at one channel.** The buttons over the image show one channel alone. **Panel** shows them
together again. The keys 1 to 9 choose a channel, and 0 goes back. Only your view changes. The panel
keeps its own channels.

**Run through a stack.** **Play the slices** and **Play the frames** show a stack or a movie as it runs.
**Stop** goes back to the slice or frame of the panel. **Side views** adds two cuts through the stack,
one along a row and one along a column. Click the image to choose the place. Click a side view to
choose the slice.

**Several panels from one file.** The Image window can make more panels with the same settings:

- **Save with a panel for each channel** adds a gray panel for each channel beside the colored one.
- **Add as inset (enlarged detail)** adds the cropped part as a new panel, four times larger. A
  frame on the first panel marks its place.
- **Show several frames side by side** makes a panel for each frame of a movie that you type, such
  as 1, 5, 9 or 1-4. Each panel shows its time. A stack offers **Show several slices side by side**, and
  each panel shows its depth.

**Panels that readers compare.** Panels such as a mutant and its control need the same brightness
settings. Shift-click them in **Arrange panels** and click **Same brightness settings**. The app
then treats them as one group, and **Problems** tells you if one differs later. **Copy brightness
and colors from…** in the Image window takes the settings of another panel.

**A movie for the supplement.** Open **Movie** in the Image window of a time series. Choose the
frames and the speed, and click **Make the movie**. The movie looks like the panel. It shows the
time, a scale bar and the names of the channels, and you can clear the box of each one. The app
saves an .mp4 file in the module's folder. **Save a copy…** puts it elsewhere.

**The Methods paragraph.** **Image processing paragraph**, under **Images** in the module editor,
describes in your text how the images were processed. Square brackets mark what you still need to
fill in, such as the name of the microscope. **Problems** also names images with pixels too bright
for the camera, and brightness curves (gamma) that your legend leaves out.

Files from other microscopes open in Fiji, a free program. Save them there as OME-TIFF.

#### Combine separate images<a id="combine-images"></a>

Some microscopes write one file for each channel, slice or frame. **Combine images…** makes one image
from such files. The button is in **Arrange panels** and in the **Measure** window.

1. Check the images in the list. **Add from this computer…** copies further files into the module's
   folder.
2. Put them in order with the arrows.
3. Choose what they are under **These images are**.
4. Look at the small picture and at the line below it. The line counts the channels, slices and frames.
5. Click **Combine**. The app saves the new image as a TIFF file in the module's folder. Your files
   stay as they are.

| Choose this | To make this |
|---|---|
| **Channels of the same field** | One image in several colors, such as DAPI and GFP |
| **Slices of a stack** | A Z stack from single images |
| **Frames of a movie** | A movie from single images, or one movie from several |
| **Channels, slices and frames, by their file names** | A stack with several of these (a hyperstack). The app reads marks such as C1, Z03 and T010 in the names. It also reads the names that MetaXpress and Harmony write |
| **Parts side by side** or **Parts one above the other** | One wide or one tall image |

The images need the same size in pixels. Check **Lay smaller images on a black background** if their
sizes differ. A channel can be a gray image or an image in one color, such as yellow. The new image
keeps the brightness values of your files. The Methods paragraph names the files it came from.

#### Save an image as a new file<a id="save-image-file"></a>

**Save as a new file…** in the Image window saves the image after your corrections, filters, turn and
crop. The new file is a TIFF that Fiji and ImageJ open. You can save the whole image, or one file for
each channel, slice or frame. **Side by side on one sheet** lays all slices or frames next to each other
(montage). The Measure window has the same button under its image.

#### Slices, frames and scale<a id="stack-steps"></a>

These steps are in the menu **Add a correction or a filter…**, under **The stack and its size**:

| Step | When to use it |
|---|---|
| **Size of a pixel (set scale)** | The file leaves out how large a pixel is, or how far slices and frames lie apart |
| **Slices are frames or channels** | A movie opens as a stack of slices. Some programs save it this way |
| **Keep part of the stack** | You need some slices, frames or channels, or another order. Type 1-10, or 1-99/2 for every second one, or 10-1 to turn the order around |
| **Join neighboring pixels, slices or frames (bin)** | A dim image is too grainy |
| **Fewer or more pixels (scale)** | The image is larger than you need |
| **See a stack from all around (3D projection)** | You want to turn a stack in space. Each angle becomes a frame, and **Movie** saves the turn as a video |
| **Show repeating patterns (FFT)** | You look for a regular pattern or for stripes |

**TIFF files from other programs.** The app reads TIFF files that are uncompressed or compressed
with LZW, ZIP (Deflate), PackBits or JPEG. A message names the reason when it cannot read a file.
Open that file in Fiji and save it as TIFF. A scan can store white as 0. Its picture then starts
with the color **Inverted gray**, and the Image window tells you. Measurements read the stored
values, so a dark band in such a scan has high values.

#### Correct and filter an image<a id="correct-images"></a>

**Add a correction or a filter…** is in the Image window and in the Measure window. The steps run
from top to bottom, before the app shows or measures the image. Your file stays as it is, and the
Methods paragraph lists every step.

| Correction | When to use it |
|---|---|
| **Uneven light** | The image is brighter in the middle than at its edges |
| **Movement during a movie (drift)** | The sample moves while you film it |
| **Fading during a movie (bleaching)** | The fluorescence gets weaker from frame to frame |
| **Shift between channels** | The same object lies in slightly different places in two channels |
| **Light from another channel (bleed-through)** | One dye also shows in the channel of another |

| New channel | When to use it |
|---|---|
| **Ratio of two channels** | Your probe is read as the brightness of one channel divided by another |
| **Add, subtract or compare two channels** | You want the sum, the difference or the product of two channels, or the pixels that are white in both |
| **Stains and colors of a photograph** | A tissue section is stained with hematoxylin, eosin or DAB. The app separates the stains. It can also pick out one color |

| Filter | What it does |
|---|---|
| **Subtract background** | Removes a smooth glow behind your objects |
| **Smooth (Gaussian blur)** | Hides grain by blurring the image slightly |
| **Remove specks (median)** | Removes single bright or dark specks and keeps edges sharp |
| **Remove noise, keep edges (denoise)** | Averages parts of the image that look alike |
| **Remove odd pixels (outliers)** | Replaces pixels that differ strongly from their neighbors, such as dust |
| **Keep small things (top-hat)** | Keeps things smaller than a size you type |
| **Keep one size (difference of Gaussians)** | Keeps things between two sizes, such as spots |
| **Undo the lens's blur (deconvolution)** | Puts light that the lens spread back where it came from |
| **Sharpen (unsharp mask)** | Makes edges look sharper |
| **Average nearby pixels (mean)** | Blurs the image evenly |
| **Shrink bright areas (minimum)** and **Grow bright areas (maximum)** | Make bright areas smaller or larger |
| **Show edges** | Shows only where the brightness changes quickly |
| **Show uneven areas (variance)** | Shows grainy or patterned areas as bright |
| **Keep a range of sizes, or remove stripes (FFT bandpass)** | Fades things larger or smaller than you type, and scan lines |
| **Smooth through the slices (3D filters)** | Reads the slices above and below too |
| **Weights of your own (convolution)** | Applies a filter that you type as rows of numbers |
| **Calculate with each pixel (math)** | Adds, multiplies or inverts, or gives the light absorbed (optical density) |
| **Even out the contrast (histogram equalization)** | Brings out detail in dark and bright parts at once. State it in the figure legend |

**Black and white images.** **Black and white (threshold)** turns every pixel white or black by a limit of
brightness. **Shrink, grow or separate white areas (binary)** then works on the white areas. It fills
holes, cuts touching areas apart, thins them to a line or draws lines midway between them.

Filters change the brightness of pixels. Measure brightness on the original image where you can.

**A ratio of two channels.** Some probes change color with calcium, pH, redox state or membrane
order. You read them as the brightness of one channel divided by that of another. The app
subtracts the background from both channels first. Pixels too dim for a reliable ratio stay black.
A measurement of this channel leaves such pixels out. A line after **Measure** names each area that
is too dim for a ratio.
Many papers report the ratio itself, and it needs no further settings.

You can also turn the ratio into a real quantity, such as a calcium concentration. This step needs
a calibration curve: samples whose true values you know, imaged with the same exposure and filters.

1. Enter the calibration as an XY table, with the known values as X and the ratio as Y. Give X a
   title with its unit, such as **Calcium (µM)**. The app uses this title as the name of the
   result. Titles such as pH or log[Ca] tell the app that the values are logarithms already.
2. Fit the table with **log(agonist) vs. response** if the ratio rises with X. Choose
   **log(inhibitor) vs. response** if it falls. Save the module.
3. In the Image or Measure window, set **Show the result as** to **A real value, such as pH**. Then
   choose your fit under **Calibration curve**. The app fills in all numbers.

You can also type the numbers yourself. **Value halfway (midpoint)** is the value at which the ratio
lies midway between its two ends, such as the probe's Kd or pKa. **Problems** tells you when your
calibration curve has changed. **Use the new curve** then updates the numbers.

**Membrane order (GP).** Dyes such as Laurdan and Prodan change color with how tightly a membrane is
packed. Generalized polarization (GP) turns this color change into a number from −1 to 1. A higher
number means a more tightly packed membrane. Set **Show the result as** to **Membrane order (GP)**,
and choose the blue channel first and the green one second. The app calculates GP = (blue − G ×
green) / (blue + G × green). **Correction for your microscope (G factor)** makes up for a microscope
that sees one color better than the other. You measure it once with a reference sample.

### Measure images<a id="measure-images"></a>

**Measure images…**, under **Images** in the module editor, opens the **Measure** window. The app
measures the values in your file, so the brightness settings of a panel make no difference. The
results become tables beside the module. You can graph them, test them and print their numbers in
your text.

Choose an image of the module under **Image**, or click **Open from this computer…** for another
TIFF, PNG, JPEG, .czi, .nd2 or .lif file. The app copies the file into the module's folder. Your original stays
as it is. Images in a folder of their own can stay there (see
[Measure a whole experiment](#measure-experiment)). This way also suits files larger than 500 MB.

| Choose this under **What to measure** | To get this |
|---|---|
| **Areas I draw** | The brightness, size and shape of each area |
| **Objects the app finds** | The size, shape and brightness of everything that stands out from the background |
| **Cells** | The size, shape, brightness and bright spots of each bacterium, yeast cell or nucleus |
| **Count by clicking** | The number of things you click, in groups that you name |
| **Brightness along a line** | The brightness from one end of a line to the other (line profile) |
| **Brightness from the center outward** | The average brightness at each distance from a center (radial profile) |
| **Brightness over time** | The brightness of each area in each frame of a movie |
| **Channel overlap (colocalization)** | How far two signals lie in the same places |
| **Covered area** | How much of the image cells cover, how fast they grow and how fast a gap closes |
| **Small bright spots** | The place, brightness and path of each spot |
| **Filaments** | The length from tip to tip, the width and the branches of each thread-like object |
| **Fiber direction** | Which way fibers run, and how well they line up |
| **3D objects** | The volume, surface and brightness of each object in a stack of slices |
| **Gel or blot** | The strength of each band, compared with a loading control and a control lane |
| **Clear zones on a plate (inhibition)** | The diameter of the clear zone around each antibiotic disc, in mm |
| **Image quality** | Focus, grain, even light and pixels too bright for the camera |

The window shows the results as a table under the image. Some column titles are technical, such as
*solidity*. Point at an underlined title to read what it means.

**How far to trust the numbers.** The brightness limits, and the measurements of areas, objects,
gels and overlap, are tested against ImageJ. We also tried the other measurements on published
images with known answers. They agreed well on most sets, and the sections below name the weak
points. Check each measurement on an image of yours whose answer you know.

#### Set a brightness limit (threshold)<a id="threshold"></a>

The app finds things by their brightness. A limit, also called a threshold, separates the bright
pixels from the dark ones. Choose how to set it under **Brightness limit (threshold)**:

- **An automatic method**, such as **Otsu (a good first choice)**, works out the limit from the
  brightness of all pixels. A line below the menu says which images each method suits.
- **By hand** lets you set one limit that applies to every image.

The histogram shows how many pixels have each brightness. A solid line marks the limit in use, and
a dashed line marks the limit that the method found. Move the slider to raise or lower the limit.
The app keeps the difference, so every image of a set is adjusted by the same amount.

**Show the selected pixels in red** marks what the limit selects. Raise the limit if the red covers
background. Lower it if parts of your objects stay clear.

#### Draw areas<a id="regions"></a>

- **Outline** draws freehand while you drag, or corner by corner as you click.
- **Wand** outlines the pixels around your click that are about as bright. **Brightness may differ
  by** sets how much they may differ.
- **Bent line** draws a line with corners. A double click ends it. **Angle** measures the angle between
  three points that you click. Check **Angle** under **Columns of the table** to see it.
- **Change “region-1”** under the list changes the area you selected. You can type its place and size,
  make it larger or smaller, or keep a band around it. You can also turn it, fit an oval to it, or
  take everything outside it. **Combine the two** joins two areas, or cuts one with the other.
- **Measure each area in** gives a row for every slice of a stack or every frame of a movie.
- **Type the size of a pixel…** turns pixels into micrometers when the file leaves out its scale.
- **Grid**, a button over the image, lays an even grid over it. It helps you choose places evenly.
- The histogram of the selected area shows under the list.
- **Open ImageJ regions…** adds areas from a file that ImageJ's ROI Manager saved. **Save for
  ImageJ** writes such a file. Both also work for the outlines of cells.

#### Spots, movies and plates<a id="more-measurements"></a>

- **Small bright spots** finds each spot and its place, finer than a pixel. Move the slider to
  decide how clearly a spot must stand out. **Look for a partner of each spot in** another channel
  lists how many spots have a partner. The table also lists how many would have one by chance
  alone.
- **Follow the spots**, for a movie, gives the speed of each spot and its diffusion coefficient,
  which says how fast it wanders at random. The app also draws the paths.
- **Brightness over time** can compare each frame with a starting brightness, as calcium
  measurements often do (F/F0 or ΔF/F0). **Measure how fast light returns after a laser flash
  (FRAP)** gives two numbers for each flashed spot. The mobile fraction is the share of molecules
  that move back in. The half-time is how long half of that return takes. Draw an area away from
  the flash as well, so the app can correct for fading.
- Files from Zeiss, Nikon and Leica microscopes state the time of each frame. The app uses these times,
  so a movie that starts fast and continues slowly gives correct half-times, speeds and rates. A
  line after **Measure** says when the frames of a movie follow at uneven times.
- **Covered area** suits biofilms, spreading colonies and scratch wounds. Choose **They look rougher
  (phase contrast)** when cells and background are equally bright. **Read all frames**, for a movie,
  adds the growth rate and how fast a gap closes. Some closing gaps are photographed as separate
  images. Set the limit by hand on the image with the widest gap, and use it for all of them. For a
  colony of a few dozen cells, **Cells** gives better numbers.
- **Also say how rough the area is (fractal dimension)**, for the covered area, gives a number from 1 for
  a line to 2 for a full area.
- **Gel or blot** compares each band with the same band of the control lane. Mark a loading control to
  correct for uneven loading first. Name the bands when a lane lacks one of them, so that each band
  is compared with its own kind. A line after **Measure** says which lanes lack a named band.
- **Clear zones on a plate** needs an oval along the edge of each paper disc. The app uses the
  disc's known size, 6 mm unless you change it, to turn pixels into millimeters.
- **3D objects** measures through all slices of a stack. Light from above and below makes every
  object look larger than it is, so compare volumes only between images taken in the same way.
- **Image quality** names the images of a set that are probably out of focus. The column
  **resolution** estimates the finest detail in each image. Use it to compare images of the same
  kind. Smoothed or compressed images give a misleading value.
- **Ratio of two channels**, for areas and cells, divides the brightness of one channel by that of
  another after subtracting the background.

#### Use the same settings again<a id="same-settings"></a>

**Reuse settings**, at the foot of the Measure window, has three buttons. **Use the settings of…**
copies the settings of another measurement in the module. **Save settings to a file** keeps them
for another paper or a colleague, and **Open a settings file…** reads such a file. Only the settings
are copied. The measurement keeps its own image, areas and tables.

**The Methods paragraph.** **Image processing paragraph**, under **Images** in the module editor,
also describes how you measured the images. It uses the technical terms that reviewers expect.

#### Measure a whole experiment<a id="measure-experiment"></a>

1. Arrange your images in folders as replicate / condition / image, such as `day1/WT/01.czi`. File
   names that hold the condition also work.
2. Choose **New image set from a folder…** under **Image**, type the folder's path, and click **Find
   the images**. The list shows the condition and the replicate that the app read for each image.
3. Choose what to measure. The window shows the result on one image while you change the settings.
4. Click **Make a table for a graph**, and choose the column to summarize. This table holds one
   value for each replicate. A statistical test then compares replicates, as reviewers expect.
5. Click **Measure**. The app measures every image and writes the tables. **Graph…** starts a graph
   from a table.

The images stay in their folder, on your computer or the lab's server. The paper keeps a list of
them, with the tables and the areas you drew. A co-author without the images sees the same tables.
**Problems** tells you when images or settings changed after you measured. It also names a table
that an earlier version of the app wrote from less accurate readings or arithmetic. Click
**Measure** to write such a table again.

**Measure blind.** Check **Hide names and conditions (measure blind)** above the images. The images
then appear in random order with numbers in place of names. You draw and correct without knowing
which sample you see.

#### Join overlapping images (stitching)<a id="stitch-fields"></a>

**Join overlapping images…** turns a grid of images into one large image. Use it when you moved the
microscope from place to place and let the images overlap at their edges.

1. Type how many images lie across and down, and roughly how much they overlap.
2. Click **Preview**. The app finds the order of the images and matches their edges. The line below
   the picture says how many edges match.
3. Choose another **First image** or another **Order in which they were taken** if the picture looks
   wrong.
4. Click **Join**. The app saves the large image as a TIFF file in the module's folder.

All images of a grid need the same size and the same scale (µm per pixel). Each one is a single
image or a Z stack. Save the frame you want from a movie before you join.

Images blend where they overlap. Correct **Uneven light** before you measure across the seams.

#### Cells, yeast and nuclei<a id="cells"></a>

Choose **Cells**, then the **Kind of cell**. The app outlines each cell and lists its length, width,
area, shape and brightness.

**Find the cells**

- **Found by → Their brightness (threshold)** suits cells that stand out from the background. Check
  **Cells are darker than the background** for phase contrast.
- **Draw each outline → At the cell's own edge** keeps cell sizes the same when you move the
  brightness limit. **At the brightness limit** makes the outlines follow the slider, as MicrobeJ
  does.
- **What counts as a cell** leaves out dirt and clumps by their size and shape. The image shows them
  in a second color.
- **Sharpest bend (angularity)**, for rods, separates two cells that touch at an angle from one bent
  cell. An upper limit near 0.4 suits straight cells. Strongly curved cells need a higher limit.
  MicrobeJ uses the same measure, so its limit is a good start.
- A closed ring of touching rods is left out, because it encloses background. Draw its cells with
  **Add a cell**.

**Correct the outlines.** The tools above the image add, reshape, cut and join cells, and leave
cells out. **Reshape** pulls an outline to the cell's true edge while you drag. The app lists each
correction and keeps it with the image.

**Measure inside each cell**

- **Small bright spots (foci)** counts the spots in each cell and lists where each one lies. The app
  compares a spot with the grain inside its own cell, so an evenly lit cell counts none. Set **How
  much brighter a spot must be** to keep only brighter spots.
- **Walls that divide a cell (septa)** and **Measure where a cell narrows before it divides** find
  cells in division.
- **Compare the cell's edge with its inside** shows whether a protein sits at the membrane. A cell is
  thinner at its edge, so an evenly spread protein gives a value below 1. Compare your protein with
  an evenly spread one, such as free GFP.
- **Picture of the average cell** shows where the light usually lies. The app combines all cells of
  a condition into one cell of average size. **Give each cell the same weight** leaves out the cells
  without clear light in a channel. A line after **Measure** says how many cells the picture shows.
  The two ends look alike unless you turn each cell by its brighter end or by its stalk.
- **Draw all cells side by side, sorted by length (demograph)** and **Draw each cell straightened**
  make pictures for a figure.
- **Find stalks** measures the thin tail of cells such as *Caulobacter*. The length of the cell then
  leaves the stalk out. **How clearly a stalk must show** decides which faint tails count.
- **Count side branches of a cell** lists the number of branches and their length.

**Follow cells through a movie**

- **Follow the cells** links each cell to the same cell in the next frame and notes when it divides.
  You get a table of mothers and daughters, and a drawing of the family trees.
- **Find when something first happens** gives the time at which a cell first meets your rule, such
  as its first dividing wall.

**Sort cells into groups** counts short and long cells apart, for example.

Look at the outlines in a few images before you measure the whole set. Touching cells and grainy
images need corrections more often.

#### Teach the app by example<a id="teach-by-example"></a>

**Found by → Examples that I paint** suits images in which one brightness limit fails, such as cells
on an uneven background. You paint a few examples, and the app learns from them. This choice works
for cells, objects and covered area.

1. Click **Paint a cell**, and drag a short stroke inside a few cells. Choose dim cells and bright
   ones.
2. Click **Paint background**, and drag right beside the cells. The outline runs midway between your
   two kinds of strokes. Background painted far from the cells makes the outlines too wide.
3. Look at the outlines, and add a stroke wherever one is wrong. The outlines change after each
   stroke.
4. Move **How sure the app must be**. A higher number makes all outlines tighter and leaves out dim
   cells. A lower number includes more.

The strokes on all images of a set count together, so paint in an image of each condition. The app
learns on your own computer, from your strokes alone. A co-author who opens the paper gets the same
cells.

#### Find cells packed closely together<a id="packed-cells"></a>

**Found by → Lines between packed cells** suits crowded cells, such as a small colony on agar. A
brightness limit joins such cells into one large shape. This choice looks for the thin lines
between neighbors.

1. Choose **Lines between packed cells** under **Found by**.
2. Type **About how wide one cell is**. A value up to a quarter too large or too small still works.
3. Check **Cells are darker than the background** for phase contrast.
4. Correct the outlines that are wrong.

Expect to correct some. We tried this choice on published movies of four species of bacteria whose
cells were outlined by hand. About two thirds of the outlines matched a cell. They covered a little
more than half of all cells. An ordinary brightness limit separated almost none. In very tight rows,
a cell in the middle can come out about 7% too short.

#### Use a trained model<a id="trained-model"></a>

**Found by → A trained model** helps where cells touch. A trained model has learned from many
images in which people outlined the cells by hand. Two free programs train such models: Cellpose
and Omnipose. The app comes without a model, and you add the model's file to your paper.

1. Get a model that suits your images. A lab that works with similar cells may share one, and
   archives such as [Zenodo](https://zenodo.org) hold others. The model's license says how you may
   use it.
2. Convert the model to an .onnx file, which is the form that the app reads. A person who works
   with Python can do so with the steps below.
3. Put the .onnx file into the module's folder, and choose it under **Model file (ends in .onnx)**.
4. Choose Cellpose or Omnipose under **Program that trained the model**.
5. Type how wide your cells are in pixels, and how wide the cells of the model's training were.
   The app resizes your image so that the two agree. A Cellpose model expects cells of 30 pixels
   unless its authors say otherwise.

A model finds only cells that look like those it learned from. A model trained on bright cells
finds nothing in an image of dark cells. Compare its outlines with your image before you measure.
A model takes seconds to a minute for each image.

These lines convert a model of Cellpose 3 named `my_model`, after `pip install "cellpose<4" onnx`.
An Omnipose model holds a network of the same form, so a person who works with Omnipose can
adapt them:

```python
import torch
from cellpose import models, resnet_torch

def style(self, x):
    mean = x.mean((2, 3))
    return mean / (mean**2).sum(1, keepdim=True) ** 0.5

resnet_torch.make_style.forward = style
net = models.CellposeModel(gpu=False, pretrained_model="my_model").net.eval()
net.mkldnn = False
size = {2: "height", 3: "width"}
torch.onnx.export(net, torch.zeros(1, 2, 224, 224), "my_model.onnx",
                  input_names=["image"], output_names=["flows", "style"],
                  dynamic_axes={"image": size, "flows": size})
```

#### From a graph's point to its cell<a id="point-to-cell"></a>

Open a graph of a measured table with **Edit graph…**, and click one of its points. The window
names the image and the cell behind the value. **Show the cell** opens the Measure window on that
cell. A value for a whole replicate names its images. A cell that you leave out there also leaves
the graph at the next **Measure**.

#### One image in the figure, the whole set in the data<a id="representative-image"></a>

**Image for the figure** in the Measure window puts one image of the set into a figure. **Most typical
image** finds the image closest to the middle value (median) of its condition. This gives you a
reason to call the image representative. **Show this image in a figure…** takes the image you see.
The paper keeps a copy of what the panel shows, with the name of the original file.

The set itself goes out as data: **Deposit data and code…** sends every image with its list and
its tables (see [Deposit the data and code](#deposit-the-data-and-code)).

### Edit a figure's drawing<a id="edit-a-figures-drawing"></a>

**Edit drawing…** opens a PDF, Illustrator or SVG figure to change it as in Illustrator: move
an axis title, recolor a series, reword a label, reshape a line or draw a box around a region.
The file stays as it is, and your changes go into a copy beside it.

1. Click **Edit drawing…** under the figure in the module editor, or on a panel in **Arrange
   panels**. The page opens as the exports draw it.
2. Click an object to select it; a line of text is selected whole. Shift-click adds an object,
   and a box dragged across the page selects what it touches. **Select group** takes the group
   an object belongs to, and **Same fill**, **Same outline** and **Same text size** select every
   object like it, such as all the points of one series.
3. Change the selection:
   - Drag it to move it, drag a square handle to resize it (Shift keeps its shape, Alt or
     Option resizes it about its center), or drag the round handle above it to turn it. The
     arrow keys move it by 0.5 mm, or by 5 mm with Shift.
   - Its details on the right set the fill, outline, line width, dashes, opacity and text size,
     with **To front**, **To back** and **Delete**.
   - Double-click text to reword it in place, or type the new words in **Words**; cleared
     words take the text away, as **Delete** does. The text keeps its font where the font has
     the characters; otherwise it is set in Arial, as labels are. A character Arial lacks too,
     such as an emoji, stays out of the copy, and the editor names it above the page.
   - Double-click a path to show its points, and drag a point to move it. Esc ends.
4. **Rectangle**, **Ellipse**, **Pencil** and **Text** add shapes and text on top of the page.
   Text prints as you type it, so `***` above a bar prints three stars.
5. Click **Save copy**. The app saves `growth-edited.pdf` beside `growth.pdf`, and the figure or
   panel shows the copy from then on; a panel keeps its place and its crop. Each page and each
   figure gets a copy of its own: page 2 of `multi.pdf` saves as `multi-p2-edited.pdf`. Before
   you save, ⌘Z (Ctrl+Z) undoes each change, and **Cancel** closes without saving. The window
   takes changes again if the save fails.

The figure then reads "Edited copy of growth.pdf". **Edit drawing…** opens the copy for more
changes, saved under the same name; the copy before goes to `.modpaper/edits/`, where the five
newest stay. **Back to the original** shows `growth.pdf` again and leaves the copy in the folder.

**When the original changes.** The copy records the version of the original it was made from.
After a new export from Prism or Illustrator, **Problems** says that the figure shows the
earlier version: click **Back to the original**, and make the changes again with **Edit
drawing…**. A new version dropped on the figure's thumbnail under the original's name replaces
the original, and the figure shows it.

**What stays as the file draws it.** Some objects keep their colors: a group with transparency
can be moved and deleted whole, and a color gradient stays where it is. Their details say so.
Edit drawing opens a page as it is drawn, so a page that the file turns, or that has layers
switched off, opens once you fix it in Illustrator. When a change would alter the drawing
outside the objects you edited, the app keeps the copy back and says so: undo that change, or
make it in Illustrator.

> Journals' image-integrity rules apply to an edited figure as to any other. Edit drawing keeps
> the original as it is, and the copy names it, so you can show what changed. Moving data
> points changes what a graph shows: change the data in Prism instead, and export the graph
> again.

### Graphs from data<a id="graphs-from-data"></a>

Modular Papers draws the usual graphs of a biology paper from a CSV or Excel file, and runs the
tests on the same numbers, so you need no Prism license. The data file stays in the module's
folder: edit it in Excel and save, and the graph, its brackets and the P values in the text
follow.

1. Under **Figures**, click **New graph from data…**. The **Graph from data** window opens.
2. Choose the data: a CSV, Excel (.xlsx) or Prism (.pzfx) file in the module's folder, **Add a
   file…** to copy one in, or **Start table** for a new CSV file laid out for the kind of table
   you choose. The app reads the file and guesses the kind of table and its layout; check both
   above the grid:
   - **Table**: *Column (one factor)* for groups such as control and treated; *Grouped (two
     factors)* for groups within rows, such as genotypes under two conditions; *XY* for values
     against time or dose; *Survival* for time to an event; *Contingency (counts)* for counts of
     outcomes; *Nested (subjects in groups)* for several values of each subject, such as cells
     counted in each animal, with several subjects in each group; *Many variables (a row per
     subject)* for several measurements of each subject, such as the age, sex, glucose and
     response of each patient, as Prism's multiple variables table holds them; *Parts of a
     whole* for the parts that make up each whole, such as the cells in each phase of the cell
     cycle in each sample, a part on each row with its name in column A and a whole in each
     column, as Prism's parts of whole table holds them.
     [Choose a test](#choose-a-test) matches each kind of data with its table.
   - **Variables**: for a table of many variables, how each column is read: *Number*,
     *Category*, *Yes or no* (0 and 1, yes and no, true and false), or *Names the subjects* for a
     first column of names. Under **Compared with**, a category's reference is the level the
     others are compared with, the first in the file unless you choose another, and a yes-or-no
     column's choice, such as *No is 0*, is the value that counts as no. Such a table has one
     layout, a row per subject, so it has no **Layout**.
   - **Layout**: *Wide* has a column for each group, as Prism lays data out; *Long* has a row for
     each value, as R reads data, and you name the column that holds the values and the one that
     holds the groups. Nested data laid out wide have a column for each subject under its group's
     title (*Wide (a column per subject)*), and a second row can name the subjects; long, they
     name the columns of the groups, the subjects and the values.
   - **Matched rows**: each row holds the same subject in every group, for paired and
     repeated-measures tests. A subject can have several values in a group, such as technical
     replicates. These tests then average them first and count the subject once, and the test's
     notes and the Methods text say so.
   - **Entered as**: *Each value*, or each group's *Mean, SD and n* or *Mean, SEM and n*, for
     a column, grouped or XY table of summaries (see below).
   - **Replicates**: in an XY or grouped table, the number of Y values for each X or row, side
     by side under each series' title, as Prism's subcolumns hold them. Choose it beside **Start
     table** for a new table (*1* for one Y for each X), or above the grid of an open CSV file:
     the grid adds empty subcolumns at the end of each series, or takes the last ones out, after
     asking when they hold values. Excluded values and the column letters of formulas move with
     their columns. The graph draws the mean of each X's replicates with its error bar; check
     **Each value as a point** to draw each replicate behind it, in a paler shade. A curve fit
     reads each replicate as a point. ⌘Z (Ctrl+Z) takes the new layout back.
3. Choose the kind of graph: **Bars with points**, **Scatter dot plot**, **Box and whiskers**,
   **Violin plot**, **Before–after** or **Estimation plot** for one factor, a **Bland–Altman
   plot** of two methods on the same samples, or a **QQ plot** or **Histogram** for the spread of
   its values; **Grouped bars** or **Grouped dots** for two, or a
   **Volcano plot** of multiple t tests; **XY** for curves, with the fitted line or dose–response
   curve of its test; **Survival curves**, with **Number at risk** for a row per group under
   the time axis that counts the subjects still followed at each tick; **Bars of counts**, side by side, or stacked to 100%
   with **Show each row as percentages**; **Nested scatter plot**, which draws each subject's values
   side by side within its group, with the group's mean of the subjects' means and its error bar
   (clear **Each value as a point** to draw each subject's mean alone); or **Scatter of two
   variables** for a table of many variables, a point for each subject, with the variables it
   draws along **X** and **Y** under **Graph**, and **Color by** to color the points by a
   category or a yes-or-no variable, a **ROC curve** of its logistic regressions, a **Forest
   plot** of a regression's terms, the **Residuals** of a multiple linear regression, a **Heat
   map** of a correlation matrix or a hierarchical clustering, or the **Scree plot** and
   **Biplot** of a principal component analysis; or a **Pie chart**, a **Donut chart** or
   **Stacked bars to 100%** of a table of parts of a whole. **Arrange**
   stands grouped bars or dots **Side by side in each row** or in **One block for each data set**.
   Bars can also be **Stacked in each row**, and **Show each row as percentages** then stacks them
   to 100%. **Turn the graph on its side** lists the groups down the left, with the brackets at
   the right. A
   stacked graph draws no brackets.
4. Open the **Graph** tab at the right. Set the error bars (mean ± SD, mean ± SEM, mean with 95% CI, median with range, median with
   interquartile range, or geometric mean with geometric SD, for values above 0 that spread
   evenly once logged), the axis titles and limits (a logarithmic axis for doses), and the size. Axis titles take the
   module text's marks: `OD~600~` gives a subscript. **Break from** and **to** under an axis
   leave out the values between them, drawing the axis in two segments, as for one group far
   above the others; a bar across the break is drawn in two pieces. On an XY graph of two or more
   series, check a series under **Against a right Y axis** to draw it on a second Y axis at the
   right, with its own title, limits and scale under **Right Y axis**.

   The graph draws what lies within an axis's limits. It leaves out the points beyond them, cuts
   lines, bars and error bars at the edge, and says how many values it left out. A logarithmic
   axis starts above 0, so its limits are numbers above 0. Values of 0 or less have no point on
   that axis, and the means and error bars still count them. A group of more than 2,000 values
   spreads its points by how many lie at each height. Points that would print as one are drawn
   once from 5,000 points on.

   Under **Series** (**Groups** for a column table, **Data sets** for a grouped one), clear a
   series to leave it out of the graph, and **Move up** and **Move down** set the order the
   graph draws them in and the legend lists them. **Add series from** draws the series of
   another dataset of the module after the graph's own, such as a second file of the same
   kind of table, each in the next color; check **Show** beside one of its tests to draw its
   fit or comparisons too.
5. Check the test the app added, in the **Tests** tab (see [Statistics](#statistics)), or ask
   **Which test?** for a suggestion. **Show on graph** draws its comparisons as brackets, with
   stars or P values. To draw some of them, check these under **On graph** in the test's table. A
   graph with more brackets than it has room for draws the narrowest ones that fit, and a message
   says how many are missing: choose fewer comparisons, or make the graph larger. Name in the
   caption which comparisons the graph leaves out. **Results** under the graph gives what each test found, and **Details**
   beside a result opens that test.
6. Click **Done**, and write the caption. Say in it what the bars show, the n of each group and
   what it counts, and the test: "Mean ± s.d.; n = 5 mice; Welch's t test". Problems names what
   a legend leaves out (see [Statistics in the legends](#statistics-in-the-legends)).

An **Estimation plot** (Gardner and Altman's) shows how large a difference is: two groups' values
on the left axis and, on an axis of its own at the right whose zero sits at the first group's
mean, the difference between the means with its 95% CI. The difference comes from the t test
checked with **Show on graph** (Welch's, Student's or the paired t test), or else from Welch's t
test of the first two groups; paired values are joined subject by subject.

The graph is drawn as text and lines in Arial, in colors that people with color blindness tell
apart, and prints sharp at any size in every export. It is checked for text size and line width
as other figures are, and *Figures for submission* adds its data file to the zip as source data.

**Style.** Every graph takes the paper's graph style, which you set once in ⚙ → **Graphs** (see
[Format for a journal](#format-for-a-journal)). A paper that sets none draws filled circles, pale
fills of the group colors, 0.5 pt lines and 7 pt Arial, or the nearest size the document's
journal takes: 8 pt for *PLOS ONE*, which asks for 8 to 12 pt. The **Style** tab of the graph
window gives one graph options of its own:

- **Colors**: the color of each group or series. Click a group's color to open its panel: drag
  on the wheel for the hue (around) and the saturation (out from the middle), set
  **Brightness** on the slider, type a **Hex code** such as `#CC79A7`, or click one of the
  swatches, Okabe and Ito's colors, which people with color blindness tell apart. The graph
  redraws as you choose; **Done** or Escape closes the panel, and **Paper’s color** hands the
  group back to the paper. If two groups' colors look alike to readers with red–green color
  blindness, a line under the colors names them.
- **Points**: the shape of each group's points, a circle, square, triangle or diamond, filled or
  open.
- **Fills**: bars, boxes and violins in *Group colors*, as *Outlines only*, or in *Shades of
  gray* for printing in black and white.
- **Lines**: the thickness of the axes, error bars and brackets, from 0.5 to 2 pt. Fitted lines
  and curves are 1.5 times as thick.
- **Text size**: from 6 to 12 pt.
- **Font**: Arial, which every export embeds.

Each menu starts with *Paper’s style*, which leaves that option to the paper. A graph's own
options and colors take precedence over the paper's, and **Use the paper’s style** removes them
all. The
figure checks test the text and lines at the style's sizes, so a journal that asks for 8 pt text,
such as *PLOS ONE*, accepts a graph whose style sets 8 pt.

**In the grid.** The grid shows the file as the tests read it. A CSV file is edited there: type
over a cell or paste a block from Excel, and the app saves the file in its own layout and
encoding. Excel on Windows saves "CSV (Comma delimited)" in Windows-1252, which holds µ, °, ±
and the accented letters of Western Europe; to type β or another character outside it, save the
file in Excel as CSV UTF-8 first. Enter ends the typing and moves down, Tab moves along the row,
and Esc leaves the cell as it was; Tab after the grid's last column moves on to the graph and
its settings. ⌘Z (Ctrl+Z) takes back the grid's last change, and ⇧⌘Z (Ctrl+Y) makes it again.
An Excel or Prism file shows as it is: edit it in Excel or Prism (**Edit source** in the desktop
app), save it, and the window follows. A CSV file changed on disk while the grid holds edits of
yours keeps your edits in the grid, with **Show the new version** above them. **Exclude value** leaves the selected value out of the
graph and the tests, and shows it struck through; the file keeps it.

Numbers are read with the file's decimal mark. A column whose values use the other mark, such as
0,512 pasted from Excel in German into a file of decimal points, is read with its own mark, and
Problems names the column. A comma after a leading 0 is a decimal comma: in a file of decimal
points, 0,512 is 0.512 and 1,234 is 1234.

A cell that starts with a quotation mark, such as "5 mm plate without its closing mark, takes in
the cells and rows after it. Problems names such a cell. Open the file in a text editor and
delete the mark.

An empty cell, or NA as R writes it, is a missing value, and the graph and the tests leave it
out. A table of counts is the exception: an empty cell there counts as 0, and a note asks you
to confirm it. A row of counts with an excluded cell is left out whole. In a long table, a row whose group, row level or subject is NA (or N/A, #N/A or NaN) is
left out too, as R leaves it out.

**The spread of the values.** A **QQ plot** draws each group's values, in increasing order,
against the quantiles of a normal distribution, with a line through the first and third
quartiles: values from a normal distribution lie close to the line. A **Histogram** counts each
group's values in bins, side by side. **Width of each bar (bin width)** and **First
bar starts at** set the bins; left
empty, they follow the Freedman–Diaconis rule, and each box shows in gray the width or start
chosen. The table below them lists the frequency distribution, the number of values in each bin,
for a table in the paper. Tests show their results in their cards beside these two graphs.

**Means with SD or SEM and n.** When a paper or a colleague gives only each group's mean, its
SD or SEM, and its n, enter those: each group's title over three columns, with Mean, SD (or SEM)
and N in the row under the titles, as Prism's subcolumns lay them out. In a grouped table, each
row title in column A takes a row of them. The app reads such a file as summaries and sets
**Entered as**; check it, or choose it for a file without the row of labels. For a new file,
check **Means with SD and n** beside **Start table**. A Prism table entered as mean, SD (or SEM
or %CV) and N reads as summaries too. The graph draws each mean as a bar or a dot with its error
bar, and **Add a test** offers the tests the summaries allow: Welch's and Student's t tests, the
one-sample t test, one-way ANOVA with Tukey's, Dunnett's, Šidák's, Holm–Šidák's or Bonferroni's
comparisons, Welch's ANOVA, the F test of two variances and two-way ANOVA. Each gives what it
gives on values with those means, SDs and n. A rank test or a paired test needs each value, and
its card says so. `@data:` prints each group as entered: mean ± SD, or mean ± SEM for SEMs.

**Means written as 43.8 ± 2.1.** Tables of papers print a mean and its spread in one cell. The
graph window recognizes such cells and offers to split them. Say whether the number after ± is the
SD or the SEM, type how many values each mean has (n), and click **Split and draw**. The app writes the means
into a new file, such as `rates-means.csv`, and draws them. Your file stays as it is, so a table
of the paper that prints it keeps its look. Change the N of a single mean in the grid afterward.
Columns with different units, such as hours and minutes, start with the first of them on the graph.
Check the others under **Data sets** in the **Graph** tab.

An XY table takes summaries too: X in column A, and each series' title over its Mean, SD (or SEM)
and N columns, a row for each X. The graph draws each mean with its error bar, and a **Curve
fit**, linear regression, the dose–response curve, Pearson's r and the area under the curve run
on them. Least squares reads values only through each X's mean, SD and n, so each gives what it
gives on the values themselves. A fit's card checks it with the replicates test alone: the runs
test, the normality of the residuals, a robust fit and weighting by Y need each value.

**Formulas.** Under **Formulas**, **Add formula** adds a column worked out row by row from the
others. Give it a **Name**, which titles its column, and the **Formula**: `B / A`,
`log10([Dose]) * 2`, `(A - mean(A)) / sd(A)`. A formula names a column by its letter or its title
(in square brackets for a title with spaces), and takes numbers, + − × ÷, powers (`^`),
parentheses, log (base 10), log10, ln, exp, sqrt and abs of a value, and mean, sd, sem, sum, min,
max, median and n of a column. The grid shows the calculated column after the file's, shaded and
read only; graphs and tests read it as they read the file's columns, by its name, and each test
already there keeps reading the groups it read. A block pasted across the calculated column
continues in the columns after it. The file keeps its values as measured. A formula
the app cannot read says what to fix below it, and a row whose value it cannot work out, such as a
division by zero, stays empty and is named there.

**Transform.** Under **Transform**, **Add a step** changes the values before the graph and the
tests: **Log10 (log Y)**, **Natural log (ln Y)**, **Reciprocal (1/Y)**, **Square root (√Y)**,
**Multiply (Y × K)**, **Add (Y + K)**, **Normalize (0% to 100%)** (each group's smallest and
largest value, or values you type), **Percent of baseline** (the first row, or a group's mean, as
100%), **Fraction of total**, **Subtract baseline** (a value, the first row, or a group's mean),
**Z-score ((Y − mean) / SD)**, **Mean of replicates** (one value per row from a group's columns)
and **Keep every Kth row**. An XY table adds steps of its X and its curves: **Log10 of X**,
**Natural log of X**, **Reciprocal of X (1/X)**, **Multiply X (X × K)** and **Add to X (X + K)**,
such as minutes from hours; **Smooth (average of neighbors)**, **Derivative (dY/dX)** and
**Integral (area so far)**, which work on each series' mean at each X (a second **Derivative**
gives the second derivative); and **Keep an X range**.
A grouped table adds **Transpose (rows ↔ data sets)**. The steps apply in order:
**Move up** and **Move down** reorder them, and **Remove step** takes one out. **Show transformed
values** shows the grid as the steps leave it, read only. The file keeps its values as measured,
and each test's method says what the steps did, such as "Welch's two-tailed t test on
log10-transformed values", so the Methods can say so.

**A graph in a figure of panels.** In **Arrange panels**, **Add graph…** draws a graph as a panel
next to micrographs or blots, at the size of the panel's frame. **Edit graph…** on a panel or a
graph figure opens the window again.

**From Prism.** Save a Prism project as a Prism XML file (*File → Save As…*, format .pzfx), and
choose its data tables as sheets; values Prism excludes stay out. Prism 10's .prism files cannot
be read yet. Or export a data table as CSV.

### Choose a test<a id="choose-a-test"></a>

The kind of data you collected points to the test. Answer three questions about your data, then
find the test in the tables below: what kind of values you measured, who is in each group, and
whether to compare means or ranks. Settle on the test as you plan the experiment, or at the
latest before you look at the result. In the graph window, **Which test?** asks the same
questions of an open dataset and adds the test it suggests (see [Statistics](#statistics)); the
**?** menu's **Choosing a test** opens this section.

**1. What kind of values?** The kind of values sets the **Table** to choose in the graph window.

| Your values | Examples | Table |
|---|---|---|
| Measurements on a scale | Weight, concentration, fluorescence, tumor volume, enzyme activity | *Column (one factor)*, or *Grouped (two factors)* for groups within rows, such as genotype and treatment |
| Scores and grades | A pain score from 0 to 10, a histology grade, a behavioral rating | *Column* or *Grouped*, compared by ranks |
| Two measures of each subject, or a response against a dose or time | Weight and blood glucose of each mouse; a response at each concentration | *XY* |
| Several values from each subject | Cells measured in each animal, wells in each culture | *Nested (subjects in groups)* |
| Counts of subjects in categories | Responded or not, alive or dead, the genotypes of a litter | *Contingency (counts)* |
| Time until an event, with subjects still event-free when the study ended | Days to death or relapse, with mice alive at the end of the study | *Survival* |
| Several variables of each subject, one of them the outcome | The age, sex, stage and blood glucose of each patient | *Many variables (a row per subject)* |
| The parts that make up a whole | The cells in each phase of the cell cycle; the peas of each color and shape in a cross | *Parts of a whole* |

**2. Who is in each group?**

- **Different subjects in each group**, such as mice assigned at random to vehicle or drug: the
  groups are independent.
- **The same subjects in every group**, such as each patient before and after treatment, or a
  culture split between conditions on the same day: the values are matched. Lay each subject out
  on a row and check **Matched rows**, and the matched tests compare each subject with itself,
  which takes out the differences between subjects.
- **Several values from each subject**, such as 30 cells from each of 4 mice: the subjects are
  the units the treatment reached, so the n is 4 mice per group. A nested table tests them so;
  or enter each subject's mean in a column table and test those means.

**3. Means or ranks?** Tests of means (t tests and ANOVA) suit measurements whose values spread
evenly around their middle, as most measurements on a scale do. Tests of ranks (also called
nonparametric tests) suit scores and grades, strongly skewed values, values with outliers, and
values at a detection limit. Values that are all above zero and whose spread grows with the
mean, such as concentrations and counts of cells, often spread evenly once logged: add
**Transform** → **Log10 (log Y)** and compare the means of the logs. With fewer than about 10
values in a group, a normality test catches only a strong skew or a value far from the rest, so
a group that passes may still be skewed: choose from what you know of this kind of measurement
too. A rank test of very small groups cannot give a small P: the
Mann–Whitney test of 3 values against 3 cannot go below P = 0.10, however large the difference.

**Measurements, scores and grades**

| Your data | Means | Ranks |
|---|---|---|
| One group, against a set value such as 100% of control | One-sample t test | Wilcoxon signed-rank test |
| Two groups, different subjects | Welch's t test; Student's t test when the SDs are known to be equal | Mann–Whitney test; the Kolmogorov–Smirnov test (two samples) to compare the shapes of the distributions as well |
| Two groups, matched | Paired t test; the ratio paired t test when the change is a ratio, such as a fold change | Wilcoxon matched-pairs signed-rank test |
| Two methods measuring the same samples, a row per sample | Bland–Altman analysis: the bias between the methods and the 95% limits of agreement | Bland–Altman analysis of the ratios or % differences, when the differences grow with the values |
| Three or more groups, different subjects | One-way ANOVA with Tukey's comparisons, or Dunnett's against a control; Welch's ANOVA or the Brown–Forsythe ANOVA when the SDs differ | Kruskal–Wallis test with Dunn's comparisons |
| Three or more groups, matched | Repeated-measures one-way ANOVA | Friedman test |
| Two factors, different subjects | Two-way ANOVA | Two-way ANOVA, after a log transform of skewed values |
| Two factors, matched | Two-way ANOVA with repeated measures | Two-way ANOVA with repeated measures, after a log transform of skewed values |
| Two groups in each of many rows, such as one row per gene | Multiple t tests (one per row) | Multiple t tests (one per row), with the Mann–Whitney test in each row |
| Several values from each subject, two groups | Nested t test | Mann–Whitney test of each subject's mean |
| Several values from each subject, three or more groups | Nested one-way ANOVA | Kruskal–Wallis test of each subject's mean |

Two factors are, for example, genotype and treatment, with a group for each pair: two-way ANOVA
asks whether each factor changes the values and whether the effect of one depends on the other
(their interaction). No test of ranks covers two factors, so scores and grades of two factors go
to two-way ANOVA of the values themselves.

**Two measures, or a response against a dose or time**

| Your question | Test |
|---|---|
| Whether X and Y go together | Pearson correlation for a relation along a straight line; Spearman correlation for one that rises or falls along a curve, or for data with outliers |
| How Y changes with X along a straight line | Linear regression |
| How a response follows the dose (EC50 or IC50) | Dose–response curve, with the four-parameter logistic |
| How a response follows a curve of another shape: enzyme kinetics, binding, growth or decay | Curve fit, with the model of that shape (see [Fit a curve](#fit-a-curve)) |
| Whether the slopes or the intercepts of straight lines differ between series | Curve fit, with the Straight line model, testing the slope or the intercept between the series (see [Straight lines](#straight-lines)) |
| Whether two methods measure the same samples alike, both with error | Deming regression: a slope of 1 and an intercept of 0 mean they agree |
| How the odds of a yes change with X, the yes or no entered as a Y of 1 or 0 | Simple logistic regression: the odds ratio for each unit of X, and the curve of the probability of a yes |

**Curves by shape.** For a response that follows a curve, **Which test?** asks the shape the points
take and suggests the model; [The models](#the-models) says what each one's parameters mean and how
to report them.

| The shape of your points | Model | What it gives |
|---|---|---|
| Rises to a plateau as the concentration grows | Michaelis–Menten; one site, specific binding for binding | The Km or the Kd, and the Vmax or the Bmax |
| Rises to a plateau over time | One-phase association | The half-time and the plateau |
| An S against the log of the dose | log(agonist) vs. response, variable slope; log(inhibitor) for a response that falls | The EC50 or the IC50, and the Hill slope |
| Falls to a plateau over time | One-phase decay; two-phase decay for a fast and a slow phase | The half-life |
| Grows faster and faster | Exponential growth | The doubling time |
| Rises to a peak and falls | Gaussian | The X of the peak and its width |
| How large a response is over time, such as glucose in a tolerance test | Area under the curve of each series, with its 95% CI |

**Counts of subjects in categories**

| Your data | Test |
|---|---|
| Two groups and two outcomes (a 2 × 2 table) | Fisher's exact test, which stays accurate when the counts are small |
| More groups or more outcomes | Chi-square test |
| Groups in an order, such as doses, and two outcomes | Chi-square test for trend |
| The same subjects counted twice, such as before and after | McNemar's test |

**Time until an event**

| Your data | Test |
|---|---|
| Two or more groups followed until the event | Log-rank (Mantel–Cox) test; the Gehan–Breslow–Wilcoxon test gives the early deaths more weight |
| Three or more groups in an order, such as stages or doses | Log-rank test with **Test for trend** |

**An outcome and the other variables of each subject**

| Your outcome | Test |
|---|---|
| An outcome of numbers, such as blood glucose, against several predictors | Multiple linear regression: the effect of each predictor with the others held constant |
| An outcome of numbers in groups set by two or more categories, such as sex, diet and strain | Multifactor ANOVA: the main effect of each factor and their interactions |
| An outcome of yes or no, such as responded or not, against several predictors | Multiple logistic regression: the odds ratio of each predictor, and the ROC curve |
| An outcome that counts events, such as infections, against several predictors | Poisson regression: the rate ratio of each predictor |
| The time to an event, such as death, against several predictors | Cox proportional-hazards regression: the hazard ratio of each predictor |
| No outcome: how the measurements go together, pair by pair | Correlation matrix: Pearson's r of each pair, or Spearman's ρ, drawn as a heat map |
| No outcome: a few components that sum up many measurements | Principal component analysis, with its scree plot and biplot |
| No outcome: groups of subjects alike in their measurements | Hierarchical clustering, drawn as a heat map with its trees; or k-means clustering, into a set number of clusters |

**Parts of a whole**

| Your question | Test |
|---|---|
| Each part's share of its whole | Fraction of total: each part's percentage, with its 95% CI when the values are counts |
| Whether counts follow the proportions expected, such as 9 : 3 : 3 : 1, or equal ones | Chi-square goodness-of-fit test |

Report the test you chose, what n counts and whether P values are two-sided; the
**Statistics paragraph** writes these for the Methods (see [Statistics](#statistics)). The
normality test, the test of equal variances and **Identify outliers** check the data rather than
answer the paper's question: report them beside the main test.

### Analyze data step by step<a id="analyze-step-by-step"></a>

An analysis goes in five steps: look at the data, choose the test, check what it assumes, read
the result, and report it. In the graph window, **Analysis steps** at the top of **Tests** lists
them for the open dataset, each with what the data show at that step: a check mark when the step
is done, an exclamation mark when something needs a look, and the step's number while it waits.
It opens by itself on a dataset with no tests yet. Each step's **How** link opens its part of this
section.

The order matters. Choose the test from the design and your question before you look at any
result, and then check the data against what the test assumes. The checks confirm the choice
rather than decide it: picking the test from a normality test of the same data gives more false
positives than the P values claim, and in groups of fewer than about 10 values the checks catch
only a strong skew or a value far from the rest.

**A worked example.** Paste these values into a CSV file in the module's folder, then choose it
under **Add data…**: eight wells of control cells and eight treated, each a protein level in
ng/mL.

```
Control,Treated
10.1,14.2
9.8,13.7
10.4,15.1
10.0,14.9
9.9,14.4
10.2,14.6
15.7,14.0
10.3,14.8
```

#### 1. Look at the data<a id="step-look"></a>

Graph every value as a point before any test, to see how the values spread and whether any
stands apart. The step counts the values in each group and runs the ROUT method (Q = 1%) on each,
naming any value far from the rest by its cell. A value it names asks for a look at your notes,
and the statistics alone are no reason to leave it out. Leave it in unless something outside the
statistics explains it, such as a failed sample, a pipetting error or a typing error. **Exclude
value** leaves it out of the graph and the tests, and the Methods then report it with the reason.

In the example, the step names 15.7 in A8, a control well far above the other seven. Suppose the
notes say that well was contaminated: exclude it and say so in the Methods. Without such a
reason, keep it.

#### 2. Choose the test<a id="step-choose"></a>

The design and the question choose the test: what kind of values you measured, who is in each
group and what you want to know (see [Choose a test](#choose-a-test)). **Which test?**, which the
step opens, asks the same questions and suggests a test, with the reason. The app adds the usual
test for the design when you choose a file; keep it if it is the test you planned.

Choose one test for each question. Running several tests of one question and reporting the one
with the smallest P gives more false positives than its P suggests; the step says so when a
dataset holds several.

In the example, two groups of different wells compared by their means call for Welch's t test,
which the app adds.

#### 3. Check what the test assumes<a id="step-check"></a>

The step reads the values the test uses: whether a group departs from a normal distribution
(the Shapiro–Wilk test), how far the SDs of the groups differ, and the advice on the test's card.
A curve fit's checks (see [Checks of the fit](#fit-a-curve)) and, for XY data, the residuals graph
belong here as well.

What to do when a check finds something:

- **A group skewed to the right**, as concentrations and counts often are: add **Transform** →
  **Log10 (log Y)** and compare the means of the logs, or choose a test of ranks.
- **SDs that differ several-fold**: Welch's t test and Welch's ANOVA allow for them; Student's t
  test and ordinary ANOVA assume equal SDs.
- **Matched rows tested as independent groups**: check **Matched rows**, and choose a matched
  test.

Weigh the checks by the size of the groups. With fewer than about 10 values in a group, they
catch only a strong skew or a value far from the rest, so a group that passes may still be
skewed: go by what you know of this kind of measurement too, such as concentrations and cell
counts, which often skew to the right. In large groups, the checks flag even slight departures
from a normal distribution, too small to matter: t tests and ANOVA cope with them.

In the example, the check finds Control skewed to the right, all from the one value at 15.7.
With A8 excluded for its reason, no group departs clearly from a normal distribution, and the
SD of Treated is 2.2 times that of Control, which Welch's t test allows for.

#### 4. Read the result<a id="step-read"></a>

Read the size of the effect and its 95% CI first, and P second. **What this means**, under each
test's result, says in plain words what the numbers show:

- **The estimate**, such as the difference between the means, is the size of the effect.
- **The 95% CI** is the range of true values that agree with the data. A CI that lies wholly on
  one side of no effect (0 for a difference, 1 for a ratio) points to a real effect, somewhere in
  that range. A CI that includes no effect means the data agree with no effect just as well as
  with one as large as its far end.
- **P** says how often chance alone would give a result at least this large if nothing truly
  differed. A small P makes chance an unlikely explanation; it says nothing of whether the effect
  is large enough to matter. A P above 0.05 does not show that nothing differs: a small experiment
  can miss an effect that matters, and its CI shows how large an effect the data still allow.
- The comparisons after an ANOVA say which groups differ, with their P values adjusted for the
  number of comparisons made.

In the example, with A8 excluded, the treated wells average 4.36 ng/mL more than the control
wells (95% CI 3.94 to 4.78), P < 0.0001: the whole CI lies above 0, so the data point to a real
increase of between about 3.9 and 4.8 ng/mL. With all 16 values, the difference is 3.66 ng/mL
(95% CI 1.99 to 5.34): the contaminated well pulls the control mean up and widens the CI.

#### 5. Report it<a id="step-report"></a>

Cite each result with its `@stat:` reference, so the text follows the data (see
[Statistics in the legends](#statistics-in-the-legends)). In the figure legend, give n and what it
counts, what the error bars show (SD or SEM), the test, and exact P values. In the Methods, name
each test and any values left out, with the reason; the **Statistics paragraph** writes the test
and its settings from the analyses. **Check your work** lists a legend or a Methods paragraph
that leaves one out.

### Statistics<a id="statistics"></a>

Each dataset keeps its tests, listed under **Tests** in the graph window and under **Data** in
the module editor. When you choose a file, the app adds the usual test for the data's design:

| Data | Suggested test | Others offered |
|---|---|---|
| Two groups | Welch's t test (paired t test for matched rows) | Student's t test, one-sample t test, Mann–Whitney test, Wilcoxon tests, Kolmogorov–Smirnov test (two samples), ratio paired t test and Bland–Altman analysis for matched rows |
| Three or more groups | One-way ANOVA with Tukey's comparisons (repeated-measures ANOVA for matched rows) | Welch's ANOVA, Brown–Forsythe ANOVA, Kruskal–Wallis with Dunn's comparisons, Friedman test; Dunnett's comparisons with a control; Fisher's LSD test; Holm, Šidák, Bonferroni and false-discovery-rate adjustments |
| Two factors | Two-way ANOVA (with repeated measures for matched rows) | Comparisons within each row, with Šidák's (the default), Holm–Šidák, Holm, Bonferroni or false-discovery-rate adjustment; multiple t tests, one per row |
| XY | Linear regression | Pearson and Spearman correlation, dose–response curve (four parameters, or three with **Fix the steepness (Hill slope 1)**) with its EC50 or IC50, curve fit of 25 models (see [Fit a curve](#fit-a-curve)), Deming regression (see [Straight lines](#straight-lines)), area under the curve, simple logistic regression of a Y of 0 and 1 |
| Survival | Log-rank (Mantel–Cox) test | Gehan–Breslow–Wilcoxon test; **Test for trend** across three or more groups in their order |
| Counts | Fisher's exact test (2 × 2), chi-square test (larger tables) | Chi-square test of a 2 × 2 table, with or without **Correct for small counts (Yates)**; McNemar's test of matched pairs, with or without **Correct for small counts (continuity correction)**; chi-square test for trend across ordered rows |
| Nested | Nested t test (two groups), nested one-way ANOVA with Tukey's comparisons (more) | Dunnett's comparisons with a control; Holm–Šidák, Šidák, Holm, Bonferroni and false-discovery-rate adjustments |
| Parts of a whole | Fraction of total | Chi-square goodness-of-fit test, against equal proportions or those under **Expected proportions** |
| Many variables | None: a regression needs its outcome chosen | Multiple linear regression, multiple logistic regression, Poisson regression, Cox proportional-hazards regression, multifactor ANOVA, the correlation matrix, principal component analysis, hierarchical clustering and k-means clustering (see [Regression on many variables](#regression-on-many-variables)) |

A dose–response curve is fitted on the logs of the doses in X, whatever their span, and leaves
out a dose of 0, as Prism does. R's drc package keeps a dose of 0 in the fit, so on data with
zero doses its EC50 can differ by a few percent. An X with negative values, such as −9 for 1 nM, or with a title that names
logs, such as log[dose], holds the logs already, and the curve is fitted on X as it is. A fit
whose data leave a parameter undefined (ambiguous), or that stops before it converges, says so in
its notes, with what to try.

**Nested data.** The nested t test and the nested one-way ANOVA fit a mixed-effects model, as
Prism does: the group is a fixed effect, and each subject has an intercept of its own, so the
values of one animal count as one animal. Their n is the number of subjects in each group, and
the result gives the number of values beside it: *n* = 4 subjects per group (20 values each).
The notes give the SD between subjects and a test of whether the subjects differ. The tests take
Kenward and Roger's degrees of freedom, as Prism 11.2 does. Two menus under the test offer Prism's
other choices: **How to count independent information (degrees of freedom)** and **If subjects do
not differ from each other (variance of zero)** (see
[Choices of a mixed-effects model](#mixed-model-df)).

**Missing values in repeated measures.** Repeated-measures ANOVA needs a value of every subject in
every condition. On a repeated-measures test, **Model** chooses what happens when one is missing:
*Let the app choose: a mixed-effects model when values are missing* (the default, as in Prism) uses
repeated-measures ANOVA on complete data. It changes to a mixed-effects model when a value is
missing, and says so in the notes. *Mixed-effects model: uses every value* fits the model on
complete data too. *Repeated-measures ANOVA: complete subjects only* leaves out each subject with a
missing value. A two-way ANOVA with repeated measures then asks for complete data. The model's
comparisons are t tests of its means, with Holm's correction by default after one factor, and
Šidák's within each row after two. The model's tests offer the same choices as the nested tests (see
[Choices of a mixed-effects model](#mixed-model-df)). Repeated-measures one-way ANOVA itself
corrects for sphericity by Greenhouse and Geisser's method, and **Equal variation between conditions
(sphericity)** chooses whether to assume it instead.

**Which test?** under **Tests** asks a question or two in plain words: what you want to know
(whether the groups differ, whether a group differs from a set value, or whether two measures go
together), who is in each group (different subjects, or the same subjects in every group, which
sets **Matched rows**), and whether to compare the means or the ranks (the order of the
values). It suggests a test with the reason for it, and **Add this test** adds it to the
dataset's tests. **Checks of the data**
below reads the values: whether a group departs from a normal distribution (by the Shapiro–Wilk
test), and how far the SDs of the groups differ. A test's card shows advice where the data suit
another test, such as SDs that differ several-fold under Student's t test, which suit Welch's t
test, or a strongly skewed group under a test of means, which suits a test of ranks or a log
transform. The guide suggests and advises; the test stays the one you choose. The link at the
foot of the panel, **How to choose a test**, opens [Choose a test](#choose-a-test), which sets out
the choices for each kind of data. **Analysis steps**, above the tests, takes a dataset through
the whole analysis in order, and **What this means**, under each test's result, reads the result
in plain words (see [Analyze data step by step](#analyze-step-by-step)).

A table entered as means, SDs or SEMs and n runs the tests those allow (see
[Graphs from data](#graphs-from-data)); each such test notes that it was computed from the
summaries entered.

**Add a test** adds another, such as a normality test or a test of equal variances to report
beside the main one. On data with more groups than a test compares, such as a t test
or a one-sample test on three groups, menus under the test choose its groups. Each test shows
its result as a journal prints it, its method in words for the legend or the Methods, the
number of values in each group, and a table of its comparisons with the difference of means,
its confidence interval and the adjusted P value. Each interval follows the correction, as in
Prism: Tukey's, Dunnett's, Bonferroni's and Šidák's intervals hold all the comparisons at once
with 95% confidence, and Holm's and the false-discovery-rate adjustments, which work step by
step, give no interval. Dunn's comparisons after a Kruskal–Wallis test give the difference of
mean ranks.

**Tests of a distribution.** On data of one factor, **Add a test** also offers tests that describe
the values of each group:

- **Descriptive statistics** lists each group's number of values, mean, SD, SEM, 95% CI of the
  mean, median, 25th and 75th percentiles, minimum, maximum, range, geometric mean with its
  95% CI, coefficient of variation, skewness and kurtosis, as Prism computes them. Click a value
  to copy its reference, such as `@stat:growth-desc/hypoxia/median`, and paste it in the text.
  On data of two factors, the table describes each cell.
- **Normality test** asks whether each group's values could come from a normal distribution.
  **Method** chooses the test: Shapiro–Wilk, D'Agostino–Pearson omnibus, Anderson–Darling, or
  Kolmogorov–Smirnov (Lilliefors).
- **Lognormality test** asks the same of the logs of each group's values, for values above 0
  such as concentrations and counts of cells, with the same **Method**. The card also says how
  likely a lognormal distribution is against a normal one, such as 97% against 3%; cite it as
  `@stat:cfu-lognormal/control/lognormal`. Values that are lognormal suit a test of their logs:
  **Transform** → **Log10 (log Y)**, then a t test or ANOVA, which compares geometric means.
- **Identify outliers** marks values that lie far from the rest of their group. **Method** chooses
  ROUT, with **Q**, its false discovery rate in percent (1% unless you set it), or Grubbs' test.
  The card lists each value it marks by its cell, with **Exclude**, which leaves the value out of
  the graph and the tests as **Exclude value** in the grid does; **Include** takes it back. The
  test marks the values, and you decide: each value stays in until you click.

**After a one-way ANOVA.** With **Fisher's LSD test** or a correction chosen under **How to
compare the groups**, **Pairs to compare** lists every pair of groups, each checked: leave checked the
pairs you planned to compare, and the comparisons and their correction cover those pairs alone,
as Prism's selected pairs do. **Test for linear trend** adds the slope of the group means
across the groups in their order, such as doses from low to high, with its CI and P.

**Survival curves.** The log-rank test weighs every death alike. The Gehan–Breslow–Wilcoxon test
weights each death by the number still at risk, so the early deaths count the most: choose it
before you see the data when the early part of the curves matters most to the question. With
three or more groups in an order, such as stages I to III, **Test for trend** asks whether the
risk rises or falls across them, scoring the groups 1, 2, 3 in the order of the table's columns,
which the card's method names. A group whose subjects are all censored before the first event has
nothing to compare. The tests leave it out, and a note names it.

**Effect sizes.** Under its P value, a test shows how large its effect is, with a 95% CI: Cohen's
d and Hedges' g for t tests, the rank-biserial correlation for Mann–Whitney and Wilcoxon tests, η²
and ω² for a one-way ANOVA, ε² of ranks for a Kruskal–Wallis test, the partial η² of each effect
of a two-way ANOVA, and φ or Cramér's V for a chi-square test. They match R's effectsize package,
each with a two-sided 95% CI.

The **Brown–Forsythe ANOVA** compares the means of groups whose SDs differ, as Welch's ANOVA does;
the test of equal variances, which also bears Brown and Forsythe's names, compares the SDs
themselves. The **ratio paired t test** compares matched values by their ratio, as for an
enzyme's activity before and after a drug, and gives the geometric mean of the ratios. The
**Kolmogorov–Smirnov test (two samples)** compares the whole distributions of two groups, their
spread and shape as well as their middle.

> The tests follow R's methods and defaults, and the app's own tests check them against R's
> results: P values are two-tailed, a t test is Welch's unless you choose Student's, and
> two-way ANOVA uses type III sums of squares. The app suggests a test and never changes the
> one you chose. You choose the test: decide on it before you look at the result, and
> say which test you used in the Methods.

**Multiple t tests (one per row)** compare two groups in each row of a grouped table, such as one
row per gene, as Prism's multiple t tests do. **Test for each row** chooses Welch's t test (the
default), Student's t test, the paired t test (for matched rows: the second replicate of one group
with the second of the other) or the Mann–Whitney test. **How to compare the groups** chooses the
correction across rows: the two-stage step-up method of Benjamini, Krieger and Yekutieli (the
default, as in Prism) or Benjamini–Hochberg, which give each row a q value and accept the **Share of
false findings to accept, Q (%)** that you type (1% unless you change it); or Holm–Šidák, Šidák,
Holm, Bonferroni or no correction, at the **Cut-off for P (alpha)** (0.05 unless you change it). A
table lists each row with its difference (the first group less the second), its P, its q value or
adjusted P, and whether it is a discovery; a table of more than 100 rows lists the 100 of smallest
P. Each row is cited by its name, such as `@stat:genes-rows/gapdh`. A **Volcano plot** draws the
rows: the difference against −log₁₀ P, the discoveries in the color of the group they are higher in,
and a dashed line at the P below which rows are discoveries. **Highlight only differences larger
than** adds dashed lines at ± that difference, and grays the discoveries between them.

**Area under the curve** adds the area under each series of an XY table by the trapezoid rule, from
the means at each X, above the level you type under **Measure the area above Y =** (0 unless you
change it); a curve that dips below the baseline is cut where it crosses it. Each region above the
baseline counts as a peak. **Leave out peaks smaller than (% of the range of Y)** drops the small
ones (under 10% unless you change it). With replicates at every X, and a curve that stays above its
baseline, the area comes with its 95% CI, as Prism computes it. A table lists the area of each
series, and of each peak where a series has more than one; an XY graph that shows the test shades
the areas and draws the baseline.

Fisher's exact test and the chi-square test of a 2 × 2 table also give the relative risk of
the first outcome (the first row's risk over the second's), with Koopman's score interval, and
the sample odds ratio, with Baptista and Pike's interval: the intervals Prism gives.
McNemar's test takes a table of matched pairs, such as each subject's outcome before (rows) and
after (columns). The chi-square test for trend tests whether the proportion of the first outcome
rises or falls across three or more rows, in their order.

**What n counts**, beside **Values in the text** in the graph window, says what each value is, such as
*mice* or *independent experiments*: `@stat:growth-t/n` then prints "*n* = 4 mice per group", and
the statistics paragraph and the reporting form say it.

**Data** in the module editor lists each dataset with its tests and results. **Add data…** adds a
dataset without a graph, for numbers in the text alone. **Data and tests…** opens its data and
tests.

**Statistics paragraph**, under **Data**, writes a Methods paragraph on the paper's statistics at
the cursor in the text: the app and its version, each test with the figures that show it, that P
values are two-sided, how comparisons were corrected, what the graphs show, the significance
level and what n counts. Passages in square brackets, such as how the data were checked against
each test's assumptions, ask for what the analyses cannot tell; fill them in, and edit the
paragraph as any text. Insert it in a methods part to send it to the Methods section (see
[Methods and discussion parts](#methods-and-discussion-parts)).

**Reporting form…** lists, for each test of the paper, the items of the statistics section of a
journal's reporting form, such as Nature Portfolio's reporting summary: the sample size and what
it counts, distinct samples or repeated measurements, the test and whether it is one- or
two-sided, covariates, assumptions and corrections, the test statistic, the estimate with its
95% CI, exact P values and the effect size. **Copy** puts a test's items on the clipboard, and
**Copy all** those of every test, to paste into the journal's form.

#### Choices of a mixed-effects model<a id="mixed-model-df"></a>

The nested t test, the nested one-way ANOVA and the mixed-effects analyses of repeated measures
fit a mixed-effects model by REML. Under the test, two menus offer the choices Prism 11.2 offers
for such a model, and **Which method?** beside them explains each choice.

**Degrees of freedom.** The model's t and F tests need a number of degrees of freedom that the
model can only approximate. Three methods approximate it:

- *Kenward–Roger* (the default, as in Prism 11.2) corrects the standard errors and the degrees of
  freedom for the variances being estimated from the data. It suits few subjects, unequal numbers
  and missing values best, and gives the results of SAS (`DDFM=KR`) and R's pbkrtest.
- *Satterthwaite* corrects the degrees of freedom alone. It gives the results of R's lmerTest, and
  of Modular Papers 1.4.1 and earlier, which offered no other method.
- *Legacy* takes whole numbers from the design, as Prism did before 11.2: the subjects less the
  groups for the nested tests; for repeated measures, the values less the model's fixed effects
  and the subjects' degrees of freedom (Prism's *within cells*), with the subjects less the groups
  for the groups' effect of a two-way analysis. Every comparison takes the test's number. It suits
  complete, balanced data alone: with missing values or unequal numbers, its P values are too
  small.

On complete, balanced data the three methods agree, and match repeated-measures ANOVA. By
Kenward–Roger or Satterthwaite, each comparison after the test has degrees of freedom of its own,
so they can be fractions, such as *t*(7.43) = 3.12. The method goes into the test's method, and so
into the Methods paragraph, as in *nested one-way ANOVA (mixed-effects model, REML, Kenward and
Roger's degrees of freedom)*.

**Variance of zero.** When the subjects differ less than their values do, the variance between
subjects is estimated as zero, a singular fit, and the notes say so. **If subjects do not differ from
each other (variance of zero)** chooses
what the model does then:

- *Keep the term, with its variance at zero* (the default, as in Prism and R's lme4) keeps the
  subjects in the model. Kenward–Roger's and Legacy degrees of freedom still count subjects;
  Satterthwaite's count every value.
- *Remove the term: ordinary ANOVA* drops the subjects from the model, which leaves ordinary ANOVA
  of every value, on the values less the groups' degrees of freedom. Each value then counts as a
  replicate, so choose it only where the design gives a reason to treat the values as
  independent.
- *Allow a negative variance (as SAS's NOBOUND)* lets the estimate fall below zero, where the
  subjects' values agree less than independent values would. On complete, balanced data it gives
  the result of classical ANOVA, as SAS does with `NOBOUND`. The notes give the negative estimate.

On data whose variance between subjects is above zero, the three choices give the same result.
Prism offers a fourth choice, to remove a term only when every interaction with it is also at
zero; it applies to models with several random terms, and the app's models have one, the
subjects'.

**Which method?** opens a guide to both choices: what each one does and when it suits, the test's
result by each method of degrees of freedom on the data at hand, what in the data makes the
methods differ (unequal numbers of values or subjects, few subjects, missing values, a variance of
zero) and whether the choice of a variance of zero applies. It suggests Kenward–Roger, and **Use
Kenward–Roger** sets it. The guide suggests; the test stays the one you choose. Choose the method
before you read the result, and name it in the Methods.

**Sphericity.** Repeated-measures one-way ANOVA of complete subjects assumes that the differences
between every pair of conditions have the same variance. **Equal variation between conditions
(sphericity)** chooses how it treats that assumption: *Not assumed: Greenhouse–Geisser correction*
(the default, as in Prism) lowers the degrees of freedom by ε, which suits most repeated measures,
where conditions near in time correlate more than distant ones; *Assumed: no correction* tests on
the full degrees of freedom, which suits conditions given in random order to each subject. The notes
give ε either way. A mixed-effects model assumes the same correlation between every pair of a
subject's values, and takes no correction.

In the module's file these choices are the test's `ddf:`, `variance:` and `sphericity:` keys (see
[the file format](format.md)).

### Fit a curve<a id="fit-a-curve"></a>

**Curve fit**, under **Add a test** on XY data, fits a curve to each series by least squares,
as Prism's nonlinear regression does. The fit starts with a model that suits the data:
a dose–response curve when X spans 100-fold or more, otherwise Michaelis–Menten for a rising Y or
a one-phase decay for a falling one. **Model** lists the 25 models by family, with the equation
of the one chosen below it:

| Family | Models | Cited by default |
|---|---|---|
| Dose–response | log(agonist) or log(inhibitor) against the response or the normalized response, with a Hill slope of ±1 or a variable one; the asymmetric five-parameter logistic | EC50 or IC50 |
| Enzyme kinetics | Michaelis–Menten, substrate inhibition, allosteric sigmoidal | Km or Khalf |
| Binding | One site, specific or total; two sites; competitive binding, with the Ki by Cheng–Prusoff | Kd or Ki |
| Exponential | Exponential growth, one-phase decay and association, two-phase decay | Doubling time or half-life |
| Other curves | Gaussian, Boltzmann sigmoid, straight line, quadratic and cubic polynomials | The mean, V50, the slope or the highest-order coefficient |

**Parameters** lists each of the model's parameters with its value and 95% CI, and the values
worked out from them, such as the EC50 from LogEC50 or a half-life from the rate constant. Check
**Constant** to hold a parameter at a value, such as a bottom of 0. Otherwise the fit finds it,
from the **Start** shown in gray, which the app works out from the data; type another start when
the fit does not converge, and a **Min** or a **Max** to keep the parameter within limits.
Competitive binding needs the radioligand's concentration and its Kd, which you type as
**Given** values. The copy button beside a value copies its reference, such as `@stat:kin-fit/km`,
and **Copy** at the foot of the card copies the value cited by default, or the first series'
where each series has its own.

**Several series.** On a table of several series, **Series** lists them, each checked, and the
fit reads those checked. Each series is fitted on its own, and each parameter lists each series'
value, with its own copy button: `@stat:kin-fit/wt/km`, by the series' reference name. Check
**Shared** beside a parameter to fit it as one value for every series, as Prism's shared
parameters are: the series are then fitted at once (a global fit), the parameter shows one value,
cited as `@stat:kin-fit/km`, and the card gives the global fit's goodness. Share a parameter the
series have in common, such as one Hill slope for three curves or one Km for two states of an
enzyme, so that the others are compared on a curve of the same shape. A parameter held
**Constant** has one value already, and so is not shared. The graph draws each series' curve in
the series' color.

**Compare with another model** fits a second model to the same points and says which fits better, as
Prism's comparison of models does: the extra sum-of-squares F test where one model is a special case
of the other, such as Michaelis–Menten and the allosteric curve, or one site and two sites, and AICc
otherwise. The fuller model is preferred by the F test where P < 0.05, and by AICc the model with
the lower AICc, with the probability that it is the better. On several series, check a parameter
under **Test whether these differ between the series** to test whether, say, the LogEC50 differs
between them: the fit with a value for each series against the fit with one for all. The card names
the fit preferred with the test, which `@stat:kin-fit/comparison` cites; with the F test,
`@stat:kin-fit` prints its P, and `@stat:kin-fit/full` its F and P. A fit compares with another
model or between its series, one at a time.

**List each series’ values as data**, on the card of a fit of several series, makes a dataset of
each series' fitted value, as Prism's table of the results of many fits: say each experiment's
LogEC50, a series each, to compare the genotypes across experiments. The series are grouped by
their names: series whose names differ only by a closing number share a group, so WT 1, WT 2 and
WT 3 go in the group WT, and the window opens the new
dataset with a test suited to its groups. **Value** chooses the value: by default the one the fit
cites, or its log where it is worked out from a log, as the LogEC50 is, because the logs of
potencies spread evenly and the tests assume they do. The grid shows the values read only; they
follow the fit and its data. Graph, test and cite them as any dataset: `@data:kin-fit-values/wt`
prints the wild type's mean ± SD, and the Methods say the test read "the LogEC50 fitted to each
series". **Exclude value** on a series' value leaves that series out.

**Standard curves.** To read samples from a standard curve, as from an ELISA, a BCA assay or a
qPCR dilution series, put each sample in a row of the XY table with its Y values and its name in
the X column, such as Control 1, or leave X empty. Fit the standards with a curve that suits
them, such as log(agonist) vs. response, variable slope for an ELISA, and the card lists each
sample under **Unknowns** with the X the curve gives its mean Y and a 95% CI, with a copy button:
`@stat:elisa/x/control-1`. Rows of the same name are one sample's replicates. Type the samples'
**Dilution**, and each X and its CI are multiplied by it. A sample beyond the standards is read
and marked extrapolated, and one whose Y the curve never reaches, above its top or below its
bottom, says so in place of a value; dilute it and measure it again. **List the unknowns as
data** makes a dataset of the samples' X, grouped by name: samples whose names differ only by a closing number share a group
(Control 1 and Control 2 go in the group Control), to graph and test, as a dataset of each series' values is.

**Weights** weight each point by 1/Y, 1/Y², 1/X or 1/X², for data whose scatter grows with Y or X.
**How to find the confidence intervals** offers a quick way (asymptotic, as Prism and R do it) and a
more accurate one (profile likelihood), which suits few points. **Shaded band around the curve**
draws where the true curve probably lies (the 95% confidence band), or where 95% of new points would
fall (the prediction band). **Curve from X** and **To** draw the curve over a range of your own,
wider than the data, which widens the X axis to hold it. A model on the log of the dose, such as
log(agonist), is fitted on the logs of the doses, as a dose–response curve is.

**Your own equation…**, at the foot of **Model**, fits a curve you write, such as
`Y = Vmax * X^h / (Khalf^h + X^h) + NS * X`. Write X for the data's X and name each parameter
with letters, digits and _; use + − × ÷ (`*`, `/`) and ^, parentheses, and log (base 10), ln,
exp, sqrt and abs. Press Enter, or leave the field, and the card shows the equation set as
mathematics and lists its parameters. Parameters named as the models name them, such as Top,
Bottom, Y0, EC50, LogEC50, Km, Kd, HillSlope or K, start from the data; give any other name a
**Start**, and until you do the card says which parameters need one. The reference of a
parameter is its name in lower case, such as `@stat:kin-fit/khalf`, and **Copy** cites the first
parameter of the equation. The equation is fitted on X as it is, so a dose–response curve of
your own takes the logs of the doses in X, or names the dose itself in the equation.

Under the parameters, the card says how the fit ended: *The fit converged*, or, in orange,
ambiguous (the data leave a parameter undefined), stopped at a limit, or not converged, each with
what to try. R², Sy.x, the sum of squares with its degrees of freedom, and AICc follow. The
**Residuals** graph, under **Graph**, draws each point less the curve against X: points scattered
evenly about zero suit the model, and a run of points on one side asks for another one.

**Checks of the fit**, at the foot of the card, test whether the curve suits the data, as Prism's
diagnostics of a fit do. The **runs test** counts the runs of points above and below the curve,
in the order of X: a small P says the points stay on one side of the curve for longer stretches
than chance explains, so the curve misses a pattern in the data. The **replicates test**, on data with replicates at some X, compares the points'
scatter about the curve with their scatter about the means of their replicates: a small P says
the model may not suit the data. **Normality of the residuals** is the Shapiro–Wilk test of the
points less the curve, which the fit assumes to be normal. A check with P below 0.05 is shown in
orange and adds a note. Each has a copy button: `@stat:kin-fit/runs`, `@stat:kin-fit/replicates`
or `@stat:kin-fit/normality` prints, say, "7 runs, P = 0.61".

**Leave out points that lie far from the curve (robust fit)** finds outliers by ROUT, the method of
**Identify outliers**: the curve is fitted so that a few wild points barely move it, and each point
far from it is an outlier. **Strictness Q (%)** is 1 unless you type another number, and a smaller
one leaves out fewer points. The outliers are left out
and the rest fitted by least squares, as Prism does; the card lists them, and the graph draws
them open and leaves them out of the means. With no outlier, the fit is the least-squares fit.
Each series is judged on its own; with shared parameters, every point together. The Methods say
"outliers found by ROUT (Q = 1%) and left out". Keep the points you have reason to doubt in the
data, and let the method, not the eye, decide.

A paper with a curve fit is format 3: saving the first one says so, and co-authors then need
Modular Papers 1.3 or later to open the paper. Most of what 1.4 adds makes a paper format 4, for
Modular Papers 1.4 or later: an XY table of means, the lognormality test, the error bars of the
median with its interquartile range or of the geometric mean, its transform steps, tables of many
variables and of parts of a whole with their tests and graphs, and its new tests of other tables.
Bars stacked or drawn across, broken axes, a right Y axis, the number at risk and series from
other datasets keep the paper's format: version 1.3 draws such a graph without them.

### The models<a id="the-models"></a>

Each model's card names its parameters, and the copy button beside each copies its reference.
Report the value the card cites by default with its 95% CI, the model by its name, which the
Methods give (`@stat:id/method`), and the number of points or replicates fitted. Report a value
on the scale it was fitted: an EC50 fitted as its log has a CI that is not symmetric about it.

- **Dose–response.** Bottom and Top are the plateaus of the response, and LogEC50 (LogIC50 for an
  inhibitor) the log of the dose halfway between them; the EC50 is 10 to that power. HillSlope
  says how steep the curve is: 1 for a single binding step, above 1 for a steeper one. Report the
  EC50 or IC50 with its CI, and the Hill slope where it differs from 1; compare potencies between
  groups on the LogEC50, whose spread is even. The normalized models take a response from 0 to
  100% and fit only the LogEC50 and the slope; the asymmetric five-parameter logistic adds S, the
  asymmetry, for a curve that bends more at one end, and needs many doses.
- **Enzyme kinetics.** Vmax is the maximum velocity and Km the substrate concentration at half of
  it, in the units of X: report both with their CIs. Substrate inhibition adds Ki, the
  concentration at which the substrate inhibits the enzyme. The allosteric sigmoidal curve reports
  Khalf in place of Km, and h, the Hill slope, above 1 for positive cooperativity.
- **Binding.** One site, specific binding gives Bmax, the binding at saturation, and Kd, the
  radioligand concentration that binds half the sites; total binding fits the nonspecific slope
  and the background beside them. Two sites gives a Bmax and a Kd for each, high and low affinity.
  Competitive binding gives the IC50 and the Ki by Cheng–Prusoff, from the radioligand's
  concentration and Kd that you give: report the Ki, with the radioligand's values in the Methods.
- **Exponential.** Y0 is Y at the start and K the rate constant, in the reciprocal of the units of
  X; report the half-life or the doubling time, ln 2 / K, which reads more plainly than K. One-phase
  association and decay add the plateau; two-phase decay gives a half-life for each phase and the
  percent of the fall in the fast one. Where K's CI reaches zero the half-life has no upper limit,
  and the card says so.
- **Other curves.** The Gaussian gives the X of the peak (Mean), its width (SD) and its height
  (Amplitude). The Boltzmann sigmoid gives V50, the X halfway between Bottom and Top, such as the
  voltage of half activation, and its slope factor. The straight line gives YIntercept and Slope.
  Polynomials give a coefficient for each power of X: report the curve and the fit's R², or compare
  it with the straight line, rather than the coefficients alone, which seldom mean much on their own.

### Straight lines<a id="straight-lines"></a>

**Linear regression** fits one series' line, with its slope and 95% CI. For more, choose
**Curve fit** and the **Straight line** model, under **Other curves**, which gives the line of each
series with its YIntercept and Slope, the bands and the checks of any curve fit:

- **Compare slopes.** On two or more series, check Slope under **Test whether these differ between
  the series**: the F test of a slope for each series against one for all, each series with its
  own intercept, as Prism compares slopes. Where the slopes do not differ, check **Shared** beside
  Slope and test YIntercept instead, to ask whether the parallel lines sit at different heights.
- **Through the origin.** Check **Constant** beside YIntercept and leave it at 0, for a line that
  must pass through zero, such as a response to no stimulus.
- **A line or a curve?** **Compare with another model**, a quadratic, tests whether the points bend:
  the F test prefers the quadratic where P < 0.05.
- **Read X from Y.** Rows with a Y and a name in place of X are read from the line, as from any
  standard curve, such as a BCA assay's.

**Deming regression**, under **Add a test** on XY data, fits a line when X as well as Y is measured
with error, as when two methods measure the same samples: linear regression assumes X has no error,
which pulls the slope toward zero. It gives the slope and the Y intercept with their 95% CIs, by the
jackknife; two methods agree where the slope's CI includes 1 and the intercept's includes 0. **Error
of the Y method ÷ error of the X method (SD)** is 1 when both methods are equally precise. When they
differ, type the ratio of their SDs, from replicates of each method. The graph draws the line
without a band. `@stat:methods/slope` and `@stat:methods/intercept` cite them.

**Bland–Altman analysis**, under **Add a test** on a column table of two methods that measured
the same samples, each sample on a row with **Matched rows** checked, asks how closely the methods
agree, as Prism's Bland–Altman analysis does. For each sample it takes the difference between the
methods, the first column less the second; under **Compare**, their ratio or their difference as
a % of their average suit methods whose differences grow with the values. It gives the bias, the
mean difference, with its 95% CI, and the 95% limits of agreement, the bias ± 1.96 SD, between
which the methods differ for about 95% of samples. Whether limits that wide are close enough for
one method to replace the other is for you to decide, before you look. The **Bland–Altman plot**
draws each sample's difference against the average of its two values, with a solid line at the
bias and dashed lines at the limits, each named at the right with its value.
`@stat:peak-flow-agreement` prints the bias with its CI, and `/lower` and `/upper` the limits.

**Parts of a whole.** A table of parts of a whole holds a part on each row, its name in column A,
and a whole in each column, such as the cells counted in each phase of the cell cycle in a
control sample and a treated one. Choose *Parts of a whole* under **Table**; a value below 0 or
an empty cell counts as 0. **Fraction of total**, which **Add a test** suggests, gives each part's
percentage of its whole, as Prism's analysis does, and when every value is a count, each
percentage's 95% CI by Wilson's score method. The **Chi-square goodness-of-fit test** asks
whether one whole's counts, chosen under **Test**, follow the proportions under **Expected
proportions**, one for each part in the table's order, such as 9, 3, 3, 1 for a cross, or equal
proportions when it is empty. The **Pie chart** draws a pie of each whole, or those **Series**
chooses, each part a slice clockwise from the top with its percentage in it, or beside the pie
with a line to its slice when the slice is too thin; the **Donut chart** draws a ring; and
**Stacked bars to 100%** draws a bar of each whole, its parts stacked in the table's order. Most
readers compare lengths more accurately than angles, so stacked bars suit wholes compared side
by side. `@stat:cycle-fractions/treated/g1` prints a part's percentage with its CI.

### Regression on many variables<a id="regression-on-many-variables"></a>

A table of many variables holds a row per subject, such as a patient or a mouse, and a column per
variable measured on it: choose *Many variables (a row per subject)* under **Table**, or open a
file laid out so, which the app reads as such. **Variables** lists each column with its kind:
*Number*, *Category*, *Yes or no*, or *Names the subjects*. Under **Compared with**, a
category's reference is the level its other levels are compared with, the first by default, and
a yes-or-no variable's choice, such as *No is no*, is the value that counts as no. The
**Scatter of two variables** graph draws one against another, a point for each subject, and
**Color by** colors the points by a category or a yes-or-no variable.

**Multiple linear regression**, under **Add a test**, fits an outcome of numbers to several
predictors at once, so that each predictor's coefficient is its effect with the others held
constant: Age's coefficient is how much the outcome rises with each year of age, in subjects of the
same sex and stage. Choose the **Outcome**, and check the variables that may
explain it, called predictors; each subject with a value
of each counts, and the card says how many were left out. A category gives a term for each level
but its reference, compared with the reference, such as Stage: III vs I. **Add interaction** adds
the interaction of two predictors, where the effect of one depends on the other, such as an effect
of age that differs between women and men.

The card lists each term with its coefficient, 95% CI and P, and the model's R², adjusted R² and
F test, whose P is the test's. Copy a term's reference with the button beside it:
`@stat:glucose-model/age` prints Age's coefficient with its CI, `/p` after it the P alone, and
`/full` the coefficient, its CI, its t test and P. The variance inflation factors say how much each
predictor overlaps the others: above 5, its coefficient is hard to tell from theirs, and the card
says so. Under **How much each
predictor matters**, the card tests the model without each predictor in turn,
all of a category's levels at once, such as Stage: `@stat:glucose-model/stage/test` prints *F*(2,
23) = 8.97, *P* = 0.0013. The results match R's `lm`, `drop1` and car's `vif`.

**Multiple logistic regression** models an outcome of yes or no, such as whether each patient
responded, and **Poisson regression** an outcome that counts events, such as the infections of
each patient, on the predictors you check, as above. Each term's estimate is an odds ratio or a
rate ratio: how many times the odds of a yes, or the rate of events, multiply with each unit of a
number, or at a level of a category against its reference. Its 95% CI comes from the profile
likelihood, as R's `confint` gives it, and its P from the Wald z test, as R's `summary` gives it;
each predictor dropped from the model is tested by the likelihood-ratio test, and the test's P is
that of the whole model against none. A logistic model gives the area under its ROC curve, with
DeLong's 95% CI, and the **ROC curve** graph draws it. A Poisson model gives its dispersion: above
1.5, the counts vary more than the model allows, its CIs are too narrow, and the card says so.
The card also warns when the rarer outcome has fewer than 10 subjects for each term, as odds
ratios from so few lean away from 1, and when a predictor separates the outcomes, as when every
treated mouse survived. The results match R's `glm`, `confint`, `drop1` and pROC.

**Cox proportional-hazards regression** models the time to an event, such as death or relapse,
on the predictors you check. Choose the **Time to the event**, such as Days, and
**Whether the event happened**, a
yes-or-no variable whose yes is the event; a subject without it is censored at the end of its
time. A column titled *Censored* reads the other way in a survival table and here: its 1 is a
censored subject and its 0 an event, and the app tells you so. Each term's estimate is a hazard
ratio: how many times the rate of the event multiplies with each unit of a number, or at a level
of a category against its reference, at any time of the follow-up. Its 95% CI and P come from the Wald test, as R's `coxph` gives them, with Efron's
method for times that tie; the test's P is the likelihood-ratio test of the whole model, and the
card adds the number of events and the concordance, the share of pairs of subjects in which the
one with the higher risk had the event first. Under **Whether each hazard ratio stays the same over
time (proportional hazards)**, the card gives the test of R's `cox.zph`: a small P
means the hazard ratio changes with time, and the one the card gives is an average over the
follow-up. `@stat:survival-model/ph` prints the test of the whole model. The card warns when fewer
than 10 events come to each term, and when a hazard ratio runs off to 0 or infinity, as when no
treated mouse died.

The **Forest plot** draws a regression's terms, one row each: the estimate as a square, its 95% CI
as a line and its value on the right, beside a dashed line of no effect, at 1 for odds, rate and
hazard ratios, on a logarithmic axis, and at 0 for the coefficients of a linear model. Check
**Show on graph** on the regression it draws. The **Residuals** graph of a table of many variables
draws a multiple linear regression's residuals against its fitted values: scattered evenly about
zero, they suit the model; a curve or a funnel in them asks for a transform or another predictor.

**Multifactor ANOVA** compares an outcome of numbers across the groups that two or more factors set,
such as sex, diet and strain, as Prism's multifactor ANOVA does: three-way ANOVA, and ANOVA with
more factors. Choose the **Outcome** and check the factors, each a category or a yes-or-no variable;
a number becomes a factor once **Variables** sets it as a category, such as a year. The card gives
the main effect of each factor and each interaction, such as Sex × Diet, with its F test and partial
η², and the F test of the whole model, whose P is the test's. Each effect is tested by its type III
sum of squares, which holds the other effects constant when the groups differ in size, as R's
`car::Anova` with sum-to-zero contrasts gives it. **Test whether factors change each other's effect
(interactions)** leaves out the interactions of three or more factors, or all of them, when a
combination of levels has no subject, as the card then asks. `@stat:mass-anova/sex:diet/full` prints
the interaction of sex and diet, such as *F*(2, 315) = 7.92, *P* = 0.00044, and `/sex/effect` the
partial η² of sex.

**Correlation matrix** gives the correlation of each pair of the number variables you check under
**Variables**, such as age, glucose and dose, as Prism's correlation matrix does: Pearson's r
with its 95% CI and P, or, under **Correlation**, Spearman's ρ of the ranks, for a relation along
a curve or values far from the rest. Each pair counts the subjects with a value of both, so a
missing value leaves out only its own pairs, and the card says when the pairs' n differ. The card
lists each pair with its r, P and n: `@stat:cohort-correlations/age:glucose-mm` prints the r of
age and glucose with its CI, `/p` after it the P alone, and `/full` both, such as *r* = 0.583
(95% CI 0.275 to 0.782), *P* = 0.00091. The results match R's `cor.test`. With ten or more pairs,
the card's reading warns that some P below 0.05 come by chance alone.

The **Heat map** draws a correlation matrix as a square of cells, a row and a column for each
variable: each cell's color runs from the first color under **Style** at −1, through white at 0,
to the second at +1, with its r printed where it fits, and a color bar beside the square gives
the scale.

**Principal component analysis** sums up the number variables you check under **Variables** in a few
components, each a weighted sum of them, the first holding as much of their variance as one can, the
second as much of the rest, and so on, as Prism's PCA does. **Put all variables on the same scale
(standardize)**, on by default, scales each to a mean of 0 and an SD of 1, so that variables in
different units weigh alike; unchecked, each is only centered, and the larger values weigh more.
Each subject with a value of each variable counts. **Components to keep** keeps those whose
eigenvalue is above 1 by default, Kaiser's rule, or the first so many. The card lists each
component's eigenvalue and share of the variance, and each variable's loading on the components
kept: for standardized values, its correlation with the component. `@stat:cohort-pca/pc1/variance`
prints PC1's percentage of the variance, `/pc1/eigenvalue` its eigenvalue and `/pc1/age` the loading
of age; the results match R's `prcomp`, with each component's largest coefficient made positive, as
a component's sign is arbitrary.

The **Scree plot** draws each component's eigenvalue in order, the components kept filled, with
a dashed line at the cut of Kaiser's rule. The **Biplot** draws each subject's scores on PC1 and
PC2, with an arrow for each variable's loadings on the two; **Color by** colors the points by a
category, such as sex. Variables whose arrows point the same way rise and fall together.

**Hierarchical clustering** groups the subjects that are alike in the number variables you check
under **Variables**, as Prism's cluster analysis does. It joins the two nearest subjects, then
the two nearest subjects or clusters, and so on until one cluster is left, by Euclidean distance
between their values, each on the same scale as for a PCA.
**How to compare two clusters (linkage)** sets how far apart two clusters are: by their two most
distant subjects (complete, the default), their two closest (single), the average of every pair
(average), or how much joining them adds to the spread within clusters (Ward's). **Number of
clusters** cuts the tree into so many clusters, and the card
lists their subjects: `@stat:cohort-clusters/cluster-1/n` prints the number in the first. The
trees, and the clusters cut, match R's `hclust` and `cutree`.

The **Heat map** of a hierarchical clustering draws a row for each subject and a column for each
variable, each in the order of its tree, with each cell's value colored from the first color
under **Style** through white at 0 to the second; the subjects' tree runs down the left and the
variables' across the top. With clusters cut, a strip of their colors runs beside the rows, with
a key under the color bar.

**K-means clustering** divides the subjects into the **Number of clusters** you choose, 2 by
default, each subject in the cluster whose mean is nearest, as R's `kmeans` does from 25 starts,
keeping the clusters with the least spread within them. The card lists each cluster's subjects
and its mean of each variable, in the variable's own units, and the share of the variation
between the clusters: `@stat:cohort-kmeans/cluster-2/age` prints the mean age of the second
cluster, and `/between` the share. A **Biplot** that shows a k-means clustering, or a tree cut
into clusters, beside its PCA colors each subject by its cluster.

**Simple logistic regression**, under **Add a test** on XY data, reads each Y as 0 (no) or 1
(yes), such as whether each animal responded at its dose, and gives the odds ratio for each unit of
X with its 95% CI, the likelihood-ratio test and the area under the ROC curve. **Show on graph**
draws the probability of a yes as a curve through the points.

### Statistics in the legends<a id="statistics-in-the-legends"></a>

Journals ask each legend of a graph to say what the error bars show, the n of each group and what
it counts, and the test. Problems reads the legend of each figure drawn from data, and of each
graph panel, in the forms people write them, such as "n = 6", "six mice", "three independent
experiments", "mean ± SEM", "error bars show the SD" or "Welch's t test", and names, as
information, what it leaves out. **Add to the legend**, beside such a problem, adds the missing
items at the end of the legend, as references that print the values: `@stat:growth-t/n` and
`@stat:growth-t/method`. Where brackets show stars, Problems also asks for the exact P value, in
the legend or the text; choose **P values** under **Show significance as** to print it on the graph. A
test that treats matched rows as independent groups is a warning, with the test that uses the
pairing.

### Results in the text<a id="results-in-the-text"></a>

Type a test's reference in the text, and the paper prints its result in the journal's style;
when the data change, the text changes with them. The button under a test that shows its
reference, such as **@stat:growth-t**, copies it. To pick a result from a list, click
**Reference** in the toolbar and then **Results**: **Insert reference** lists every test,
comparison and group with the value it prints. Typing **@** offers the same results as you
write.

| You write | The paper prints |
|---|---|
| `@stat:growth-t` | *P* = 0.0031 |
| `@stat:growth-t/full` | *t*(5.84) = 4.21, *P* = 0.0031 |
| `@stat:growth-anova/hypoxia-vs-normoxia` | That comparison's adjusted *P* |
| `@stat:growth-t/method` | Welch's two-tailed *t* test, with the steps of **Transform** when it has them: "… on log10-transformed values" |
| `@stat:growth-t/n` | *n* = 4 per group, or *n* = 4 mice per group with **What n counts** set to mice |
| `@stat:growth-t/estimate` | The difference of means with its 95% CI, or a slope, EC50 or odds ratio |
| `@stat:growth-desc/hypoxia/median` | 32.6, a statistic from **Descriptive statistics** (also `n`, `mean`, `sd`, `sem`, `ci`, `p25`, `p75`, `min`, `max`, `range`, `gmean`, `gmean-ci`, `cv`, `skewness`, `kurtosis`) |
| `@stat:genes-rows/gapdh` | A row of multiple t tests: *q* = 0.0042, or its adjusted *P* |
| `@stat:genes-rows` | 12 discoveries in 2000 rows |
| `@stat:outcome-fisher/relative-risk` | 2.00 (95% CI 1.17 to 3.69); also `odds-ratio` |
| `@stat:dose-auc/drug` | The area under the curve of the series Drug, with its 95% CI; `drug/peak-2` the area of its second peak |
| `@stat:growth-t/effect/full` | *d* = −7.70 (95% CI −12.3 to −3.13), the test's effect size; `/effect` alone prints the number and its CI |
| `@stat:growth-t/effect/g` | Another of the test's effect sizes, here Hedges' g; `@stat:growth-2way/interaction/effect` gives an effect of a two-way ANOVA |
| `@stat:growth-anova/trend/full` | slope 0.247 (95% CI −0.0390 to 0.533), *t*(27) = 1.77, *P* = 0.088, with **Test for linear trend** |
| `@stat:stages-log-rank/trend/full` | χ²(1) = 3.15, *P* = 0.076, a survival test's **Test for trend** |
| `@stat:cohort-correlations/age:glucose-mm` | 0.583 (95% CI 0.275 to 0.782), a pair of a **Correlation matrix**; `/full` adds *r* and *P* |
| `@stat:cohort-pca/pc1/variance` | 59.4, the percentage of the variance that PC1 holds; also `pc1/eigenvalue`, `pc1/cumulative` and `pc1/age`, a loading |
| `@stat:cohort-kmeans/cluster-2/age` | 69.0, the mean age of a k-means cluster; also `cluster-2/n`, its subjects, and `between`, the % of the sum of squares between the clusters |
| `@stat:peak-flow-agreement/lower` | −78.1, the lower limit of agreement of a Bland–Altman analysis; also `upper`, `sd`, and `bias` with its CI |
| `@stat:cycle-fractions/control/g2-m` | 18.4% (95% CI 15.2 to 22.0%), a part's percentage of a whole by **Fraction of total**; with one whole, `@stat:cycle-fractions/g2-m` |
| `@data:growth/hypoxia` | 32.8 ± 1.5, the group as **Values in the text** sets |
| `@data:growth/hypoxia/n` | 4 (also `mean`, `sd`, `sem`, `median`, `min`, `max`) |
| `@data:cells/knockout/n` | 5 subjects (18 values), for nested data, whose group summaries are of the subjects' means (also `subjects` and `values`) |

The journal sets how P values are written: *Nature* writes *P* = 0.012, *PLOS ONE* *p* < 0.001.
Without a journal, choose the style in ⚙ → **P values**. A P value has two significant digits,
or more where two would round it up to a threshold of the stars, so 0.0496 prints as 0.0496 beside
its \*. A result the app cannot compute, such as a test of a group that left the file, prints
"??" and shows in **Problems**.

A group's name in a reference is in lowercase, with a hyphen in place of each space. Greek letters
and signs are spelled out, so IL-1α is `il-1-alpha` and −1 is `minus-1`. The copy buttons write
these names for you. **Problems** tells you when a reference from an earlier version fits several
groups, and lists the names to choose from. It also tells you when such a reference now prints
another result: `1` once stood for −1 as well, and now stands for 1.

### Add tables

Under **Tables**, click **+ Add table**, give it an id starting with `tbl:` and a caption,
then either:

- **paste or type a Markdown table** in the box, or
- **paste cells from Excel**, Numbers or Google Sheets into the box: they become a table, with
  the first row as its header, or
- type the name of a **CSV file** (e.g. `rates.csv`) that you have saved in the module's
  folder. The folder path is shown at the top of the editor. Excel and R can save CSV
  directly; the first row becomes the header, and numeric columns are right-aligned.

Columns of means with their spread, such as `43.8 ± 2.1`, line up and keep the ± with its
numbers on one line.

**Notes** under the table hold its abbreviations and footnotes, such as *μ, growth rate;
λ, lag time*, and print in small type below it. **Landscape page** prints a wide table on a
page of its own turned sideways: in Word, the table and its notes get a landscape section, and
the PDF turns that page.

### Methods and discussion parts

Choose **Insert → Methods part** above the text box. This inserts an empty part and puts the cursor
inside it:

```markdown
::: {.part name="methods"}
Write the methods for this result here.
:::
```

Put the methods for *this* result inside. In the Methods section it gets the module's title
as its subheading; to use a different one, add a title to the first line:
`::: {.part name="methods" title="Growth assays"}`. In every document that has a Methods
collector, the paragraph is moved there automatically, in the same order as the results.
**Insert → Discussion part** works the same way for points specific to this result.

You can invent other part names too (e.g. `limitations`, `data`). Any part a document does
not collect simply stays inside the module text.

### Status and tags

**Status** (draft / review / final) appears as a colored label on the card; use it to see
at a glance what still needs work. **Tags** make the search of the modules more useful.

### Tasks and deadlines<a id="tasks-and-deadlines"></a>

**Owner** names the author writing a module, chosen from the paper's author list, and **Due**
gives the day it is due. Set them in the **Tasks** tab of the Modules panel, with the calendar beside
the module, or in the module editor under **Details**. Both are saved in the module file, next to
its status, so co-authors who share the folder see them as soon as it syncs. A module is done
once its status is **final**.

The **Tasks** tab in the Modules panel lists the modules still to finish. **By owner** groups them
under each author, the soonest due first; **By date** sorts them into past due, due within 7
days, due later and no due date. Each row shows the module's status and how its date stands,
such as "3 days left" or "2 days late", and a click opens the module. The tab lists the modules
of every document, and modules outside the documents that have an owner or a due date.

A module due within a week shows its date on its card in the outline, and a module past its
date and not yet final appears in **Problems**. The dates follow your computer's calendar.

## 6. Arrange the paper<a id="arrange-the-paper"></a>

All of this happens in the **Outline** and is saved to the document file as soon as you let
go.

### Sections

- **Add a section:** click **+ Section** below the outline, type its name, press Enter.
- **Rename:** double-click the section name (or use its **⋯** menu → *Rename*).
- **Reorder sections:** drag the **⋮⋮** handle at the left of the section header.
- **Show module titles as subheadings:** choose *Module titles as subheadings* in the section's **⋯**
  menu, typical for Results ("Hypoxia accelerates early growth" as a subheading above each result).
- **Collapse** a long section with its arrow.
- **Remove a section** via **⋯** → *Remove section*. This only takes it out of the
  document; your modules are kept. The message that follows offers **Undo**.

### Add modules to the document

- **Drag** a card from the Modules panel into a section. A placeholder shows where it will land,
  and its figure numbers already appear while you hover.
- Or click **+** on a module's card there to append it to the end of a section: the section with
  the same name as the module (a "Discussion" module goes to Discussion), Results for result
  modules, otherwise the last section.

The panel lists the modules that this document lacks first, each with its **+**. The modules
already used here stand below them, a line each, under **In this document** (a module can appear once
per document). Click that heading to fold them. A search looks through both. The **Unused** filter
shows the modules not yet in this document alone.

### Reorder and move

- **Drag** a card by its body or its **⋮⋮** handle, within a section or into another one.
- **With the keyboard:** press Tab until a card's **⋮⋮** handle is focused, press
  **Space** to pick it up, use the **arrow keys** to move it, and press **Space** to drop it
  (**Esc** cancels).
- Remove a module from this document with the **×** on its card. The module stays in the
  Modules panel and in your other documents.
- **Undo:** after you remove a card or move it to another section, a message at the bottom right
  says what changed, with **Undo**. **⌘Z** (**Ctrl+Z** on Windows and Linux) undoes the
  latest outline changes one by one, while the cursor is outside the text fields and no editor
  is open. A change a co-author makes to the outline meanwhile clears what there is to undo.

### The supplement

Drag a result into **Supplementary information** at the bottom of the outline. It is
printed after the references, and its figures and tables are numbered S1, S2, …. Drag it
back up and it becomes a main result again, with all numbers updated.

### Collectors

A **collector** card ("Collects 'methods' parts") gathers the matching parts from every
module in the document. New documents already have collectors for *methods* (in Methods)
and *discussion* (in Discussion). To add one, open a section's **⋯** menu and choose
*Collect "methods" parts here* (or *Collect another part…* for custom names). Collectors
can be dragged like cards: put the collector first in Methods and a "Statistics" module
after it, for example.

## 7. Check your work<a id="check-your-work"></a>

### Live numbers

Each card shows badges such as **Fig. 2**, **Table 1**, **Supplementary Fig. S1**. A badge
flashes when its number changes, so you can see the effect of a move immediately. A figure or
table the text has yet to cite is numbered where its card stands, and its badge is gray and
reads **not cited yet**; from its first citation on, that citation sets its number.

### Preview

- The preview re-renders within about a second of each change; the dot at the top turns
  green ("Up to date") when it is done. While you write in the module editor, it follows the
  text a few seconds after you stop typing, and it stays at the place you were reading.
- **Click a card** and the preview scrolls to that module and highlights it.
- **Click text in the preview** and the matching card is selected in the outline.
- Click a "Fig. 2" or a reference number in the preview to jump to it.

**Look closely at a figure.** The magnifiers at the top of the preview make the page larger or
smaller, from 50% to 800%. The text keeps its line breaks, as in Word, and the figures grow with
it. The module you are writing stays open beside the preview.

- Hold **⌘** (**Ctrl** on Windows) and turn the mouse wheel over the part of the figure you want to
  see. The page grows around the pointer. Pinching on a trackpad does the same.
- Drag a figure to move the enlarged page. The scroll bars move it too.
- Press **⌘+**, **⌘−** or **⌘0** (**Ctrl** on Windows) after a click in the preview for the next
  larger size, the next smaller size or 100%.
- Click the percentage between the magnifiers to return to 100%.

A PDF, Illustrator or TIFF figure, or one arranged from panels, first shows its usual picture. A
sharper one follows after a moment where the file holds more detail. The app remembers the size of
the preview. Exports keep their own size.

### Problems

The bar at the bottom says "None. Every figure, table, citation and number in the text was
found." when everything is consistent.
Otherwise click it to see the list. A click on a problem opens its place: the words in the text,
the figure or the table in the module editor, a field of the Title page, or a choice in Document
settings.
With a journal chosen, the bar also counts the parts of its submission checklist that are done
(see [Check the paper before you submit](#check-the-paper-before-you-submit)).
The bar also counts the integrity flags that await a confirmed explanation. The first line of
the list opens them (see [Check the integrity of pictures and data](#integrity-checks)).

| Problem | What it means | What to do |
|---|---|---|
| *fig:x belongs to module "…", which is not in this document* | You refer to a figure whose module is not in this document. It prints as "Fig. ??" | Add that module, or reword the sentence |
| *fig:x is not defined in any module* | Typo in the id, or the figure was renamed or deleted | Fix the reference (use the @ autocomplete) |
| *Citation key "…" is not in the bibliography* | Typo, or the reference is not yet in your .bib file | Cite it from Zotero or EndNote with **Insert citation**, or fix the key |
| *The entry smith2020 on line 12 of references.bib needs a closing brace…* | A `}` is missing in the `.bib` file | Open the file in a text editor and add the `}` to the entry. The app leaves the file as it is until then |
| *fig:x is not cited in the text* | Journals require every figure to be cited. Until then the figure is numbered where its module stands in the outline | Add a reference, or remove the figure |
| *Figure file "…" not found* | The image is missing from the module folder | Upload it again in the editor |
| *Add the citation style file "…" to the paper folder, or choose another style in Document settings* | The document's style file is missing: deleted, or not synced yet. The preview shows pandoc's default style until it is back | Choose another style in ⚙, or add the file; Word, PDF and HTML exports need the style |
| *Figure file "….ai" for fig:x: Re-save this .ai file with "Create PDF Compatible File" checked, or export a PDF* | Illustrator saved the file without its PDF content | Re-save it in Illustrator with the box checked, or export a PDF |
| *Figure file "….eps" for fig:x: Export this figure from Illustrator or Prism as a PDF…* | EPS files show in LaTeX PDFs only | Export a PDF and choose it for the figure |
| *Figure file "…" for fig:x has 2 pages; set page: to a number from 1 to 2* | The figure's `page:` names a page past the end of its file | Correct the page number in the module file |
| *Raw file "…" of panel y in fig:x belongs in the module's folder…* | A panel's **Raw files** row names a file that the module's folder lacks | Copy the file into the folder, or remove the name and add the file again in **Arrange panels** |
| *Panel b of Figure 2 (fig:x) shows a placeholder…* | The panel, or the whole figure, carries the **Placeholder** mark | Add the final picture, then clear **Placeholder** |
| *Figure 2 (fig:x) awaits raw files for panels b and d…* (or *awaits its data files*) | A panel that shows data names no raw file yet. The note keeps every export available | Add the files under **Raw files** in **Arrange panels**, or check **Drawing** for a schematic |
| *The Word review reviews/….json is damaged…* | Another program or a merge changed the review's file, so the Export menu leaves the review out. The paper's text stays as it is | Restore the file from a backup, or import the Word file again |
| *Source file "…" for fig:x: add this file to the module's folder…* (or *Data file*) | The figure's `source:` or `data:` names a file that the module's folder lacks | Choose the file again under the figure in the editor, or correct its name |
| *fig:x comes from BioRender, by its source link: add BioRender’s credit line to the legend…* | The figure's **Source** is a link to BioRender, and its legend leaves BioRender out | Add the credit line BioRender gives the figure, such as "Created in BioRender", to the caption (see [Figures from BioRender and other web services](#figures-from-web-services)) |
| *No included module has a "methods" part to collect* | A collector has nothing to gather yet | Informational; add methods parts or remove the collector |
| *The main text has 6,412 words; Nature Communications takes 6,000…* | The paper runs over a limit of the journal chosen in ⚙ (or of `wordLimits:`). The title, abstract, legends, figures and tables, references, keywords and running title are checked the same way, and so is an abstract shorter than the journal asks for | Shorten that part, or move material to the Methods or the supplement where the journal allows |
| *The legend of fig:x starts with a panel; Nature asks for a title for the whole figure before the panels* (or *opens with a title in plain type*, *The title of the legend of fig:x has 18 words*) | The journal chosen in ⚙ asks each main-text legend to open with a title for the whole figure: *Science* in bold, *PLOS* journals of up to 15 words, and *PNAS* an overview sentence in the legends of figures with panels | Write the title at the start of the caption, as `Growth under hypoxia.`, between `**` marks where the journal asks for bold, and shorten one that runs long |
| *Choose a journal in Document settings: "…" names none of the 14 journal profiles* | The document's `journal:` is misspelled, or names a journal Modular Papers has no profile for | Choose a journal in ⚙, or **None** |
| *growth.pdf changed after growth-edited.pdf was made from it, so fig:x shows the earlier version* | The original of an edited copy changed after **Save copy**, such as after a new export from Prism | Click **Back to the original** in the figure's row (or on the panel in **Arrange panels**), and make the changes again with **Edit drawing…** (see [Edit a figure's drawing](#edit-a-figures-drawing)) |
| *In fig:x, marks that moved with panel y stay where they are…* | Labels, arrows or shapes move with a panel the figure no longer has | In **Arrange panels**, choose the panel they belong to under **Moves with**, or **The page** |
| *res-x uses shapes, … which need format 2, but project.yaml says format 1* | Keys of format 2 typed into the module file of a format-1 paper; version 1.0 would print the figure without them | Save the module in the app, which raises the format, or write `format: 2` in project.yaml |
| *res-x uses curves fitted to data, Deming regression, datasets made from the fitted values of each series, and graphs of residuals, which need format 3, but project.yaml says format 2* | A curve fit, a Deming regression, a dataset of a fit's values or a residuals graph typed into the module file of a paper of an earlier format; version 1.2 would open the paper and fail to read it | Save the module in the app, which raises the format, or write `format: 3` in project.yaml |
| *res-x uses XY tables of means, … which need format 4, but project.yaml says format 3* | An XY table of means, the lognormality test, the error bars `iqr` or `geometric-sd`, or a transform step of 1.4 typed into the module file of a paper of an earlier format; version 1.3 would open the paper and fail to read them | Save the module in the app, which raises the format, or write `format: 4` in project.yaml |
| *fig:x prints at 180 dpi at 89mm wide…* | The picture has too few pixels for the figure's printed width; journals ask for 300 dpi | Export the image larger, or use a PDF or SVG |
| *ROS appears in res-x before it is defined…* (or *is defined again*, *is defined in res-x and used nowhere after*, *uses WGS without defining it*) | An abbreviation is used before its definition, defined twice, defined and not used again, or used without a definition | Define it where the paper first uses it, as "reactive oxygen species (ROS)", and use it after; or write the words out (see [Check the writing for consistency](#check-the-writing-for-consistency)) |
| *res-x writes “5mM”…* (or *with the letter u*, *degrees Celsius both as…*) | A number set against its unit, a u for micro, or a unit written two ways | Put a space between the number and the unit, use µ, and write each unit one way |
| *res-x writes Escherichia coli in roman…* | A species, or a gene written in italics elsewhere, is in roman here | Select it and click **I** in the toolbar |
| *The paper writes both “colour” and “color”…* | A word is spelled two ways | Choose one spelling, and use **Find in the whole paper** (⇧⌘F) to change the others |
| *alvarez2019 was retracted on 3 May 2024…* (or *was withdrawn*, *carries an expression of concern*) | After **Check references**: Crossref records a notice on the paper, from its publisher or Retraction Watch | Replace the reference, or say in the text that the paper is retracted (see [Check references](#check-references)) |
| *doi.org knows no DOI …, given for smith2020* | After **Check references**: the entry's DOI resolves nowhere, often because of a typing error | Copy the DOI again from the article's page |
| *The DOI of smith2020 leads to “…”, another title than the entry's* | After **Check references**: the DOI belongs to another paper | Copy the DOI again from the article's page |
| *smith2020 lacks the volume and pages…* | After **Check references**: the entry lacks details its citation prints | Click **Fill in from Crossref** in the References tab, or add them to the .bib file |
| *The graphical abstract is 900 × 600 pixels; Cell asks for a square of 1,200 × 1,200 pixels or more* | The picture on the Title page has fewer pixels than the journal chosen in ⚙ asks for, or another shape | Export the picture again at that size, and **Replace…** it on the Title page |
| *fig:x has text of 4.5 pt at 89mm wide…* | The figure's smallest text prints below the size the journal chosen in ⚙ asks for, or 5 pt without a journal. Modular Papers reads the text of PDF, Illustrator and composed figures at the size they print | Enlarge the text where the figure was made, or print the figure wider |
| *fig:x has lines of 0.1 pt…* or *has lines of zero width (hairlines)…* | Lines print thinner than the journal asks for, or 0.25 pt without a journal; a hairline prints at each printer's own thinnest width | Draw the lines 0.5 pt thick or more |
| *fig:x uses red (#d62728) and green (#2ca02c), which look alike to readers with red–green color blindness* | About 1 man in 12 sees the two colors as one. Every figure is checked, pictures included | Use blue and orange, or magenta and green, or tell the parts apart by shape or label as well |
| *modules/….md is a link to a place outside the paper folder* | The file is a symbolic link that leads out of the paper folder. The app leaves it out and writes nothing to it | Put a copy of the file in its place |
| *project.yaml could not be read…* | Another program holds the file, or your account may not open it. The paper shows and exports without its title, authors and settings | Close other programs that use the file, or ask its owner for access. Then open the paper again |
| *references.bib is saved in an older encoding, Windows-1252…* (or a module or an outline) | The app reads the accented letters and symbols, and every export prints them. A few older files use another encoding, and their letters then read wrong | Look at the authors' names in the reference list. If some read wrong, save the `.bib` file as UTF-8 in your reference manager. The app stores a module or an outline as UTF-8 at its next save |
| *Your saves reach the paper, but this computer could not store them in Earlier versions…* | The disk of this computer is full, or your account may not write to the app's folder | Make room on the disk. The message goes once the app stores versions again |
| *This export downloaded the picture https://…* | The text shows a picture from a website, and the export holds a copy of it | Keep a copy in the paper folder, so that every export shows the same picture |
| *The picture http://… is on this computer or its network…* | The text names a picture by an address that only your own network knows. Exports leave it out | Copy the picture into the paper folder |
| *The text of module "…" holds the HTML tag `<iframe>`…* | The tag brings in another web page or a style sheet. Exports leave it out | Show the page as a picture, or write a link to it |
| *Take the command \input out of "…"* | A PDF made by a LaTeX engine leaves out commands that can read files or run programs on your computer | Paste the text of the file into the module |
| *Line 12 starts with a tab or four spaces, so it prints as code* | An indented paragraph prints in a code font, as written | Remove the indent |
| *Line 8 joins the list item above it* | A paragraph right under a list, without an empty line, prints as part of the last item | Leave an empty line before it |
| *Line 3 still has the starter text "…"* | The example text of an earlier version is still in the module | Replace it with your text |
| *The front matter on line 2 of modules/….md has an empty line above it…* (or *has no closing --- line*) | The module file has empty lines above its first `---`, or no `---` line after its front matter, so the module's title, figures and tables print as text | Delete the empty lines, or add the closing `---` line, in the module file |
| *tbl:x has no cells yet* or *holds text that is not a table* | The table's box is empty, or holds text that prints as one line | Paste the cells from Excel into its box, or name a CSV file |
| *The module's title is empty* | The module has a title line with nothing in it; its card shows its id in gray | Give it a title, or delete the title line for a module that prints without one |
| *"…" was due on 5 December 2026, with … as its owner* | The module's due date has passed and its status is not yet final (see [Tasks and deadlines](#tasks-and-deadlines)) | Set its status to final once it is done, or give it a later date |
| *The legend of fig:x leaves out what the error bars show, n and what it counts and the test…* | The legend of a graph from data lacks what journals ask of it (see [Statistics in the legends](#statistics-in-the-legends)) | Click **Add to the legend**, or write the items in the caption, such as "Mean ± SD; n = 4 mice; Welch's t test" |
| *The legend of fig:x gives n without what n counts…* | The legend gives a number of values without saying what each one is | Write "n = 4 mice" or "three independent experiments", or fill in **What n counts** in the graph window and write `@stat:x/n` |
| *The legend of fig:x says the error bars show the SEM, but the graph draws the SD…* | The legend and the graph name different error bars | Correct the legend, or set **Error bars** in the graph window to match it |
| *fig:x marks P values with stars, but the paper gives no exact P value for stat:x…* | The brackets show stars, and neither the legend nor the text gives the P value | Choose **P values** under **Show significance as**, or write `@stat:x` in the legend or the text |
| *stat:x treats the matched rows of data:x as independent groups…* | The dataset's rows are matched, and its test compares the groups as distinct samples | Choose the test for matched data that the message names, or clear **Matched rows** if the rows hold different subjects |

### References tab

In the Modules panel, the **References** tab lists your bibliography in the order it is cited in
the current document, with its number. Uncited entries show "–", and keys cited but missing
from the .bib file are shown in red. The copy icon puts `[@key]` on your clipboard. When some
titles have capitals that a citation style could lower, **Protect capitals** above the list adds
braces around those words in the .bib file (see [Bring in your bibliography](#bring-in-your-bibliography)).
**Add by DOI or BibTeX** adds references to the .bib file (see [Add references by DOI or
BibTeX](#add-references-by-doi-or-bibtex)), and **Check references** asks Crossref whether a
cited paper is retracted and whether each DOI leads to its paper (see [Check
references](#check-references)).

### Check the integrity of pictures and data<a id="integrity-checks"></a>

Modular Papers compares the pictures of the open document and reads its data files and its text.
It raises a *flag* at each place that deserves a person's look. Click **Submit ▾ → Integrity checks…** or the
integrity line of **Problems** to see the flags. The checks run on your computer. Your files stay
there.

| Flag | What the checks found |
|---|---|
| **One picture in two places** | Two figures or panels show the same file, or two files with the same contents |
| **Two pictures look like one picture** | One picture matches another picture turned by a quarter or half turn, mirrored, shown at another size, shown with other contrast, or given a label or scale bar. The flag names the change. It also compares the grain of the two pictures. Two copies of one exposure share their grain. Two exposures of one field each carry their own |
| **One picture in two colors** | A picture in one color matches a picture in another color. A green channel shown again in magenta is one example. Colocalization takes a separate channel for each protein |
| **Two pictures share a part** | A part of one picture holds the same pixels as a part of another picture. Two crops of one micrograph that overlap are one example. A lane that two blots share is another. The flag gives the part's size and its place in each picture. It finds the part turned by quarter or half turns and mirrored too |
| **A part of a picture appears twice** | One picture holds the same pixels in two places. A band copied into another lane is one example. Ground copied over a band is another. The flag names both places. It finds a copy that is mirrored, flipped, or made brighter or darker |
| **Formulas that draw random numbers** | An Excel data file holds `RAND`, `RANDBETWEEN` or `RANDARRAY` formulas. The flag names the first such cell of each sheet |
| **Columns that repeat each other** | A column of measurements holds the values of another column: the same values, the values plus or times a constant, the values in another order, or a run of 8 or more of them |
| **The values of a file favor some last digits** | The last digits of a file's measured values lean toward some digits. An instrument spreads last digits evenly. A person who types numbers leans toward favorites. The check takes 100 or more values |
| **Columns of a file share one spread** | The standard deviations of a sheet's columns lie closer to each other than samples of that size give |
| **A typed P value differs from its statistic** | The text gives a test statistic with its degrees of freedom and a P value, such as *t*(28) = 2.20, *P* = 0.01. The statistic gives another P value. The check reads *t*, *F*, χ², *r* and *z* |
| **A typed percentage differs from its counts** | The text gives counts with a percentage, such as 7 of 15 mice (42.3%). The counts give another percentage |

Each flag shows its pictures side by side or names its files. Each place is a link to its module.

**Raw files join the checks.** The checks compare each raw picture that a panel names with every
other picture of the paper, and they read each raw table. A raw picture of one panel that matches
the raw picture of another panel raises a flag. A panel beside its own raw file passes. One raw
file that several panels name passes too, since the paper says so openly. The checks read TIFF,
PNG, JPEG, PDF and Illustrator pictures up to 256 MB. The report lists every other raw file, such
as a .czi stack, for a person to compare by eye.

**A flag asks a person to look.** Honest work raises flags too. A loading control shown under two
blots of one experiment raises a flag. A picture repeated in a summary figure raises one. A
column worked out from another column raises one too. An uncropped blot shown beside its own
crop shares a part with the crop. Values converted from another unit favor some last digits. A
P value from a one-sided test differs from the P value that the checks work out. Most pictures that appear twice arrived by a mix-up
during figure assembly. The checks show the paper's authors these places ahead of its readers.

**A flag stays in the list.** Each flag keeps its place until its files change. Each computer
works the flags out again from the paper's files. A co-author who opens the shared folder
therefore sees the same flags as you. A flag passes through three states:

1. **Open.** The flag awaits an explanation.
2. **Waiting for confirmation.** An author wrote an explanation under **Explanation** and clicked
   **Save the explanation**. The flag shows the explanation with the author's name and the date.
3. **Confirmed.** A *confirmer* looked at the files and signed the explanation with their own
   key. The paper names its confirmers.

An explanation belongs to the exact files of its flag. A changed picture or data file raises a
new flag that starts as open. A rewritten explanation takes a new confirmation. A flag opens
again when its explanation leaves the paper folder.

**Who confirms.** One person sets up the confirmers and names them. A paper with twenty authors
therefore asks this work of one or two people such as the principal investigator. The steps:

1. The person who decides on the confirmers opens **Integrity checks** on their own computer and
   clicks **Make a key…**. They enter their name and type a passphrase of 8 characters or more twice.
   The key's private half stays on that computer under the passphrase. The paper folder receives
   the public half alone. They then type the passphrase and click **Set up the confirmers as …**.
   **Add … as a confirmer** lets them confirm explanations themselves.
2. Each other confirmer makes a key on their own computer in the same way and clicks **Ask to
   confirm as …**. The folder syncs. Their name then appears under **Asking to confirm** on the
   first person's computer with the short form of their key, such as `ee6f 531f 24b9 bdda`.
3. The first person compares that short form with the short form on the confirmer's own computer
   by phone or side by side. They type their passphrase and click **Name as confirmer**.
   **Decline** removes the request. **Take off the list** ends a confirmer's part and their
   confirmations stop counting.

**Confirm an explanation.** A confirmer opens the flag and looks at its pictures or data files.
They check **I have checked this explanation** on each explanation they accept. The box empties
when that explanation changes, so a signature always covers the text they read. They type their
passphrase next to **Confirm** and click the button. A confirmation counts when all of these
points hold:

- the signature matches the key of a person on the list;
- the list itself carries the signature of the person who set it up;
- the explanation is the explanation the confirmer signed, word for word;
- the confirmer and the author of the explanation are two people. Another confirmer confirms an
  explanation that a confirmer wrote.

The signature comes from the key. The key's private half lives on the confirmer's computer. A
name typed into a file of the paper folder therefore fails the first of these checks.

**Warnings to act on.** The dialog shows a warning at the top in four cases:

- Someone set up the list of confirmers again under a new key. Ask the person who set up the
  first list. Click **Accept the new list** once they confirm that they lost their key and set up
  the list again.
- An earlier list is back in the paper folder, for example after a sync service restored an old
  file. It may name a person who was taken off the list since. Confirmations wait until you accept
  the list. Check the names with the person who set it up. That person can take a name off again.
  Click **Accept this list** once the names are right.
- The list has left the paper folder. Confirmations count again once the list is back.
- The paper names a person with your name under a key from another computer. Compare that key
  with the keys on your other computers. An unknown key means that another person signs under
  your name.

**The report.** **Report** at the bottom of the dialog downloads a Word file. The file lists each
flag with its places, its explanation and author, the person who confirmed it and the short form
of each key. Send it to anyone who asks about the checks on the paper's figures and data. **Mark
as submitted…** keeps the same report with each submission (see [Submit to a journal and
revise](#submit-to-a-journal-and-revise)).

**What the checks cover and what stays with you.**

- The checks compare whole pictures of this document with each other. They also look for parts
  that hold the same pixels. Such a part shows in files that kept their pixels since the copy
  or the crop. TIFF and PNG files keep them. A JPEG file changes its pixels at each save, and a
  part saved as a JPEG image therefore passes in most cases.
- A person looks for a part at another size, a part turned by a small angle, a spliced lane and
  a picture taken from another paper. A picture without visible noise, an enlarged picture and
  a strongly compressed picture give the part checks little to read.
- The check for a part inside one picture reads pictures of one color. A picture of several
  colors shows its channels beside their merge. The merge holds the channels' pixels a second
  time.
- The checks read columns of measurements in CSV and Excel files, and statistics typed in the
  text. They compare up to 1,500 columns of a paper with each other. The dialog names each file
  with further columns under **Files left for you to check**. Invented numbers pass when they
  repeat no other column, spread their last digits evenly and vary as measurements do. The P value
  check reads a statistic typed with its degrees of freedom. It skips a P value that the text calls
  adjusted or corrected.
- The checks see the files as they are at that moment. Earlier contents of a file are outside
  their view.
- The keys and the passphrase prove who confirmed. Reading the explanation and looking at the raw
  files remain the confirmer's own work.

## 8. Format for a journal<a id="format-for-a-journal"></a>

Click **⚙** (Document settings). Settings belong to the *document*, so your article and
your thesis chapter can look different. (The title, authors and abstract are edited in the
**Title page** at the top of the outline: see [Fill in the title and authors](#fill-in-the-title-and-authors).)

| Setting | Choices and advice |
|---|---|
| **Journal** | One of 14 journals sets the settings below to the journal's, and the Problems list checks its limits (see [Choose the journal](#choose-the-journal)) |
| **Citation style** | About 40 styles come with the app, such as *Nature*, *Cell*, *PLOS ONE*, *The Lancet*, *ACS* and *APA 7*, followed by the paper's own `.csl` files. Type part of a name to narrow the list; **Search all styles…** finds any of over 10,000 journal styles online (see [Choose the citation style](#choose-the-citation-style)) |
| **Figures & tables** | *After their module* (drafting); *At first mention* (preprints, theses); *End of document*, after the references (what many journals want for submission) |
| **Figure label** | "Figure" or "Fig." (plurals are automatic). Also the table and supplementary labels, e.g. "Extended Data Fig." |
| **Caption style** | "Figure 1. Caption", "Fig. 1 \| Caption", "Figure 1: Caption" or "Fig. 1 Caption" |
| **Graphs** | The style of every graph drawn from data: the colors of the 1st to 4th groups, each chosen on a wheel or by its hex code as in the graph window (groups past them take the default colors), the point shapes of the same groups (the list repeats for more), **Another group** for one more row of each, **Fills**, **Lines**, **Text size** and **Font**, with a preview of bars with points and an XY graph. The style belongs to the whole paper, in `project.yaml`, so every document draws its graphs alike; a graph's own **Style** takes precedence (see [Graphs from data](#graphs-from-data)) |
| **Number sections** | 1, 1.1, 1.2… (common in theses) |
| **References / Supplement heading** | e.g. "Literature cited", "Supporting Information" |
| **Paper size** | A4 or US Letter, for the PDF and the Word file |
| **Word layout** | *Standard* (black serif text, ruled tables), *Manuscript for review* (double-spaced, line numbers, page numbers), or **Journal template…** for your journal's own `.docx` or `.dotx` file |
| **Figures in Word** | *Embedded* (each figure with its legend), or *Legends only* for journals that take the figures as separate files (see [Send figures to a journal](#send-figures-to-a-journal)) |

### Choose the journal

⚙ → **Journal** lists the journals that Modular Papers knows: *Biophysical Journal*, *Cell*,
*Current Biology*, *eLife*, the *Journal of Biological Chemistry*, *Nature*, *Nature
Communications*, *Nucleic Acids Research*, *PLOS Biology*, *PLOS ONE*, *PNAS*, *Science*, *The
EMBO Journal* and *The Protein Journal*. Choosing one sets the citation style, the figure label,
the caption style, the panel letters, the style of P values, where the figures go, the section
numbers and the Word layout to what the journal asks for at first submission, and locks them: ⚙ shows each of them
with a lock, and the preview and every export follow the journal, so *Nature* gets "Fig. 1 |"
and *PLOS ONE* "Fig 1.". The settings the journal leaves open, such as the table label and the
references heading, stay yours to choose. For the Word layout, the journal's own Word template
is a choice too, and a template you chose for the document stays as it is.

To choose your own settings, pick **None** under **Journal**: the settings unlock and keep the
journal's values, ready for you to change, and the Problems list stops checking the journal's
limits. Choosing another journal sets that journal's settings in their place.

Under the list, a line sums up the journal's limits, such as the words of the main text and
abstract, the figures and tables and the references, with a link to the journal's instructions
for authors and the day Modular Papers last checked them. Journals change their rules, so the
guide has the last word. For *Current Biology*, *eLife*, the *Journal of Biological Chemistry*,
*Nucleic Acids Research* and *The EMBO Journal*, Modular Papers has the citation style but has
yet to check the guide: choosing one of them sets and locks the citation style alone, and the
line links to the guide.

With a journal chosen, the Problems list names what runs over its limits: the title, the
abstract, the main text as the journal counts it, a figure legend, the figures and tables of the
main text, the references, the keywords and the running title. It also names an abstract shorter
than the journal asks for, such as *The Protein Journal*'s 150 to 250 words. The line above the outline counts
the main text against the limit, such as "2,950 of 3,000 words", and turns orange past it. The
Title page counts the abstract against the journal's limit when you leave **Abstract word limit**
empty, and the figure editor lists the journal's column widths first under **Printed width**.

To check a paper against a limit of your own instead, write it in the document's file:
`wordLimits: { main: 4000 }` (see [Settings that live only in the files](#settings-in-the-files)).

### Check the paper before you submit

With a journal chosen, the Problems bar at the bottom of the window counts what the journal asks
for at submission, such as "9 of 17 for Nature". Click the bar to open the list, **Before you
submit to Nature**, under the problems. It goes through the paper in order:

- the Title page: the title within the journal's limit, each author with an affiliation, a
  corresponding author with an email address, the abstract, and the keywords and running title
  where the journal asks for them;
- the journal's limits on the main text, the legends, the figures and tables and the references;
- a title for the whole figure at the start of each legend, where the journal asks for one;
- the sections the journal asks for, such as *Methods*, among the headings of the outline,
  numbered or not;
- the statements the journal prints, such as *Data availability* and *Competing interests*;
- every figure and table cited in the text, and each figure, panel, table and data file in the
  paper folder: the item names each file the folder lacks, such as a panel a co-author has yet
  to send;
- each figure sharp enough to print at its width, its text and lines no smaller than the journal
  asks for, and its colors apart for readers with red–green color blindness, and each with alt
  text;
- raw files with each panel that shows data: the item names each panel that awaits its raw
  files, and each figure without panels that awaits its data files (see [Raw files for each
  panel](#raw-files));
- the final picture in each panel: the item appears while a panel or a figure carries the
  **Placeholder** mark;
- the integrity flags, each with an explanation that a confirmer has signed. The item appears
  once the paper's pictures or data raise a flag (see [Check the integrity of pictures and
  data](#integrity-checks));
- the graphical abstract, where the journal asks for one;
- every citation found in the bibliography, and the references checked for retractions, wrong
  DOIs and missing details (see [Check references](#check-references));
- abbreviations, units, italics and spelling used one way throughout (see [Check the writing
  for consistency](#check-the-writing-for-consistency));
- the cover letter and the suggested reviewers, where the journal asks for them (see [Write the
  cover letter](#write-the-cover-letter)).

A check mark shows each part that is done, and an open circle each part still to do, with what it
needs. Click a Title page item to open the Title page at its field, a figure item to open the
module concerned, a cover letter item to open the letter, the references item to open the
References tab, or the integrity item to open **Integrity checks**. An ethics or code statement
belongs to some work only, so it counts when you write it, and so does alt text, which the
journals' guides welcome. A schematic settles its raw files item with the **Drawing** mark. Where a journal takes a statement in its submission form, as *PLOS ONE* does, the list
says so: write it on the Title page and copy it into the form.

The list ends with what the journal takes beside the manuscript, under **Sent with the paper, made
elsewhere**: a reporting summary or a key resources table, for example. The count
covers the paper itself.

The checklist comes with each journal whose guide Modular Papers has checked.

### Check the spelling

The app underlines misspelled words in red as you type, and **Check spelling** goes through
the whole paper at once. Both read the same dictionaries, so a word underlined in the module
text is a word the check lists.

Right-click an underlined word for its corrections and **Add to Dictionary**. A word gets its
underline once you have typed past it.

For the whole paper, click **A✓** next to the magnifier: the app reads the titles, text and
figure and table captions of every module, and lists each word its dictionaries leave out, once,
with every place the paper writes it.

The dictionaries come with the app, so the check works offline. They hold English as Americans
and as the British write it, 650,000 scientific terms (species, chemicals, anatomy and
techniques) and the terms of newer fields, such as *proteomics* and *CRISPR*.

For each word in the list:

- Click a **correction** to change the word in every place listed. **Undo** in the message
  afterward brings the text back.
- Click **Add to dictionary** for a word that is right, such as a gene, a reagent or a surname.
  The word joins the paper's own words, kept in the paper's folder, so each co-author's check
  takes it too, along with its plural. **This paper's own words**, under the list, shows them;
  click a word there to take it out.
- Click **Ignore** to leave the word until the next check.
- Click a place to open its module with the word selected.

The check leaves these as written:

- abbreviations and symbols with two capitals or more, such as ATP, mRNA and HeLa;
- words with a digit or a Greek letter, such as p53, TGFβ and µL;
- words in italics, which are mostly gene names and Latin;
- citations, references to figures and tables, math, code and the addresses of links.

British and American spellings both pass; [Check the writing for
consistency](#check-the-writing-for-consistency) reports a paper that mixes them.

#### Choose how words are underlined

**Underline misspelled words while typing**, at the bottom of **Check spelling**, has three
choices. The app keeps your choice for every paper on this computer.

| Choice | What it does |
|---|---|
| **By these dictionaries** | The module text is underlined by the app's dictionaries and the paper's own words. The app starts with this choice |
| **By the computer's dictionary, for other languages** | The module text is underlined by your computer, in the languages it is set to. Choose it for a paper in another language than English. The computer's dictionary knows fewer scientific terms, so it underlines some words that **Check spelling** accepts |
| **Off** | No text is underlined |

Titles, captions, comments and the other small text boxes are checked by your computer under
the first two choices. In the desktop app, a word you add to the dictionary in either kind of
box counts in both.

### Check the writing for consistency

Reviewers read for slips that a spell checker passes over. Modular Papers reads the text for
them as the paper prints it, the main text first and then the supplement, and lists what it
finds under **Problems** as information, with the module it is in:

- **Abbreviations** defined at first use: an abbreviation used before its definition, such as
  *ROS appears in res-growth before it is defined in res-stress as “reactive oxygen species
  (ROS)”*; one defined twice; one defined and used nowhere after; and one in capitals used
  without a definition, apart from those journals leave undefined, such as DNA, PCR and ATP. The
  supplement defines its abbreviations on its own, and the abstract is left out, as journals ask
  for its abbreviations to be defined again in the main text.
- **Units**: a number set against its unit, such as *5mM* for *5 mM*; the letter u in place of
  the micro sign, such as *2 uM* for *2 µM* (**Ω** in the toolbar has µ); and a unit written two
  ways in one paper, such as *37 °C* and *37°C*, or *ml* and *mL*.
- **Italics**: a species written in roman, such as *Escherichia coli* or *E. coli* without
  italics, and a species or gene written in italics in one place and in roman in another, such
  as *arcA*.
- **Spelling**: a word spelled two ways, British and American, such as *colour* and *color*,
  or hyphenated and joined, such as *knock-out* and *knockout*.

Each finding names what to change; a name or a style of your field can look like a slip too, so
weigh each one. With a journal chosen, the checklist shows the first finding, and counts the item
once the checks find nothing.

### Choose the citation style

With a journal chosen, ⚙ shows the journal's style, locked (see [Choose the
journal](#choose-the-journal)). Otherwise ⚙ → **Citation style** lists the styles that come
with Modular Papers, about 40 of them for the
life and physical sciences: *Nature*, *Cell*, *Science*, *PLOS ONE*, *eLife*, *PNAS*, *The
Lancet*, *NEJM*, *AMA*, *ACS*, *APA*, *Chicago* and more. Under them, **This paper's styles**
lists the `.csl` files in the paper's `styles/` folder. Type part of a journal's or a style's name
in the field above the list to narrow it, then click a style. Each line says whether the style
numbers its citations or cites by author and year. In a style that numbers its citations,
footnotes are marked \*, †, ‡ and so on, so the notes stand apart from the citation numbers.

For any other journal, type part of its name and click **Search all styles…** (or press Enter).
Modular Papers looks the name up among the more than 10,000 journal styles of the
[Zotero Style Repository](https://www.zotero.org/styles) and lists the matches. Click one to
download it into the paper's `styles/` folder, where co-authors find it as well. The search needs an internet connection; the bundled styles and the paper's
own styles work offline.

Many journal styles are *dependent* styles: a journal's name and a link to the style whose rules
it shares, its *parent*. *Current Biology*, for example, uses the rules of *Cell*. Modular Papers
finds the parent among the bundled styles or in the `styles/` folder, and downloads it together
with the journal's style when the paper lacks it. For a dependent `.csl` file added by hand
without its parent, ⚙ offers **Download parent style**.

To use a `.csl` file from elsewhere, put it in the paper's `styles/` folder, and it joins the
list. **Another .csl file in the paper…** takes the path of a style file in any other folder of
the paper.

When the style file a document names is missing (deleted, or not synced yet), the Problems list
names it, and the preview shows the citations in pandoc's default style. Word, PDF and HTML
exports stop with a message naming the file: choose another style in ⚙, or add the file to the
paper folder.

### Choose the layout of the Word file

Most co-authors and supervisors read the Word export, so its layout matters. Choose it in ⚙ →
**Word layout**. With a journal chosen, the choice is the journal's layout or the journal's own
Word template:

- **Standard** gives a clean, single-spaced layout: black serif text, bold headings, upright
  captions, tables with a rule above, below and under the header row, and citations in the
  color of the text.
- **Manuscript for review** gives the layout journals and supervisors expect for review:
  double-spaced text, line numbers that run through the whole document, page numbers in the
  footer and 2.5 cm (1 in) margins. Reviewers can then point to "line 112" in their comments.
- **Journal template…** uses your journal's Word template, from its author guidelines. Click
  **Choose a .docx or .dotx file…** and pick the file: Modular Papers copies it into the paper's
  `templates/` folder and shows its name, with **Replace** for a newer version.

Both built-in layouts print on the **Paper size** chosen above, A4 or US Letter. The next Word
export has the new layout.

pandoc takes a template's styles (fonts, spacing, headings), margins, header and footer, and
skips its sample text. Journals often give these styles names of their own, such as
*Els-1storder-head* for a first-level heading, so Modular Papers matches each part of the paper
to the template style with the closest name. Once you choose a template, ⚙ lists these matches
under **Template styles**: *Title →* Els-Title, *Heading 1 →* Els-1storder-head, and so on. To
change a match, pick another style from its list, where the styles of the template's sample text
come first; **Automatic** returns to the closest name. Your choices are saved in the document's
settings as `docx.styles`, and a new template starts again from automatic matches. A part with
no close match in the template keeps Modular Papers' own style.

The Word export also fits three things to the template:

- **Table rules.** When the template's table style draws no lines, tables get a rule above,
  below and under the header row.
- **Two columns.** With a two-column template, the title, authors and abstract stay one column
  wide across the top of the first page, and figures wider than a column shrink to its width.
- **Page size.** A template without a page size takes the **Paper size** chosen above.

To give a template your own fonts, open it in Word, change the **styles** (Home → Styles →
right-click *Normal*, *Heading 1*, *Title*, *Image Caption*, *Table Caption*… → *Modify*) and
save it; change the styles rather than the text. A Word export of your paper also makes a good
starting point: restyle it this way and save it as a Word template (`.dotx`).

## 9. Several versions of one paper<a id="several-versions"></a>

Click **+** next to the document menu:

- **Start from an empty outline** (Introduction, Results, Discussion and Methods, with
  collectors already set up),
- **Start from a copy** of an existing document and change it, or
- start **a thesis** whose chapters are documents of this paper or of other papers (see
  [A thesis from several papers](#a-thesis-from-several-papers)).

Switch between documents with the menu at the top. Modules are **shared, not copied**: fix a
typo in a result and every document that uses it is fixed. Typical uses:

- *Submission* (figures at the end, Word) and *preprint* (figures at first mention, PDF);
- a *short letter* with three results and an *extended version* with five;
- a *thesis chapter* (numbered sections, APA) next to the *article*;
- a *grant progress report* reusing selected results.

### A thesis from several papers<a id="a-thesis-from-several-papers"></a>

A thesis by publication gathers your papers as its chapters. Click **+** next to the document
menu, give the thesis its title, and under **Start from** choose **A thesis, with documents of
this paper or of other papers as its chapters**. The Outline then gives way to **Chapters**,
under the Title page:

- **A document of this paper…**: choose one of this paper's documents, and click **Add**.
- **A document of another paper…**: the papers in the folders beside this one are listed, each
  with its documents. For a paper in another place on your computer, type its folder's path
  from this paper's folder, such as `../growth-paper`, or its full path, and click **Find**.
- The buttons on each chapter rename it, move it up or down, or take it out of the thesis; its
  paper keeps the document. A chapter takes its document's title as its heading, without a
  "Chapter 3:" of the paper's own, until you give it another.

The thesis builds each chapter from its paper as the paper stands at that moment, so a
correction made in a paper reaches the thesis at its next preview or export. Each chapter starts
on a new page under "Chapter 2" and its heading, numbers its sections, figures, tables and
equations after the chapter (section 2.1, Figure 2.3), and takes the thesis's citation style,
figure labels and figure placement.

Before the first chapter come the title page (the title, the authors, "A thesis submitted for
the degree of …", the department and institution, and the date), the declaration, the abstract
and the contents, each on a page of its own. The contents list each chapter and its sections:
the PDF gives their page numbers, and the Word file a contents field linked to its headings,
whose page numbers Word fills in when it asks to update the fields as the file opens. Both
number each page at its foot; a Word layout with a footer of its own, such as **Manuscript for
review**, keeps that footer.

**Document settings** (⚙) of a thesis start with its **Thesis** settings: the degree,
institution, department and declaration, the line spacing (single, 1.5 lines or double), the
page margins in millimeters, whose left one (35 mm unless you change it) is the binding edge,
and where the references go: **one list at the end**, with each work cited in any chapter
listed once, or **after each chapter**.

A supervisor's edits in the Word file of a whole thesis stay out of **Import Word review…**, as a
review goes into one paper. Make those edits in the chapters by hand. For edits that come back by
themselves, send the Word export of each chapter's own document (see
[Co-authors who use Word](#co-authors-who-use-word-import-their-edits)).

For a thesis, **Export ▾** offers PDF, Word, web page and Markdown. Slides, a poster, a preprint
and a journal's figure files come from each paper's own document.

The **Problems** list names a chapter the thesis cannot build, such as a folder without a paper
or a document since renamed, and gives each chapter's own problems after "Chapter 2:". When two
papers' bibliographies give one citation key to different works, the list at the end holds one
of them, and Problems says so: give one of them another key in its paper.

## 10. Export PDF and Word<a id="export"></a>

Click **Export ▾** and choose:

| Format | Use it for |
|---|---|
| **PDF** | Reading and sharing drafts; for a preprint server, see [Post a preprint](#post-a-preprint) |
| **Word (.docx)** | Journal submission systems, co-authors who comment in Word |
| **Web page (.html)** | Quick sharing; opens in any browser |
| **Assembled Markdown (.md)** | The whole document as one Markdown file with every number filled in; citations stay as `[@key]`, so you can convert it further with `pandoc --citeproc` |
| **Slides (.pptx)** and **Poster… (.pptx)** | A talk or a conference poster to finish in PowerPoint or Keynote; see [Make slides and a poster](#make-slides-and-a-poster) |
| **Deposit data and code…** | The figures' source data and the analysis code in Zenodo, under a DOI that the data availability statement gives; see [Deposit the data and code](#deposit-the-data-and-code) |

The desktop app asks where to save the file, and in a browser the file downloads. A copy is
also saved in the project's `build/` folder. The `build/` folder can be deleted at any time.

The Word file follows the document's **Word layout** in ⚙: *Manuscript for review* adds double
spacing, line numbers and page numbers for co-authors and reviewers, and a journal template
gives the journal's own styles (see [Choose the layout of the Word file](#choose-the-layout-of-the-word-file)).

### Send figures to a journal

Journals ask for each figure as a file of its own, named "Figure 1", "Figure 2"…, with the
figure legends as text and the data behind each figure. Modular Papers makes these files in
one step. Click **Export ▾ → Figures for submission…** (in the desktop app, also **File →
Export → Figures for Submission…**) and choose:

| Choice | Options |
|---|---|
| **File format** | *TIFF*: the format most journals ask for (RGB, with LZW compression, which loses no detail). *PDF*: one page per figure, with graphs and drawings sharp at every size. *PNG*: images compressed without losing detail |
| **Resolution** | *300 dpi* for photos and graphs; *600 dpi* for figures with fine text; *1000 dpi* for line art, or the resolution the journal's guidelines name |
| **File names** | *Same as the document's figure labels*: "Figure 1.tif", "Supplementary Figure S1.tif", or "Fig. 1.tif" with the label "Fig.". *Short*: "Fig1.tif", "FigS1.tif" |
| **Figure legends** | "Figure legends.docx" and "Figure legends.txt" |
| **Source data** | the files each figure lists under `data:` (see below) |
| **Tables** | each table as a Word file, "Table 1.docx" |

A graphical abstract chosen on the Title page goes in as well, as "Graphical abstract.png" (or
the type of its picture), and the dialog says so.

Click **Download .zip**: the browser saves `journal-figures.zip` (named after the document), and
the desktop app opens its Save dialog. The dialog shows the first file names before you
download, and opens with your last choices the next time.

- **Order and names.** The files follow the document's numbering: the main-text figures in
  the order the text first cites them, then the supplementary figures. Move a result and
  export again, and the files get their new numbers. Each figure is one file, with all its
  panels.
- **Resolution.** PDF, Illustrator and SVG figures are drawn at the resolution you choose. A
  PNG, JPEG or TIFF image keeps its pixels: an image saved at a higher resolution is reduced to
  your choice, and an image saved without a resolution gets your choice as its resolution. For
  an image with fewer pixels than the resolution needs, a message after the download names the
  figure: export it again from Prism, R or Python at a higher resolution.
- **Legends.** Each figure's label and caption, in the order of the figures, with citations
  numbered as in the paper ("as shown before¹²"). Paste the text version into a submission
  form, or upload the Word file.
- **Source data.** Many journals ask for the numbers behind each graph. List a figure's data
  files under `data:` in its module file, and put the files in the module's folder:

  ```yaml
  figures:
    - id: fig:growth
      file: growth.pdf
      caption: Growth under normoxia and hypoxia.
      data: growth.xlsx              # or several: [growth.xlsx, raw-counts.csv]
  ```

  They come as "Source Data Figure 1.xlsx", or "Source Data Figure 1 (1).xlsx" and "Source Data
  Figure 1 (2).csv" for several files, named after the figure. The Problems panel names each data
  file missing from the module's folder.
- **Raw files of each panel.** The zip carries each panel's raw files under the panel's letter:
  "Source Data Figure 2b.tif", or "Source Data Figure 2b,c.xlsx" for a file that panels b and c
  share (see [Raw files for each panel](#raw-files)). A raw file larger than 500 MB stays out of
  the zip, and a message after the download names it. Send such a file to the journal or a
  repository on its own.
- **Figures the zip leaves out** are named in a message after the download, with what to
  change: an EPS or GIF file, for example, goes in as a PDF, TIFF or PNG export of the figure.

#### A Word file with legends only

Journals that take the figures as separate files usually want the manuscript with the legends
alone, often after the references. In ⚙ → **Figures in Word**, choose **Legends only**: the
Word export then keeps each figure's label and legend in its place, without the picture. With
**Figures & tables** set to *End of document*, the legends follow the references under the
heading "Figure legends". The PDF and the web page keep their figures. *PLOS ONE* and *The
Protein Journal* take their figures as separate files, so choosing either one under **Journal**
sets **Legends only** as well, and each Word export then says why its pictures are left out.
A co-author's edit to a
legend in such a Word file comes back as a change to the figure's caption (see
[Co-authors who use Word](#co-authors-who-use-word-import-their-edits)).

### Post a preprint

Click **Export ▾ → Preprint…** (in the desktop app, also **File → Export → Preprint…**) and
choose the preprint server. Each figure follows the paragraph that first cites it, as readers
of a preprint expect, whatever the document's **Figures & tables** setting.

| Server | What downloads |
|---|---|
| **bioRxiv** | A PDF set for reviewers: double spaced, with each line numbered in the left margin from 1 to the end, and page numbers |
| **medRxiv** | The same PDF. medRxiv's upload page also asks for statements of its own, such as ethics approval and funding |
| **arXiv** | A .zip of LaTeX: `main.tex`, with the references formatted in the document's citation style, and the figures in a `figures` folder |

For bioRxiv and medRxiv, a document with a supplement downloads as `journal-preprint.zip`
(named after the document): the paper as `journal-preprint.pdf`, and the supplement as
`journal-supplement.pdf` for the upload page's supplementary material, each numbered from line
1. A document without a supplement downloads as `journal-preprint.pdf`. The line numbers count
the lines of text, headings and captions, and pass over the labels inside figures and the rows of
display equations. The dialog opens with your last choice of server the next time.

For arXiv, upload `journal-arxiv.zip` unchanged: arXiv compiles `main.tex` with pdflatex.

- **Figures.** PNG, JPEG and PDF figures go in as they are, and Illustrator and TIFF figures as
  PDF or PNG copies. SVG drawings become PDF files, sharp at every size. A composed figure goes
  in as one picture with all its panels. arXiv's pdflatex reads PDF, PNG and JPEG files, so a
  message after the download names a GIF or WebP image to save as PNG or JPEG, and an EPS figure
  to export as PDF.
- **Symbols.** Greek letters, math symbols such as ≥ and ±, superscript digits and thin spaces
  print as LaTeX math. A message after the download names any other character pdflatex lacks,
  such as an emoji; write it as LaTeX math, such as `$\alpha$`, or choose another character.
- **Equations and numbers.** Numbered equations keep their numbers, and figures and tables keep
  their labels, such as "Fig. 1 |", in their captions.

### Make slides and a poster

Click **Export ▾ → Slides** (in the desktop app, **File → Export → Slides…**) for a talk.
It downloads as the PowerPoint file `journal-slides.pptx`, named after the document, which
holds:

- **A title slide** with the title, the authors and their affiliations, each affiliation on a
  line of its own. The authors carry the marks of the title page (affiliation numbers, \* and
  †; see [Fill in the title and authors](#fill-in-the-title-and-authors)), and the
  correspondence line and the note on equal contribution follow the affiliations.
- **A slide per result** of the main text, in the document's order, titled with the result's
  title. Its figures and tables sit side by side, each with the label and first sentence of its
  caption, such as "Fig. 1 | Growth under hypoxia", right below it. A result without figures or
  tables shows its text on the slide.
- **Speaker notes** on each result's slide: the result's text, with citations and figure numbers
  as the paper prints them.

Click **Export ▾ → Poster…** for a conference poster, and choose its size: **A0 portrait**
(841 × 1189 mm) in three columns, or **48 × 36 inches landscape** in four. The poster is one
slide at that size: the title, authors and affiliations in a band across the top, marked as on
the title slide, then the abstract and each result with its figures down the columns, and the
references along the bottom. The text takes the largest size that fits, from 36 pt down to
18 pt, and a short paper that fills its columns only partway takes one column fewer, which gives
its figures more room. When the results run past the last column even at 18 pt, a message after
the download says so: shorten them in PowerPoint, or choose the larger size. The dialog opens
with your last size the next time.

Each title, paragraph, figure and table is a shape of its own, so you can move, resize and
restyle it as you would any slide. Figures go in as PNG pictures, at 200 dpi on slides and
300 dpi on the poster.

### Deposit the data and code<a id="deposit-the-data-and-code"></a>

Many journals ask for the data behind each figure and the analysis code in a public repository,
under a DOI that the data availability statement gives. Click **Export ▾ → Deposit data and
code…** (in the desktop app, **File → Export → Deposit Data and Code…**) to send them to
[Zenodo](https://zenodo.org), the free repository for research that CERN runs.

The dialog lists what the deposit holds:

- **The figures' source data**: the files each figure lists under **Data files**, named as
  journals ask, such as *Source Data Fig. 1.csv*, or *Source Data Fig. 1 (2).csv* for a
  figure's second file. Each panel's raw files follow under the panel's letter, such as
  *Source Data Fig. 2b.tif*.
- **Other files** you add by their path in the paper folder, such as `data/counts.csv`.
- **Image sets**: every image of the sets behind your measurements, with its list, tables and
  regions, in one archive for each set. Uncheck **Image sets** to leave them out. Zenodo takes up
  to 50 GB in one deposit.
- **The code**: name a folder of the paper, such as `analysis`, under **Code folder**, and it
  goes in as `code.zip`. Hidden folders, `node_modules`, `__pycache__` and the package folders of
  Python and R environments stay out.

Choose the **License**: CC BY 4.0 lets others reuse the files with credit, CC0 1.0 places them in
the public domain, and MIT suits code. The deposit takes its title, "Source data and code for"
and the paper's title, and its authors, affiliations, ORCID iDs and keywords from the Title page;
the dialog shows them under the files.

Make a trial run first. With **Zenodo sandbox** chosen, the deposit goes to Zenodo's test site,
whose DOIs resolve nowhere, so the statements stay as they are. Each site takes a token of its own,
and the sandbox an account of its own: sign in there, create a personal access token on the site's
Applications page and check the boxes deposit:write and deposit:actions there. Paste it under
**Access token** and click **Save**. The token stays on this computer, outside the paper folder, so
shared folders and co-authors' copies leave it out.

1. **Reserve DOI and upload** makes a draft on Zenodo, uploads the files and reserves the DOI.
   On Zenodo, the data availability statement gains *The source data are available in Zenodo at
   https://doi.org/10.5281/zenodo.1234567.*, and with a code folder the code availability
   statement gains a sentence of its own. In a statement that gives the DOI of your earlier
   upload, the new DOI takes its place. The DOI of another dataset, such as one you reuse, stays.
2. **Check it on Zenodo** opens the draft, where you can add a longer description, related works
   or more files.
3. **Publish…** makes the deposit public. Zenodo keeps a published deposit and its files for
   good, so check the draft first. The app compares the draft with the list in the window before
   it publishes. It asks you to upload again after a file, the list or the license changed, and
   after an upload that stopped before its end.

After a change to the data, **Upload again** sends the files to the draft once more, under the
same DOI. Files you added to the draft on Zenodo stay there, and publishing makes them public too.
After publishing, **Upload a new version** makes a new version of the deposit with a DOI of its
own, which the statements then give. The document's file keeps the files, the code folder, the
license and each deposit's DOI under `deposit:` (see [the format](format.md#deposits)).

A document you made from a copy starts with the deposit of the original. Before its first upload,
the dialog asks where the files go. **Update that deposit** suits another version of the same
paper. **Make a new deposit** suits another paper, which gets a DOI of its own.

An upload that stops, or a computer that shuts down during one, leaves an unfinished draft on
Zenodo. **Upload again** goes on with that draft and its DOI.

### Write the cover letter

Click **Submit ▾ → Cover letter…**. A new letter starts as a draft made from the paper: a
sentence that offers the manuscript to the journal by its title and article type, the main
finding as the abstract states it ("Here we show that…"), a passage in square brackets for you to
write, and the declaration that the work is under consideration nowhere else. Write over the
draft. The letter saves as you type, as a Markdown file in `cover-letters/` in the paper folder,
where co-authors find it too.

- **To** names the editor for the greeting, such as "Dear Dr Jane Smith,". Left empty, the letter
  opens with "Dear Editor,".
- The corresponding authors on the Title page sign the letter, each with the affiliation and
  email address written there. Where the journal asks for each author's email address and ORCID
  iD in the letter, as *The Protein Journal* does, the letter lists them.
- **Suggest a reviewer** adds a row for a reviewer's name, institution, email address, ORCID iD
  and expertise. **Add a reviewer to exclude** adds one the journal should leave out, with the
  reason.
- **Start again from the paper** writes a new draft in place of the paragraphs and keeps the
  reviewers.

The line under the letter counts its words, against the journal's limit where it sets one, such
as *PLOS Biology*'s 600 words. **Download .docx** saves the letter as a Word file: the date, the
greeting, your paragraphs, the signature and the reviewers. For a journal that asks for a cover
letter or suggested reviewers, the [submission checklist](#check-the-paper-before-you-submit)
names what each still needs.

### Submit to a journal and revise

When you send the paper to a journal, click **Submit ▾ → Mark as submitted…**. The window
first lists what is still open: the entries of **Problems**, such as a panel file the folder
lacks, and, with a journal chosen, the parts of its checklist still to do, such as a missing
*Methods* section. **Show Problems** closes the window and opens the list. The window also lists
each figure whose panels await raw files and each integrity flag that awaits a confirmed
explanation, for every document. **Show the flags**
opens them (see [Check the integrity of pictures and data](#integrity-checks)). The window says
that everything is clear once each list is empty. Name the
submission, for example "Submitted to Nature", check the date and click **Mark as submitted**.
Modular Papers keeps the document as it was sent, with its figures and reference list, in the
paper folder, so each co-author who shares the folder can compare with the same submission.
The submission also keeps the integrity report of a document whose pictures or data raise
flags: each flag as it stood, with its explanation and the person who confirmed it. **Integrity
report** downloads it. The button stands next to the submission under **Word with changes since
submission…**.
Mark each round in turn: the first submission, then each revision.

**The Word file with your changes.** Journals ask for the revised manuscript with its changes
marked. Click **Submit ▾ → Word with changes since submission…**, choose a submission (the
newest comes selected) and click **Download .docx**. The file has the document's Word layout,
and each change since that submission is a tracked change under your name:

- words, sentences and whole paragraphs inserted or deleted, in the text, the headings, the
  legends and the title;
- edited table cells, added or removed table rows, and changed equations;
- citations and entries of the reference list, including citations whose numbers changed;
- a figure whose picture changed, as its new picture inserted.

Accept or reject the changes in Word as usual. This Word file goes to the journal; to bring a
co-author's edits back into the paper, have them edit a copy of a plain Word export (see
[Co-authors who use Word](#co-authors-who-use-word-import-their-edits)). **Remove**, next to a
submission in the same dialog, takes back a submission marked by mistake.

**The letter to the reviewers.** Click **Submit ▾ → Response to reviewers…**, paste a
reviewer's report and click **Split into points**: each numbered or bulleted item becomes a
point, followed by a box for your reply. Where the split took one item apart, click **Join with
the point above**. Then paste the next reviewer's report, and, if the journal asks for one,
write an opening paragraph. The letter saves as you type, as a Markdown file in `responses/`
that co-authors can also edit in a text editor. Click **Download .docx** for the letter as a
Word file: a heading for each reviewer, and each point indented in italics above your reply.

### Check the proof

Once the paper is accepted, the publisher sends a proof: the paper typeset as the journal prints
it, as a PDF. Click **Submit ▾ → Check proof…** and **Choose the proof…**. Modular Papers reads
the proof's text and looks for each word of the paper in it, in order, and lists each
difference with the proof's page, the module or legend it is in, and the words around it: the
proof's words struck through, the paper's words underlined.

- **What the check passes over.** Running heads, page numbers and line numbers, words broken at
  line ends, ligatures such as "fi", the kind of quote and dash, and the order of a two-column
  page are passed over, as are figures and tables the proof sets on another page and footnotes
  at the foot of a page. Equations, and the authors' numbers and "and" between their names, are
  left out of the comparison.
- **What it lists.** Words the proof changed, words it leaves out, and words only the proof has,
  as with a sentence the copy editor added. Passages only in the proof, such as the journal's
  header and the dates of receipt, are listed apart, folded under the differences.
- **Open** opens the module of a difference. Where the paper is right, the proof needs
  correcting; where the proof is right, change the module, and **Choose another proof…** after
  the next proof compares again.
- **Copy corrections** copies the list for the publisher, one correction per line, such as
  *Page 3 (Hypoxia accelerates early growth): change "faster" to "more quickly" in "…and grew
  faster during the…"*. Paste it into the publisher's corrections form or email.

The check compares the proof with the paper as it stands now, so check before you change the
paper for other reasons. A proof made of pictures of pages holds no text to compare; the check
says so. It also says when a PDF holds another text than the paper, such as the proof of
another paper.

## 11. Recipes for common revisions<a id="recipes"></a>

**New data arrives that becomes the second result.**
Modules → **+ New** → Result. Write it, add its figure and methods part, save. Drag it into
Results between the first and second cards. Every later figure shifts by one, the new
methods paragraph slots into Methods in second place, and citations renumber.

**A reviewer asks to move a figure to the supplement.**
If the whole result should move, drag its card into *Supplementary information*. If only
one figure should move, open the module, check **Supplementary** on that figure and save.
Its in-text references now read "Supplementary Fig. S…".

**Two results should become one.**
Paste the second module's text and parts into the first. Then move its figures. A figure id
can be defined only once in a project, so first remove the figure from the second module
and save. Next, add it to the first module with the **same id** and upload the image again,
then save. Finally remove the emptied module from the document with × (or delete its file).
Every reference keeps working because the ids did not change.

**One result should become two.**
Create a new result module and move the relevant paragraphs into it. Move figures as above:
remove each from the old module first, then add it to the new one with the same id. Drag the
new card into place.

**You are switching journals.**
Make a copy of the document (+ → *A copy of…*), then in ⚙ choose the new journal's citation
style, figure label, caption style and placement. Both versions stay available.

**A paragraph you deleted yesterday turns out to be needed.**
Open the module and click **Earlier versions…**. Pick a version from before the deletion: the
paragraph shows underlined. Copy it from there into the text, or click **Restore this version**
to bring back the whole module as it was.

**A table or a figure was saved over.**
Click the clock button at the top of the window, choose the file and pick a version from before
the change. **Restore this version** puts it back in the paper (see
[Get work back](#get-work-back)).

**You want to drop a result for a shorter version.**
In a copy of the document, click × on that card. The Problems bar lists any sentences
elsewhere that still refer to its figures ("Fig. ??"), so nothing dangling slips through.

## 12. Working with co-authors<a id="co-authors"></a>

- **Files are the source of truth.** Everything is saved as plain text in your project
  folder. You can also edit modules in any text editor (VS Code, Obsidian, TextEdit,
  Notepad); the app notices changes within a second and updates. If a module you have open
  in the app's editor changes on disk, the editor shows the new version by itself, and what
  you type meanwhile stays. If the change arrives while you have edits waiting for a save, the
  editor saves them at once, combined with the other version. With **Save as I type** off, a
  banner offers **Reload from disk** or **Keep my edits**; kept edits are combined with the
  other version at the next save.
- **Use Git (or a synced folder) to share the project.** With Git, every co-author clones the
  project folder, works in the app, and commits and pushes. Because modules are small
  separate files, two people editing different results rarely conflict, and
  `git log modules/results/growth/module.md` shows the history of a single result.

### Sharing the folder with Dropbox, OneDrive, Google Drive or iCloud

Put the paper folder in a shared folder and everyone opens it with **Open paper…**, also
co-authors without an invite code. Changes
arrive as fast as the sync service delivers them (usually seconds) and appear within a
second. Two habits keep things smooth: each person writes their own modules, and one person
(usually the first author) arranges the outline. To try another order without touching it,
make your own document with **+** (as a copy).

#### Open a paper from a link

A link to a shared folder leads to a web page. The paper opens once your cloud service keeps its folder on
your computer as well. The app helps with both steps, for OneDrive, SharePoint, Dropbox, Google Drive, iCloud
and other services that keep a folder on your computer:

1. Click **Open a shared paper…** on the start window, or choose File → **Open Shared Paper…**. The File
   menu closes the paper that is open.
2. Paste the link, or the whole message that holds it, and click **Open link in browser**.
3. Add the shared folder to your own account on the page in your browser:

    | Service | What to click |
    |---|---|
    | OneDrive, SharePoint | **Add shortcut to My files**, in the row above the files |
    | Dropbox | **Shared**, and then **Join folder** beside the folder |
    | Google Drive | The folder's name, **Organize**, **Add shortcut**, and then **My Drive** and **Add** |
    | iCloud | **Open** |

4. Return to the app. It looks in your cloud folders every few seconds and lists the paper as **Just
   arrived**. Its icon in the Dock or the taskbar moves at that moment. Click the paper to open it.

**Every step in pictures**, on the same page, shows each click from your co-author's email to the open paper.
Choose the service there, or paste the link, and the pictures follow it.

Add the shared folder itself. **Download** and **Save to Dropbox** make a copy. A copy stays apart from your
co-author's paper, and changes to one leave the other as it was.

**The button is missing.** Ask your co-author for the right to edit the folder. Dropbox shows **Join folder**
to people whom the owner invited by their email address. OneDrive shows its button to people of the same
university or company. Authors at different universities use a service that both have, such as Dropbox.

The cloud service decides how long step 4 takes. A new folder can need several minutes, and you can use
other programs meanwhile. Each shared folder needs its link once: the paper stands under **Recent papers**
from then on.

The list shows the papers in the cloud folders of this computer that stand at the top or one folder
further down. A paper that has arrived already opens from the list without its link. A Mac can ask once for
each service whether Modular Papers may read its files. Click **Allow** to see its papers in the list.

**One folder for several papers.** Share one folder, such as `Our papers`, and keep each joint paper in a
folder inside it. Your co-authors add that folder once. Each later paper arrives by itself.

**Co-authors on different versions.** Papers made with 1.0 open in every later version of the
app. Should a later version change how the paper's files are written, it upgrades the paper as it
opens it, after copying the paper's text files to `.modpaper/upgrades/` in the paper folder;
co-authors then open the paper with that version or a later one. An earlier version leaves an
upgraded paper as it is and says that the paper needs a newer version of Modular Papers: click
**Check for Updates…** in that message.

**A paper still arriving.** The first time a shared folder syncs, or with files a sync service
keeps online until opened, the paper's files can arrive after its folder. The app then shows
*The paper's outline is still on its way*, looks again every few seconds, and opens the editor
once the outline is in. To keep the whole paper on your computer, right-click its folder: in
OneDrive choose **Always keep on this device**, in Dropbox **Make available offline**, in Google
Drive **Available offline**, and in iCloud **Download Now**.

**If two people save the same file at once**, the sync service keeps both versions: one as the
file, the other as a copy named, for example, `module (Ana's conflicted copy 2026-11-28).md`, or
in OneDrive `module-ANA-LAPTOP.md` or `module-Anas-MacBook-Pro.md`, after the computer. For a
module, Modular Papers settles the copy by itself wherever the two of you changed different
words: it combines the two versions, removes the copy, and keeps both versions in
`.modpaper/conflicts` first. A paragraph or sentence that one of you moved while the other edited
it stands in its new place once, with the edit. The app settles a copy of a version saved on your
own computer, and a copy under a name that only a sync service gives. It also combines two versions
of an outline, the reference list or `project.yaml` where one of them was saved in the app on your
computer and the two of you changed different places. Where you both changed the same words, and
for the paper's other files, it asks:

- A red banner says which file has two versions, the **Problems** bar lists it, and the
  module's card is marked **two versions**. Until you settle it, the app keeps using the
  original file, never the copy.
- **Resolve…** shows the two versions merged. Changes that only one person made, or that both
  made the same way, are combined automatically and highlighted by where they came from. Only
  where you both changed the same words does it ask: **Keep current**, **Keep the copy**,
  **Keep both** or **Edit**. Then click **Save merged version**. For a picture you see both
  side by side and choose one. **Keep only the current file** and **Keep only the copy** are
  there when you don't need a merge.
- Settling writes the result to the real file and removes the copy. Both versions are saved
  first in `.modpaper/conflicts` inside the paper folder, so nothing is ever lost.

The automatic part works best on a computer that had the paper open before the conflict: the
app keeps a short history of the paper's files on each computer (outside the shared folder) to
know what both versions started from. Your saves within five minutes of each other count as
one version in that history, so hours of saving as you type keep it short, and it keeps the
version both computers last had. Without it, every difference is offered as a choice. The same
history fills **Earlier versions** in the editor (see [Write the text](#write-the-text)).

**Two people writing in one module at the same moment.** A sync service delivers whole files, so
a co-author's version can arrive without the words you saved a moment before: their computer had
yet to receive them. Modular Papers tells such a version from a newer one. Each computer notes
which versions of a module it has saved and received, and each save records the versions it was
made from in the module's authors file. When a version arrives that was made without your last
saves, the app combines the two from the version you both had and writes the module again, so
both authors' words stay on both computers. Where you both changed the same words, your version
goes beside the module as a copy, and the app asks as for any file with two versions. The authors
file can arrive minutes after its module. The app first goes by the texts then, and corrects the
module once the file is here. This also
covers a version that arrives while the app is closed: the app combines it when you next open
the paper. It covers a co-author who was offline for weeks, and papers with three or more authors.
Your co-author's words still arrive as fast as the sync service delivers them, which
takes from a few seconds to a minute.

**Two people changing the outline, the references or the settings at the same moment.** Some sync
services keep only the version that was uploaded last. The app then puts your last change back
into that version, so a reference you each added stays in the list. This covers the changes you
make in the app. The app leaves these files as Zotero, a text editor or another program on your
computer writes them. It also leaves a reference list larger than 1 MB as it arrives.

**Modules edited in another program.** A version saved in a text editor names none of the
versions it was made from. The app compares the texts instead. It combines the two versions where
one lacks words of the other, and asks you where both changed the same words. Words that someone
took out in a text editor can come back once in this way. Delete them again then.

Three kinds of version stay as they arrive, as the newer one:

- **An earlier version of the module.** Someone put it back on purpose, in another program or from
  a backup.
- **A late version from another program.** It arrives more than a week after the module last changed
  on your computer.
- **Any version in a paper folder under Git.** Git combines the versions there.

**Earlier versions** has the text that such a version replaced.

**The app keeps a co-author's change when you save.** If a module you're editing was changed
on another computer meanwhile, saving combines your edits with theirs and asks only about the
places you both changed. With **Save as I type** on, this combining happens as soon as their
change arrives: a co-author's change to another sentence appears in your editor a few seconds
later, your waiting edits are saved with it, and your cursor and newest typing stay in place.
Where you both changed the same words, the editor shows both versions, and saving resumes once
you choose. If you close the paper or quit before choosing, the app asks first. If a co-author rearranged the outline at the
moment you did, your change is merged into theirs, or, when you both changed the same part,
their version is shown and the app asks you to make your change again.

**A window takes a co-author's change in too.** **Graph from data**, **Image** and **Measure** join
a co-author's new settings with yours while they are open. Where you both changed the same setting,
yours stays and a message says so. **Undo** and **Discard changes** in **Arrange panels** take back
your own steps, and a label or a panel that a co-author added meanwhile stays.

**Two versions of an outline.** When a sync service keeps two versions of a document's file
and both rearranged the outline, **Resolve…** merges them entry by entry: a module one person
moved goes where they put it, a section one person renamed keeps its new name, modules added
on either side join, and every module is listed once. Comments in the outline stay. The app asks
where you both moved the same module to different places, or each moved one of two sections into
the other, and offers the two outlines as one choice. A merged file that
would list a module twice, or name a setting twice, is refused with what to change.

### See who wrote what<a id="see-who-wrote-what"></a>

Each time you save a module, Modular Papers records which words you wrote, in a small file
beside the module: `discussion.authors.json` next to `discussion.md`, or `module.authors.json`
in a result's folder. The sync service carries it to your co-authors along with the module.

- **New text.** When a co-author's change arrives, the module's card is marked **new text**.
  Open the module to see the words they added since you last opened it, highlighted in their
  color; point at the highlight to see who wrote it. Words they deleted show struck through
  where they stood, in the color of whoever wrote what replaced them. The marks stay until you
  next open the module, and the line under the text names the co-authors, for example
  *Highlighted: text Ben added; struck through: text deleted since you last opened this
  module*. To return deleted words to the text, point at them and click **Put back**: they are
  written where they stood, as your own words. To read the text without the deleted words, uncheck
  **View ▾ → Show deletions** above the text, which appears when there are any; the app remembers
  this setting. Text changed in another app
  has a faint dotted gray underline, without a name. When your save meets a co-author's change to
  the same words, the editor names them too.
- **Show authors.** Check **View ▾ → Show authors** above the text to tint each author's words in their
  color, yours included, with the authors listed under the text. Text without a color was
  written before authors were recorded, or in another app. The app remembers this setting.
- **What counts as yours.** Everything you type is yours, also where you retype a co-author's
  sentence with some of the same words. A change from a Word review that you accept is recorded
  under the name Word kept with it (the reviewer's), and it is not highlighted as new for you.
- **Your name.** Your words are recorded under the name marked *(you)* in that list; click
  **Change your name** to choose another. The desktop app starts with the name on your invite
  code.
- **The colors stay in the editor.** Exports, the preview and the module files hold the text
  alone.

When two computers save a module at the same moment, the sync service may keep two versions of
its authors file. The app joins them by itself and removes the copy, so this file needs no
**Resolve…**.

### Co-authors who use Word: import their edits

Most supervisors and co-authors review in Word. Their edits can come straight back into your
modules, with references still automatic:

1. **Export ▾ → Word** and send the file. Every Word export remembers what it contained (in a
   hidden `.modpaper` folder inside your paper folder), so keep that folder with the paper.
2. Your co-author edits the file in Word, with **Track Changes** on or off, and adds comments.
   LibreOffice also works, and so does Google Docs (*File → Download → Microsoft Word*).
3. When the file comes back, choose **Export ▾ → Import Word review…** (in the desktop app,
   also **File → Import Word Review…**) and pick it. Nothing changes in your modules yet.
4. A **Review** tab opens next to the preview. It lists every change in reading order, grouped
   by module, with who made it, the old text struck through in red and the new text in green.
   Comments show the text they were made on. Each module card shows how many items are left.
5. For each change click **Accept** or **Reject**, or **Accept all**. An accepted change is
   written into the right module at once, and the preview updates. For a comment, click
   **Done** once you've dealt with it, or **Keep in the text** to answer it later: the comment,
   with its replies, goes onto the words it is about in the module, where you can reply to it
   (see [Write the text](#write-the-text)), and your next Word export carries it back to the
   co-author. **Undo** reopens a rejected or done item, and takes an accepted change back out
   of the text, keeping your edits around it; after **Accept all**, the message at the bottom right
   offers **Undo** for all of them. A change whose text you edited after accepting
   it stays: change it in the module editor, where **Earlier versions…** has the text as it was.

The Word file of a whole thesis is no copy of one paper, so the import refuses it with a message.
Send your co-author the Word export of each chapter's own document in its place.

**Accept all** first shows the text as it will read: each paragraph a change touches, with
the deleted words struck through and the new words underlined. A change that deletes a
module's title, a section heading, the paper's title, a heading inside a module or the start
of a methods or discussion part waits under **Left for you to decide**, with the reason; check
it to accept it as well. A title or section heading keeps its text when a change would leave
it empty, also when you accept that change on its own: the item says why, and you change the
title or heading by hand if it should go. The comments still open can go into the text with the
changes, as with **Keep in the text**.

What comes back:

- **Text edits** anywhere in your modules, including methods paragraphs edited in the Methods
  section: they go back into their own module's methods part.
- **New and deleted paragraphs**, edited **figure and table captions**, **section headings**,
  **module titles**, the **abstract** and the **title**.
- **References stay references.** A figure reference your co-author didn't touch keeps
  exactly what you wrote (`@fig:growth/b`). If they typed "see Fig. 2", it becomes
  `@fig:metabolites`, using the numbers of the version they read. If they changed a number
  inside a reference, the app follows it and tells you.
- **Results stay references too.** A test result or a value that the app fills in (`@stat:rates/p`)
  stays a reference while your co-author leaves its text alone. A result typed over in Word is
  listed as a change of its own. Its note says that accepting the change puts typed text in place
  of the result.
- Your own wording, line breaks and Markdown are kept wherever the co-author changed nothing.

What you'll be asked to do by hand (listed as **By hand** items, with the text shown):
changes inside tables (edit the table file), pictures added, removed or replaced in Word, edits to the
reference list (fix the `.bib` file instead), text added among the text the app makes (such as a
section after the reference list: add it to a module), and author lists.

**If you kept writing meanwhile.** Changes are merged with what you've written since the export.
Only when you and your co-author changed the same words is the item shown as a **Conflict**,
with both versions side by side; edit the module to settle it, then click **Done**. A change
that no longer fits because the text has changed since the import is marked *No longer fits*.

**Several co-authors.** Import each person's copy; each becomes its own review. Accepting from
one keeps the changes already accepted from another. Unfinished reviews can be continued later
from the Export menu, and are kept as files in the `reviews` folder of your paper.

Only copies of a Word file that Modular Papers exported from this paper folder can be
imported. A different Word file is refused with an explanation, and so is a copy
of an old export: the app remembers each Word export for 12 months, and always the newest 30 of
each document, however old.

**A copy of an export the app no longer remembers** (or one made on another computer) can still
be imported: the app explains why it was refused and offers **Import anyway**. The copy is then
compared with your newest earlier Word export of that document or, if none is left, with the
paper as it is now, and a note at the top of the review says which. Because that is not the
version your co-author read, some of your own edits show up as changes:

- Compared with an earlier export, edits you made between that export and the one you sent may
  show up; they are usually already in your text.
- Compared with the paper as it is now, edits you made after sending the copy show up as
  changes that would undo them.

Reject those, and accept the rest as usual.

## 13. The citation library<a id="citation-library"></a>

The citation library keeps the works that you read and cite: their details, PDFs, highlights and
notes. It has a window of its own. Papers in this app, LibreOffice, Word and any other program can
cite from it. The library is a folder on your computer. It works without an account.

The library and the reference list of a paper do different jobs:

| | The citation library | The reference list of a paper |
|---|---|---|
| Holds | Every work that you collect, with its PDFs and notes | The works that this paper cites |
| Stands in | One folder for all of your papers | `references.bib` in the paper's folder |
| Shows in | The window **Citation library** | The **References** tab of the paper |
| Belongs to | You, or a group of people | Every co-author of the paper |

A paper copies each cited work into its own list. The copy follows later corrections in the
library.

Zotero and EndNote keep their jobs for everyone who prefers them. Papers cite from all three (see
[Cite straight from Zotero or EndNote](#cite-from-zotero-or-endnote)).

### Open the library<a id="library-open"></a>

Click **Citation library** on the start window, or choose File → **Citation Library** (**⇧⌘L**, or
**Ctrl+Shift+L** on Windows) in the window of a paper. The first opening makes the folder `Modular
Papers Library` in Documents. A page then shows three ways to begin:

- **Bring in my references** imports them from another program (see the next section).
- **Open my library from another computer** fetches a library that syncs already (see
  [Several computers and several people](#library-sync)).
- **Start with an empty library** shows the quickest ways to add the first works.

**Close this page** leads to the library itself. Its window has three parts:

- The left side lists your collections, with the tags below them.
- The middle lists the references. A double-click opens the PDF of a reference in a tab.
- The right side shows the details of the selected reference.

**Tools** at the top right holds the commands for the whole library. A right-click on a reference,
a collection or a tag shows what it can do. The menu bar of the desktop app has the same commands.

### Bring in the references that you have<a id="library-import"></a>

Choose **Tools → Import…** (**⇧⌘I**, or **Ctrl+Shift+I** on Windows). Pick the place of your
references, and follow the steps in the window:

| From | What to do | What comes along |
|---|---|---|
| **Zotero** | Start Zotero, and turn on *Settings → Advanced → Allow other applications on this computer to communicate with Zotero*. Click **Next**, and check your libraries | Collections, notes, tags, highlights, PDFs and group libraries |
| **Mendeley** | Export the references from Mendeley as BibTeX or RIS, and choose that file | What the file holds |
| **EndNote** | Choose *File → Export* in EndNote, with XML as the type. Save the file into the library's `.Data` folder, and choose it here | References and PDFs |
| **Citavi**, **Papers**, **RefWorks** and others | Follow the steps in the window | What the exported file holds |
| **A file** | Choose a BibTeX, RIS, EndNote XML, PubMed or CSV file, or one of about 20 other formats. The app finds out which one it is | What the file holds |
| **Copied text** | Paste references in one of these formats | The references |
| **A printed reference list** | Paste the list of an article. The app looks up each entry at Crossref, the public register of published papers | The works found, each with a word on how sure the match is |

The next step shows what the file holds. Choose a place for the references, and click **Import**.
**Undo** takes the whole import back.

**A double-click brings a file here too.** The desktop app opens files that end in `.ris`, `.nbib`, `.enw`
or `.bib`, and shows this step at once. Another program may own these files on your computer. Right-click
the file then, and choose **Open With → Modular Papers**.

The app only reads from Zotero. Your Zotero library stays as it was. A second import updates the
first one. Changes that you made here stay. You can therefore use both programs side by side.

### Add works<a id="library-add"></a>

| You have | Do this |
|---|---|
| A DOI, the number that a journal gives an article (`10.1038/nature12373`), or an ISBN, a PubMed ID, an arXiv ID or an ADS bibcode | Click the barcode button (**Add by identifier**), paste one or several, and click **Add** |
| A web page | Click the button of the [browser extension](#library-browser) |
| PDFs or EPUB books | Drop them on the list. The app reads the first pages, looks up the work, and puts the file below a new reference |
| A PDF of a work in the library | Drop it on the reference, or click **Attach** in the details |
| A work without a record online, such as a letter | Click **New**, choose the type of work, and fill in the details |
| A journal that you follow | Follow its [feed](#library-feeds) |

The app also looks for a free copy of each new article and attaches it. A switch in **Settings →
General** turns this search off.

- **Check what a lookup found.** A line at the bottom of the window says what the app added. Click
  the line to compare the titles with your files. **Take back** undoes a wrong match. The file then
  stands alone in the list.
- **Report wrong details.** Click **Report…** on the same line, or right-click the reference and choose
  **Report wrong details…**. The window shows an email to the developer with the identifiers and what
  the app found. The words of your file stay out unless you check their box. Your own email app sends it.
- **Look up a file again.** Right-click a file that stands alone, and choose **Look up details**.
  Choose **Add a reference above…** to type the details yourself.
- **Correct a detail.** Click a value on the right side and type. The button beside the value
  offers more, such as other capitals for a title.
- **Find a missing PDF.** Right-click a reference and choose **Find files…**. The app asks the
  journal's website and the collections of free copies.
- **Pass a website's check.** Some websites ask for a sign-in, or for proof that you are a person. The
  line at the bottom of the window then offers **Open the page**. The page opens in a window of its
  own. Pass the check and open the PDF there. The library attaches it, and the window closes. In a
  browser the page opens in a new tab, and the [browser extension](#library-browser) saves the PDF.
- **Find a work online.** The globe at the right edge (**Find online**) opens the work in Google
  Scholar, PubMed and other websites. Your university's library joins them once you enter the
  address of its *link resolver* in **Settings → Finding works**.

#### Save from the browser<a id="library-browser"></a>

The extension puts a button into Chrome or Edge. One click saves the article in view with its PDF
and a copy of the page. The extension still waits for its place in the browsers' shops. Load it by
hand once:

1. Choose **Tools → Settings… → Browser and programs** in the library. The pane names the addresses
   and the folder of the next steps.
2. Open `chrome://extensions` in Chrome, or `edge://extensions` in Edge.
3. Turn on **Developer mode** there.
4. Click **Load unpacked**, and choose the folder `chrome` that the pane names. **Show the folder of
   the extension** leads to it. A Mac keeps the folder inside the app: press **⇧⌘G** in the window
   that opens, and paste the folder's place from the pane.
5. Click **Connect this browser** on the page that opens. The library shows a question with a
   number. Compare it with the number in the browser, and click **Allow**.

**Allow all web pages** on the same page lets the button show what each page holds before the
click. The button for Firefox follows once Mozilla's shop has the extension.

A small window opens with each save. Choose the collection there (**Place**), add tags or write a
note. It shows the works of a page with several, such as a list of search results, for you to
choose. A right-click on the button offers other ways to save the page. Saves wait in the browser
while Modular Papers is closed. They arrive after its next start.

#### Follow journals<a id="library-feeds"></a>

A *feed* is a list of new articles that a journal publishes for programs. Click the button beside
**Search collections**, and choose **New feed…**. Paste the address of the journal's website, click
**Next**, and then **Follow**. The new articles stand under **Feeds** on the left side. **Save to My
library** in the details keeps one. An article leaves the list 3 days after you read it. Unread
articles stay for 30 days.

### Keep the library in order<a id="library-order"></a>

- **Collections** group works, for example by paper or by chapter. Click the button beside **Search
  collections**, and choose **New collection…**. Drag references onto it. One work can stand in
  several collections. **Delete** in a collection takes the work out of this collection and keeps
  it in the library.
- **Tags** are words that you attach in the details. A click on a tag at the bottom left shows its
  works. Right-click a tag and choose **Give it a color…** to see it in the list. A colored tag has
  a number key, which adds the tag to the selected works.
- **Unfiled** lists the works outside every collection.
- **Duplicates** lists works that the library holds twice. Click one, choose the reference that
  stays, and click **Merge 2 references**. It takes over the tags, notes, files and collections of
  the other one. Documents that cite the other one follow.
- **Several references at once.** Select them, and click **Change a field on all of them…**.
- **One person, one spelling.** Citation styles take "Lee, Ana" and "Lee, A." for two people.
  Right-click the library and choose **Names in several spellings…** to write the name in one way.
- **Retracted works** get a mark and a warning with the reasons. The library also tells you about
  later retractions.
- **Trash** keeps deleted works for 30 days. Right-click one and choose **Restore**.
- **Undo** (**⌘Z**, or **Ctrl+Z** on Windows) takes back your changes one after the other. A stored
  file that you changed in another program after replacing it in the app keeps its new content. A
  message names the file. A reference that comes back gets a new citation key when another reference
  has its old one by now. A message names both keys.

### Search<a id="library-search"></a>

Type words into the field above the list. Capitals and accents make no difference. The button
**Where to search** in the field widens the search to all fields or to the text inside your PDFs.
Conditions make a search exact:

| Type | To find |
|---|---|
| `lactate growth` | Works with both words |
| `"cell division"` | These words side by side |
| `by:lee` | Works by a creator called Lee |
| `year:1970-2000` or `after:2020` | Works of these years |
| `journal:science` | Works in a journal with this word in its name |
| `tag:"to read"` | Works with this tag |
| `by:lee after:1980 biofilm` | Works that meet all three |

**What a search understands…**, in the menu of the same button, lists more examples to click. The
funnel shows the conditions as a form. **Save search…** in the form keeps a search on the left side.
New works that fit join it by themselves.

### Read and mark<a id="library-read"></a>

A double-click on a reference opens its PDF, book (EPUB) or saved web page in a tab. With several
PDFs, the one from the journal's own website opens. The app goes on at the page of your last visit.

- **Mark a passage.** Select the text and click a color in the small bar. The bar also underlines,
  adds a comment (**Note**) and copies. A passage can run on into the next chapter of a book.
- **More tools** stand above the page. You can write on a PDF, frame a picture in it and draw.
- **The left side** lists your marks, the outline and the pages. **Filter** shows the marks of one
  color.
- **Listen.** Click the headphones (**Read Aloud**) and then **Play**. The app reads with the
  voices of your computer, at the speed that you choose. It marks each sentence as it reads. The voice
  goes on when you move the tab to a window of its own.
- **Set the page to your eyes.** **Appearance** offers dark and warm colors, two pages side by side
  and a split view. **Reading Mode** shows the plain text of a page.

Your marks stand in the library. The file itself stays as it was. **⋯ → Save a copy with the
annotations…** makes a PDF with your marks for other people. **⋯ → Import annotations from the
file** takes over marks that another program put into the PDF.

### Notes<a id="library-notes"></a>

Click **New → Note** for a note of its own. Click **Add a note** in the details for a note about
this work. The note saves as you type.

- **Collect your highlights.** Choose **⋯ → New note from all annotations** above the PDF. **Show
  on page** in the note leads back to each place.
- **Cite a work.** Type `@` and a name.
- **Add one highlight.** Drag it from the reader into an open note.
- **Take the note elsewhere.** **⋯** above the note copies it, prints it, and saves it as Markdown
  or as a web page. **Settings → Copying and exporting** sets the look of quotations in the copy, such
  as quotation marks, a margin or the double line spacing of a manuscript in Word.
- **Connect the note.** **Tags and related records** stands below the text of a note in its tab.

### Cite in your writing<a id="library-cite"></a>

| You write in | You cite with | State |
|---|---|---|
| A paper in this app | **Insert citation** | Works |
| LibreOffice Writer | The menu **Modular Papers** | Works in LibreOffice 24.2. The buttons suit version 7.0 and later |
| Microsoft Word | The tab **Modular Papers** | Built from Microsoft's documentation, for Word 2021 and later. The trial in Word itself is still ahead, on Windows and on the Mac. Begin with a copy of your document |
| Google Docs | An add-on | Waits for Google's review. Google's list of add-ons shows it afterwards |
| Any other program | Copies, or typed marks | Works |

#### In a paper of this app

Click **Citation** in the module editor and choose **My library**. Type an author, a title word or
a year. Check the works, and click **Add and cite**. The works join the paper's reference list and
follow their entries in the library. **Add all … to the citation library** in the paper's **References** tab
copies the other way, from the paper into the citation library.

#### In LibreOffice and Word<a id="library-word"></a>

Set it up once:

1. Close the writing program.
2. Choose **Tools → Settings… → Writing programs** in the library. Click **Add the buttons** beside
   the program. Your computer then asks you to trust a certificate for Word. The certificate lets
   Word open the app's panel from this computer.
3. Start the writing program again.

The certificate holds for half a year. A line above the list offers a new one a month before the end.
Click **Renew it**, and agree in the window of your computer.

Then cite, with Modular Papers open:

1. Place the cursor and choose **Add or Edit Citation**. The library comes to the front. It asks the
   first time whether to connect the program. Compare the two numbers, and click **Allow**.
2. Choose a citation style, and click **Continue**. Each document asks for its style once.
3. Type an author, a title word or a year, and press **Enter** on the right work. Type `p. 12` for a
   page, or another name for a second work. Both fit into one line: `p. 12 okafor`.
4. Press **Enter** again to put the citation into the text.

Click the name of a work in the citation window to add words before or behind it, or to leave the
author out.

| Command | What it does | Key |
|---|---|---|
| **Add or Edit Citation** | Adds a citation, or changes the one at the cursor | **I** |
| **Add or Edit Bibliography** | Adds the reference list. A second click opens it for changes | **B** |
| **Insert Note**, **Insert Annotation** | Puts a note or highlights of your library into the text, with their citations | **T**, **H** |
| **Document Preferences** | Changes the citation style and the language of the document | **P** |
| **Refresh** | Brings every citation in line with the library | **R** |
| **Check Citations** | Finds damaged citations | **K** |
| **Switch to Another Writing Program** | Gets a copy ready for the other program | |
| **Unlink Citations** | Turns the citations into plain text, for a journal. Use it on a copy | |

Hold **Ctrl+Alt+Shift** with these keys, or **⌥⇧⌘** on a Mac.

A document carries the details of its works along. A co-author can open it without your library.
The words of a citation that you changed by hand stay until you give it back to the style.

**Word without the buttons.** The desktop app can also cite in Word by itself, where your workplace
blocks add-ins. Put the cursor in your document in Word. Bring the library's window forward and choose
**Cite → In Word → Add or Edit Citation…** in the menu bar. The other commands stand in the same menu.
A Mac asks once whether Modular Papers may control Word. This way awaits its trial in Word itself too.

**A Word file with citations of Zotero or EndNote** can go over to the library. Choose **Tools →
Refresh the citations of a file…**, pick the file, and click **Take over…**. The app writes a copy.
Your own file stays as it was. The same window refreshes a Word or LibreOffice file of this app, or
gives it another style, without its writing program.

#### In Google Docs

Google reviews each add-on before its list of add-ons can show it. Write in LibreOffice or Word until
then, or copy citations as the next section describes.

#### In any other program<a id="library-quick-copy"></a>

- **Copy.** Select references. Press **⇧⌘C** (**Ctrl+Shift+C** on Windows) for a bibliography, or
  **⇧⌘A** (**Ctrl+Shift+A**) for the citation in the text. Paste it anywhere.
- **Drag.** Drag references from the list into an email or a document.
- **Choose the form of both.** **Settings → Copying and exporting** sets the citation style, or a
  format such as BibTeX. A website can have a form of its own.
- **Type marks.** Write `{Lee, 2020}` or `{Lee, 2020, 10-14}` in place of a citation, and
  `{Bibliography}` in place of the list. Save the text as a Word, LibreOffice, RTF or Markdown file.
  Choose **Tools → Cite in a file with typed marks…**. The app asks about marks that it could match
  with no work or with several. It then writes a copy with finished citations. A copy of references
  gives you these marks once **Typed marks** is the format in **Settings → Copying and exporting**.

#### Bibliographies and citation styles<a id="library-styles"></a>

Select references or a collection, right-click, and choose **Create a bibliography…**. Pick a style.
The window shows the list to copy, print or save.

The app comes with about 40 citation styles. **Tools → Citation styles… → Find more** searches the
public collection of 10,000 for your journal. **Compare…** shows the selected references in many
styles at once. **Edit…** opens the text of a style, for people who know the language of the style
files (CSL). A double-click on such a file (`.csl`) in your computer's folder adds the style.

### Take references out<a id="library-export"></a>

Right-click references, a collection or the library, and choose **Export…**. BibTeX suits LaTeX.
RIS suits most other programs. A table (CSV) opens in Excel. **Include files** adds the PDFs,
with your highlights and comments inside. A switch below it leaves both out.

**Keep the file up to date** writes the file again after each change in the library. A LaTeX paper
then has the newest references. **Make a report** in the same menu puts the details and notes of the
works on one page to print.

### Several computers and several people<a id="library-sync"></a>

#### Your own computers

Syncing keeps the library the same on all of your computers. It uses storage that you already have:
a folder of Dropbox, OneDrive, iCloud Drive or Google Drive, or a web address for files (WebDAV),
which many universities offer.

1. Right-click **My library** and choose **Sync with other computers…**.
2. Choose the kind of storage. Pick a new, empty folder in it, and click **Check this place**.
3. Click **Next**, name this computer, and click **Start syncing**.
4. Choose **Tools → Open a library… → On another computer of mine** on the other computer. Pick the
   same folder there.

The app then syncs by itself, a few seconds after each change. The two arrows at the top right sync at
once. A red dot on them means that the app has a question or a problem, and a click shows it. The
folder of step 2 holds a copy for the exchange. The library's own folder stays outside of the sync
service.

#### A group

A lab or the authors of a review can share a library:

1. Make a folder in your sync service, and share it with the members there.
2. Click the button beside **Search collections**. Choose **New or shared group library…**, and then
   **Make a new group**. Choose what the members may do,
   pick the shared folder, and click **Make the group**.
3. Type a member's name under **Invite somebody**. Click **Save an invitation file**, and send the
   file by email.
4. The member chooses **Tools → Open a library… → In a group that invited me**. This person picks
   the file, and then the shared folder.

Drag references onto the group's library to copy them there. Your own library keeps the originals.

**The page of the group** says what it is about. A click on the group's library on the left side shows it
in place of the details: a picture, the field of study, a description and the members. Administrators
right-click the library, and choose **Page, members and rules… → Change this page…**. The page can also
lead to a website and to the published copy of the library. Each member sees it after the next sync.

#### Two versions of one value<a id="library-two-versions"></a>

Two computers can change the same value before they sync, such as one title. A line at the top of the
window then says so. Click **Choose the versions**. The window shows both side by side, each with its
computer and its time. Pick one or write the value anew, and click **Save the answers**. The app
keeps both until then. Changes of different values join by themselves.

### Backups and files<a id="library-backups"></a>

The library is an ordinary folder:

| In the folder | What it holds |
|---|---|
| `records/` | A small text file for each reference, note and attachment. Your highlights stand there too |
| `files/` | The PDFs and other files |
| `collections/`, `searches/` | Your collections and saved searches |

[The library's folder](citation-manager/library-format.md) describes each file. **Settings →
Libraries** names the folder. **Manage → Move its folder…** there moves it.

**Keep the folder on this computer.** Many computers keep Documents in OneDrive or iCloud. A sync
service can make two copies of one file there. **Settings → Libraries** then says *This place puts a
library at risk*. Move the folder out of the sync service, and let the app
[sync the library](#library-sync).

**The app makes a backup each day** of the references, notes, collections and highlights. The backup
stands on the same computer, without the PDFs. Make a full copy now and then as well:

1. Right-click **My library** and choose **Backups…**.
2. Choose an empty folder on another disk under **A full copy, with every PDF**.
3. Click **Copy the whole library**.

**Get something back** in the same window. Click **Look inside…** beside a backup. The app lists what
is missing or changed since then, and brings back what you choose. It can also open the backup as a
library of its own, or make the whole library as it was. In a library that syncs, the app then asks
which one counts: the backup, or the newer work of your other computers.

**On a new computer**, choose **Tools → Open a library…**. A full copy opens under **In a folder of this
computer or of a disk**. **In a backup or an archive** takes one of the small daily backups, which
holds everything but the PDFs.

### Settings worth knowing<a id="library-settings"></a>

**Tools → Settings…** (**⌘,** or **Ctrl+,**) has a search field for all of its panes.

| Pane | What it sets |
|---|---|
| **General** | Free PDFs for new references, copies of saved web pages, days in the trash, dark colors, text size |
| **Files** | The names of PDFs, and the program that opens them |
| **Finding works** | Your university's link resolver, and your email address for Unpaywall, a list of free legal copies |
| **Notes** | Quotation marks of print while you type, and the templates of notes from highlights |
| **Citing** | The usual citation style, the check for retracted works, the lists that abbreviate the names of journals, and the form of citation keys such as `ferreira2024sleep` |
| **Copying and exporting** | The form of copied references and notes, and the braces around capitals in BibTeX |
| **Shortcuts** | Every key, to change with a click |
| **Privacy** | Each request that the app makes |

### Keyboard shortcuts of the library<a id="library-shortcuts"></a>

| To | Mac | Windows |
|---|---|---|
| Search | **⌘F** | **Ctrl+F** |
| Search with conditions | **⇧⌘F** | **Ctrl+Shift+F** |
| Add by identifier | **⇧⌘E** | **Ctrl+Shift+E** |
| Make a reference | **⇧⌘N** | **Ctrl+Shift+N** |
| Make a note | **⇧⌘O** | **Ctrl+Shift+O** |
| Import | **⇧⌘I** | **Ctrl+Shift+I** |
| Copy a citation or a bibliography | **⇧⌘A**, **⇧⌘C** | **Ctrl+Shift+A**, **Ctrl+Shift+C** |
| Move to the trash, or out of the collection | **⌫** | **Del** |
| Undo, redo | **⌘Z**, **⇧⌘Z** | **Ctrl+Z**, **Ctrl+Shift+Z** |
| Close a tab, open it again | **⌘W**, **⇧⌘T** | **Ctrl+W**, **Ctrl+Shift+T** |
| Highlight, underline or comment in the reader | **⌥1**, **⌥2**, **⌥3** | **Alt+1**, **Alt+2**, **Alt+3** |
| Read aloud | **R** | **R** |

**⋯ → Keyboard shortcuts** in the reader lists all of its keys.

### Other programs and add-ons<a id="library-add-ons"></a>

- **Other programs** on your computer, such as a script, can read and change the library after you
  allow each one. **Settings → Browser and programs** lists the allowed programs. **Disconnect…**
  ends the access of one. [The local API](citation-manager/local-api.md) describes the requests, for
  people who write programs.
- **Add-ons** bring functions that the library lacks, such as a column or a file format. Choose
  **Tools → Add-ons…** and pick the zip file. The app shows what the add-on may do before it starts.
  Install add-ons from people whom you trust. [Add-ons](citation-manager/add-ons.md) says how to
  write one.

### Networks with a proxy<a id="library-proxy"></a>

Many universities and hospitals lead every request to the web through a *proxy*, a computer that checks
it first. The desktop app takes the proxy from the settings of your computer, also from a file of rules
(PAC) and with a SOCKS proxy. A small window opens where the proxy asks for a sign-in. Type the name and
the password that your institution gave you. **Remember them on this computer** keeps both in the
password store of your computer.

A proxy that asks for the sign-in of Windows itself (NTLM or Kerberos) stays closed to the app. Ask your
IT department for a way past it to the addresses in **Settings → Privacy**.

### What leaves your computer<a id="library-privacy"></a>

The app has no account and collects no statistics. These requests go to the internet:

- **A lookup** sends the DOI, or the title and the names, to catalogs such as Crossref and PubMed.
- **The search for a free PDF** sends the DOI to services such as OpenAlex and Europe PMC, and to the
  journal's website.
- **The check for retracted works** fetches the whole public list once a week. The names of your works
  stay here.
- **Feeds, citation styles and add-ons** ask their own websites for news.
- **Syncing** sends the library to the place that you chose, and to nobody else.
- **The desktop app** asks its download page for new versions of itself. On Windows it also fetches
  the spelling dictionaries for your computer's languages from Google, once for each language.

**Settings → Privacy** names each service and what it receives. Switches there stop the requests that
the app makes by itself.

### Computers that an institution manages<a id="managed-computers"></a>

This section is for the people who look after the computers of a university or a hospital. One file fixes
settings for everyone who uses a computer. Put it where an administrator alone can write:

| System | Place |
|---|---|
| Mac | `/Library/Application Support/Modular Papers/managed.json` |
| Windows | `C:\Program Files\Modular Papers\managed.json` |
| Linux | `/etc/modular-papers/managed.json` |

```json
{
  "organization": "Example University",
  "updates": false,
  "connections": false,
  "lookups": false,
  "retractions": false,
  "addOns": false,
  "library": {
    "services.resolver": "https://resolver.example.edu/openurl",
    "feeds.everyHours": 24
  }
}
```

| Entry | What it fixes |
|---|---|
| `organization` | The name beside each fixed setting |
| `updates` | `false`: the app looks for no new version and installs none. `true`: it looks at each start |
| `connections` | Whether the browser extension, Word, LibreOffice and other programs reach the library |
| `lookups` | Whether the app looks up new PDFs and fetches free copies by itself. A lookup that a person asks for works in either case |
| `retractions` | Whether the app checks for retracted works |
| `addOns` | `false`: the library runs no add-ons and no scripts |
| `library` | Any other setting by its name. **Settings → Advanced → All settings by name** in the library lists the names with their values |

The app reads the file at its start. It leaves out an entry that it does not know, and names it in its
log (**Help → Report a Problem…**). The settings show a lock beside each fixed value. A person's own
choices count again once the file is gone. The file has to belong to `root` on a Mac and on Linux, with
no right to write for anybody else.

## 14. Settings that live only in the files<a id="settings-in-the-files"></a>

Some options have no button yet; set them by editing the document's YAML file in
`documents/` with any text editor (the app reloads automatically). The full list is in
[format.md](format.md). (The abstract, date and a document's own author list, which these
files can hold too, are edited in the **Title page**.)

```yaml
structure:
  - section: Results
    children:
      - section: Growth        # nested subsections
        children:
          - module: res-growth
supplementary:
  - section: Supplementary Notes   # sections inside the supplement
    children:
      - module: res-media
pdf:
  engine: xelatex              # use LaTeX for PDF instead of Chrome, if installed
```

To **delete a module permanently**, delete its file (or folder) in `modules/`. To **rename
a module's id**, change `id:` in its file and in the documents that list it.

## 15. Troubleshooting<a id="troubleshooting"></a>

### Get work back<a id="get-work-back"></a>

**Work that was not saved.** Your computer keeps a copy of each change until the paper's folder
holds it. The copy is about one second behind your typing. It covers the text and figures of a
module, the Title page, the outline, both letters, Document settings and the windows Graph from
data, Image, Measure and Edit drawing.

A bar at the top of the window lists the copies after a crash, a power cut or a save that
failed. **Open** shows the work in its own window. **Keep it** goes on with this work, and **Use
the saved version** returns to the paper's file. **Discard** in the bar removes a copy. Copies
stay for half a year, outside the paper's folder.

The desktop app shows a message if the editor stops by itself. **Open the Editor Again** brings
the editor back, along with the work that was not saved.

**Closing a window.** Each window asks before it discards a change. So does the switch to another
module, and so does a comment or reply that you have started to type.

**Earlier versions of any file.** Click the clock button at the top of the window. The list shows
the modules, data files, regions, letters, outlines and settings that this computer has seen
change, and each figure or data file that an upload replaced. Choose a file and then a version.
Text is compared with the file as it is now, and a picture is shown. **Restore this version** puts
the version in the paper, and the version it replaces joins the list. The app asks first when it
cannot store that version, as on a full disk. **Save a copy of this version** downloads it.

A deleted file stays in the list with its versions. Restore puts it back in its folder. The
versions follow the paper when you move or rename its folder on the same computer. Each computer
keeps its own versions, so look on the computer where the file last read correctly.

| What the list keeps | For how long |
|---|---|
| Text, tables and regions | The newest 50 versions, then one for each hour of the last week and one for each day of the last year |
| Tables and data files of up to 8 MB | As above, up to 64 MB for each file |
| Figure and data files that an upload replaced | The newest 10 of each name, up to 1 GB |

### Messages and what to do

| Symptom | Fix |
|---|---|
| macOS: "'Modular Papers' is an app downloaded from the Internet. Are you sure you want to open it?" | Click **Open**. macOS asks this once for each app from the internet |
| macOS: "Apple could not verify 'Modular Papers' is free of malware", or "'Modular Papers' is damaged" | These messages come from versions before 1.0.0-beta.7, which were not signed: install the latest version from the [Releases page](https://github.com/wsmiles86/modular-papers-downloads/releases/latest) |
| Windows: "Windows protected your PC" | Click **More info → Run anyway** (once) |
| A red bar says "The paper's folder has moved" | The folder was moved or renamed, or OneDrive, Dropbox or the drive is offline. Edits wait in the editor meanwhile; add a new module or a figure once the folder is back. Put the folder back, or let the sync service reconnect: the bar goes, the editor reads the files again, and waiting edits are saved |
| "This paper needs a newer version of Modular Papers" | A co-author's newer version upgraded the paper. Click **Check for Updates…** in the message (or Help → **Check for Updates…**), then open the paper again |
| "“…” holds no paper" when opening a folder | Choose the folder with the paper's `project.yaml` file. Where a paper or a Word manuscript is inside the folder, the message offers to open or import it |
| "The disk is full" in the editor | Your change waits in the editor. Free some space on the disk (empty the Trash, for one), then save again |
| A citation prints as the key, e.g. "(smith2020?)" | The key is not in this document's .bib file (or the file is missing); check the Problems bar and the References tab |
| A figure prints as "Fig. ??" | See the Problems bar: the figure's module is missing from this document, or the id is misspelled |
| Text appears in the wrong place after editing a module file by hand | A `:::` line opening or closing a part is probably missing; the Problems bar names the module |
| Preview shows an error box | Read the message (it is pandoc's); usually invalid Markdown or an unreadable image |
| A part of the editor says that it "stopped because of an error" | The rest of the editor stays open, and this computer keeps a copy of your unsaved changes. Click **Open again**. Use **Help → Report a Problem…** if the error comes back |
| The citation dialog asks to start Zotero, or to turn on a setting | Start Zotero 7 or later, and turn on *Settings → Advanced → Allow other applications on this computer to communicate with Zotero* |
| Something else goes wrong | **Help → Report a Problem…** writes to the developer, with the app's log to attach |
| EndNote: "Could not read … .enl" | Choose the library's `.enl` file in the citation dialog's EndNote tab; EndNote 20 and later, and X9, keep libraries this app reads |
| The EndNote tab searches the wrong library | In the citation dialog's EndNote tab, choose the right `.enl` file under **EndNote library on this computer**, then click **Use this library** |

### The citation library<a id="library-troubleshooting"></a>

**Get a reference back.** Look into **Trash** on the left side of the library first. A right-click
offers **Restore** there. **Backups…** in the menu of **My library** then lists older states of the
library (see [Backups and files](#library-backups)). A line at the top of the window offers text that a crash
kept from the library. Click **Put it into the library** there.

| Symptom | Fix |
|---|---|
| "Zotero did not answer" during an import | Start Zotero 7 or later, turn on the setting that the window names, and click **Look again** |
| Accented letters come out wrong after an import | Undo the import. Import the file again, open **How the file is read**, and choose other **Characters (encoding)** |
| References arrive without their PDFs | Keep the exported file beside its folder of files, and choose it with **Choose a file…**. A dropped file arrives without its folder |
| A PDF stands alone in the list | The app found no work for it. A scan holds pictures of the pages and no text. Right-click it, and choose **Add a reference above…** |
| A PDF got the details of another work | Click the line at the bottom of the window, and then **Take back** |
| The browser says that the manifest is missing | Choose the folder `chrome` itself, in place of the folder above it (see [Save from the browser](#library-browser)) |
| The browser extension, LibreOffice or Word says "Modular Papers is closed" | Open Modular Papers. Look at **Let browsers and other programs on this computer reach the library** in **Settings → Browser and programs** as well |
| LibreOffice or Word lacks the menu or tab **Modular Papers** | Close the program, click **Add the buttons** in **Settings → Writing programs**, and start the program again. The tab in Word can also wait under **Home → Add-ins** |
| A citation in a document looks damaged | Choose **Check Citations** in the writing program. It goes from one damaged citation to the next |
| A citation keeps its old words after **Refresh** | You changed these words by hand. Choose **Add or Edit Citation** in it, and check **Use the text of the style again** |
| Google Docs has no Modular Papers under **Get add-ons** | The add-on waits for Google's review. Use one of the [other ways](#library-quick-copy) until then |
| "This place puts a library at risk" | Read the line below it. **Manage → Move its folder…** takes the library to a better place |
| "… is away" at the top of the library | Connect the drive of the library's folder, or start the program that syncs it. The references show again by themselves |
| Another computer lacks a new reference | Look at **Settings → Syncing** on both computers. Let the sync service finish, and click **Sync now** |
| "… missing from the folder" at the top of the library | Another program took files out of the library's folder. Click **Look at them**. The app brings them back, or deletes them on every computer |
| Lookups fail in the network of your institution, and work at home | The network has a proxy that asks for a sign-in. Start the app again, and answer the window (see [Networks with a proxy](#library-proxy)) |
| Something in the library looks wrong | Right-click **My library**, choose **Check for problems…**, and click **Check the library now**. The app offers a repair for each kind of fault |

## 16. Cheat sheet<a id="cheat-sheet"></a>

```text
START          App: New paper (Journal article or Thesis chapter) / Open paper… / Open a shared paper… / Import Word manuscript…
               Try the demo paper · ? or Help: user guide, Coming from Word, the tour again

IN THE TEXT    @fig:id        Fig. 2          @fig:id/b             Fig. 2b
               [@fig:a; @fig:b]  Figs. 1 and 2    @tbl:id          Table 1
               [@key]         citation         [@a; @b, p. 3]       several, with page
               @stat:id       P = 0.0031      @stat:id/full         t(5.84) = 4.21, P = 0.0031
               @data:id/group 32.8 ± 1.5      @stat:id/a-vs-b       a comparison's adjusted P
               ::: {.part name="methods" title="Assays"} … :::   moves to Methods

PREVIEW        magnifiers, or ⌘ (Ctrl) with the wheel, zoom at the pointer · drag a figure to move the page
               ⌘+ ⌘− ⌘0 after a click in the preview · click the percentage for 100%

PANELS         drag the edge between two panels · Panels in the top bar hides and shows them

OUTLINE        drag cards (or Space + arrows)     × removes from this document
               H = module titles as subheadings    ▾ = rename, add collector, remove
               drop into "Supplementary information" for S-numbered figures

EDITOR         double-click a card: the editor opens beside the preview · Focus hides the preview
               Details: title, status, tags, owner, due date · links to Text, Figures, Tables, Images, Data
               Modules → Tasks: what is left, by owner or by date · the calendar sets both
               toolbar: B I x² x₂ Ω, H, lists, fn (footnote), comment, Citation, Reference, Find
               ⌘B ⌘I ⇧⌘= ⌘= (Ctrl on Windows) · ⌘F finds · ⇧⌘F finds in the whole paper
               ⌘K goes to a module, a figure or a tool by its name
               type @ for suggestions · +- gives ± · View ▾ Show marks, Code font · Split or merge…
               saves as you type ("Save as I type" in the footer) · Ctrl/⌘+S saves at once
               Esc or Done saves and closes · word counts below the text and in the Outline

FIGURES        drop a file on a thumbnail (replaces it) or on the Figures list (adds a figure)
               Alt text for screen readers · Source (.ai, .pzfx or a link) and Data files
               desktop app: Open, Edit source, Show in Finder
               New figure from panels: drop panel files, drag them into place, letters in reading order
               each panel: Raw files (Add… or From the folder…) · Drawing · Placeholder
               @fig:id/name prints the panel's letter · type @ in a legend line or a caption
               Match the text order · Finish in Illustrator
               shapes: Rectangle M, Ellipse L, Pencil N, Bracket B · Shift-click or a box selects several
               ⌘C ⌘V ⌘D · To front, To back · Moves with: an item follows its panel
               Edit drawing… (PDF, .ai, SVG): move, recolor, reword, reshape → Save copy (x-edited.pdf)
               Edited copy of x.pdf · Back to the original

GRAPHS         New graph from data… → a CSV, Excel or .pzfx file, or Start table · check Table and Layout
               choose the graph · Graph tab: error bars, axes · Tests tab: the suggested one, Add a test
               Results under the graph · Done saves and closes · Discard changes puts everything back
               Show on graph draws brackets · the @stat:id button copies the reference
               Data → Add data… (numbers in the text alone) · Data and tests… · Arrange panels: Add graph…

TITLE PAGE     first card of the outline: title, subtitle, running title, authors, date, abstract, keywords
               ORCID iD, email, * corresponding, † equal contribution, CRediT contributions · saves as you type
               Statements: data, code, funding (grants), competing interests, ethics, author contributions
               Graphical abstract, where the journal asks for one: Choose… a picture, and its alt text
               authors are shared by all documents unless "Use a different author list" is checked

DOCUMENT       ⚙ citation style, labels, figure placement, Word layout or journal template
               + new document (empty, a copy, or a thesis of chapters from your papers)
               Export ▾ PDF / Word / HTML / Markdown
               Export ▾ Figures for submission… → one TIFF or PDF per figure, legends, source data
               Export ▾ Slides · Poster… → a slide per result, or one slide at A0 or 48 × 36 in
               Export ▾ Deposit data and code… → source data and code in Zenodo, DOI in the statements

WORD REVIEW    Export ▾ Word → co-author edits it → Export ▾ Import Word review…
               Review tab: Accept / Reject / Accept all (shows the result first) · Undo
               comments: Done, or Keep in the text to answer in the next Word export

SUBMISSION     Submit ▾ Checklist… → what the chosen journal asks for, done or still to do
               Submit ▾ Cover letter… → draft from the paper, suggested reviewers, .docx
               Submit ▾ Mark as submitted… · Word with changes since submission…
               Submit ▾ Response to reviewers…: paste a report → Split into points → reply under each

INTEGRITY      Submit ▾ Integrity checks… → pictures used again and data that repeat, as flags
               also: a part of a picture that appears twice · last digits and spreads that
               deserve a look · a typed P value or percentage that differs from its numbers
               an author explains a flag · a confirmer the paper names signs with their key
               a flag stays listed: open → waiting for confirmation → confirmed · Report (.docx)

SHARED FOLDER  a co-author's change to an open module joins your text at the next save
               red banner "two versions after syncing" → Resolve… → choose where both
               changed → Save merged version (both versions kept in .modpaper/conflicts)
               "new text" on a card: a co-author's words, highlighted in their color once opened,
               and their deletions struck through (View ▾ Show deletions hides them)
               View ▾ Show authors colors each author's words · Change your name

CITE FROM      Citation → My library, Zotero or EndNote tab → search → Add and cite
A LIBRARY      entries carry a library, zotero or endnote field and follow their records
               DOIs or BibTeX: References tab → Add by DOI or BibTeX, or Citation → DOI or BibTeX

CITATION       File → Citation Library · Tools → Import… brings in Zotero, Mendeley, EndNote or a file
LIBRARY        barcode button: DOI, ISBN, PubMed ID · drop PDFs · browser button: the page in view
               search: words, "a phrase", by:lee, after:2020, tag:review · Trash and Undo bring back
               double-click reads a PDF: select text, click a color · ⋯ makes a note of the highlights
               Tools → Settings… → Writing programs → Add the buttons (LibreOffice, Word)
               ⇧⌘C copies a bibliography, ⇧⌘A a citation (Ctrl+Shift on Windows)
               right-click My library: Sync with other computers…, Backups…, Check for problems…
```
