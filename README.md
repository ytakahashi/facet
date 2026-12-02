# Facet

A local-first Markdown kanban desktop app for macOS.

<p align="center">
  <img src="./images/facet.png" alt="Facet board" width="800">
</p>

- Opens a YAML board file and shows the Markdown files it references as cards
- Markdown files stay plain
- The same Markdown can sit on several boards with its own columns and labels

## On the board

- Drag cards between columns, and reorder them within a column
- Add, rename, reorder and remove columns
- Give a card any number of labels
- Filter by label, or hide whole columns from view
- Search cards by title or filename, or search their Markdown contents
- Multiple views on the same board

## In the editor

- Click a card to read and edit its Markdown beside the board.
- Plain text edit and GFM Preview modes
- The file's path is shown above the text, and the file can be renamed or moved
  into a subdirectory from there

## Files

A board and the Markdown it references live in one directory.

Example:

```text
my-project/
├── ideas/
│   └── redesign-sidebar.md
├── improve-search.md
├── development.board.yaml
└── release.board.yaml
```

A board is a YAML file and cards are Markdown files at or below the directory.
The directory, any subdirectories, and every file in them can be named by you.

- Add a card by writing a new Markdown file, or by picking one already there
- Removing a card from a board and deleting its file are always separate choices
- If a file is moved, renamed or deleted outside the app, its card stays put and
  offers a way to point it back
- Facet does not watch files for external changes. If a board or open Markdown
  file changed after Facet loaded it, the next save reports a conflict and lets
  you reload or explicitly overwrite it.

## File format and automation

For the board file format, Markdown card behavior, path rules and guidance for
tools that modify Facet files directly, see the
[manage-facet-board skill](./.agents/skills/manage-facet-board/SKILL.md).

## Getting started

Requires macOS, the [Vite+](https://viteplus.dev/) CLI (`vp`), and
[rustup](https://rustup.rs/). The versions are pinned in the project: Node.js
and pnpm in `package.json`'s `devEngines`, which `vp` downloads on first use,
and Rust in `rust-toolchain.toml`, which rustup installs on first use.

```sh
vp install            # install the dependencies
vp run desktop        # build the app bundle
open src-tauri/target/release/bundle/macos/Facet.app   # launch it
```

Recently opened boards are remembered in
`~/Library/Application Support/Facet/config.yaml`.
