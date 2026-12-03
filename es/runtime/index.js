// The Spanish overlay's runtime, loaded ahead of structs-webapp's entry.
//
// Most of webapp's text is in its own source, which es/strings/ translates at
// build time. Game data is not: struct classes, weapon names and the like come
// from the guild API in English, and some of it (structType.type) is also
// what webapp's code compares against. Such text is translated where it is
// shown, by overlay entries that call these helpers, never where it is read.
//
// __es.guild is the guild this page plays through (guild.js), and
// __es.recovery moves a recovered player of another guild into it (recovery.js).
// __es.account creates the account at sign-up without showing its recovery
// key, and offers Download Player in place of Log Out (account.js).
// __es.copy is the Spanish catalogue for webapp's keyed copy (js/i18n/Copy.js:
// the Performance Review, ticker and Journal), from es/copy/.
import terms from './terms.json';
import copyUi from '../copy/ui.json';
import copyObjectives from '../copy/objectives.json';
import copySequences from '../copy/sequences.json';
import {guild} from './guild.js';
import {recovery} from './recovery.js';
import {account} from './account.js';

const lookup = new Map(Object.entries(terms));

const WORDS = __ES_CONFIG__.words;
/** The guild's words in a copy string: {{guild}}, {{tag}}, {{motto}}, {{badge}}. */
const withGuild = text => text.replace(/{{(\w+)}}/g, (match, name) => WORDS[name] ?? match);
const copy = Object.freeze(Object.fromEntries(
  Object.entries({...copyUi, ...copyObjectives, ...copySequences}).map(([key, text]) => [key, withGuild(text)]),
));
const reported = new Set();

globalThis.__es = Object.freeze({

  guild,

  recovery,

  account,

  copy,

  /**
   * @param {*} text English game data
   * @return {*} its Spanish, or the value as it was
   */
  t(text) {
    if (typeof text !== 'string') {
      return text;
    }
    const hindi = lookup.get(text);
    // A guild's wording that terms.json lacks is shown in English, and said once.
    if (hindi === undefined && /[A-Za-z]{2}/.test(text) && !reported.has(text)) {
      reported.add(text);
      console.warn(`[es] no Spanish for game data ${JSON.stringify(text)}: add it to es/runtime/terms.json`);
    }
    return hindi ?? text;
  },

  /**
   * Replaces the named text fields of a display-only copy in place.
   *
   * @param {object} obj
   * @param {string[]} names
   * @return {object} obj
   */
  fields(obj, names) {
    for (const name of names) {
      obj[name] = this.t(obj[name]);
    }
    return obj;
  },
});
