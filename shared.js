// Shared logic for the content script, popup and settings page (needs lists.js first).

const KWF_KINDS = { keywords: "Keywords", studios: "Studios", performers: "Performers", sites: "Whole sites" };

const KWF_DEFAULTS = {
  enabled: true,
  nuclear: false,          // nuclear switch: block every adult site and hide every adult search result, whatever the lists say
  matchTitle: true,
  matchTags: true,
  wholeWord: true,
  deepTags: true,          // read tags from each video's own page (thumbnails rarely show them)
  holdUntilChecked: true,  // keep thumbnails invisible until their tags were checked
  mode: "hide", // "hide" | "blur"
  extraSites: [],          // extra domains the user added (content script registered by background.js)
  siteBlocking: true,      // block entire sites that belong to an enabled "sites" list
  nativeBlacklist: true,   // on Rule34 & co: also add the active image-board tags to the site's own blacklist
  badge: true,             // show how many items were hidden on the toolbar icon
  searchFilter: true,      // on search engines: hide web and image results from adult sites that match the lists
  pausedSites: [],         // hostnames the filter is switched off for (popup toggle)
  lists: {},          // listId -> true/false (missing = list default)
  disabledItems: {},  // listId -> [items the user switched off]
  customLists: []     // [{ id, name, enabled, items: [] }]
};

const kwfLower = (s) => String(s).trim().toLowerCase();

// Case/accent/width-insensitive form used for both terms and page text.
// Only the combining-diacritics block is stripped, so kana voicing marks survive.
function kwfFold(str) {
  return String(str).normalize("NFKC").normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Scripts written without spaces (or with attached particles): match as substrings
const KWF_SUBSTRING_SCRIPTS =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Khmer}\p{Script=Lao}\p{Script=Myanmar}]/u;

function kwfResolve(stored) {
  const src = stored || {};
  // Only known settings keys; anything else in storage (e.g. the tag cache) is ignored
  const s = {};
  for (const key of Object.keys(KWF_DEFAULTS)) s[key] = src[key] !== undefined ? src[key] : KWF_DEFAULTS[key];
  s.lists = src.lists && typeof src.lists === "object" ? { ...src.lists } : {};
  s.disabledItems = src.disabledItems && typeof src.disabledItems === "object" ? { ...src.disabledItems } : {};
  s.customLists = Array.isArray(src.customLists) ? src.customLists : [];
  s.extraSites = Array.isArray(src.extraSites) ? src.extraSites : [];
  s.pausedSites = Array.isArray(src.pausedSites) ? src.pausedSites.map((d) => String(d).toLowerCase()) : [];
  return s;
}

function kwfCatalogLists() {
  return KWF_CATALOG.flatMap((topic) => topic.lists);
}

function kwfListEnabled(s, list) {
  return Object.prototype.hasOwnProperty.call(s.lists, list.id) ? !!s.lists[list.id] : list.default !== false;
}

function kwfDisabledSet(s, listId) {
  return new Set((s.disabledItems[listId] || []).map(kwfLower));
}

// Every active term: enabled catalog lists minus switched-off items, plus enabled custom lists
function kwfActiveTerms(s) {
  const out = [];
  for (const list of kwfCatalogLists()) {
    if (list.kind === "sites" || !kwfListEnabled(s, list)) continue;
    const off = kwfDisabledSet(s, list.id);
    for (const item of list.items) if (!off.has(kwfLower(item))) out.push(item);
  }
  for (const list of s.customLists) {
    if (list.enabled === false || list.kind === "sites") continue;
    out.push(...(list.items || []));
  }
  const seen = new Set();
  return out
    .map((t) => String(t).trim())
    .filter((t) => t && !seen.has(kwfLower(t)) && seen.add(kwfLower(t)));
}

// Exception rules of the enabled catalog lists: a match of `term` is ignored when it is directly followed by one of
// the `next` words, or directly preceded by one of the `prev` words (e.g. "black" before "hair" or a clothing word).
// A rule names one `term` or several `terms`; `caseSensitive: true` limits it to the exact spelling; `gap` and
// `gapBlock` allow a few other words before a `next` word.
function kwfActiveExceptions(s) {
  const out = [];
  for (const list of kwfCatalogLists()) {
    if (!list.exceptions || !kwfListEnabled(s, list)) continue;
    for (const ex of list.exceptions) if (ex && (ex.term || (ex.terms && ex.terms.length)) && ((ex.next && ex.next.length) || (ex.prev && ex.prev.length))) out.push(ex);
  }
  return out;
}

