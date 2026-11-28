# Modular Papers

Write a science paper as a set of reusable modules, then rearrange it freely. Every
figure number, table number, supplementary label, cross-reference, citation number and
methods paragraph follows along automatically.

![The Modular Papers editor: module library, drag-and-drop outline with live figure numbers, and live preview](docs/screenshot.png)

**This is a beta for invited testers.** The app asks for the personal invite code you were sent
the first time it starts. Thank you for trying it; please report problems and ideas to the
person who invited you.

## Download

**[Download the latest version](https://github.com/wsmiles86/modular-papers-downloads/releases/latest)**
for Mac (Apple silicon or Intel) or Windows 10/11. Everything is included: no other
software to install.

- **Mac with Apple silicon** (M1 or newer): `Modular-Papers-…-mac-arm64.dmg`. **Intel Mac**:
  `Modular-Papers-…-mac-x64.dmg`. Not sure which? Apple menu → About This Mac: "Chip" means
  Apple silicon, "Processor" means Intel.
  Open the `.dmg` and drag **Modular Papers** into Applications. The app is not yet signed, so
  the first time you open it macOS asks for confirmation: open it once, then go to System
  Settings → Privacy & Security and click **Open Anyway**.
- **Windows 10/11:** `Modular-Papers-…-win-x64.exe`. If Windows shows "Windows protected your
  PC", click **More info → Run anyway**. It installs for your user account only (no
  administrator rights).

The app opens on a start window: **New paper**, **Open paper…**, your recent papers, and
**Try the demo paper**. When a new version is out, the app tells you.

## Learn it

- **[User guide](docs/user-guide.md)**: writing modules, arranging and exporting a paper,
  journal formatting, working with co-authors, troubleshooting.
- **Video guide** (4½ minutes, captions on screen, no sound): in the app, choose
  **Help → Video Guide**, or [download it](docs/video/modular-papers-video-guide.mp4) (MP4, 21 MB).

## What it does

- **Modules** are small Markdown files: a result with its text, figures, tables and methods.
  You write `@fig:growth/b` and `[@smith2020]`, never a number.
- **Drag a module** in the outline and its figures renumber instantly (by first citation, as
  journals require). Its methods paragraph moves within the Methods section, citations
  renumber, and the preview updates.
- **One set of modules, several documents**: a journal article, a thesis chapter and a grant
  report, each with its own order, citation style and figure labels.
- **Export** to PDF and Word (also HTML and Markdown).
- **Import co-authors' Word edits**: tracked changes and comments come back onto the modules
  they belong to; accept or reject each one, with references still automatic.
- **Share the paper folder** with Dropbox, OneDrive, Google Drive or iCloud. If two people save
  the same file at once, the app combines both versions where it can and asks only where you
  both changed the same words.

## License

Copyright © 2026 wsmiles86. All rights reserved; see [LICENSE](LICENSE). You may download and
use the app. The app includes third-party components under their own licenses (listed in the
app's `THIRD_PARTY_NOTICES.txt`): pandoc (GPL, shipped as a separate program; its source code
is attached to every release), Electron/Chromium, open-source libraries, and citation styles
from the [CSL project](https://citationstyles.org/) (CC BY-SA 3.0).
