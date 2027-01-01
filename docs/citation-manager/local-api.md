# The local API

Other programs on the author's computer read and change the citation library through this API: a note-taking app, a
script, a backup tool. It works without an account and without the internet. An add-on and the window for scripts use
the same requests (see [Add-ons](add-ons.md)).

The code stands in `packages/server/src/library/outside/api/`. The objects are the library's own records, whose types
stand in `packages/core/src/library/types.ts`.

1. [The address](#1-the-address)
2. [Permission](#2-permission)
3. [Libraries and records](#3-libraries-and-records)
4. [Finding records](#4-finding-records)
5. [Bibliographies and other formats](#5-bibliographies-and-other-formats)
6. [Collections, saved searches and tags](#6-collections-saved-searches-and-tags)
7. [Versions](#7-versions)
8. [Writing](#8-writing)
9. [Adding works by an address, an identifier or a file](#9-adding-works-by-an-address-an-identifier-or-a-file)
10. [Files and their text](#10-files-and-their-text)
11. [Changes at once](#11-changes-at-once)
12. [Feeds](#12-feeds)
13. [Types, fields and formats](#13-types-fields-and-formats)
14. [Errors](#14-errors)
15. [A complete program](#15-a-complete-program)

## 1. The address

The app listens on `http://127.0.0.1`, at the first free port of 23140 to 23144, or at the port that the author chose in the settings. The author switches other programs on
under Settings, Advanced. Until then every request except the first one below answers `403 switched-off`.

Each request carries one of two headers:

| Header | When |
|---|---|
| `X-Modpaper-Client: <any text>` | Before the program has a token |
| `Authorization: Bearer <token>` | From then on |

```
GET /api/v1
X-Modpaper-Client: Zettel

200 {"app": "modular-papers", "version": "1.8.0", "api": 1, "on": true, "permission": null}
```

`permission` describes the token of the request, such as `{"name": "Zettel", "may": "write", "lasting": true}`.

A request without these headers, one with another name in `Host`, and one from a web page get no answer. The app closes
their connection, so a website learns nothing about this computer. A program that runs inside a web page therefore has
no way to the API.

Bodies and answers are JSON in UTF-8, except for files. Times stand in the form `2026-12-31T16:21:02.353Z`.

## 2. Permission

A program asks once, with its name. `may` is `read` (the default) or `write`.

```
POST /api/v1/permission
{"name": "Zettel", "may": "write"}

201 {"request": "L4Ia2hr7…", "code": "653459"}
```

The app comes to the front and asks the author. The question shows the program's name and the code. The program shows
the same code. The program then asks for the answer. One request waits up to 25 seconds:

```
GET /api/v1/permission/L4Ia2hr7…

200 {"state": "waiting"}
200 {"state": "refused"}
200 {"state": "allowed", "token": "JhBJLL8N….JVI4Ud5z…", "may": "write", "lasting": true}
```

| The author chooses | The program gets |
|---|---|
| Always allow | A token that counts until the author takes it back |
| Allow once | A token for 10 minutes of reading and for one change (`"lasting": false`) |
| Allow reading alone | A lasting token with `"may": "read"` |
| Refuse | `"state": "refused"` |

The token comes with one answer alone, so the program keeps it at once. The author sees all allowed programs in the
settings and takes a permission back there. `DELETE /api/v1/permission` gives the program's own permission back.

The app shows at most five questions a minute. It asks nothing for ten minutes after five refusals in a row. Requests
meanwhile answer `429 too-many`. A question that stays open for five minutes counts as refused.

A permission covers every library that is open. The library's own rules still hold: a group library that the author only
reads refuses changes with `409 read-only`.

## 3. Libraries and records

```
GET /api/v1/libraries

200 [{"id": "05e5d2e2-…", "name": "My library", "kind": "personal",
      "may": {"edit": true, "files": true}, "version": "0bd7c7c1-1",
      "counts": {"references": 412, "notes": 57, "attachments": 390, "trash": 3}}]
```

`my` stands for the personal library in every address: `/api/v1/libraries/my/records`. Other libraries go by their `id`.
`GET /api/v1/libraries/:library/settings` gives the choices that travel with a library, such as its colored tags.

A record is a `reference`, a `note` or an `attachment`:

```
GET /api/v1/libraries/my/records/G5WGY54F

200
ETag: "0bd7c7c1-2"

{"key": "G5WGY54F", "kind": "reference", "type": "journal-article", "version": "0bd7c7c1-2",
 "fields": {"title": "Oxygen in cells", "issued": "2020", "container-title": "Cell"},
 "creators": [{"role": "author", "family": "Lee", "given": "Ana"}],
 "tags": [{"name": "hypoxia"}], "collections": [], "related": [],
 "citationKey": "lee2020oxygen",
 "added": "2026-12-31T16:21:02.353Z", "changed": "2026-12-31T16:21:02.353Z", "addedBy": "Ana Lee"}
```

- A note holds its text in Markdown (`text`).
- An attachment holds `mode` (`stored`, `linked`, `snapshot` or `link`), `title`, `contentType`, `hash` (SHA-256) and
  `annotations`.
- A note or an attachment below a reference names it as `parent`.
- A record in the trash carries `trashed`.

`GET …/records/:key/children` lists the notes and attachments of a reference.

`include` puts more beside each record, under the name `with`. Several names stand in one list with commas:

| `include` | `with` holds |
|---|---|
| `citation`, `bibliography` | The citation, or the entry of the reference list, as `html`, `text` and `rtf` |
| `csl` | The reference as CSL-JSON |
| `children`, `parent` | The records below, or the reference above |
| `collections` | The paths of its collections, such as `Thesis/Chapter 2` |
| `file` | What the search has read from the file |
| `bibtex` or another export format | The reference in this format |

## 4. Finding records

```
GET /api/v1/libraries/my/records?q=salt&kind=reference&tag=method&sort=issued&limit=50
```

| Parameter | Meaning |
|---|---|
| `q` | Words of the quick search |
| `mode` | Where `q` looks: `title-creator-year` (the default), `fields`, or `everything` with notes and the text of files |
| `kind` | `reference`, `note`, `attachment` |
| `type` | The item type of a reference, or the mode of an attachment |
| `tag` | A tag's name |
| `collection` | The records of this collection. Two collections: records that stand in both |
| `below=true` | With `collection`: also the collections below it |
| `search` | The results of this saved search |
| `parent` | The notes and attachments of this reference |
| `in` | `library` (the default), `publications`, `unfiled`, `recent`, `duplicates`, `retracted`, `trash` |
| `level` | `top`: references and what stands on its own. `all` (the default): every record |
| `key` | These records, up to 1,000 keys with commas |
| `citationKey` | The references with this citation key |
| `since` | What is new or changed since this version (section 7) |
| `withTrash=true` | Also the trash |
| `sort`, `order` | A column, such as `title`, `creator`, `issued` or `added`, or any field; `asc` or `desc` |
| `start`, `limit` | A part of the list. Without `limit` everything comes at once |
| `include` | More beside each record (section 3) |
| `format`, `style`, `locale` | Another form of the list (section 5) |

`kind`, `type` and `tag` follow the same logic:

| Written | Holds for |
|---|---|
| `tag=a&tag=b` | Both |
| `tag=a \|\| b` | One of them |
| `tag=-a` | Everything without it |
| `tag=\-a` | The tag whose name starts with a hyphen |

An answer with `limit` carries `X-Total`, the length of the whole list, and `Link` with the addresses of the `first`,
`prev`, `next` and `last` part.

`POST …/records/search` finds records by conditions, in the form of a saved search. It changes nothing:

```
POST /api/v1/libraries/my/records/search?limit=20
{"match": "all", "conditions": [
  {"field": "title", "operator": "contains", "value": "oxygen"},
  {"match": "any", "conditions": [
    {"field": "tag", "operator": "is", "value": "hypoxia"},
    {"field": "issued", "operator": "after", "value": "2019"}]}]}
```

`GET /api/v1/search-fields` lists each field with its operators.

## 5. Bibliographies and other formats

`format` turns a list of records into something else. All parameters of section 4 choose the records.

| `format` | The answer |
|---|---|
| `json` (the default) | The records |
| `keys` | Their keys |
| `versions` | An object with the version of each key |
| `bibliography` | A formatted reference list of up to 500 works |
| `atom` | An Atom feed |
| `bibtex`, `ris`, `csl-json` or another one of `GET /api/v1/formats` | An export |

```
GET /api/v1/libraries/my/records?collection=RXT8S3BR&format=bibliography&style=apa&as=text

200
Content-Type: text/plain; charset=utf-8

Lee, A. (2020). Oxygen in cells. Cell, 12.
```

`style` is the id of a citation style. The app fetches a style that is missing from the repository of all styles and keeps it for
other programs. The author's own list stays as it is (`GET /api/v1/styles`). `locale` is a language such as `de-DE`. `as` is
`html` (the default), `text` or `rtf`. `links=true` turns addresses in the HTML into links. `kindOfText=citations`
gives the citation in the text in place of the reference list.

## 6. Collections, saved searches and tags

| Request | Answer |
|---|---|
| `GET …/collections` | Every collection with its `path` and the number of its `records`. `level=top`, `parent=<key>`, `since`, `withTrash` |
| `GET …/collections/:key` | One of them |
| `GET …/searches`, `GET …/searches/:key` | Saved searches with their conditions. `GET …/records?search=<key>` gives the results |
| `GET …/tags` | Every tag with its `count`. `q=oxy` narrows by words, `match=start` by their start. The filters of section 4 give the tags of those records |

## 7. Versions

A version is a text such as `0bd7c7c1-3`. Each change of a library makes a new one. A program compares two versions
for equality alone. Each answer about a library carries its version in `X-Library-Version`. Each record, collection and
saved search carries the version of its last change.

A program keeps its own copy current in three steps:

1. `GET …/records?format=versions&withTrash=true&since=<version>` names what is new or changed, and what went to the
   trash. `records` with the same parameters gives the records themselves. Those in the trash carry `trashed`.
2. `GET …/deleted?since=<version>` names what is gone for good: `{"version": "…", "records": [], "collections": [], "searches": [],
   "tags": []}`.
3. The program keeps the `X-Library-Version` of the first answer for the next time.

The answer `410` says that the app has no record of changes since this version. The library was restored from a backup, or
the version is very old. The program then reads everything again.

`If-None-Match: "<version>"` answers `304` without a body while the library is unchanged.

## 8. Writing

| Request | Purpose |
|---|---|
| `POST …/records` | Adds one object or a list of up to 1,000. Objects with a `key` change the records that have it |
| `PATCH …/records/:key` | Changes the parts in the body. The others stay |
| `PUT …/records/:key` | Replaces the record. A part that is missing goes |
| `DELETE …/records/:key`, `DELETE …/records?key=A,B` | Moves to the trash. `forGood=true` deletes |

The same four requests work for `…/collections` and `…/searches`.

```
POST /api/v1/libraries/my/records
X-Modpaper-Request: 5b0c7a…

[{"type": "journal-article", "fields": {"title": "Oxygen in cells"},
  "creators": [{"role": "author", "family": "Lee", "given": "Ana"}], "tags": ["hypoxia"]},
 {"kind": "note", "parent": "G5WGY54F", "text": "Compare with *figure 2*."}]

200 {"version": "0bd7c7c1-5",
     "done": [{"at": 0, "key": "QK2W8N4T", "version": "0bd7c7c1-5"}, {"at": 1, …}],
     "unchanged": [], "failed": []}
```

`at` counts the objects of the request from 0. A mistake in one object leaves the others alone: it stands in `failed` with
its `status` and `error`. `whole=true` adds or changes either everything or nothing.

**A change names the version that the program has read.** The version stands in `If-Match`, or as `version` in each object
of a list. Without it the answer is `428`. Another version than the library's own answers `412`: the author or another
program changed the record meanwhile. The program reads it again and repeats its change.

```
PATCH /api/v1/libraries/my/records/G5WGY54F
If-Match: "0bd7c7c1-2"
{"fields": {"volume": "12"}, "tags": [{"name": "hypoxia"}, {"name": "read"}]}
```

`fields` changes the fields that it names. An empty text takes a field out. `tags`, `creators`, `collections` and
`related` replace the whole list. Parts that the app fills in, such as `added`, may stay in the body and have no effect.

`X-Modpaper-Request` names a request, for a program that repeats it after a lost connection. The app does the work once
and gives the same answer again for half a day.

The author sees a change at once, with the program's name in the undo menu.

**Tags.** `DELETE …/tags?name=a&name=b` takes tags off every record. `PATCH …/tags` with `{"from": "a", "to": "b"}` renames
one.

## 9. Adding works by an address, an identifier or a file

The app reads the work as its own window does.

```
POST /api/v1/libraries/my/add
{"identifiers": ["10.1000/xyz123", "978-3-16-148410-0"], "collection": "RXT8S3BR", "tags": ["to read"]}

200 {"added": [{"key": "…", "title": "…", …}], "problems": []}
```

`address` takes a web page in place of `identifiers`. A page with several works answers with `choices`. The program sends
the request again with `chosen`, a list of their ids.

```
POST /api/v1/libraries/my/import?format=bibtex&name=thesis.bib&collection=RXT8S3BR
Content-Type: application/octet-stream

(the bytes of the file)
```

`format` is optional, because the app knows a format by its content. The app stores no file that the references name
on this computer.

## 10. Files and their text

| Request | Purpose |
|---|---|
| `GET …/records/:key/file` | The bytes. `Range` is possible. `X-Content-Sha256` holds the SHA-256 |
| `GET …/records/:key/file/place` | Its path on this computer: `{"path": "/home/ana/…/lee2020.pdf", "hash": "…"}` |
| `PUT …/records/:key/file?name=lee.pdf` | Stores a whole file of up to 4 GB |
| `GET …/records/:key/text` | The text that the search has read, with `pageStarts`, `words`, `pages` and `readPages` |
| `PUT …/records/:key/text` | Gives the search a text, such as from a program that reads scans |
| `GET …/texts` | The files with a text: `{"<key>": {"hash": "…", "words": 5120, "state": "…"}}` |

A new file takes two steps. First comes the attachment, then its bytes:

```
POST /api/v1/libraries/my/records
{"kind": "attachment", "mode": "stored", "parent": "G5WGY54F", "title": "Full text"}

PUT /api/v1/libraries/my/records/7HNP3Q5R/file?name=lee2020.pdf&sha256=9f86d0…
If-None-Match: *
Content-Type: application/pdf
```

`If-None-Match: *` stands for the first file of an attachment. A file that takes the place of an older one names the old
one's SHA-256 in `If-Match`. `sha256` is optional: the app compares it with the bytes that arrived. The app writes the
file as a whole or leaves the old one.

`PUT …/text` takes `{"text": "…", "pageStarts": [0, 1830], "pages": 2}`. A page start is a place in the text, counted from 0.

## 11. Changes at once

`GET /api/v1/changes` stays open and tells each change, as server-sent events or over a WebSocket (`ws://127.0.0.1:…`).
`library=<id>` narrows it, and may stand twice.

```
data: {"type": "hello", "libraries": [{"library": "05e5d2e2-…", "version": "0bd7c7c1-5"}]}

data: {"type": "change", "library": "05e5d2e2-…", "version": "0bd7c7c1-6"}
```

`{"type": "libraries", "libraries": […]}` says that a library was opened or closed. A message names the version alone. The
program then asks for the changes since its own version.

## 12. Feeds

A feed reader sends no token. The program therefore asks for an address with a key of its own:

```
POST /api/v1/libraries/my/feed-address?tag=hypoxia&sort=added&order=desc

200 {"address": "http://127.0.0.1:23140/api/v1/libraries/05e5d2e2-…/feed.atom?…"}
```

The filters of section 4 choose the works. The address opens this one list and nothing else. It counts as long as the
program's permission. The feed works on this computer alone. Publishing a library to a website is part of the app itself.

## 13. Types, fields and formats

A program builds its own forms from these lists. The labels are the ones that the app shows.

| Request | Answer |
|---|---|
| `GET /api/v1/types`, `…/types/:type` | The item types, each with its fields in order, its roles and its CSL type |
| `GET /api/v1/fields`, `…/roles` | Every field, and every role of a person |
| `GET /api/v1/search-fields` | The fields of a search with their operators |
| `GET /api/v1/formats` | The formats for import and export with their choices |
| `GET /api/v1/styles` | The installed citation styles |
| `GET /api/v1/templates/reference?type=book` | An empty record. Also `note`, `attachment`, `collection` and `search` |

`/api/v1/add-ons/<id>/…` leads to the addresses of an add-on. The add-on's own page describes them.

## 14. Errors

A fault answers with `{"error": "words for a person", "code": "…"}`.

| Status | `code` | Meaning |
|---|---|---|
| 400 | | A part of the request is wrong. `error` names it |
| 401 | `unpaired` | The token is missing, unknown or taken back |
| 403 | `switched-off` | The author switched other programs off |
| 403 | `read-only` | The permission is for reading |
| 403 | `used-up` | The permission was for one change |
| 403 | `other-kind` | The token belongs to a browser or a writing program |
| 404 | | The library is closed, or the app has no such address |
| 404 | `gone` | The library has no such record |
| 404 | `no-text` | The search has read no text of this file |
| 409 | `read-only` | The library takes no changes from this author |
| 409 | `other-content` | A file arrived with another SHA-256 |
| 400 | `bad-version` | `since` is no version of the app |
| 410 | `other-log` | The version of `since` is from another state of the library |
| 412 | `changed` | The record has changed since the program read it |
| 413 | `too-large` | The body is larger than 50 MB, or a file larger than 4 GB |
| 428 | `version-missing` | A change came without a version |
| 429 | `too-many` | The app was asked for permission too often. `Retry-After` names the seconds to wait |

The app reads and writes its files through one program. Another program that writes into the library's folder by itself may
damage a change of the author. Reading there is safe: each record is a JSON file in `records/`.

## 15. A complete program

This program needs Node 22 alone. It asks for permission, keeps the token, and prints the works with the tag "to read".

```js
import { readFile, writeFile } from 'node:fs/promises';

const TOKEN_FILE = 'token.txt';
const NAME = 'Reading list';

async function findApp() {
  for (let port = 23140; port <= 23144; port++) {
    const base = `http://127.0.0.1:${port}/api/v1`;
    const answer = await fetch(base, { headers: { 'X-Modpaper-Client': NAME } }).catch(() => null);
    if (answer?.ok && (await answer.json()).app === 'modular-papers') return base;
  }
  throw new Error('Open Modular Papers first.');
}

async function permission(base) {
  const headers = { 'X-Modpaper-Client': NAME, 'Content-Type': 'application/json' };
  const asked = await fetch(`${base}/permission`, { method: 'POST', headers, body: JSON.stringify({ name: NAME }) });
  const { request, code, error } = await asked.json();
  if (!request) throw new Error(error);
  console.log(`Modular Papers asks for your permission. Compare the code: ${code}`);
  for (;;) {
    const { state, token } = await (await fetch(`${base}/permission/${request}`, { headers })).json();
    if (token) return token;
    if (state !== 'waiting') throw new Error('You refused the permission.');
  }
}

const base = await findApp();
let token = await readFile(TOKEN_FILE, 'utf8').catch(() => '');
if (!token) {
  token = await permission(base);
  await writeFile(TOKEN_FILE, token, { mode: 0o600 });
}
const address = `${base}/libraries/my/records?kind=reference&tag=to%20read&include=citation&style=apa`;
const answer = await fetch(address, { headers: { Authorization: `Bearer ${token}` } });
const works = await answer.json();
if (!answer.ok) throw new Error(works.error);
for (const work of works) console.log(`${work.with.citation.text}  ${work.fields.title}`);
```