// Exact image-board tags (e.g. "dark-skinned_male") of enabled lists, minus lists switched off
function kwfBooruTags(s) {
  const seen = new Set();
  const out = [];
  for (const list of kwfCatalogLists()) {
    if (!list.boorus || !kwfListEnabled(s, list)) continue;
    for (const t of list.boorus) if (!seen.has(t)) (seen.add(t), out.push(t));
  }
  return out;
}

// ── Whole-site blocking ─────────────────────────────────────────────────────
// Items of a "sites" list are domains ("blacked.com" = that domain and its subdomains) or
// *word* patterns (any site whose address contains the word).

function kwfParseSite(raw) {
  let t = String(raw).trim().toLowerCase();
  if (!t) return null;
  const word = t.length > 2 && t.startsWith("*") && t.endsWith("*");
  t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/^\*+|\*+$/g, "").replace(/^www\./, "").split(/[\/?#]/)[0];
  if (!t || /\s/.test(t)) return null;
  return word ? { word: t } : { domain: t.replace(/:\d+$/, "").replace(/\.$/, "") };
}

function kwfActiveSites(s) {
  const out = [];
  for (const list of kwfCatalogLists()) {
    if (list.kind !== "sites" || !kwfListEnabled(s, list)) continue;
    const off = kwfDisabledSet(s, list.id);
    for (const item of list.items) if (!off.has(kwfLower(item))) out.push(item);
  }
  for (const list of s.customLists) {
    if (list.enabled === false || list.kind !== "sites") continue;
    out.push(...(list.items || []));
  }
  const domains = new Set();
  const words = new Set();
  for (const item of out) {
    const site = kwfParseSite(item);
    if (!site) continue;
    if (site.domain) domains.add(site.domain);
    else words.add(site.word);
  }
  return { domains: [...domains], words: [...words] };
}

const kwfReEscape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// declarativeNetRequest conditions for whole-site blocking. One big regex alternation exceeds Chrome's regex
// memory limit (then not a single rule is installed), so every site gets its own small regex. Chrome allows
// about 1000 regex rules; sites beyond 900 fall back to requestDomains rules (they cannot show the address on
// the "site blocked" page).
function kwfSiteConditions(sites, maxRegex = 900) {
  const tail = "(?::[0-9]+)?(?:[/?#].*)?$";
  const items = [];
  for (const d of sites.domains) {
    let h = "";
    try { h = new URL("http://" + d).hostname; } catch (e) { continue; }
    if (h && /^[a-z0-9.-]+$/.test(h) && !h.startsWith(".") && !h.endsWith(".")) items.push({ host: h });
  }
  for (const w of sites.words) items.push({ word: w });
  const out = [];
  const overflow = [];
  for (const it of items) {
    if (out.length >= maxRegex) {
      if (it.host) overflow.push(it.host);
      continue;
    }
    const regex = it.host
      ? `^https?://(?:[^/?#]*\\.)?${kwfReEscape(it.host)}${tail}`
      : `^https?://[^/?#]*${kwfReEscape(it.word)}[^/?#]*${tail}`;
    out.push({ regexFilter: regex, isUrlFilterCaseSensitive: false });
  }
  for (let i = 0; i < overflow.length; i += 500) out.push({ requestDomains: overflow.slice(i, i + 500) });
  return out;
}

// Nuclear switch: every known adult site (built-in list, user-added sites, enabled "Whole sites" lists) plus anything
// whose address looks adult. Needs adult-sites.js. Returns declarativeNetRequest conditions (RE2-safe regexes).
const KWF_NUCLEAR_HINTS = [
  "^https?://[^/?#]*(?:porn|hentai|xvideo|xnxx|xhamster|rule34)[^/?#]*(?::[0-9]+)?(?:[/?#].*)?$",
  "^https?://(?:[^/?#]*[.-])?(?:xxx|sex|nsfw|r34|nudes?|milf|fuck|bdsm)(?:[.-][^/?#]*)?(?::[0-9]+)?(?:[/?#].*)?$",
  "^https?://[^/?#]*\\.(?:xxx|porn|sex|adult)(?::[0-9]+)?(?:[/?#].*)?$"
];

function kwfNuclearConditions(s) {
  const sites = kwfActiveSites({ ...s, lists: { ...s.lists } });
  const domains = new Set(typeof KWF_ADULT_HOSTS !== "undefined" ? KWF_ADULT_HOSTS : []);
  for (const d of sites.domains) domains.add(d);
  for (const d of s.extraSites || []) {
    const site = kwfParseSite(d);
    if (site && site.domain) domains.add(site.domain);
  }
  const out = kwfSiteConditions({ domains: [...domains], words: sites.words }, 800);
  for (const regexFilter of KWF_NUCLEAR_HINTS) out.push({ regexFilter, isUrlFilterCaseSensitive: false });
  return out;
}

// Returns { size, match(text) }. match() expects text already passed through kwfFold().
function kwfBuildMatcher(terms, wholeWord, exceptions) {
  const latin = [];
  const substr = [];
  const exact = []; // case-sensitive terms ("=AI"): always whole-word
  const seen = new Set();
  for (const raw of terms) {
    const cs = String(raw).trim().startsWith("=");
    const t = kwfFold(cs ? String(raw).trim().slice(1) : raw).trim();
    const key = (cs ? "=" : "") + (cs ? t : t.toLowerCase());
    if (!t || seen.has(key)) continue;
    seen.add(key);
    if (cs) exact.push(t);
    else (KWF_SUBSTRING_SCRIPTS.test(t) ? substr : latin).push(t);
  }

  // A space inside a term matches any separator or none: "step mom" also catches step-mom / stepmom
  const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "[\\s\\-_.]*");
  const longestFirst = (a, b) => b.length - a.length;

  let latinRe = null;
  let substrRe = null;
  let exactRe = null;

  if (latin.length) {
    const alt = latin.sort(longestFirst).map(esc).join("|");
    latinRe = wholeWord
      // One boundary check, then the alternation. A plural "s" still counts (Asians, Ladyboys).
      ? new RegExp(`(?<![\\p{L}\\p{N}\\p{M}])(?:${alt})s?(?![\\p{L}\\p{N}\\p{M}])`, "iu")
      : new RegExp(alt, "iu");
  }
  if (exact.length)
    exactRe = new RegExp(`(?<![\\p{L}\\p{N}\\p{M}])(?:${exact.sort(longestFirst).map(esc).join("|")})s?(?![\\p{L}\\p{N}\\p{M}])`, "u");
  if (substr.length) substrRe = new RegExp(substr.sort(longestFirst).map(esc).join("|"), "u");

  // Exceptions: a match is dropped when the word after it is one of `next` or the word before it is one of `prev`
  // (languages that put the adjective after the noun, e.g. "pelo negro"). A rule names its `terms` (or one `term`).
  // Rules marked caseSensitive compare the text as written; the others ignore case.
  const WORD = "(?![\\p{L}\\p{N}\\p{M}])";
  const excRules = [];
  for (const ex of exceptions || []) {
    const cs = !!ex.caseSensitive;
    const names = (ex.terms || [ex.term]).filter(Boolean).map((t) => kwfFold(t).trim()).filter(Boolean);
    const clean = (list) => (list || []).map((w) => kwfFold(w).trim()).filter(Boolean).sort(longestFirst);
    const next = clean(ex.next);
    const prev = clean(ex.prev);
    if (!names.length || !(next.length || prev.length)) continue;
    // Scripts without word gaps (Japanese...) allow the words to touch and need no word boundary
    const gapless = names.some((t) => KWF_SUBSTRING_SCRIPTS.test(t));
    const sep = gapless ? "[\\s\\-_.]*" : "[\\s\\-_.]+";
    const tail = gapless ? "" : `s?${WORD}`;
    const flags = cs ? "u" : "iu";
    // `gap` lets up to that many other words sit between the term and a `next` word ("black seamed stockings"),
    // unless one of them is in `gapBlock` (people and function words: "black guy in stockings" still matches)
    const gap = gapless ? 0 : Math.max(0, Math.min(3, Number(ex.gap) || 0));
    const block = clean(ex.gapBlock);
    const filler = gap
      ? `(?:${block.length ? `(?!(?:${block.map(esc).join("|")})s?${WORD})` : ""}[\\p{L}\\p{N}\\p{M}]+${sep}){0,${gap}}`
      : "";
    excRules.push({
      names: new Set(names.map((t) => (cs ? t : t.toLowerCase()))),
      cs,
      after: next.length ? new RegExp(`^${sep}${filler}(?:${next.map(esc).join("|")})${tail}`, flags) : null,
      before: prev.length ? new RegExp(`(?<![\\p{L}\\p{N}\\p{M}])(?:${prev.map(esc).join("|")})${gapless ? "" : "s?"}${sep}$`, flags) : null
    });
  }
  const excepted = (text, index, matched) => {
    for (const r of excRules) {
      if (!r.names.has(r.cs ? matched : matched.toLowerCase())) continue;
      if (r.after && r.after.test(text.slice(index + matched.length, index + matched.length + 60))) return true;
      if (r.before && r.before.test(text.slice(Math.max(0, index - 60), index))) return true;
    }
    return false;
  };
  // First match that is not excepted (without exceptions this is a plain exec)
  const first = (re, text) => {
    if (!re) return null;
    if (!excRules.length) {
      const m = re.exec(text);
      return m ? m[0] : null;
    }
    const g = new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g");
    let m;
    while ((m = g.exec(text))) {
      if (!excepted(text, m.index, m[0])) return m[0];
      if (!m[0].length) g.lastIndex++;
    }
    return null;
  };

  return {
    size: latin.length + substr.length + exact.length,
    match(text) {
      return first(latinRe, text) || first(exactRe, text) || first(substrRe, text);
    }
  };
}

