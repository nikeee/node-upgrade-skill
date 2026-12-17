---
package: commander
builtin: util.parseArgs()
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilparseargsconfig
---

# commander -> util.parseArgs()

Stable since Node 20.0.0. Added in 18.3.0 / 16.17.0 as experimental.
Docs: [util.parseArgs()](https://nodejs.org/api/util.html#utilparseargsconfig)

```js
// before
import { program } from 'commander';
program
  .option('-p, --port <number>', 'port', '3000')
  .option('-v, --verbose')
  .argument('<env>');
program.parse();
const { port, verbose } = program.opts();
const [env] = program.args;

// after
import { parseArgs } from 'node:util';
const { values, positionals } = parseArgs({
  options: {
    port: { type: 'string', short: 'p', default: '3000' },
    verbose: { type: 'boolean', short: 'v' },
  },
  allowPositionals: true,
});
const { port, verbose } = values;
const [env] = positionals;
if (!env) throw new Error('missing argument: env');
```

## Gotchas

- No generated `--help` or `--version`, no subcommands, no `.action()` handlers.
- Required options and arguments, `choices` and custom parsers must be checked by hand.
- Only `string` and `boolean` types. Convert numbers with `Number()`.
- No camelCase mapping: commander exposes `--dry-run` as `opts().dryRun`, parseArgs as `values['dry-run']`.
- `--no-color` style negation needs `allowNegative: true` (20.16.0 / 22.4.0).

## Keep commander if

- The CLI has subcommands or relies on generated help output.
