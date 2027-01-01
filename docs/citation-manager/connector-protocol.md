# The connector protocol

This document describes how the browser extension (`packages/browser-extension`) and the app talk to each other.
The app's side stands in `packages/server/src/library/outside/connector/`. The types in code font stand in
`packages/core/src/library/lookup/connector-types.ts`, which both sides import.

The extension reads the page that the author sees and hands it over as plain data. The app decides what the data
mean, makes references from them and keeps them. The extension then sends the files that the author's own browser
can open. Everything stays on one computer.

1. [The connection](#1-the-connection)
2. [Who may ask](#2-who-may-ask)
3. [Errors](#3-errors)
4. [Pairing](#4-pairing)
5. [Places for references](#5-places-for-references)
6. [Reading and saving a page](#6-reading-and-saving-a-page)
7. [Files](#7-files)
8. [Files of references and citation styles](#8-files-of-references-and-citation-styles)
9. [The site in view](#9-the-site-in-view)
10. [Proxies of a library](#10-proxies-of-a-library)
11. [The course of a save](#11-the-course-of-a-save)
12. [The tests](#12-the-tests)

| Request | Purpose | Token |
|---|---|---|
| `GET /connector/status` | Says that the app is there | optional |
| `POST /connector/pair` | Asks the author to let this program in | no |
| `GET /connector/pair/:pairing` | The author's answer | no |
| `DELETE /connector/pair` | Forgets this program | yes |
| `GET /connector/targets` | Libraries, collections, tags and settings | yes |
| `POST /connector/detect` | What a page holds | yes |
| `POST /connector/save` | Makes references from a page | yes |
| `GET /connector/sessions/:id` | How a save goes | yes |
| `PUT /connector/sessions/:id` | Changes its target, tags and note | yes |
| `DELETE /connector/sessions/:id` | Takes the save back | yes |
| `PUT /connector/sessions/:id/files/:file` | Brings a wanted file | yes |
| `POST /connector/sessions/:id/files/:file` | Gives a wanted file up | yes |
| `POST /connector/import` | Adds the references of a file | yes |
| `POST /connector/style` | Installs a citation style | yes |
| `GET`, `PUT /connector/site` | What the author set for single sites, and the site in view | yes |
| `GET`, `PUT /connector/proxies` | The library's proxies | yes |

## 1. The connection

The app listens on `http://127.0.0.1` alone, unless the author switches this address off in the settings. It takes the first free port of 23140 to 23144. The setting `port` names one of the author's own in their place, which the author also enters in the extension. Two copies of the app
therefore stand side by side. The extension tries the port of its last contact first and then all five. It takes the
first one that answers `GET /connector/status` with `"app": "modular-papers"`. An author with two copies chooses one
in the extension's settings.

Requests and answers are JSON in UTF-8, except where a request carries a file. Each request has these headers:

| Header | Value |
|---|---|
| `X-Modpaper-Connector` | `1`, the version of this protocol |
| `Authorization` | `Bearer <token>`, once the author allowed this browser |
| `X-Modpaper-Program`, `X-Modpaper-Challenge` | On `GET /connector/status`: the app's proof (section 2) |
| `X-Modpaper-Request` | On `POST /connector/save` and `POST /connector/import`: a name for this request (see section 6) |

```
GET /connector/status

200 {"app": "modular-papers", "version": "1.8.0", "protocol": 1, "paired": true}
```

The answer is a `ConnectorStatus`. `paired` says whether the app knows the program that asks.

## 2. Who may ask

Any web page can send requests to an address on the reader's own computer. The app therefore checks each request
before it reads the body. It drops a request that fails one of the first four checks: it closes the connection without
an answer. A web page then sees the same as with a closed app, and learns nothing about the computer.

1. The `Host` header names `127.0.0.1` or `localhost` with the app's port. This check stops a page that points its
   own domain at this computer.
2. The `Origin` header is missing or belongs to an extension: `chrome-extension://`, `moz-extension://` or
   `safari-web-extension://`. `null`, which a sandboxed page sends, counts as a website.
3. The request carries `X-Modpaper-Connector`.
4. The method is no `OPTIONS`, and no answer carries an `Access-Control-Allow-…` header. A browser asks this question
   before it lets a web page add a header of its own. The extension needs no such permission, because its manifest
   names the address.
5. Every request except `status` and `pair` needs a token that the app gave out. Without one the answer is
   `401 {"error": "…", "code": "unpaired"}`. The extension then drops its token and offers to pair again.

A token has the form `<program>.<secret>`. The app keeps its SHA-256 among the secrets of this computer, beside the list of
programs in the settings. The author removes a program there, and its token stops at once. A token holds for its own kind
of requests: a browser's token opens no document, and a writing program's token saves no page. The answer is then
`403 other-kind`.

**The app proves itself first.** Another program, or another user of the same computer, may listen at the port of a closed
app and wait for tokens. A program therefore keeps its token back until the app has shown that it gave this token out:

1. The program sends `GET /connector/status` with the part of its token before the dot in `X-Modpaper-Program`, and a new random
   text of 16 to 200 characters in `X-Modpaper-Challenge`. It leaves `Authorization` out.
2. The app answers with `proof`: the HMAC-SHA-256 of the text `<port> <challenge>`. The key is the SHA-256 of the token.
   Key and proof are hexadecimal digits in small letters.
3. The program calculates the same value and compares the two. It sends its token to this port alone.

The port is part of the proof. A program at one port could otherwise ask the real app at another port, and hand the answer
on.

## 3. Errors

An answer with a status of 400 or more has the body `{"error": "words for the author", "code": "…"}`. The extension
shows `error` as it stands, so it follows [the writing style](../writing-style.md). `code` is optional:

| Status | `code` | Meaning |
|---|---|---|
| 401 | `unpaired` | The token is missing or unknown |
| 403 | `other-kind` | The token belongs to another kind of program |
| 404 | `gone` | The session, the pairing or the file is unknown. Sessions stay for a day and outlast a restart of the app |
| 409 | `read-only` | The target takes no references |
| 409 | `busy` | A question about pairing is open already |
| 413 | `too-large` | The body is larger than the app takes |
| 422 | `unreadable` | The app found no reference in the file, or the style is broken |
| 429 | `too-many` | The app was asked about pairing too often. It asks at most five questions a minute, and none for ten minutes after five refusals in a row |
| 503 | `starting` | The app opens the library. The extension asks again within a minute |

The body of a request may be large. The app takes up to 20 MB of JSON and up to 300 MB of a file.

## 4. Pairing

The author allows each browser once. A program for another writing program pairs in the same way.

```
POST /connector/pair
{"name": "Chrome on this computer", "kind": "browser"}

201 {"pairing": "p7Qd…", "code": "482913"}
```

`kind` is `browser` or `writer`. Without it, an extension counts as a browser and any other program as a writer. The app comes
to the front and asks, for example: "Chrome on this computer asks to add references to your library.
It shows the code 482 913. Allow it?" The extension shows the same code. The author compares the two.

The extension asks for the answer each second:

```
GET /connector/pair/p7Qd…

200 {"state": "waiting"}
200 {"state": "allowed", "token": "…"}
200 {"state": "refused"}
```

The token is random, with at least 128 bits, and comes with one answer alone. A question that stays open for 5
minutes counts as refused. A second question meanwhile gets `409 busy`. `:pairing` is random too, so that another
program cannot fetch the token by guessing. `name` comes from outside: the app shows its first 60 characters as
plain text.

`DELETE /connector/pair` forgets the token that it carries, and answers 204.

## 5. Places for references

```
GET /connector/targets

200 {
  "targets": [
    {"library": "k3…", "name": "My library", "level": 0, "editable": true, "files": true},
    {"library": "k3…", "collection": "ABCD2345", "name": "Hypoxia", "level": 1, "editable": true, "files": true},
    {"library": "g9…", "name": "Lab papers", "level": 0, "editable": false, "files": false}
  ],
  "selected": 1,
  "tags": {"k3…": ["to read", "hypoxia"]},
  "settings": {"snapshots": true, "files": true, "keywordsAsTags": true}
}
```

The answer is a `SaveTargets`. The targets stand in the order of the app's tree: a library, then its collections,
each below the one that holds it. `selected` is the place that is open in the app now. The extension keeps the last
answer, and shows it while the app is closed.

## 6. Reading and saving a page

### What a page holds

```
POST /connector/detect
{"page": PageCapture}

200 PageDetection
```

The extension detects pages by itself with the same function (`detectPage` of `@modpaper/core`). It asks the app about
a page in one case: the author has added rules of their own (`ownRules`, see section 9), and the extension finds
nothing on the page. Every page that the author opens may then arrive here. The app answers from its rules alone,
keeps nothing of the page and asks no web service.

Four things about a `PageCapture`:

- Addresses are plain. The extension takes a library's proxy out of each one first.
- A document that the page shows in a frame of its own stands in `links` as
  `{"rel": "embedded", "href": "…", "type": "application/pdf"}`.
- A link to a supplementary file stands in `links` as `{"rel": "supplement", "href": "…", "title": "Table S1"}`, up to 40
  of them. The author's settings decide: the app lists such a file as `wanted`, keeps the link, or leaves it out (the default).
- An empty `contentType` marks a page that the extension did not open: the author chose a link from the menu of the
  right mouse button. The app then opens the address by itself.

### Saving

```
POST /connector/save
X-Modpaper-Request: 5b0c…
{
  "page": PageCapture,
  "detector": "embedded-metadata",
  "target": {"library": "k3…", "collection": "ABCD2345"},
  "tags": ["to read"],
  "note": "Compare with figure 2.",
  "withoutSnapshot": false
}
```

The body is a `SaveRequest`. Only `page` is required. Without `target` the references go to the place that is open in
the app. The library itself takes them if this place is read-only.

The answer is a `SaveAnswer` in one of two forms.

**A page with several works** answers with the choices. Nothing is saved yet:

```
200 {"choices": [{"id": "0", "title": "Hypoxia rewires metabolism", "type": "journal-article"},
                 {"id": "1", "title": "Oxygen sensing in cells", "type": "journal-article"}]}
```

An add-on of the library may read a website by its own code. It stands among the detectors with the id `add-on:<id>`, and a page of
its website goes to it first. The app reads the page by itself when the add-on fails.

The extension shows the choices with check marks and sends the request again with `chosen: ["0"]`. The ids count within the
same page and detector alone. A page with a single work skips this step.

**Everything else** answers with a session:

```
200 {"session": SaveSession}
```

The app answers within a minute. It may answer before it has asked every service: `"working": true` in the session says
that items are still to come or to change. The extension then asks again until this value is gone. The app keeps the
references that it could make, and names what failed in `problems`, in words for the author. A session for a PDF page
starts with an item whose `key` is empty. The key follows once the file has arrived and the app knows the work.

`X-Modpaper-Request` makes the request safe to repeat. The extension sends a save again when the connection broke
before the answer came. The app gives the first answer again to a name that it has seen within the last day. The
same page with `chosen` has a name of its own.

### After the save

`GET /connector/sessions/:id` answers with the `SaveSession`. The extension asks once a second while the session is
`working` or a file is `loading`. It asks every 5 seconds after the first minute, and gives up after 10 minutes. The app
goes on with its own work in every case.

`PUT /connector/sessions/:id` changes what the author sets in the popup. Each part is optional, and a part that is
present replaces the earlier value:

```
PUT /connector/sessions/s1
{"target": {"library": "k3…"}, "tags": ["to read"], "note": "…"}

200 SaveSession
```

- `target` moves the references that this session made. A target without `collection` is the library itself.
- `tags` are the tags of the author. Tags that came with the page stay. A name that is missing from a later request
  comes off again, unless it was on the reference before.
- `note` is plain text with line breaks. It becomes a note below each reference. An empty text removes the note.

`DELETE /connector/sessions/:id` takes the save back: the references, notes and files of this session go to the
trash. The answer is 204. A second `DELETE` answers 204 too.

## 7. Files

Each item of a session lists its files with a state:

| State | Meaning | Who acts |
|---|---|---|
| `wanted` | The extension sends the bytes | extension |
| `loading` | The app looks for the file by itself, such as an open copy | app |
| `done` | The file is in the library, or the link is kept | nobody |
| `failed` | Nobody could get it | nobody |
| `none` | There is no file, or the author's settings leave it out | nobody |

The app sets `wanted` for a file with an `http` or `https` address, because the author's browser carries their login.
Two kinds of file need no download:

- The file with the id `snapshot` is the page as the author saw it. The extension made it at the click. The app lists
  this file when its settings ask for snapshots, the request came without `withoutSnapshot`, and the item is one that
  gets a snapshot. The id is unique in the session.
- A page whose `contentType` is `application/pdf` or `application/epub+zip` gives a file whose `url` is the page's
  address. The app then finds the reference from the file's own text.

**Bringing a file.** The body holds the bytes as they are:

```
PUT /connector/sessions/s1/files/f1
Content-Type: application/pdf
X-Modpaper-File-Name: Chen%202021.pdf

200 SaveSession
```

`X-Modpaper-File-Name` is the name that the site gave, percent-encoded. It is a hint: the app chooses the name by its
own template. The app checks the content by its first bytes and trusts neither header. A snapshot arrives as one HTML
file with its pictures inside. The app cleans it again (`cleanSnapshot`), since any program with a token could send it.

**Giving a file up.** The app may then look for an open copy, and the state becomes `loading` or `failed`:

```
POST /connector/sessions/s1/files/f1
{"failed": "page-instead"}

200 SaveSession
```

| `failed` | Meaning |
|---|---|
| `refused` | The site refused the file (401, 403, 429, 503) |
| `page-instead` | The site answered with a web page, such as a login |
| `missing` | The address holds no such file |
| `unreachable` | The site gave no answer |
| `too-large` | The file has more than 300 MB |
| `no-snapshot` | The browser could not make the copy of the page |

A file that was given up may still arrive. A site may ask its reader to pass a check, and the reader opens the file
from the popup. The app takes the later `PUT`, and prefers this file over an open copy that it found meanwhile.

## 8. Files of references and citation styles

A download of a RIS, BibTeX, Refer, MEDLINE, MODS, MARC or CSL-JSON file opens a question in the browser. The author
adds the references or keeps the download.

```
POST /connector/import?name=savedrecs.ris&type=application%2Fx-research-info-systems&url=https%3A%2F%2F…&library=k3…&collection=ABCD2345
Content-Type: application/octet-stream
X-Modpaper-Request: 77ab…

(the bytes of the file)

200 {"session": SaveSession}
```

`name`, `type` and `url` help to recognize the format, which the content decides. The bytes come untouched, because
an older file may use another character set. `library` and `collection` are optional. The import is one step: a
failure adds nothing, and answers `422 unreadable`.

Some downloads cannot be read twice, such as the answer to a form. The extension then names the finished file:

```
POST /connector/import
Content-Type: application/json
{"path": "/home/ana/Downloads/savedrecs.ris", "url": "https://…", "target": {"library": "k3…"}}
```

The app reads such a path under three conditions: it is absolute and on this computer, it ends in one of the endings below
even where it leads through a link, and the file holds at most 50 MB. A path on a server of the network (`\\\\server\\…`)
is refused, because Windows would send the author's login there. The answer never repeats the content.

Endings: `ris`, `bib`, `bibtex`, `biblatex`, `enw`, `refer`, `nbib`, `ciw`, `isi`, `mods`, `mrc`, `marcxml`, `rdf`,
`json`, `xml`.

A citation style goes to another place:

```
POST /connector/style
{"text": "<?xml …", "url": "https://…/nature.csl", "name": "nature.csl"}

200 {"id": "nature", "title": "Nature", "outcome": "installed"}
```

`outcome` is `installed`, `updated` or `same`. A dependent style installs its parent too.

## 9. The site in view

An author can give a website its own Quick Copy format. The app then needs to know that this site is open. The
extension tells it as little as possible.

```
GET /connector/site

200 {"sites": ["wikipedia.org", "example.org/wiki"], "ownRules": false}
```

`sites` lists the sites with a format of their own, in the author's words: a host name, which covers its subdomains, a
host name with the start of a path, or a path alone, such as `/wiki/`. `ownRules` says whether the
author has added rules for reading pages to the app (see section 6). The extension asks for both every 15 minutes.

The extension compares the open page with the list by itself. It sends one of these entries when the author opens such a site, and `null` when
the author leaves it:

```
PUT /connector/site
{"site": "wikipedia.org"}

204
```

The app forgets the site after 10 minutes without a request, and when the browser disconnects. An app without such
formats answers with an empty list and hears nothing more.

## 10. Proxies of a library

Universities open subscribed sites to readers at home through a web proxy. The extension notices such a proxy, offers
to remember it, and opens the same sites through it later. The app keeps a copy of the list (`ProxyBook`), because it
opens addresses for the author too.

```
GET /connector/proxies

200 {"book": ProxyBook | null, "network": ["campus.example.edu"]}

PUT /connector/proxies
{"book": ProxyBook}

200 {"book": ProxyBook, "network": ["campus.example.edu"]}
```

The newer copy counts, by `changed`. The app answers a `PUT` with the copy that it then holds.

`network` holds the domain names of the network that the computer is on now, from the names of its own addresses
(reverse DNS). The extension leaves the proxies out on a network whose domain contains `skipInNetwork`. The app
answers with an empty list if it finds none.

A `ProxyBook` is core's `ProxySettings` (`library/lookup/proxies.ts`) with two parts more: `changed`, and `ignored`,
the proxies that the author chose to leave alone. Each entry of `proxies` is a `LibraryProxy` with one part more:

| Part | Meaning |
|---|---|
| `scheme` | How the proxy writes an address: with `{host}` and `{path}`, or with `{url}` at the end for the whole address |
| `hyphens` | The proxy writes `www-example-org.proxy.example.edu` in place of `www.example.org.proxy.example.edu` |
| `hosts` | The sites that open through it. `example.org` covers `www.example.org` too |
| `addHosts` | A site joins the list once the author opens it through the proxy |
| `excluded` | Sites that the proxy sent back. They open without it |

The app keeps the parts that it does not know and gives them back.

## 11. The course of a save

1. The author clicks the button. The popup opens, and the extension reads the page and makes the snapshot.
2. The extension stores the save in the browser. It survives a closed popup and a closed browser.
3. `POST /connector/save` answers with choices or with a session.
4. The extension fetches each `wanted` file with the author's login, and sends it.
5. The extension asks for the session until it is no longer `working` and no file is `loading`.
6. The author's changes in the popup go out as `PUT /connector/sessions/:id`, a moment after the last key.

A save waits in the browser while the app is closed. The button shows how many wait. The extension looks for the app
once a minute and sends the saves in their order, with the same `X-Modpaper-Request`. A waiting save holds the
snapshot and the PDF that the page named, because a login may have ended by then. A page with several works waits
for the author's choice.

## 12. The tests

| Test | What it covers |
|---|---|
| `packages/server/test/library/outside/callers.test.ts` | Who gets an answer: websites, sandboxed pages, other names of the computer, tokens, the proof, pairing and its limits |
| `packages/server/test/library/outside/connector.test.ts` | Each request of this document against a real library, a restart in the middle of a save included |
| `packages/web/e2e/library/outside-browser.mjs` | The built extension in Chromium, which saves into a real library |
| `packages/browser-extension/e2e/run.mjs` | The extension's own window and its many kinds of pages, against `app-stand-in.mjs`, a small app of this protocol |
