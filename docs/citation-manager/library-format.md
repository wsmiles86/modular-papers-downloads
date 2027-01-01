# The library's folder

The citation library is a folder of plain-text files, as a paper is. The first start makes
`Modular Papers Library` in Documents. A shared library is a folder of its own.

```
Modular Papers Library/
  library.json                  # what the folder is: its id, name and, for a group, its members
  settings.json                 # tag colors, the pattern of citation keys and file names, feeds
  records/54/54YQ5V7Z.json      # one reference, note or attachment, below the first two letters of its key
  collections/B5G3B5DE.json     # one collection
  searches/DBB8T3ZE.json        # one saved search
  files/54YQ5V7Z/x.pdf          # the stored file of an attachment, or the pictures of a note
  .modpaper/                    # the app's own notes, see below
```

A *key* is eight letters and digits. It names a record for good, on every computer.
`packages/core/src/library/types.ts` holds the exact shape of each file.

## A reference

```json
{
  "kind": "reference",
  "key": "F8XH2X8B",
  "type": "journal-article",
  "citationKey": "lee2021growth",
  "fields": {
    "title": "Growth without <i>oxygen</i>",
    "issued": "2021",
    "container-title": "Journal of Small Cells",
    "DOI": "10.1000/x"
  },
  "creators": [{ "role": "author", "family": "Lee", "given": "Ada" }],
  "tags": [{ "name": "yeast" }],
  "collections": ["B5G3B5DE"],
  "related": [],
  "added": "2026-12-31T16:09:21.867Z",
  "addedBy": "Ana",
  "changed": "2026-12-31T16:09:21.867Z"
}
```

- **Fields** have the names of the variables of the Citation Style Language (CSL 1.0.2), such as
  `container-title` for a journal. `fields.ts` lists them, with the few that CSL lacks.
- **Types** have names of the app's own. `item-types.ts` gives the CSL type and the fields of each.
- **Dates** stay as the author typed them: `12 May 2020`, `2015/2019`, `ca. 1890`, `300 BCE`.
- **Titles** may hold `<i>`, `<b>`, `<sub>`, `<sup>`, small capitals and
  `<span class="nocase">` around words that keep their capitals.
- **`trashed`** names the moment when a record went to the trash.
- **`origins`** names the record that it came from in another program or library.

## Notes and attachments

A **note** holds Markdown as the paper's modules use it, with the reference it belongs to in `parent`.
An **attachment** names its file and how the library keeps it:

| `mode` | The file |
|---|---|
| `stored` | A copy in `files/<key>/` |
| `snapshot` | A web page saved as one HTML file in `files/<key>/` |
| `linked` | A file elsewhere on the computer: its full path, or `base:` with the path below the folder for linked files |
| `link` | A web address alone |

The marks and comments that an author makes in a PDF, a book or a saved page stand in `annotations` of
the attachment. The file itself stays as it was. `reading` holds the time of the last reading and the place.

## What the app keeps beside the records

| Place | What it holds |
|---|---|
| `.modpaper/changes/` | A change under way. After a crash the next opening ends it or takes it back whole |
| `.modpaper/files/` | Files that Undo can bring back, until the library closes |
| `.modpaper/versions/` | A version that another one replaced at the same moment, until the author has looked at it |
| `.modpaper/synced-by.json` | The computer that syncs this folder, and the version of the library that the folder holds. An older version here tells an old copy of the folder |

This computer alone keeps the words of the files for searching, the state of syncing, the articles of
feeds, the list of retractions and the backups. They stand in the app's data folder, below `library/`.
All of them except the backups can be made again.

## Changing the files by hand

The app reads a file again when it changes on the disk. A file that the app cannot read stays as it
is, and the library window names it. **Settings → Libraries → Check for problems…** checks the whole
folder and offers repairs.

## The shared copy

Computers sync a library through a *shared copy*: a folder `modular-papers-sync/<library id>/` on a
WebDAV server, a network drive or in a folder of Dropbox, OneDrive or iCloud Drive.

```
modular-papers-sync/<library id>/
  about.json        # what the folder is, in words
  versions/         # each state of the library that a computer sent, with the states it was made from
  parts/            # the records of a version, cut by the first letters of their keys
  files/fc/fc0222…  # stored files, each named by its SHA-256
  texts/            # the words of files, for computers that have yet to load them
```

A file of the shared copy is written once and stays as it is. A computer that syncs joins the newest
versions with its own state, field by field, and writes a new version. Where two computers gave one field
two values, the author chooses, and both stand until then. An interrupted sync leaves the last whole
version in place.

## Format versions

`library.json` holds `format`, which is 1. An app that finds a higher number leaves the folder as it is and
asks for its own update. A change to the format adds a step that upgrades older folders, with a copy made first.
