# node-upgrade-skill

Agent skills that make Node.js applications leaner by replacing third-party npm packages with builtins.

| Skill | Purpose |
|---|---|
| [node-builtins](skills/node-builtins/SKILL.md) | Index of 47 npm packages and the Node.js builtin that replaces each one, with one short migration note per package |
| [replacements-fyi](skills/replacements-fyi/SKILL.md) | Looks up any package on [replacements.fyi](https://replacements.fyi) and scans a package.json against it |

## Layout

```
skills/
  node-builtins/
    SKILL.md                 workflows and index (package, builtin, minimum Node.js version)
    references/<package>.md  loaded on demand, one file per npm package
    versions/node-<line>.md  the same replacements grouped by Node.js LTS line (16 to 26)
  replacements-fyi/
    SKILL.md
    scripts/scan.mjs
```

## Version tags

Every `references/<package>.md` starts with frontmatter:

```yaml
package: chalk
builtin: util.styleText()
min-node-version: 22.13.0
stability: stable
docs: https://nodejs.org/api/util.html#utilstyletextformat-text-options
```

`min-node-version` is the first Node.js release in which the builtin is stable: no flag and no `ExperimentalWarning`. Releases that ship it earlier as experimental are named in the file. `stability` is `stable`, or `release-candidate` where no stable release exists yet (`node:sqlite`).

## Upgrading to a Node.js line

`versions/node-<line>.md` answers "what can this project drop once it runs on Node 22": what became stable on that line, what carries over from earlier lines, and what is available but still experimental. Ask the agent for example: "bring this project to the API level of Node 22".

## Install

Copy the skill directories into the skills directory of your agent, for Claude Code:

```sh
cp -R skills/node-builtins skills/replacements-fyi ~/.claude/skills/
```

## Sources

- [Node.js built-ins that replaced npm packages](https://flaviocopes.com/node-builtins/) by Flavio Copes
- [Node.js API documentation](https://nodejs.org/api/). Version history checked against the v22, v24 and v26 docs in December 2026.
- [e18e/module-replacements](https://github.com/e18e/module-replacements)
