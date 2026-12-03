// The guild this site serves, and the words the overlay uses for it.
//
// Everything about the guild is here: strings/, copy/ and runtime/ name it
// only through these values ({{guild}}, {{tag}}, {{motto}}, {{badge}}, filled
// in by translate.cjs and runtime/index.js), and the site's guild.json is made
// from them, so founding or renaming it changes this file and the art, and
// nothing else.
//
// Burocracia Galáctica ("Galactic Bureaucracy") was founded on 2026-12-02 as
// guild 0-20. Its motto quotes Larra's 1833 satire of red tape.
//
// With `founded` false the site plays through SN Corp (0-5) instead: recovery
// moves nobody (runtime/recovery.js), no guild.json is served, the build warns
// and the Pages workflow refuses to deploy.
const guild = {
  founded: true,
  id: '0-20',
  name: 'Burocracia Galáctica',
  tag: 'BUROGAL',
  motto: 'Vuelva usted mañana.',
  badge: '/es/img/burogal-badge.png',
  logo: '/es/img/burogal-logo.png',
  // The guild's token: a million grapas (staples) make a sello (rubber stamp).
  denom: {6: 'sello', 0: 'grapa'},

  // The language the guild plays in, for guild.json: an upper-case two-letter
  // code (the guild crawler takes a missing one as EN).
  language: 'ES',

  // The site's hostname.
  host: 'estructs.net',
  // Onboarding telemetry's interface name: a guild accepts only
  // RegexPattern::SLUG here (ASCII letters, digits, _ . -).
  telemetry: 'estructs.net',
  // Google Tag Manager container, e.g. 'GTM-XXXXXXX'; empty for none.
  gtm: 'GTM-K9SXSZ78',
};

/** The guild.json served at the guild's on-chain endpoint, https://<host>/guild.json. */
function guildJson() {
  return {
    guild: {
      schema_version: 1,
      id: guild.id,
      name: guild.name,
      description: guild.motto,
      tag: guild.tag,
      logo: `https://${guild.host}${guild.logo}`,
      webapp: guild.host,
      language: guild.language,
      website: `https://${guild.host}`,
      recruiting: {status: 'open'},
      socials: {
        bluesky: '', facebook: '', farcaster: '', instagram: '', twitch: '', x: '', youtube: '',
        discord_contact: '', discord_server: '', telegram_contact: '', telegram_channel: '',
      },
      denom: guild.denom,
      services: {
        guild_api: 'https://beta.playstructs.com/api/',
        reactor_api: 'https://public.testnet.structs.network/',
        client_websocket: 'wss://public.testnet.structs.network:26657/websocket',
        grass_nats_websocket: 'wss://beta.playstructs.com:1443',
        matrix: 'https://matrix.beta.playstructs.com',
        explorer: '',
      },
    },
  };
}

module.exports = {...guild, guildJson};
