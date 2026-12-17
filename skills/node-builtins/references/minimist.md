---
package: minimist
builtin: util.parseArgs()
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilparseargsconfig
---

# minimist -> util.parseArgs()

Stable since Node 20.0.0. Added in 18.3.0 / 16.17.0 as experimental.
Docs: [util.parseArgs()](https://nodejs.org/api/util.html#utilparseargsconfig)

```js
// before
import minimist from 'minimist';
const argv = minimist(process.argv.slice(2), {
  alias: { p: 'port', v: 'verbose' },
  boolean: ['verbose'],
  default: { port: 3000 },
});
const port = argv.port;
const rest = argv._;

// after
import { parseArgs } from 'node:util';
const { values, positionals } = parseArgs({
  options: {
    port: { type: 'string', short: 'p', default: '3000' },
    verbose: { type: 'boolean', short: 'v', default: false },
  },
  allowPositionals: true,
});
const port = Number(values.port);
const rest = positionals;
```

## Gotchas

- minimist turns numeric-looking values into numbers (`--port 8080` gives `8080`). parseArgs always returns strings, and defaults must be strings: convert with `Number()`.
- Booleans declared in minimist are `false` when absent, in parseArgs `undefined`: add `default: false`.
- minimist accepts any flag. parseArgs throws on undeclared options (pass `strict: false` to accept them) and on positionals (pass `allowPositionals: true`).
- `argv._` becomes `positionals`. Aliases are not mirrored: only `values.port` exists, not `values.p`.
- `--no-color` style negation needs `allowNegative: true` (20.16.0 / 22.4.0).
- Dotted keys (`--db.host x`) are not expanded into nested objects.

## Keep minimist if

- The program must accept arbitrary, undeclared flags with type guessing.
