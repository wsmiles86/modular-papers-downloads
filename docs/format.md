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
  build/                    # exports (safe to delete, ignore in git)
```

## project.yaml

```yaml
title: Hypoxia rewires central metabolism in Escherichia coli
authors:
  - name: Ana Ferreira
    affiliation: Institute of Example Microbiology   # or a list of several
  - Tomás Lindqvist            # a plain string works too
bibliography: references.bib   # default
csl: nature                    # bundled: nature, ieee, apa; or a path to any .csl file
modulesDir: modules            # default
documentsDir: documents        # default
```

Affiliations are printed under the author names, numbered (¹, ²) when there is more than one.
Hidden folders (names starting with a dot) and `node_modules` are skipped when looking for modules.

## Modules

A module is a Markdown file with YAML front matter. It owns its figures and tables, so
wherever the module goes, they go too.

```markdown
---
id: res-growth                 # default: the folder name (module.md) or file name
type: result                   # result | section
title: Hypoxia accelerates early growth
status: draft                  # free text; draft / review / final get colours
tags: [growth, physiology]
figures:
  - id: fig:growth             # must start with fig:
    file: growth.png           # relative to this module file
    caption: Growth curves under normoxia and hypoxia.
    width: 80%                 # optional
    supplementary: true        # optional: number this figure in the S series
tables:
  - id: tbl:rates              # must start with tbl:
    file: rates.csv            # .csv (comma or semicolon), .tsv (tab), first row = header;
                               # or .md (a pipe table; it then belongs to this module and is not a module itself)
    caption: Fitted growth parameters.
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

### References in the text

| You write | You get (journal style) | Notes |
|---|---|---|
| `@fig:growth` | Fig. 2 | Linked to the figure in HTML/PDF |
| `@fig:growth/b` | Fig. 2b | Any panel label after `/` |
| `[@fig:growth/b; @fig:growth/c]` | Fig. 2b,c | Panels of one figure are merged |
| `[@fig:a; @fig:b]` | Figs. 1 and 2 | Plural is automatic |
| `[@fig:a; @fig:b; @fig:c]` | Figs. 1–3 | Runs of 3+ become ranges |
| `@tbl:rates` | Table 1 | |
| `@fig:replicates` | Supplementary Fig. S1 | When the figure is supplementary |
| `[@smith2020]`, `[@a; @b, p. 3]` | ¹ / [1] / (Smith, 2020) | Pandoc citations, styled by the CSL file |
| `@fig:missing` | Fig. ?? | Reported in Problems |

Numbers are never written by hand. Each document numbers its own figures and tables in
order of **first mention** in its text, as journals require. Figures that are never
mentioned come last (and are reported). Supplementary figures and tables get their own S
series.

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
authors: [...]                 # optional, overrides project.yaml
date: 2026-11-27               # optional
abstract: ...                  # optional; may reference figures and cite like the main text
csl: nature                    # overrides project.yaml
bibliography: other.bib        # overrides project.yaml; citations are checked against this file
referenceDoc: templates/journal.docx   # Word template for styles (pandoc --reference-doc)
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
  # labels can also be given as { one: Abb., many: Abbn. }
pdf:
  engine: chromium             # or xelatex / lualatex / tectonic / typst … if installed (a program name on the PATH, not a path)
  paper: a4                    # a4 | letter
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
  `comparedWith`) or `current-text` (compared with the paper's text at the import).

## Sync conflicts

When a sync service (Dropbox, OneDrive, iCloud, Google Drive, Syncthing, Nextcloud) leaves a file
in two versions, the copy is recognised by its name, such as `module (Ana's conflicted copy
2026-11-28).md`, `module-ANA-LAPTOP.md`, `module.sync-conflict-20261128-101500-ABCDEFG.md`,
`module [Conflict].md` or `module 2.md`, and modules and documents also by having the same `id`
as another file. The original is always the one used. Settling a conflict in the editor (or with
`modpaper conflicts --keep`) saves both versions and a `log.json` in
`.modpaper/conflicts/<date and time>/` before writing the result and removing the copy.

To merge the two versions against the one they started from, each computer keeps a short history
of the paper's text files (the last 20 versions, at most 60 days) outside the shared folder: in
the desktop app's settings folder, or else in the system cache folder (`~/.cache/modular-papers`,
`~/Library/Caches/Modular Papers`, `%LOCALAPPDATA%\Modular Papers\Cache`).

## Problems that are reported

`modpaper check`, the Problems panel and every export report:

- unknown or duplicate module ids, duplicate figure/table ids;
- references to floats that are not defined anywhere;
- references to floats whose module is not in this document;
- citation keys missing from the document's bibliography, and a missing bibliography file;
- figures and tables never referenced;
- missing image/table files, citation styles and Word templates;
- `collect` nodes with nothing to collect, unclosed parts, invalid YAML.