// ── Search-engine results ───────────────────────────────────────────────────
// search.js hides a result only when it comes from an adult site AND its title, snippet or address matches a term.

// Address a search result really points to (engines wrap links in redirects); "" when it cannot be told.
function kwfResultUrl(href, base) {
  let u;
  try { u = new URL(href, base || "https://search.invalid/"); } catch (e) { return ""; }
  if (!/^https?:$/.test(u.protocol)) return "";
  const host = u.hostname.toLowerCase();
  const q = u.searchParams;
  let target = "";
  if (/(^|\.)google\.[a-z.]+$/.test(host)) {
    if (u.pathname === "/url") target = q.get("q") || q.get("url") || "";
    else if (u.pathname === "/imgres") target = q.get("imgrefurl") || "";
  } else if (/(^|\.)duckduckgo\.com$/.test(host)) {
    target = q.get("uddg") || "";
  } else if (/(^|\.)bing\.com$/.test(host) && u.pathname.startsWith("/ck/")) {
    // u=a1<base64url of the address>
    const v = q.get("u") || "";
    if (/^a1/.test(v) && typeof atob === "function") {
      try { target = atob(v.slice(2).replace(/-/g, "+").replace(/_/g, "/")); } catch (e) { target = ""; }
    }
  } else if (/(^|\.)search\.yahoo\.com$/.test(host)) {
    const m = /\/RU=([^/]+)/.exec(u.pathname);
    if (m) { try { target = decodeURIComponent(m[1]); } catch (e) { target = ""; } }
  }
  if (!target) return u.href;
  try { const t = new URL(target); return /^https?:$/.test(t.protocol) ? t.href : ""; } catch (e) { return ""; }
}

