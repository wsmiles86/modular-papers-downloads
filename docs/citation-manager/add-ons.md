# Add-ons

An add-on adds something to the citation library: a column of the list, a section in the details of a record, an entry of
a menu, a reader of a website, a file format. It is a zip file or a folder with a description and scripts in JavaScript.
The window for scripts runs a script once, with the same functions.

An add-on runs in a closed frame. It sees the library only as far as its permissions reach, and it never sees the
computer. [An example](../../examples/add-ons/reading-time) uses most of this document.

1. [Making an add-on](#1-making-an-add-on)
2. [add-on.json](#2-add-onjson)
3. [Permissions](#3-permissions)
4. [How a script runs](#4-how-a-script-runs)
5. [The library](#5-the-library)
6. [Columns, rows and sections](#6-columns-rows-and-sections)
7. [Menus and the reading window](#7-menus-and-the-reading-window)
8. [Reading websites](#8-reading-websites)
9. [File formats](#9-file-formats)
10. [Settings, texts and values](#10-settings-texts-and-values)
11. [The web](#11-the-web)
12. [The window and its events](#12-the-window-and-its-events)
13. [Answering other programs](#13-answering-other-programs)
14. [Handing an add-on on](#14-handing-an-add-on-on)
15. [Scripts](#15-scripts)
16. [How the app keeps an add-on in its place](#16-how-the-app-keeps-an-add-on-in-its-place)

## 1. Making an add-on

1. Open Tools, Scripts and your add-ons. Choose Your add-ons.
2. Start a new one: a reader of a website, a file format, a section in the details, or an empty add-on. Its files work as
   they stand.
3. Change the code. Save and run starts the new version at once, without a restart of the app.
4. Try it beside the code: on a page of the web, on a file, or on the selected works. A trial adds nothing to the library.
5. Read what the code prints with `console.log`, and its faults with their file and line, under Messages.

The window shows the folder of the add-on. Any other editor can work on the same files. Reload the library window to start a
version that another editor saved.

To find out whether an add-on causes a fault of the app, choose Run without add-ons until the next start under Messages.

To install the add-on of somebody else, open Add-ons and choose its zip file. The app shows what the add-on asks for. It
runs once you agree. To look at its code first, choose it under Your add-ons and open its files.

## 2. add-on.json

```json
{
  "id": "org.example.reading-time",
  "name": "Reading time",
  "version": "1.2.0",
  "description": "Shows how long a work takes to read.",
  "author": "Ana Lee",
  "homepage": "https://example.org/reading-time",
  "app": { "from": "1.8", "to": "2.*" },
  "permissions": ["read", "columns"],
  "scripts": ["minutes.js", "main.js"],
  "update": "https://example.org/reading-time/versions.json"
}
```

| Part | Meaning |
|---|---|
| `id` | Small letters, digits, hyphens and up to four dots. It stays the same for good |
| `name`, `version` | Required. The version has the form `1.2` or `1.2.3` |
| `app` | The versions of Modular Papers that it fits. `"1.8"` alone means 1.8 and later. An add-on that does not fit stays off |
| `permissions` | What it asks for (section 3) |
| `scripts` | Its scripts. They run in this order and share one scope |
| `siteRules`, `sites` | Readers of websites (section 8) |
| `settings`, `texts` | Section 10 |
| `update` | Where its maker names new versions (section 14) |
| `description`, `author`, `homepage` | Shown in the list of add-ons |

A package holds up to 2,000 files and 50 MB. The app names a mistake in this file in the list of add-ons.

## 3. Permissions

The author sees these words before the first start. A new version that asks for more waits until the author agrees again.

| Permission | What it allows |
|---|---|
| `read` | Read every library that is open |
| `write` | Change and delete records. It needs `read` as well |
| `columns`, `info-rows`, `sections` | Add columns, rows under Info, and sections of the details |
| `menus` | Add entries to menus |
| `reader` | Add entries to the reading window, and see the text that the author selects there |
| `tabs` | See which records the author selects and which tabs open |
| `formats` | Read and write files in formats of its own |
| `site-rules` | Read web pages by rules |
| `sites` | Read the pages of the named websites that the author saves with the browser extension |
| `addresses` | Answer other programs |
| `network:api.example.org` | Exchange data with this host. `network:*.example.org` means every host below it |

An add-on without `read` still adds columns and sections. Its functions then receive a record's `library`, `key`, `kind`
and `type` alone.

## 4. How a script runs

A script is plain JavaScript in a web worker. It has no page and no `document`. The object `modpaper` holds everything that
the app offers. Each function that asks the app answers with a promise. A refusal is an error with words in `message`, and
with the `status` and `code` of [the local API](local-api.md#14-errors).

Each library window runs its own copy. `modpaper.onlyOnce(run)` runs something in one window alone, such as a regular
request to the web. The next window takes over when this one closes.

The app ends the worker when the author switches the add-on off, and takes away everything that it added.

## 5. The library

```js
const works = await modpaper.records.find({ q: 'salt', kind: 'reference', sort: 'issued', limit: 50 });
const work = await modpaper.records.get('G5WGY54F');
await modpaper.records.change(work, { tags: [...work.tags, { name: 'read' }] });
```

| Function | Purpose |
|---|---|
| `libraries()` | The open libraries |
| `records.find(filter)` | Records by the parameters of the local API |
| `records.search(conditions)` | Records by the conditions of a saved search |
| `records.get(key)`, `.children(key)` | One record, or what stands below it |
| `records.add(one or a list)` | New records |
| `records.change(record, parts)` | Changes the parts given |
| `records.trash(record)` | Moves it to the trash |
| `records.file(key)`, `.text(key)` | The bytes of a file, or its text |
| `records.bibliography(keys, { style, as })` | A reference list |
| `records.export(keys, format)` | An export, such as `bibtex` |
| `collections` and `searches` | `find`, `get`, `add`, `change`, `trash` in the same way |
| `tags.list()`, `.rename(from, to)`, `.remove(names)` | Tags |
| `request(method, path, body, headers)` | Any other request of the local API: `request('GET', '/libraries/my/texts')` |

The functions take the personal library. Another one stands in the last argument: `{ library: '05e5d2e2-…' }`.

`change` and `trash` take the record as it was read. The app compares its version. Somebody may have changed the record
meanwhile: the call then fails with the code `changed`. Read the record again and repeat the change.

All changes appear in the undo menu with the name of the add-on.

`modpaper.on('change', ({ library, records, label, tree }) => …)` tells each change of a library. `records` names the
records, and `tree` says that collections, searches or tags changed.

## 6. Columns, rows and sections

A column answers for many rows at once. The names of its cells are `library/key`:

```js
modpaper.columns.add({
  id: 'minutes',
  label: 'Reading time',
  async cells(rows) {
    return Object.fromEntries(rows.map(({ library, key }) => [`${library}/${key}`, '5 min']));
  },
});
```

A row under Info answers with a text or a link:

```js
modpaper.infoRows.add({ id: 'minutes', label: 'Reading time', value: ({ record }) => '5 min' });
```

A section describes what it shows, and the app draws it. Its look, the keyboard and screen readers therefore work without
more code:

```js
modpaper.sections.add({
  id: 'minutes',
  title: 'Reading time',
  icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0 -18 M12 7v5l3 2',
  async show({ library, key, kind, type, record, children }) {
    return [{ text: 'It takes 5 minutes.' }, { button: { id: 'mark', label: 'Mark as read' } }];
  },
  async press(button, values, { library, key }) {
    // The section shows itself anew afterwards. An answer with parts takes its place.
  },
});
```

`icon` is the path of a line drawing in a field of 24 by 24. `sections.refresh('minutes')` shows a section anew.

| Part | Shows |
|---|---|
| `'…'` or `{ text }` | A paragraph |
| `{ heading }` | A heading |
| `{ link: { text, address } }` | A link to a web address, or into the library with `modpaper://library/…` |
| `{ facts: [{ label, value }] }` | Two columns. `value` is a text or a link |
| `{ list: [...], numbered }` | A list of texts and links |
| `{ table: { head, rows } }` | A table of texts and numbers |
| `{ progress: { label, share } }` | A bar. `share` runs from 0 to 1 |
| `{ picture: { svg, alt, width } }` | A drawing as SVG text, or `png` with its bytes. It runs no script |
| `{ message, kind }` | A remark. `kind: 'error'` for a fault |
| `{ button: { id, label } }` | A button. It calls `press` |
| `{ field: { id, label, value, long } }` | A text field |
| `{ check: { id, label, on } }` | A check box |
| `{ choice: { id, label, value, choices: [{ id, label }] } }` | A list of choices |

`press` receives the values of the fields by their `id`. The app passes over any other part.

Each `add` answers with a function that takes the addition away.

## 7. Menus and the reading window

```js
modpaper.menus.add({
  id: 'mark',
  label: 'Mark as read',
  where: ['records', 'tools'],
  when: { kinds: ['reference'], least: 1 },
  async run({ library, keys, collection, tag }) {},
});

modpaper.reader.add({
  id: 'length',
  label: 'How long is this passage?',
  where: 'selection',
  run: ({ library, key, page, text, annotations }) => modpaper.window.say(`${text.length} characters`),
});
```

- `where` of a menu: `records`, `collection`, `library`, `tag`, `tab`, `tools`.
- `when` hides an entry: `kinds` of the records, and how many records there are (`least`, `most`).
- `where` in the reading window:

| `where` | The entry stands in | `run` receives |
|---|---|---|
| `toolbar` | The menu More of the toolbar | |
| `selection` | The popup of selected text | `text`, `page` |
| `annotation` | The menu at the head of an annotation | `annotations`: their keys |
| `page`, `thumbnail` | The menu of a page, or of a small page | `page` |
| `color` | The panel Color and size | `color` |
| `tag` | The menu of a tag in the list of annotations | `tag`, `annotations` |

Each one also receives the `library` and the `key` of the document.

## 8. Reading websites

An add-on reads a website in one of two ways.

**Rules** need no code. `siteRules` in `add-on.json` names JSON files with rules, and the permission is `site-rules`:

```json
[
  {
    "id": "example-archive",
    "label": "Example Archive",
    "hosts": ["example.org"],
    "pages": [
      {
        "path": "/letters/{id}",
        "type": "manuscript",
        "fields": { "title": "{meta:letter-title|title}", "call-number": "{id}" },
        "creators": [{ "role": "author", "name": "{meta:letter-writer}" }],
        "files": [{ "title": "Scan", "url": "https://example.org/scans/{id}.pdf", "contentType": "application/pdf" }]
      },
      { "path": "/search", "kind": "several", "results": ["/letters/{id}"] }
    ]
  }
]
```

`packages/core/src/library/lookup/pages/site-rules.ts` describes each part, and `site-rule-list.ts` beside it holds the app's own
rules as examples. The app also takes such a file without an add-on, as a rule of the author.

**Code** reads what rules cannot. `add-on.json` names the sites. `example.org` covers `www.example.org` too:

```json
{
  "permissions": ["sites"],
  "sites": [{ "hosts": ["example.org"], "label": "Example Archive", "type": "manuscript" }]
}
```

```js
modpaper.sites.read(async (page, chosen) => {
  if (!chosen && page.results?.length > 1)
    return { choices: page.results.map(({ title, url }) => ({ id: url, title })) };
  return {
    works: [
      {
        type: 'manuscript',
        fields: { title: page.title, URL: page.url, issued: '1824' },
        creators: [{ role: 'author', family: 'Lee', given: 'Ana' }],
        tags: ['archive'],
        notes: ['Found in box 4.'],
        attachments: [{ title: 'Scan', url: 'https://example.org/scan.pdf', mode: 'stored' }],
      },
    ],
  };
});
```

`page` is the page as the browser extension read it (`PageCapture` in
[the connector protocol](connector-protocol.md#6-reading-and-saving-a-page)): its `url`, `title`, `meta`, `links`, `jsonLd`
and more. With `choices` the author picks from a list, and the function runs again with their ids in `chosen`.

`GET /api/v1/types` lists the item types with their fields and roles. The app drops fields that it does not know. The
extension shows the add-on beside the app's own ways of reading a page. The app reads the page by itself when the add-on
fails, so a fault costs no reference. The library window has to be open.

## 9. File formats

```js
modpaper.formats.add({
  id: 'lines',
  label: 'Lines of works',
  endings: ['.works'],
  read({ name, text, bytes }) {
    return text.split('\n').filter(Boolean).map((title) => ({ type: 'book', fields: { title } }));
  },
  write(works) {
    return { name: 'Works.works', content: works.map((work) => work.fields.title).join('\n') };
  },
});
```

`read` answers with works as in section 8. `write` receives the chosen records with `with.csl` and `with.children`. It
answers with a text, with bytes (`Uint8Array`), or with a name and one of the two. One of the functions is enough.

The format stands in the import and export of the app, in the Tools menu and in the menu of the records.

## 10. Settings, texts and values

**Settings.** `add-on.json` describes them, and the app shows them in its settings window:

```json
{
  "settings": [
    { "id": "speed", "label": "Words a minute", "kind": "number", "default": 238, "help": "Most people read 200 to 300." },
    { "id": "unit", "label": "Unit", "kind": "choice", "choices": [{ "id": "min", "label": "Minutes" }, { "id": "h", "label": "Hours" }] }
  ]
}
```

`kind` is `switch`, `text`, `number` or `choice`. `modpaper.settings.get('speed')` gives the value at once.
`modpaper.on('settings', (all) => …)` tells a change. The window then asks for the add-on's sections, rows and columns
again, so an add-on that reads its settings at each answer shows them at once.

**Texts.** `"texts": { "en": { "hours": "{h} hours" }, "de": { "hours": "{h} Stunden" } }` holds words by language.
`modpaper.text('hours', { h: 3 })` takes the author's language, the nearest one, or English.

**Values.** `modpaper.storage.set(name, value)`, `.get(name)`, `.remove(name)` and `.all()` keep up to 5 MB on this computer.

**Files.** `modpaper.ownFile('words.txt')` gives the bytes of a file of the add-on.

## 11. The web

`fetch` works for the hosts that the permissions name, over https:

```js
const answer = await fetch('https://api.example.org/works?doi=10.1000/xyz123');
const work = await answer.json();
```

The app sends the request. Cookies and the author's logins stay out of it. A redirect to another host fails. An answer holds
up to 20 MB. Computers of the local network stay out of reach.

## 12. The window and its events

| Function | Purpose |
|---|---|
| `window.say(text, 'error')` | A short message with the add-on's name |
| `window.chosen()` | What is selected: `{ library, collection, records: [{ library, key, kind }] }`. It needs `tabs` |
| `window.show(library, keys)` | Brings records to the front |
| `window.openAddress(address)` | Opens a link into the library, or a page in the browser |
| `window.copy(text)` | Fills the clipboard |
| `window.save(name, content)` | Offers a file |

`copy`, `save` and web addresses work within 15 seconds of the author's click on something of the add-on. A page of a host
outside of the permissions opens once the author agrees, because its address may carry data away.

With `tabs`, `modpaper.on` tells `selected`, `tab-opened`, `tab-closed` and `tab-shown`.

## 13. Answering other programs

With `addresses`, the add-on answers `http://127.0.0.1:23140/api/v1/add-ons/<id>/…` for programs that the author allowed:

```js
modpaper.addresses.answer(async ({ method, path, query, body, program }) => {
  if (path === '/minutes') return { status: 200, body: { minutes: 5 } };
  return { status: 404, body: { error: 'No such address' } };
});
```

A program reaches these addresses with its token of [the local API](local-api.md#2-permission). The library window has to be
open.

## 14. Handing an add-on on

Get as a zip file packs the folder. Others install this file.

For updates, put a file at the address of `update` in `add-on.json`:

```json
{
  "versions": [
    {
      "version": "1.3.0",
      "url": "https://example.org/reading-time-1.3.0.zip",
      "app": { "from": "1.8", "to": "2.*" },
      "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08"
    }
  ],
  "withdrawn": [{ "version": "1.2.0", "reason": "It lost tags with a comma." }]
}
```

- The app asks once a day, unless the author switched this request off. It shows a newer version, and the author installs it.
- An entry for the installed version widens or narrows `app`.
- A version under `withdrawn` stops, and its reason shows.

The makers of Modular Papers can stop an add-on that does harm. With the same daily request the app reads
`blocked-add-ons.json` in the public downloads repository:
`{"blocked": [{"id": "org.example.x", "versions": ["1.2.0"], "reason": "It sends notes away."}]}`. Without `versions`, the
entry stops every version. The file may be missing while nothing is blocked. An add-on in an open folder is the author's own work and
runs on.

## 15. Scripts

Open Tools, Scripts and your add-ons. Write a script, and press Run or ⌘↵ (Ctrl+Enter). The right side shows what the script
prints and its last value:

```js
const works = await modpaper.records.find({ kind: 'reference', tag: 'method' });
works.map((work) => work.fields.title)
```

`await` works everywhere. `modpaper.target` holds what was selected at the start. Stop ends a script at once.

A script reads the libraries alone. To let it change something, check "The script may change my libraries". The app then makes a
backup of each library before every run. Run scripts of other people only after reading them.

A script has no permission for the web. An add-on does.

## 16. How the app keeps an add-on in its place

The app expects that an add-on may be hostile, and checks each request at its own side.

- The code runs in a worker inside a frame with `sandbox="allow-scripts"`. The frame belongs to no origin, and its content
  security policy lets it load nothing and connect to nothing. A request, a WebSocket, an imported script and a nested worker
  all fail.
- Everything passes through messages to the window, and from there to the server. The server knows the add-on's permissions and
  refuses the rest. The window refuses an address with a step out of the add-on's own place.
- The window draws the parts of section 6 by itself. A text stays text, a picture is an image without scripts, and a link leads to
  the web or into the library alone.
- Works and values from an add-on pass the checks of an import. A path on this computer is dropped.
- A loop without an end stops the worker alone. The window goes on, and switching the add-on off ends it.

`packages/web/e2e/library/add-ons.mjs` runs hostile add-ons against each of these rules in a real browser.
