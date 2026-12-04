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
13. [Settings that live only in the files](#13-settings-that-live-only-in-the-files)
14. [Troubleshooting](#14-troubleshooting)
15. [Cheat sheet](#15-cheat-sheet)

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
| References from Zotero, EndNote or Mendeley | `[@key]` in the text, typed or chosen with **Insert citation**, which also searches Zotero and EndNote and keeps those entries up to date (see [Cite straight from Zotero or EndNote](#cite-from-zotero-or-endnote)) |
| Track Changes and comments | **Export ▾ → Word** for your co-authors; their tracked changes and comments come back with **Import Word review…** (see [Co-authors who use Word](#co-authors-who-use-word-import-their-edits)). A manuscript you import keeps its tracked changes and comments in the Review tab (see [Start from a Word manuscript](#start-from-a-word-manuscript)) |
| Insert Caption and Cross-reference | A figure added in the module editor, with its caption, cited as `@fig:growth`: figures are numbered in the order the text first cites them |
| Save | The module editor saves as you type, as Word does in OneDrive; **⌘S** (**Ctrl+S** on Windows) saves at once. The Title page saves with its **Save** button, and the Outline saves each move as soon as you drop the card |
| Save As… for a second version | A second **document** (**+** next to the document menu) built from the same modules, so a correction reaches every version |
| A template (`.dotx`) | The document's **Word layout** in **⚙**: *Manuscript for review*, or your journal's own template |
| Share in OneDrive or SharePoint | Keep the **paper folder** in OneDrive, where **New paper** suggests a `Modular Papers` folder, and share that folder; each co-author opens it with **Open paper…** |

**Figures from Illustrator and Prism.** Keep drawing figures where you draw them today:

1. Export the figure as a PDF (Illustrator: *File → Save a Copy…* with *Adobe PDF*; Prism:
   *File → Export…* with *PDF*), or save the `.ai` file with **Create PDF Compatible File**
   ticked.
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
2. Follow the installer. It installs for your user account only, without administrator
   rights, and adds a desktop shortcut.

**Your invite code.** During the beta, the app asks for the invite code you were sent the first
time it starts. Paste the whole code (line breaks from an email don't matter) and click
**Start**. It is remembered, also across updates, and keeps working for this beta.

**Updates.** When a new version is published, the app tells you at start-up and offers a
**Download** button (Help → **Check for Updates…** checks on demand). Install the new
version over the old one; your papers are not affected.

### The start window

The app opens on a start window:

- **New paper**: choose **Journal article** or **Thesis chapter** (see
  [Create the project folder](#create-the-project-folder)), then a name and a place. The app
  suggests a `Modular Papers` folder in your OneDrive, or in Documents on a computer without
  OneDrive. It creates the folder with a starter project and opens it.
- **Open paper…**: choose a folder that contains a `project.yaml` (a paper made with
  Modular Papers).
- **Import Word manuscript…**: make a new paper from a `.docx` file, with its sections,
  figures, tables and Zotero or EndNote citations (see
  [Start from a Word manuscript](#start-from-a-word-manuscript)).
- **Recent papers**: click to reopen; the × removes a paper from the list (it doesn't
  delete it).
- **Try the demo paper** (recommended first): a short, entirely fictional microbiology
  paper is copied to `Documents/Modular Papers/Demo paper` and opened. Drag the result cards
  around and watch the figure numbers and the preview change.

The **File** menu has the same commands, plus **Save** (**⌘S** on a Mac, **Ctrl+S** on
Windows) for the module or Title page you are editing, **Export** (PDF, Word or Web Page, for
the document shown), **Show in Finder/Explorer** (opens the paper's folder) and **Close
Paper** (back to the start window). When you export, the app asks where to save the file.
**Edit → Find…** (**⌘F**, **Ctrl+F**) searches the module you are editing.

**Help → User Guide** opens this guide in a window of its own, with no internet connection
needed. The first time a paper opens, a short tour points out the parts of the screen, each
compared with Word; **Help → Show the Tour Again** (or **?** → **Show the tour again** in the
editor) repeats it.

Right-click in a text box for **Cut**, **Copy**, **Paste** and **Select All**, as in Word.
On a word underlined in red, the same menu lists spelling suggestions (click one to replace
the word) and **Add to Dictionary**. On a Mac, spelling follows the languages in System
Settings → Keyboard → Text Input; on Windows, the app checks your system's languages and
English.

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
| Each top-level section (Heading 1): Introduction, Discussion … | A section module, in an outline section of the same name |
| Each Heading 2 under **Results** | A result module |
| A **Methods** subsection whose heading shares its words with a result ("Early growth measurements" for "Hypoxia accelerates early growth") | That result's methods part; the outline's Methods section collects the parts in results order |
| The other Methods subsections (Statistics …) | A shared Methods module, in their place |
| A picture with a caption above or below it ("Figure 1. …", or Word's Caption style) | A figure of its module: the picture file is copied next to the module, and the caption text after "Figure 1." becomes the figure's caption |
| A table with a "Table 1. …" caption | A table of its module; a table without a caption stays in the text |
| A cross-reference to a caption (Word's Insert → Cross-reference) | A figure or table reference (`@fig:…`, `@tbl:…`) that renumbers itself; "Figure 1a" becomes `@fig:growth/a` |
| Citations inserted with Zotero, Mendeley or EndNote | Citations such as `[@ferreira2019, p. 3]`, each work once in `references.bib`, keyed by first author and year |
| Bold, italics, super- and subscripts, lists, footnotes, equations | The same, in Markdown |
| The reference list | Rebuilt from the citations; `IMPORT-SUMMARY.md` keeps the Word list |

The citation style starts as APA 7 when Word showed citations as (Author, year), and as Nature
otherwise; choose your journal's style under **⚙** (see [Format for a journal](#8-format-for-a-journal)).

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

- **Citations typed as text**, such as "(Smith, 2020)", "[3]" or a typed superscript number,
  stay as they were typed, and the summary lists each one. Add those references to
  `references.bib` and replace the typed text with `[@key]`; the Word reference list at the end
  of `IMPORT-SUMMARY.md` helps here.
- **Figure and table numbers typed by hand**, such as "Fig. 2", stay as text in this version.
  Replace them with `@fig:…` so that they renumber.
- **Methods parts**: the summary names each Methods subsection that moved into a result. To move
  one elsewhere, cut its `::: {.part name="methods"}` block and paste it into the right module.
- **Figures** that came without a caption, and pictures Word stored as EMF or WMF (charts drawn in
  Word or pasted from Excel): add a caption, or save the picture as PNG, JPEG, SVG or PDF.
- **Problems** lists each figure that the text cites nowhere; cite it with `@fig:…`.
- **Lines above the first heading** that are neither title nor authors (correspondence,
  keywords): the summary quotes them, ready to copy where they belong.

**Tips**

- Insert citations with Zotero, Mendeley or EndNote before you import: their fields come
  across as citations with all their reference data, and typed references stay as text.
- Mention figures and tables with Insert → Cross-reference in Word: those mentions come across
  as references that renumber themselves.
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
| **Authors** | **Add author** for each person: a name, and their affiliations, one per line. The arrows change the order; × removes an author |
| **Date** | Any text, e.g. "1 December 2026" or "Draft, December 2026" |
| **Abstract** | Markdown, as in modules: it can cite (`[@key]`) and refer to figures (`@fig:id`), and is numbered with the rest of the paper |

Click **Save title page**. Each value is saved where it belongs:

- The title, subtitle, date and abstract belong to the document you are working on (its file in
  `documents/`), so your article and your thesis chapter can each have their own.
- The authors are shared by all documents in the paper (they are saved in `project.yaml`).
  For a document with a different author list, a thesis chapter with only you on it for
  instance, tick **Use a different author list for this document**: the list is then saved
  with that document only, and the other documents keep the shared one. Untick it to go back
  to the shared list.

Affiliations are printed under the author names, numbered (¹, ²) when there is more than one.

You can also edit `project.yaml` in any text editor (File → **Show in Finder/Explorer** takes
you to the folder); the app notices the change straight away:

```yaml
title: Hypoxia rewires central metabolism in Escherichia coli
authors:
  - name: Ana Ferreira
    affiliation: Institute of Example Microbiology
  - name: Tomás Lindqvist
bibliography: references.bib
csl: nature          # nature, ieee, apa, or a path to any .csl style file
```

### Bring in your bibliography

Replace `references.bib` with your own BibTeX file. From **Zotero**, the best way is the
free *Better BibTeX* plugin: right-click your collection → *Export Collection…* → format
*Better BibTeX*, tick **Keep updated**, and save it as `references.bib` in the project
folder. Zotero then rewrites the file whenever you add a reference, and Modular Papers picks
up the change immediately. Mendeley, EndNote, Paperpile and JabRef can all export BibTeX
too.

Each entry has a **citation key** (e.g. `smith2020`). That key is what you type in the
text.

### Cite straight from Zotero or EndNote<a id="cite-from-zotero-or-endnote"></a>

The **Insert citation** dialog searches your Zotero or EndNote library too. Click **Zotero**
or **EndNote** at the top of the dialog, type an author, a title word or a year, tick the
references you want and click **Add and cite**. Each reference joins the document's `.bib`
file and is cited at the cursor in one step.

- **Zotero 7 or later**, running on the same computer. Turn on Zotero's *Settings → Advanced →
  Allow other applications on this computer to communicate with Zotero* once; the dialog says
  so if the setting is off. My Library and your group libraries are searched. The citation
  key is the one Zotero or Better BibTeX keeps for the reference, or one made from the first
  author, year and title word (`chen2021hypoxia`).
- **EndNote 20, 21 or 2025**, and older versions such as X9 that keep a copy of the library
  in its `.Data` folder. The dialog finds a library in your Documents
  folder by itself; with several, choose one, or type the path of the `.enl` file. EndNote may
  stay open: the app reads a copy of the library.

**Entries follow their records.** An entry added this way names its record in a `zotero` or
`endnote` field. While the paper is open, the app compares these entries with Zotero and
EndNote every few seconds: correct a title or add a page range there, and the entry in the
`.bib` file changes too, with the citation key the paper already uses. Edit such entries in
Zotero or EndNote; the **References** tab marks them **Zotero** or **EndNote**. Entries you
wrote yourself, or exported with Better BibTeX, stay as they are.

With co-authors, each computer keeps the entries from its own Zotero or EndNote up to date.
Group libraries in Zotero suit a shared reference list best: everyone's Zotero has the same
records.

### Open the paper

In the app, the paper is already open after **New paper**; later, use **Recent papers** or
**Open paper…**.

## 4. A tour of the screen<a id="the-screen"></a>

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ Modular Papers · my-paper   [ Document ▾ ] [+] [⚙]                [Export ▾]│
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
│ PROBLEMS  ✓ None. All references resolve.                                   │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Area | What it is for |
|---|---|
| **Document ▾** (top) | Switch between documents (e.g. article vs thesis chapter) |
| **+** next to it | Create a new document |
| **⚙** | Document settings: citation style, figure labels, figure placement |
| **Export ▾** | Download PDF, Word, a web page, or the assembled Markdown |
| **?** | This user guide, [Coming from Word](#coming-from-word), the keyboard shortcuts, and **Show the tour again** |
| **Library** (left) | All your modules. The *References* tab lists your bibliography |
| **Outline** (middle) | The structure of the current document, with its word counts. Drag cards here. The **Title page** card at the top holds the title, authors, date and abstract |
| **Preview** (right) | What the paper looks like right now |
| **Problems** (bottom) | Anything that needs attention. Click the bar to expand it |

On a narrow window or a tablet the three panels become tabs (Library / Outline / Preview)
at the top.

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

1. In the Library, click **+ New**.
2. Type a title, choose **Result (text + figures)** or **Section text**, click **Create and
   edit**.
3. The module editor opens on the right. Result modules get their own folder
   (`modules/results/<id>/`) so their figures and data live next to them.

To edit a module later, **double-click** its card (in the Library or the Outline) or click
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
| **Citation** | | | Opens **Insert citation** (below) |
| **Reference** | | | Opens **Insert reference** (below) |
| **Find** | ⌘F, and ⌥⌘F to replace | Ctrl+F, and Ctrl+H to replace | Opens **Find and replace** (below) |
| **Methods part**, **Discussion part** | | | See [Methods and discussion parts](#methods-and-discussion-parts) |

Press a button or its shortcut a second time to remove the formatting again. With nothing
selected, bold, italic, superscript and subscript apply to the word at the cursor, as in
Word; between words, they apply to the text you type next. Each button writes Markdown, a
light formatting syntax, into the text; the table at the end of this section shows what it
writes, and you can also type it yourself.

While the cursor is in the text box, ⇧⌘= (Ctrl+Shift+= on Windows) makes a superscript;
elsewhere in the window it enlarges the page, like **View → Zoom In**.

**Insert citation.** Click **Citation**, then search the document's bibliography by author,
title, year or key. Tick one or several references and click **Insert citation** (or press
**Enter**). They go in at the cursor as one citation, `[@smith2020; @lee2021]`. With the cursor
inside a citation or right next to one, the new references join it:
`[@smith2020]` becomes `[@smith2020; @lee2021]`.

**Insert reference.** Click **Reference** to pick figures and tables. Each one shows its
current number in this document and its module. One goes in as `@fig:growth`, several as
`[@fig:growth; @fig:rates]`.

**Type @** for the same lists as you write: a list pops up with every figure, table and
citation key, showing each figure's *current* number in this document. Keep typing to filter;
press **Enter** to insert. A citation goes in with its brackets, `[@smith2020]`, or as
`@smith2020` inside brackets you have opened. For an author–date sentence such as "Smith et al.
(2020) showed…", delete the brackets: `@smith2020 showed…`.

**Find and replace.** Click **Find** (⌘F, or Ctrl+F on Windows). A panel opens above the text:
type a word and every match is highlighted; **Enter** goes to the next one. Fill in **Replace
with**, then click **Replace** or **Replace all**. **Match case**, **Whole words** and **Regular
expression** narrow the search. **Esc** closes the panel.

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
**Save** button save at once. **Esc** and **Close** save and close the editor.

To save only when you choose, turn off **Save as I type** in the editor's footer. The app
remembers the switch, and it applies to every module. With it off, **⌘S** or **Save** saves,
and closing the editor asks first if there are unsaved changes.

The Markdown behind the buttons, for reference:

| To get | Type |
|---|---|
| *italic*, **bold** | `*italic*`, `**bold**` |
| A subheading inside the module | `# Subheading` (it is placed one level below the module title automatically) |
| A bulleted list | lines starting with `- ` |
| Superscript / subscript | `10^6^`, `H~2~O` (or type ⁶ and ₂ directly) |
| Math | `$\Delta G = -RT \ln K$` |
| A figure reference | `@fig:growth` → "Fig. 2" |
| A figure panel | `@fig:growth/b` → "Fig. 2b" |
| Several figures or panels | `[@fig:growth; @fig:rates]` → "Figs. 2 and 3"; `[@fig:growth/a; @fig:growth/b]` → "Fig. 2a,b" |
| A table reference | `@tbl:rates` → "Table 1" |
| A citation | `[@smith2020]`; several: `[@smith2020; @lee2021]`; with a page: `[@smith2020, p. 33]` |
| "Smith et al. (2020) showed…" (author–date styles) | `@smith2020 showed…` |

### Add figures

1. In the editor, under **Figures**, click **+ Add figure**.
2. Click the empty thumbnail and choose the figure file: PNG, JPG, SVG, PDF, Illustrator
   (.ai) or TIFF. It is copied into the module's folder. You can also drag figure files from
   the Finder or Explorer onto the **Figures** list: each file becomes a new figure.
3. Check the **id**: it must start with `fig:` and is what you will type in the text, e.g.
   `fig:growth`. Pick something meaningful; it never appears in the paper.
4. Write the **caption** *without* a number. "Fig. 1 |" is added for you. Bold panel
   letters work: `**a**, Growth curves. **b**, Doubling times.`
5. Optional: a **width** such as `80%`, and the **Supplementary** box for figures that
   belong to this result but should appear in the supplement (as "Supplementary Fig. S1").
6. The figure is saved once it has a valid id and an image file: with **Save as I type**
   on, a few seconds after your last change; otherwise when you click **Save**. Until then, its
   highlighted fields say what it still needs, and the rest of the module saves as usual.

The badge next to the id shows the figure's number in the current document.

> Tip: if your figures come out of a script (R, Python, MATLAB), save them straight into the
> module's folder under the same file name each time. The preview and exports always use
> the latest file.

### Figures from Illustrator and Prism

Add the files that Illustrator and Prism save, unchanged. Each output gets a form it can show:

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
- **Illustrator files: tick "Create PDF Compatible File"** in the Illustrator Options dialog
  when you save (Illustrator ticks it by default). The app reads that PDF content. For an .ai
  file saved without it, the Problems panel asks you to re-save it with the box ticked, or to
  export a PDF.
- **Several artboards or pages:** a figure shows page 1 of its file. For another page, add
  `page:` to the figure in the module file, e.g. `page: 2` for the second artboard
  ([file format](format.md#modules)). Saving the figure in the editor keeps that line.
- **TIFF images** keep the resolution Prism gave them, up to 300 dpi in Word and the web
  page. The app converts images of up to 64 million pixels; export larger ones at a lower
  resolution.
- **EPS files** show in LaTeX PDFs only. For the preview, Word and the web page, export a
  PDF from Illustrator or Prism in place of the EPS file.

### Edit a figure in Illustrator or Prism

Name the files behind each figure, and the desktop app opens them from the editor; each new
export of the figure then shows in the editor and the preview by itself.

1. Under the figure, **Source file** names the file you edit: the Illustrator file (.ai) or
   the Prism project (.pzfx or .prism) behind the figure. Click **Choose…** to copy it into the
   module's folder, or type the name of a file already there.
2. **Data files** lists the figure's data: CSV files, Excel workbooks or Prism projects. Click
   **Add…** to copy them into the module's folder. The × next to a name takes the file off the
   list and leaves the file in the folder.
3. Click **Save**. The module file lists them as the figure's `source:` and `data:`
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
   and **Grid** sets them out in columns.
5. Write each panel's legend line in the panel list. The figure's legend is the caption
   followed by the panel lines in letter order: "**a**, Growth curves. **b**, Doubling
   times." for Nature, "(A) Growth curves. (B) Doubling times." for PLOS.
6. Click **Done**. The figure saves with the module, and the preview shows it.

**Panel letters** run in reading order: rows from top to bottom, then left to right. Move a
panel and the letters follow. The **Panel letters** setting in **⚙** picks bold a, b, c
(Nature) or A, B, C (PLOS, eLife, Cell, Science). A new panel with a dark corner, such as a
fluorescence micrograph, gets a white letter; a panel's own settings change the colour, or
leave a colour key without a letter.

**Panels by name.** Each panel has a short name, taken from its file name, such as
`growth-curves`. **Insert reference** lists the panels with their current letters ("Fig. 2b —
growth-curves") and writes `@fig:growth/growth-curves`, which prints "Fig. 2b". When the panel
moves to the place of panel c, every reference to it reads "Fig. 2c". References written with
letters, such as `@fig:growth/b`, keep working; the composer counts them and offers **Use panel
names**, which rewrites them as names so they follow the panels too.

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
  TIFFs saved by Fiji or ImageJ and from OME-TIFFs; for other images, type the micrometres
  per pixel. Choose a length, such as 20 µm, and the bar takes its size from the image's
  printed width. On a dark image the bar and its length come in white.

**Resolution and scale.** The panel list shows each image's resolution at its printed size;
journals ask for 300 dpi or more for photographs. For a PDF panel it shows the scale, such as
"shown at 64%": the graph's text then prints at 64% of the size Prism gave it, so an 8 pt axis
label prints at about 5 pt. **Trim white edges** removes the margin Prism leaves around a
graph.

**What the exports get.** The figure becomes one PDF: Prism and Illustrator panels stay sharp
vector drawings, and letters and labels use Arial (or Liberation Sans, with the same letter
widths, on a computer without Arial). Word, the web page, the PDF and **Export ▾ → Figures for
submission** all take their copy from that PDF. **Exact preview** in the composer shows the
figure as the exports draw it.

**Finish in Illustrator.** For artwork beyond panels, labels and arrows, click **Finish in
Illustrator** in the desktop app. The app saves the figure as `growth-composed.pdf` in the
module's folder, opens it in Illustrator, and uses that file for the figure from then on:
save in Illustrator, and the preview shows your changes. The layout stays in the module, and
**Back to the layout** in the composer uses the panels again, leaving the Illustrator file in
the folder. On Windows, the app shows the saved PDF in Explorer; open it in Illustrator with
*File → Open*.

| In Illustrator | In the composer |
|---|---|
| An artboard at the journal's width | The page, with Nature and PLOS widths ready to choose |
| *File → Place* | **Add panel**, or a file dropped on the panel list |
| Linked files | Every panel: a new export from Prism shows in the figure by itself |
| The Align panel | **Align** and **Grid** |
| The Type tool | **Text**, with superscript and subscript |
| The Line Segment tool with an arrowhead | **Arrow** and **Line** |
| Panel letters typed one by one | Letters in reading order, updated as panels move, and printed in the text's references |
| *File → Save a Copy…* as PDF | Each export draws the figure afresh |

### Add tables

Under **Tables**, click **+ Add table**, give it an id starting with `tbl:` and a caption,
then either:

- **paste or type a Markdown table** in the box, or
- type the name of a **CSV file** (e.g. `rates.csv`) that you have saved in the module's
  folder. The folder path is shown at the top of the editor. Excel and R can save CSV
  directly; the first row becomes the header, and numeric columns are right-aligned.

### Methods and discussion parts

Click **Methods part** above the text box. This inserts an empty part and puts the cursor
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
**Discussion part** works the same way for points specific to this result.

You can invent other part names too (e.g. `limitations`, `data`). Any part a document does
not collect simply stays inside the module text.

### Status and tags

**Status** (draft / review / final) appears as a coloured label on the card; use it to see
at a glance what still needs work. **Tags** make the Library search more useful.

## 6. Arrange the paper<a id="arrange-the-paper"></a>

All of this happens in the **Outline** and is saved to the document file as soon as you let
go.

### Sections

- **Add a section:** click **+ Section** below the outline, type its name, press Enter.
- **Rename:** double-click the section name (or use its **▾** menu → *Rename*).
- **Reorder sections:** drag the **⋮⋮** handle at the left of the section header.
- **Show module titles as subheadings:** click the **H** button on the section, typical for
  Results ("Hypoxia accelerates early growth" as a subheading above each result).
- **Collapse** a long section with its arrow.
- **Remove a section** via **▾** → *Remove section*. This only takes it out of the
  document; your modules are kept.

### Add modules to the document

- **Drag** a card from the Library into a section. A placeholder shows where it will land,
  and its figure numbers already appear while you hover.
- Or click **+** on a Library card to append it to the end of a section: the section with
  the same name as the module (a "Discussion" module goes to Discussion), Results for result
  modules, otherwise the last section.

Library cards marked **✓ in document** are already used here (a module can appear once
per document). The **Unused** filter shows modules not yet in this document.

### Reorder and move

- **Drag** a card by its body or its **⋮⋮** handle, within a section or into another one.
- **With the keyboard:** press Tab until a card's **⋮⋮** handle is focused, press
  **Space** to pick it up, use the **arrow keys** to move it, and press **Space** to drop it
  (**Esc** cancels).
- Remove a module from this document with the **×** on its card. The module stays in the
  Library and in your other documents.

### The supplement

Drag a result into **Supplementary information** at the bottom of the outline. It is
printed after the references, and its figures and tables are numbered S1, S2, …. Drag it
back up and it becomes a main result again, with all numbers updated.

### Collectors

A **collector** card ("Collects 'methods' parts") gathers the matching parts from every
module in the document. New documents already have collectors for *methods* (in Methods)
and *discussion* (in Discussion). To add one, open a section's **▾** menu and choose
*Collect "methods" parts here* (or *Collect another part…* for custom names). Collectors
can be dragged like cards: put the collector first in Methods and a "Statistics" module
after it, for example.

## 7. Check your work<a id="check-your-work"></a>

### Live numbers

Each card shows badges such as **Fig. 2**, **Table 1**, **Supplementary Fig. S1**. A badge
flashes when its number changes, so you can see the effect of a move immediately.

### Preview

- The preview re-renders within about a second of each change; the dot at the top turns
  green ("Up to date") when it is done. While you write in the module editor, it follows the
  text a few seconds after you stop typing, and it stays at the place you were reading.
- **Click a card** and the preview scrolls to that module and highlights it.
- **Click text in the preview** and the matching card is selected in the outline.
- Click a "Fig. 2" or a reference number in the preview to jump to it.

### Problems

The bar at the bottom says "None. All references resolve." when everything is consistent.
Otherwise click it to see the list; click a problem to select (and sometimes open) the
module concerned.

| Problem | What it means | What to do |
|---|---|---|
| *fig:x belongs to module "…", which is not in this document* | You refer to a figure whose module is not in this document. It prints as "Fig. ??" | Add that module, or reword the sentence |
| *fig:x is not defined in any module* | Typo in the id, or the figure was renamed or deleted | Fix the reference (use the @ autocomplete) |
| *Citation key "…" is not in the bibliography* | Typo, or the reference is not yet in your .bib file | Cite it from Zotero or EndNote with **Insert citation**, or fix the key |
| *fig:x is never referenced in the text* | Journals require every figure to be cited | Add a reference, or remove the figure |
| *Figure file "…" not found* | The image is missing from the module folder | Upload it again in the editor |
| *Figure file "….ai" for fig:x: Re-save this .ai file with "Create PDF Compatible File" ticked, or export a PDF* | Illustrator saved the file without its PDF content | Re-save it in Illustrator with the box ticked, or export a PDF |
| *Figure file "….eps" for fig:x: Export this figure from Illustrator or Prism as a PDF…* | EPS files show in LaTeX PDFs only | Export a PDF and choose it for the figure |
| *Figure file "…" for fig:x has 2 pages; set page: to a number from 1 to 2* | The figure's `page:` names a page past the end of its file | Correct the page number in the module file |
| *Source file "…" for fig:x: add this file to the module's folder…* (or *Data file*) | The figure's `source:` or `data:` names a file that the module's folder lacks | Choose the file again under the figure in the editor, or correct its name |
| *No included module has a "methods" part to collect* | A collector has nothing to gather yet | Informational; add methods parts or remove the collector |

### References tab

In the Library, the **References** tab lists your bibliography in the order it is cited in
the current document, with its number. Uncited entries show "–", and keys cited but missing
from the .bib file are shown in red. The copy icon puts `[@key]` on your clipboard.

## 8. Format for a journal<a id="format-for-a-journal"></a>

Click **⚙** (Document settings). Settings belong to the *document*, so your article and
your thesis chapter can look different. (The title, authors and abstract are edited in the
**Title page** at the top of the outline: see [Fill in the title and authors](#fill-in-the-title-and-authors).)

| Setting | Choices and advice |
|---|---|
| **Citation style** | *Nature* (numbered, superscript), *IEEE* (numbered, brackets), *APA 7* (author–date), or **Custom .csl file…**. Over 10,000 journal styles are free at the [Zotero Style Repository](https://www.zotero.org/styles): download the `.csl` file, put it in your project folder (e.g. `styles/cell.csl`) and enter that path |
| **Figures & tables** | *After their module* (drafting); *At first mention* (preprints, theses); *End of document*, after the references (what many journals want for submission) |
| **Figure label** | "Figure" or "Fig." (plurals are automatic). Also the table and supplementary labels, e.g. "Extended Data Fig." |
| **Caption style** | "Figure 1. Caption", "Fig. 1 \| Caption" or "Figure 1: Caption" |
| **Number sections** | 1, 1.1, 1.2… (common in theses) |
| **References / Supplement heading** | e.g. "Literature cited", "Supporting Information" |
| **PDF paper size** | A4 or US Letter |
| **Word layout** | *Standard* (pandoc's plain layout), *Manuscript for review* (double-spaced, line numbers, page numbers), or **Journal template…** for your journal's own `.docx` or `.dotx` file |
| **Figures in Word** | *Embedded* (each figure with its legend), or *Legends only* for journals that take the figures as separate files (see [Send figures to a journal](#send-figures-to-a-journal)) |

### Choose the layout of the Word file

Most co-authors and supervisors read the Word export, so its layout matters. Choose it in ⚙ →
**Word layout**:

- **Standard** keeps pandoc's plain, single-spaced layout.
- **Manuscript for review** gives the layout journals and supervisors expect for review:
  double-spaced text, line numbers that run through the whole document, page numbers in the
  footer and 2.5 cm (1 in) margins. Reviewers can then point to "line 112" in their comments.
- **Journal template…** uses your journal's Word template, from its author guidelines. Click
  **Choose a .docx or .dotx file…** and pick the file: Modular Papers copies it into the paper's
  `templates/` folder and shows its name, with **Replace** for a newer version.

Click **Save settings**, and the next Word export has the new layout.

pandoc takes a template's styles (fonts, spacing, headings), margins, header and footer, and
skips its sample text. To give a template your own fonts, open it in Word, change the
**styles** (Home → Styles → right-click *Normal*, *Heading 1*, *Title*, *Image Caption*,
*Table Caption*… → *Modify*) and save it; change the styles rather than the text. A Word
export of your paper also makes a good starting point: restyle it this way and save it as a
Word template (`.dotx`).

## 9. Several versions of one paper<a id="several-versions"></a>

Click **+** next to the document menu:

- **Start from an empty outline** (Introduction, Results, Discussion and Methods, with
  collectors already set up), or
- **Start from a copy** of an existing document and change it.

Switch between documents with the menu at the top. Modules are **shared, not copied**: fix a
typo in a result and every document that uses it is fixed. Typical uses:

- *Submission* (figures at the end, Word) and *preprint* (figures at first mention, PDF);
- a *short letter* with three results and an *extended version* with five;
- a *thesis chapter* (numbered sections, APA) next to the *article*;
- a *grant progress report* reusing selected results.

## 10. Export PDF and Word<a id="export"></a>

Click **Export ▾** and choose:

| Format | Use it for |
|---|---|
| **PDF** | Reading, sharing drafts, preprints |
| **Word (.docx)** | Journal submission systems, co-authors who comment in Word |
| **Web page (.html)** | Quick sharing; opens in any browser |
| **Assembled Markdown (.md)** | The whole document as one Markdown file with every number filled in; citations stay as `[@key]`, so you can convert it further with `pandoc --citeproc` |

The file downloads through your browser, and a copy is also saved in the project's `build/`
folder. The `build/` folder can be deleted at any time.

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
| **File format** | *TIFF*: RGB with LZW compression, as most journals require. *PDF*: one page per figure; PDF, Illustrator and SVG figures stay as vectors, sharp at every size. *PNG*: lossless images |
| **Resolution** | *300 dpi* for photos and graphs; *600 dpi* for line art, or when the journal's guidelines name 600 dpi |
| **File names** | *As the document's labels read*: "Figure 1.tif", "Supplementary Figure S1.tif", or "Fig. 1.tif" with the label "Fig.". *Short*: "Fig1.tif", "FigS1.tif" |
| **Figure legends** | "Figure legends.docx" and "Figure legends.txt" |
| **Source data** | the files each figure lists under `data:` (see below) |
| **Tables** | each table as a Word file, "Table 1.docx" |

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
- **Figures the zip leaves out** are named in a message after the download, with what to
  change: an EPS or GIF file, for example, goes in as a PDF, TIFF or PNG export of the figure.

#### A Word file with legends only

Journals that take the figures as separate files usually want the manuscript with the legends
alone, often after the references. In ⚙ → **Figures in Word**, choose **Legends only**: the
Word export then keeps each figure's label and legend in its place, without the picture. With
**Figures & tables** set to *End of document*, the legends follow the references under the
heading "Figure legends". The PDF and the web page keep their figures. A co-author's edit to a
legend in such a Word file comes back as a change to the figure's caption (see
[Co-authors who use Word](#co-authors-who-use-word-import-their-edits)).

## 11. Recipes for common revisions<a id="recipes"></a>

**New data arrives that becomes the second result.**
Library → **+ New** → Result. Write it, add its figure and methods part, save. Drag it into
Results between the first and second cards. Every later figure shifts by one, the new
methods paragraph slots into Methods in second place, and citations renumber.

**A reviewer asks to move a figure to the supplement.**
If the whole result should move, drag its card into *Supplementary information*. If only
one figure should move, open the module, tick **Supplementary** on that figure and save.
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

**You want to drop a result for a shorter version.**
In a copy of the document, click × on that card. The Problems bar lists any sentences
elsewhere that still refer to its figures ("Fig. ??"), so nothing dangling slips through.

## 12. Working with co-authors<a id="co-authors"></a>

- **Files are the source of truth.** Everything is saved as plain text in your project
  folder. You can also edit modules in any text editor (VS Code, Obsidian, TextEdit,
  Notepad); the app notices changes within a second and updates. If a module you have open
  in the app's editor changes on disk, the editor shows the new version by itself, and what
  you type meanwhile stays. If the change arrives while you have edits waiting for a save, a
  banner offers **Reload from disk** or **Keep my edits**; kept edits are combined with the
  other version at the next save.
- **Use Git (or a synced folder) to share the project.** With Git, every co-author clones the
  project folder, works in the app, and commits and pushes. Because modules are small
  separate files, two people editing different results rarely conflict, and
  `git log modules/results/growth/module.md` shows the history of a single result.

### Edit live with co-authors<a id="edit-live"></a>

With live editing, co-authors who share the paper folder write in it at the same time: each
sees the others' typing and cursors as they work, as in an online document, while the paper
stays in your folder as plain files.

**Start it once for the paper.** Click **Live** at the top right, enter the address of a
*relay* (see below), and click **Start live editing**. The app adds a `live:` setting with a
new key to `project.yaml`; once Dropbox or OneDrive brings that file to your co-authors, their
app joins. Add your name in the same dialog: co-authors see it beside your cursor.

What you see in a live session:

- **Live** at the top right turns green, with a badge for each co-author in the session.
  Click it to see who is there and what each one has open.
- **Module cards** show a badge for each co-author editing that module.
- **In the editor**, co-authors' cursors and selections appear in their colour; point at a
  cursor to see the name. Your typing reaches them at once, and **Undo** takes back your own
  changes. The title, status, tags, figures and tables save a moment after each change, and
  co-authors see them too.
- **Outlines** and document settings reach the others within a second or two.

One computer in the session writes the paper's files, so the sync service sees a single
author and makes no conflicted copies. The others' copies of the files arrive through the
sync service as usual. A change made outside the app, in a text editor, joins the live text.
If the relay is out of reach, your edits wait on your computer and reach co-authors once it
answers.

**Stay out on this computer** in the Live dialog edits this computer's copy through the shared
folder, as without live editing, while the others carry on. **Stop for everyone** removes the
`live:` setting from `project.yaml`, and every computer leaves the session.

**The relay.** A relay passes messages between the computers in a session. It sees encrypted
bytes only: the key is in `project.yaml`, so whoever has the paper folder can join, and
nobody else. Share the folder with your co-authors alone. To run a relay, use a computer all
of you can reach (a lab server, or a small cloud machine) and run:

```bash
modpaper relay --port 8787
```

Put it behind your web server's HTTPS (any reverse proxy that forwards WebSockets) and give
co-authors `wss://relay.your-lab.org`, or let the relay serve HTTPS itself with
`--tls-cert cert.pem --tls-key key.pem`. Inside one network, `ws://10.0.0.5:8787` works too.
One relay serves many papers; `/health` reports how many sessions it carries.

### Sharing the folder with Dropbox, OneDrive, Google Drive or iCloud

Put the paper folder in a shared folder and everyone opens it with **Open paper…**. Changes
arrive as fast as the sync service delivers them (usually seconds) and appear within a
second. Two habits keep things smooth: each person writes their own modules, and one person
(usually the first author) arranges the outline. To try another order without touching it,
make your own document with **+** (as a copy).

**If two people save the same file at once**, the sync service keeps both versions: one as the
file, the other as a copy named, for example, `module (Ana's conflicted copy 2026-11-28).md`.
Modular Papers notices it straight away:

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
version both computers last had. Without it, every difference is offered as a choice.

**The app keeps a co-author's change when you save.** If a module you're editing was changed
on another computer meanwhile, saving combines your edits with theirs and asks only about the
places you both changed. With **Save as I type** on, this combining happens at each save: a
co-author's change to another sentence appears in your editor a few seconds later, and your
cursor and newest typing stay in place. Where you both changed the same words, the editor shows
both versions, and saving resumes once you choose. If a co-author rearranged the outline at the
moment you did, your change is merged into theirs, or, when you both changed the same part,
their version is shown and the app asks you to make your change again.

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
   **Done** once you've dealt with it. **Undo** reopens a rejected or done item.

What comes back:

- **Text edits** anywhere in your modules, including methods paragraphs edited in the Methods
  section: they go back into their own module's methods part.
- **New and deleted paragraphs**, edited **figure and table captions**, **section headings**,
  **module titles**, the **abstract** and the **title**.
- **References stay references.** A figure reference your co-author didn't touch keeps
  exactly what you wrote (`@fig:growth/b`). If they typed "see Fig. 2", it becomes
  `@fig:metabolites`, using the numbers of the version they read. If they changed a number
  inside a reference, the app follows it and tells you.
- Your own wording, line breaks and Markdown are kept wherever the co-author changed nothing.

What you'll be asked to do by hand (listed as **By hand** items, with the text shown):
changes inside tables (edit the table file), pictures added or removed in Word, edits to the
reference list (fix the `.bib` file instead), and author lists.

**If you kept writing meanwhile.** Changes are merged with what you've written since the export.
Only when you and your co-author changed the same words is the item shown as a **Conflict**,
with both versions side by side; edit the module to settle it, then click **Done**. A change
that no longer fits because the text has changed since the import is marked *No longer fits*.

**Several co-authors.** Import each person's copy; each becomes its own review. Accepting from
one keeps the changes already accepted from another. Unfinished reviews can be continued later
from the Export menu, and are kept as files in the `reviews` folder of your paper.

Only copies of a Word file exported by Modular Papers (version 1.1 or later) from this paper
folder can be imported. A different Word file is refused with an explanation, and so is a copy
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

## 13. Settings that live only in the files<a id="settings-in-the-files"></a>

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

## 14. Troubleshooting<a id="troubleshooting"></a>

| Symptom | Fix |
|---|---|
| macOS: "'Modular Papers' is an app downloaded from the Internet. Are you sure you want to open it?" | Click **Open**. macOS asks this once for each app from the internet |
| macOS: "Apple could not verify 'Modular Papers' is free of malware", or "'Modular Papers' is damaged" | These messages come from versions before 1.0.0-beta.7, which were not signed: install the latest version from the [Releases page](https://github.com/wsmiles86/modular-papers-downloads/releases/latest) |
| Windows: "Windows protected your PC" | Click **More info → Run anyway** (once) |
| A citation prints as the key, e.g. "(smith2020?)" | The key is not in this document's .bib file (or the file is missing); check the Problems bar and the References tab |
| A figure prints as "Fig. ??" | See the Problems bar: the figure's module is missing from this document, or the id is misspelled |
| Text appears in the wrong place after editing a module file by hand | A `:::` line opening or closing a part is probably missing; the Problems bar names the module |
| Preview shows an error box | Read the message (it is pandoc's); usually invalid Markdown or an unreadable image |
| **Live** stays orange: "Could not reach the live relay" | Check the relay's address in `project.yaml` (`live: relay:`) and that the relay runs; your edits wait and reach co-authors once it answers |
| A co-author's typing does not appear | Both computers need the same `project.yaml` (with its `live:` key) from the shared folder; the co-author's **Live** dialog shows whether they stay out on that computer |
| The citation dialog asks to start Zotero, or to turn on a setting | Start Zotero 7 or later, and turn on *Settings → Advanced → Allow other applications on this computer to communicate with Zotero* |
| EndNote: "Could not read … .enl" | Choose the library's `.enl` file in the citation dialog's EndNote tab; EndNote 20 and later, and X9, keep libraries this app reads |

## 15. Cheat sheet<a id="cheat-sheet"></a>

```text
START          App: New paper (Journal article or Thesis chapter) / Open paper… / Import Word manuscript…
               Try the demo paper · ? or Help: user guide, Coming from Word, the tour again

IN THE TEXT    @fig:id        Fig. 2          @fig:id/b             Fig. 2b
               [@fig:a; @fig:b]  Figs. 1 and 2    @tbl:id          Table 1
               [@key]         citation         [@a; @b, p. 3]       several, with page
               ::: {.part name="methods" title="Assays"} … :::   moves to Methods

OUTLINE        drag cards (or Space + arrows)     × removes from this document
               H = module titles as subheadings    ▾ = rename, add collector, remove
               drop into "Supplementary information" for S-numbered figures

EDITOR         double-click a card · toolbar: B I x² x₂ H, list, Citation, Reference, Find
               ⌘B ⌘I ⇧⌘= ⌘= (Ctrl on Windows) · ⌘F finds · type @ for suggestions
               saves as you type ("Save as I type" in the footer) · Ctrl/⌘+S saves at once
               Esc saves and closes · word counts below the text and in the Outline

FIGURES        drop a file on a thumbnail (replaces it) or on the Figures list (adds a figure)
               Source file (.ai, .pzfx) and Data files · desktop app: Open, Edit source, Show in Finder
               New figure from panels: drop panel files, drag them into place, letters in reading order
               @fig:id/name prints the panel's letter · Match the text order · Finish in Illustrator

TITLE PAGE     first card of the outline: title, subtitle, authors and affiliations, date, abstract
               authors are shared by all documents unless "Use a different author list" is ticked

DOCUMENT       ⚙ citation style, labels, figure placement, Word layout or journal template
               + new document (empty or a copy) · Export ▾ PDF / Word / HTML / Markdown
               Export ▾ Figures for submission… → one TIFF or PDF per figure, legends, source data

WORD REVIEW    Export ▾ Word → co-author edits it → Export ▾ Import Word review…
               Review tab: Accept / Reject / Accept all · comments: Done · Undo

SHARED FOLDER  a co-author's change to an open module joins your text at the next save
               red banner "two versions after syncing" → Resolve… → choose where both
               changed → Save merged version (both versions kept in .modpaper/conflicts)

LIVE           Live (top right) → relay address → Start live editing; co-authors join via project.yaml
               cursors with names in the text · badges on module cards · Stay out / Stop for everyone

CITE FROM      Citation → Zotero or EndNote tab → search → Add and cite
ZOTERO/ENDNOTE entries carry a zotero/endnote field and follow their records
```
