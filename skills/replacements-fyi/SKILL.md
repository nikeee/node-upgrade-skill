---
name: replacements-fyi
description: Use when checking whether an npm package (polyfill, micro-utility, outdated or heavy library) has a native, inline or lighter replacement, when auditing the dependencies of a JavaScript or TypeScript project, or before adding a new dependency.
---

# replacements.fyi

[replacements.fyi](https://replacements.fyi) is the e18e community catalog of about 940 npm packages that can be replaced by native APIs, inline snippets or lighter packages. Data source: [e18e/module-replacements](https://github.com/e18e/module-replacements).

For Node.js builtins, check the `node-builtins` skill first: it has stability-aware minimum versions and migration notes. Use this skill for everything it does not list.

## Scan a project

```sh
node <this-skill-directory>/scripts/scan.mjs path/to/package.json
```

The output has one block per dependency with an entry: migration guide, then each replacement with type, Node.js minimum version and documentation link. Dependencies without an entry are listed at the end.

The script sends only names found in the public index. A dependency it reports as "No entry" has none: do not look it up by hand, because requesting the URL of a private package sends its name to the site.

## Look up one public package

| URL | Returns |
|---|---|
| `https://replacements.fyi/<package>.json` | the entry as JSON, `404` when there is none |
| `https://replacements.fyi/<package>` | the same as HTML |
| `https://replacements.fyi/llms.txt` | index of all packages (about 100 KB: search it, do not read it whole) |

Scoped packages keep their slash: `https://replacements.fyi/@scope/name.json`.

```json
{
  "name": "chalk",
  "url": { "type": "e18e", "id": "chalk" },
  "replacements": [
    {
      "id": "util.styleText",
      "type": "native",
      "url": { "type": "node", "id": "api/util.html#utilstyletextformat-text-options" },
      "engines": [{ "engine": "nodejs", "minVersion": "20.12.0" }]
    },
    { "id": "picocolors", "type": "documented", "replacementModule": "picocolors" }
  ]
}
```

## Replacement types

| `type` | Meaning | What to do |
|---|---|---|
| `native` | a platform API covers it | use the API if `engines` fits the project |
| `simple` | a snippet covers the common case (`description`, `example`) | inline it if it matches how the code uses the package |
| `removal` | the package is no longer needed (`description`) | delete it |
| `documented` | another npm package is preferred (`replacementModule`) | swap only if it is clearly lighter: it stays a dependency |

Prefer `native`, then `simple` or `removal`, then `documented`.

## Resolving `url`

| `url.type` | Link |
|---|---|
| `node` | `https://nodejs.org/<id>` |
| `mdn` | `https://developer.mozilla.org/en-US/docs/<id>` |
| `e18e` | `https://e18e.dev/docs/replacements/<id>.md` (migration guide as markdown, read it before replacing) |

`url` can also be a plain string.

## Gotchas

- `minVersion` for `nodejs` is the first release that ships the API, even when it was experimental there. `fs.glob()` is listed as 22.0.0 but is stable only since 22.17.0. Check the History section of the linked Node.js docs page.
- No `nodejs` entry in `engines` means unknown or not shipped, not "always available" (examples: dotenv and `--env-file`, moment and `Temporal`). Look the version up in the Node.js docs.
- Compare against the lowest Node.js version the project supports (`engines.node`, `.nvmrc`), not the local `node --version`.
- Replacements cover the common case, not every feature: the `is-number` snippet `typeof value === 'number'` rejects the numeric strings the package accepts. Check how the code uses the package first.
- Wrong or missing data is reported at [e18e/module-replacements](https://github.com/e18e/module-replacements).