// The address as words ("/video/step-mom_123?q=a+b" -> "video step mom 123 q a b"), so the matcher can read slugs
function kwfUrlText(url) {
  let u;
  try { u = new URL(url); } catch (e) { return ""; }
  let t = u.pathname + " " + u.search.replace(/^\?/, "").replace(/&/g, " ");
  try { t = decodeURIComponent(t); } catch (e) { /* keep the encoded form */ }
  return t.replace(/[-_+/.=]+/g, " ");
}

// Sites that look adult from their name alone (catches domains missing from KWF_ADULT_HOSTS)
const KWF_ADULT_HOST_HINT = /porn|hentai|xvideo|xnxx|xhamster|rule34|(^|[.-])(xxx|sex|nsfw|r34|nudes?|milf|fuck|bdsm)([.-]|$)|\.(xxx|porn|sex|adult)$/;

// Returns a function host -> boolean: is this an adult site? Covers the built-in list, sites the user added, the
// name hint and the sites of every enabled "Whole sites" list.
function kwfAdultHostTester(s) {
  const domains = new Set(typeof KWF_ADULT_HOSTS !== "undefined" ? KWF_ADULT_HOSTS : []);
  for (const d of (s && s.extraSites) || []) {
    const site = kwfParseSite(d);
    if (site && site.domain) domains.add(site.domain);
  }
  const words = [];
  if (s) {
    const sites = kwfActiveSites(s);
    for (const d of sites.domains) domains.add(d);
    words.push(...sites.words);
  }
  const cache = new Map();
  return (rawHost) => {
    const host = String(rawHost || "").toLowerCase().replace(/\.$/, "");
    if (!host) return false;
    if (cache.has(host)) return cache.get(host);
    let res = KWF_ADULT_HOST_HINT.test(host) || words.some((w) => host.includes(w));
    for (let h = host; !res && h.includes("."); h = h.slice(h.indexOf(".") + 1)) if (domains.has(h)) res = true;
    cache.set(host, res);
    return res;
  };
}
