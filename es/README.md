# The Spanish overlay

Everything in this directory is applied to the `structs-webapp` submodule as
it is built. Nothing in the submodule is edited.

| Path | What it is |
|---|---|
| `guild.cjs` | The guild this site serves, its words and its `guild.json`, and the site's hostname |
| `strings/<upstream path>.json` | Spanish for one upstream file: `{"exact source text": "replacement"}` |
| `copy/<catalogue>.json` | Spanish for webapp's keyed copy (`js/i18n/en/<catalogue>.js`: the Performance Review, ticker and Journal chrome), by key |
| `public/data/journal/es/` | The Journal (How to Play and Codex) in Spanish, file for file after `public/data/journal/en/` |
| `patches.cjs` | Changes that are not text: the guild connection, sign-up without a recovery key, the page's language for keyed copy and the Journal, dates, translating struct-type data where it is read |
| `runtime/` | Loaded before webapp's entry: `__es.t()` with `terms.json` (Spanish for game data from the guild API), `__es.copy` (the `copy/` catalogue), `__es.guild` (the guild's services), `__es.recovery` (moves a recovered player of another guild here) and `__es.account` (sign-up and Download Player) |
| `public/` | Static files served over webapp's: `es/es.css` and the Spanish letters in `es/fonts/`, the Spanish banner frames in `lottie/`, the guild's badge and logo in `es/img/`, the connecting animation `img/loading.gif`, the Journal |
| `art/fonts.py` | Draws those letters on webapp's pixel fonts' grids (needs fonttools, brotli); `fonts.json` records the upstream fonts |
| `art/banners.py` | Draws the VICTORIA and DERROTA banner frames from webapp's (needs Pillow); `banners.json` records which upstream frames they replace |
| `art/logo.py` | Draws the guild's badge and logo, after webapp's SN Corp badge (needs Pillow) |
| `art/loading.py` | Redraws webapp's connecting animation (`img/loading.gif`, shown while logging in) with the guild's "B.G." where it shows SN Corp's "sn.c" (needs Pillow); `loading.json` records the upstream file |
| `page.cjs` | Renders webapp's Twig pages (`templates/`) to static HTML |
| `loader.cjs`, `translate.cjs` | Apply `patches.cjs` then `strings/` to each source file webpack reads |
| `audit.cjs`, `content.cjs` | Report stale entries, English still on screen and translations that don't fit their code; `content.cjs` checks `copy/` and the Journal, and `sources.json` records the English they were translated from |
| `GLOSSARY.md` | The words and voice to use |

## Writing a strings file

`strings/js/view_models/signup/IncomingCall1ViewModel.js.json`:

```json
{
  "'Incoming Call'": "'Llamada entrante'",
  "<strong>Alert:</strong> Priority Call": "<strong>Alerta:</strong> Llamada prioritaria",
  "$keep": ["SN Corp"]
}
```

- A key is text copied exactly from the upstream file, and every occurrence in
  that file is replaced, in one pass, longest key first. Include enough around
  it (quotes, tags) that it can only match what a player reads, never an id,
  class, selector, event name, storage key or anything compared or sent to the
  guild or the chain.
- Keep `${…}` expressions, tags, attributes and the surrounding quotes; reorder
  them as Spanish needs. Translate readable attributes (`title`,
  `placeholder`, `alt`, `aria-label`, `data-sui-tooltip`).
- The guild's name, tag, motto and badge are `{{guild}}`, `{{tag}}`,
  `{{motto}}` and `{{badge}}`, from `guild.cjs` (in `copy/` too).
- Text that is also used as a value in code (`STRUCT_TYPES` names, for one)
  stays English. Translate it where it is shown instead, calling the runtime:
  `"${structType.type}</div>": "${__es.t(structType.type)}</div>"`, and add the
  word to `runtime/terms.json`. Not in `js/workers/` or what it imports: the
  task worker has no `__es`.
- Upstream text built from fragments, or a plural `s`, or a/an: handle it in
  the key so the result is correct Spanish, agreement included.
- `${…}` must match its key exactly, so the text inside `hl('…')` is translated
  by a key that starts inside the expression (see `js/tutorial/TutorialCopy.js.json`).
- `$keep` lists English left as is on purpose (names, units), as the audit
  prints it, so the audit stops reporting it. `keep.json` is the same list for
  every file.
- Only Spanish letters and `¿ ¡ — – … “ ” ‘ ’ º ª °` are drawn for webapp's
  pixel fonts. The audit reports any other new character. To add one, draw it
  in `art/fonts.py` and add it to the `unicode-range` in `public/es/es.css`.

Check a file as you go:

```bash
node es/audit.cjs js/view_models/signup/IncomingCall1ViewModel.js
```

## Keyed copy and the Journal

webapp's newer text (the Performance Review, the ticker, the Journal) is
looked up by key (`js/i18n/Copy.js`), and the Journal's entries are JSON files
per language. The page's language is always Spanish (`patches.cjs`), so
`copy/` and `public/data/journal/es/` are used, with English where a key or a
file is missing.

- `copy/*.json` holds the same keys as `js/i18n/en/*.js`. Keep RichText's
  markup as it is: `**…**`, `[[…]]`, `{icon:…}`, `{n}`, `{planet}`, `{title}`.
- A Journal file keeps the English file's ids, blocks, icons and sizes; only
  `title`, `text` and `alt` are translated.
- `node es/content.cjs` checks both. Once a translation is done,
  `node es/content.cjs --record` records the English it was made from, so a
  later change upstream is reported as stale.

## Game data

`runtime/terms.json` follows the struct-type text guilds serve (structs-pg's
`struct_type` migrations). When a guild sends wording it doesn't have, the page
shows the English and logs `[es] no Spanish for game data …` once.

## After updating structs-webapp

`npm run update:webapp` lists `stale`, `orphan`, `untranslated`, `mismatch` and
`broken` entries. Fix the key and its Spanish, or for art run the script it
names again. `npm test` fails while any remain.
