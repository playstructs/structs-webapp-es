# estructs.net — Structs in Spanish

The [structs-webapp](https://github.com/playstructs/structs-webapp) game client,
in Spanish. structs-webapp is a git submodule (`structs-webapp/`, following its
`main` branch) and
its client is built as it is: its own JavaScript, page, styles and art, with
its webpack configuration as the starting point. What this repository adds is
the Spanish overlay in [`es/`](es/README.md), applied while webpack reads
webapp's sources. Nothing in the submodule is edited, so a newer structs-webapp
builds with the same overlay. It is made the same way as structs-kor,
structs-webapp-bra and structs-webapp-in.

Only the client side is used. This site hosts no guild API of its own: the page
talks straight to a guild's API, its GRASS feed and its chain node, wherever the
guild runs them.

## Setup

```bash
git clone --recurse-submodules <this repository>
npm install          # also installs structs-webapp/src's own dependencies
npm run dev          # http://localhost:5187
```

## Which guild

The site, `estructs.net`, is the Spanish-speaking players' own guild's,
Burocracia Galáctica (`BUROGAL`, "Galactic Bureaucracy"). Its motto, "Vuelva
usted mañana." ("Come back tomorrow."), quotes Larra's 1833 satire of red
tape. Its name, tag, motto, badge, token, id and hostname are all in
[`es/guild.cjs`](es/guild.cjs), and the site's `/guild.json` is made from them.
Burocracia Galáctica replaces SN Corp wherever sign-up, the tutorial and the
Performance Review name the player's employer.

### On chain

| | |
|---|---|
| Guild | `0-20` Burocracia Galáctica, owned by founder player `1-15294` (`structs1r7zwurrjuprdss432khk0km44v8dzws8dw5hvt`, founder label `burogal`) |
| Primary reactor | `3-18` crptcpchk |
| Entry substation | `4-31`, fed by allocation `6-83` from the guild's own stake; each connected player capped at 7 kW (connection maximum, set 2026-12-03) |
| Joining | open: join minimum 0, invite bypass permissioned |
| Endpoint | `https://estructs.net/guild.json` |
| Sign-up (TSA) | player `1-15295` (`structs12hkv8ayg7cv5fqghn5yqvjl8k4hr4234vv84au`), the host's proxy-join signer: 512 (GuildMembership) on `0-20`, 1024 (SubstationConnection) on `4-31` |
| Bank denom | `sello` / `grapa` (in guild.json): a million staples make a rubber stamp |

The guild shares SN Corp's API, so the page asks it for `/guild/0-20` instead
of `/guild/this`. Before webapp's code starts, it reads the guild's
`guild.json` (its endpoint on chain) for its `guild_api`,
`grass_nats_websocket` and `client_websocket` (`es/runtime/guild.js`). If it
can't be read, it uses what it last read, then the fallback in
`webpack.config.js`. Requests carry a bearer token from the guild's
`/api/auth/token`, since a guild's session cookie would be third-party here.

Account recovery asks the chain which guild the key's player is in before it
calls the guild API, since a shared API may log in another guild's player. A
player of another guild is moved here first: the key signs
`MsgGuildMembershipJoin` for this guild (allowed when its join minimum is 0).
Recovery stops instead when the player owns their guild, the guild asks a join
minimum, or the chain can't be read (`es/runtime/recovery.js`).

| Variable (build time) | Default | |
|---|---|---|
| `ES_LCD_URL` | `https://public.testnet.structs.network` | the chain node the guild is read from |
| `ES_GUILD_API` | — | a fixed guild API (a local guild in development), skipping guild.json |
| `ES_GRASS_URL`, `ES_CHAIN_WS` | — | override what the guild publishes |

## Sign-up and the player's key

Sign-up has no recovery key section: once the player has chosen their name, the
page makes their key and creates the account straight away
(`es/runtime/account.js`). The Account page has **Descargar jugador**
(Download Player) where webapp has Log Out: a text file holding the mnemonic
this browser signs with. webapp's own Recovery Key page in the same menu
(**Clave de Recuperación**), which shows that key on screen, is kept as it is;
with sign-up's key section skipped, it is where a player first sees their key.

## The Performance Review and the Journal

structs-webapp looks its newer text up by key (`js/i18n/Copy.js`) and
reads the Journal from `/data/journal/<language>/`. The page is always Spanish:
`es/copy/` holds the keyed copy and `es/public/data/journal/es/` the Journal
(How to Play and the Codex), with English wherever either lacks something.

## Building and serving

```bash
npm run build        # dist/
```

`dist/` is a static site that uses absolute paths, so serve it from the root of
`estructs.net`; `guild.json` must be readable cross-origin
(`Access-Control-Allow-Origin: *`), since other clients read it. GitHub Pages
sends that header for every file. `.github/workflows/pages.yml` publishes it
from `main`.

`dist/404.html` is the Sector Blitz leaderboard for one contest
(`/sector-blitz/contest/{contest}` and `/sector-blitz/contest/{contest}/{sector}`,
as webapp's routes serve it): a page per contest can't be built ahead of time,
so it is the page GitHub Pages answers with where there is no file, and it
reads the contest from its address. At any other unknown address it goes to
the game. Another host must serve `404.html` the same way for those links to
work.

The pages' link preview tags, `robots.txt` and `sitemap.xml` name the site by
its full address. webapp takes the host from each request; a static build
takes it from `es/guild.cjs`, so a change of domain is a change there.

## Updating structs-webapp

```bash
npm run update:webapp
```

This moves the submodule to the latest `main`, installs its dependencies
and runs the audit, which lists what the update touched: `stale` (English
changed upstream, in source, keyed copy or a Journal file), `untranslated`,
`orphan`, `broken` and `mismatch`. `npm test` fails while any remain. After
updating Journal or copy translations, `node es/content.cjs --record`. Commit
the submodule pointer together with the overlay.

## Licences

structs-webapp is Apache-2.0 (Slow Ninja Inc). The Spanish letters in
`es/public/es/fonts/` and the banner frames in `es/public/lottie/` are derived
from webapp's own fonts and art by the scripts in `es/art/`.
