# Modular Papers user guide

This guide takes you from installing Modular Papers to submitting a paper with it. It is
written for researchers, not programmers: when a step needs the command line, the exact
command is given. If you prefer to watch first, there is a
4½-minute video guide (captions on screen, no sound): in the app, choose **Help → Video Guide**,
or [download the video](https://github.com/wsmiles86/modular-papers-downloads/raw/main/docs/video/modular-papers-video-guide.mp4) (MP4, 21 MB).

**Contents**

1. [The idea in five minutes](#1-the-idea-in-five-minutes)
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

## 1. The idea in five minutes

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

## 2. Install (once)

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
2. Open **Modular Papers** from Applications. The app is not yet signed with an Apple
   certificate, so macOS says it cannot verify it. Click **Done** (not "Move to Trash").
3. Open **System Settings → Privacy & Security**, scroll down to the message about
   Modular Papers, and click **Open Anyway**. Confirm with your password.
   You only need to do this once.
4. If macOS instead says the app "is damaged", open **Terminal** and run
   `xattr -cr "/Applications/Modular Papers.app"`, then open the app again.

**On Windows**

1. Run the downloaded `.exe`. If Windows shows "Windows protected your PC", click
   **More info**, then **Run anyway**. (The app is not yet signed; this appears once.)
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

- **New paper**: choose a name and a place (the default is `Documents/Modular Papers`).
  The app creates the folder with a starter project and opens it.
- **Open paper…**: choose a folder that contains a `project.yaml` (a paper made with
  Modular Papers).
- **Recent papers**: click to reopen; the × removes a paper from the list (it doesn't
  delete it).
- **Try the demo paper** (recommended first): a short, entirely fictional microbiology
  paper is copied to `Documents/Modular Papers/Demo paper` and opened. Drag the result cards
  around and watch the figure numbers and the preview change.

The **File** menu has the same commands, plus **Show in Finder/Explorer** (opens the paper's
folder) and **Close Paper** (back to the start window). When you export, the app asks where
to save the file.

## 3. Start a project for your paper

### Create the project folder

In the app, click **New paper** (or File → **New Paper…**). You get:

```
my-paper/
  project.yaml        ← title, authors, bibliography file, citation style
  references.bib      ← your bibliography
  modules/            ← your modules (one example section and one example result)
  documents/
    paper.yaml        ← your first document (Introduction, Results, Methods)
```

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

### Open the paper

In the app, the paper is already open after **New paper**; later, use **Recent papers** or
**Open paper…**.

## 4. A tour of the screen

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
| **Library** (left) | All your modules. The *References* tab lists your bibliography |
| **Outline** (middle) | The structure of the current document. Drag cards here. The **Title page** card at the top holds the title, authors, date and abstract |
| **Preview** (right) | What the paper looks like right now |
| **Problems** (bottom) | Anything that needs attention. Click the bar to expand it |

On a narrow window or a tablet the three panels become tabs (Library / Outline / Preview)
at the top.

## 5. Write modules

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

The text box uses Markdown, a light formatting syntax:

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

Type **@** and a list pops up with every figure, table and citation key, showing each
figure's *current* number in this document. Keep typing to filter; press **Enter** to
insert.

Save with **Ctrl+S** (**⌘S** on a Mac) or the **Save** button. **Esc** closes the editor
(it asks first if there are unsaved changes).

### Add figures

1. In the editor, under **Figures**, click **+ Add figure**.
2. Click the empty thumbnail and choose the image file (PNG or JPG work everywhere; avoid
   PDF images, which Word cannot show). It is copied into the module's folder.
3. Check the **id**: it must start with `fig:` and is what you will type in the text, e.g.
   `fig:growth`. Pick something meaningful; it never appears in the paper.
4. Write the **caption** *without* a number. "Fig. 1 |" is added for you. Bold panel
   letters work: `**a**, Growth curves. **b**, Doubling times.`
5. Optional: a **width** such as `80%`, and the **Supplementary** box for figures that
   belong to this result but should appear in the supplement (as "Supplementary Fig. S1").
6. Click **Save**.

The badge next to the id shows the figure's number in the current document.

> Tip: if your figures come out of a script (R, Python, MATLAB), save them straight into the
> module's folder under the same file name each time. The preview and exports always use
> the latest file.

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

## 6. Arrange the paper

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

## 7. Check your work

### Live numbers

Each card shows badges such as **Fig. 2**, **Table 1**, **Supplementary Fig. S1**. A badge
flashes when its number changes, so you can see the effect of a move immediately.

### Preview

- The preview re-renders within about a second of each change; the dot at the top turns
  green ("Up to date") when it is done.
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
| *Citation key "…" is not in the bibliography* | Typo, or the reference is not yet in your .bib file | Add it in Zotero (with *Keep updated*), or fix the key |
| *fig:x is never referenced in the text* | Journals require every figure to be cited | Add a reference, or remove the figure |
| *Figure file "…" not found* | The image is missing from the module folder | Upload it again in the editor |
| *No included module has a "methods" part to collect* | A collector has nothing to gather yet | Informational; add methods parts or remove the collector |

### References tab

In the Library, the **References** tab lists your bibliography in the order it is cited in
the current document, with its number. Uncited entries show "–", and keys cited but missing
from the .bib file are shown in red. The copy icon puts `[@key]` on your clipboard.

## 8. Format for a journal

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
| **Word template** | A `.docx` whose styles (fonts, spacing, heading styles) Word output should use |

### Make a Word template with your journal's fonts

```bash
cd ~/papers/my-paper
mkdir templates
pandoc -o templates/journal.docx --print-default-data-file reference.docx
```

Open `templates/journal.docx` in Word, change the **styles** (Home → Styles → right-click
*Normal*, *Heading 1*, *Title*, *Image Caption*, *Table Caption*… → *Modify*), save it, and
enter `templates/journal.docx` as the Word template in ⚙. Change styles, not the
document's text: only the styles are used.

## 9. Several versions of one paper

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

## 10. Export PDF and Word

Click **Export ▾** and choose:

| Format | Use it for |
|---|---|
| **PDF** | Reading, sharing drafts, preprints |
| **Word (.docx)** | Journal submission systems, co-authors who comment in Word |
| **Web page (.html)** | Quick sharing; opens in any browser |
| **Assembled Markdown (.md)** | The whole document as one Markdown file with every number filled in; citations stay as `[@key]`, so you can convert it further with `pandoc --citeproc` |

The file downloads through your browser, and a copy is also saved in the project's `build/`
folder. The `build/` folder can be deleted at any time.

## 11. Recipes for common revisions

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

## 12. Working with co-authors

- **Files are the source of truth.** Everything is saved as plain text in your project
  folder. You can also edit modules in any text editor (VS Code, Obsidian, TextEdit,
  Notepad); the app notices changes within a second and updates. If a module you have open
  in the app's editor changes on disk, it reloads by itself; if you also have unsaved edits
  there, they are combined with the other version when you save.
- **Use Git (or a synced folder) to share the project.** With Git, every co-author clones the
  project folder, works in the app, and commits and pushes. Because modules are small
  separate files, two people editing different results rarely conflict, and
  `git log modules/results/growth/module.md` shows the history of a single result.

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
know what both versions started from. Without it, every difference is offered as a choice.

**The app itself never overwrites a co-author's change.** If a module you're editing was changed
on another computer meanwhile, saving combines your edits with theirs and asks only about the
places you both changed. If a co-author rearranged the outline at the moment you did, your
change is merged into theirs, or, when you both changed the same part, their version is shown
and the app asks you to make your change again.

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

## 13. Settings that live only in the files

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

## 14. Troubleshooting

| Symptom | Fix |
|---|---|
| macOS: "Apple could not verify 'Modular Papers' is free of malware" | Expected for the unsigned app: click **Done**, then System Settings → Privacy & Security → **Open Anyway** (see [Install](#download-the-app-mac-and-windows)) |
| macOS: "'Modular Papers' is damaged and can't be opened" | Run `xattr -cr "/Applications/Modular Papers.app"` in Terminal, then open it again |
| Windows: "Windows protected your PC" | Click **More info → Run anyway** (once) |
| A citation prints as the key, e.g. "(smith2020?)" | The key is not in this document's .bib file (or the file is missing); check the Problems bar and the References tab |
| A figure prints as "Fig. ??" | See the Problems bar: the figure's module is missing from this document, or the id is misspelled |
| Text appears in the wrong place after editing a module file by hand | A `:::` line opening or closing a part is probably missing; the Problems bar names the module |
| Preview shows an error box | Read the message (it is pandoc's); usually invalid Markdown or an unreadable image |

## 15. Cheat sheet

```text
START          App: New paper / Open paper… / Try the demo paper

IN THE TEXT    @fig:id        Fig. 2          @fig:id/b             Fig. 2b
               [@fig:a; @fig:b]  Figs. 1 and 2    @tbl:id          Table 1
               [@key]         citation         [@a; @b, p. 3]       several, with page
               ::: {.part name="methods" title="Assays"} … :::   moves to Methods

OUTLINE        drag cards (or Space + arrows)     × removes from this document
               H = module titles as subheadings    ▾ = rename, add collector, remove
               drop into "Supplementary information" for S-numbered figures

EDITOR         double-click a card · type @ for suggestions · Ctrl/⌘+S saves · Esc closes

TITLE PAGE     first card of the outline: title, subtitle, authors and affiliations, date, abstract
               authors are shared by all documents unless "Use a different author list" is ticked

DOCUMENT       ⚙ citation style, labels, figure placement, Word template
               + new document (empty or a copy) · Export ▾ PDF / Word / HTML / Markdown

WORD REVIEW    Export ▾ Word → co-author edits it → Export ▾ Import Word review…
               Review tab: Accept / Reject / Accept all · comments: Done · Undo

SHARED FOLDER  red banner "two versions after syncing" → Resolve… → choose where both
               changed → Save merged version (both versions kept in .modpaper/conflicts)
```
