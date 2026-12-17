---
package: yargs
builtin: util.parseArgs()
min-node-version: 20.0.0
stability: stable
docs: https://nodejs.org/api/util.html#utilparseargsconfig
---

# yargs -> util.parseArgs()

Stable since Node 20.0.0. Added in 18.3.0 / 16.17.0 as experimental.
Docs: [util.parseArgs()](https://nodejs.org/api/util.html#utilparseargsconfig)

```js
// before
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
const argv = yargs(hideBin(process.argv))
  .option('port', { alias: 'p', type: 'number', default: 3000 })
  .option('verbose', { alias: 'v', type: 'boolean' })
  .parse();

// after
import { parseArgs } from 'node:util';
const { values, positionals } = parseArgs({
  options: {
    port: { type: 'string', short: 'p', default: '3000' },
    verbose: { type: 'boolean', short: 'v' },
  },
  allowPositionals: true,
});
const port = Number(values.port);
```

## Gotchas

- Only `string` and `boolean` types. Convert and validate numbers yourself.
- No generated `--help` or `--version`, no commands, `demandOption`, `choices`, `coerce`, and no environment or config file parsing.
- Unknown options and unexpected positionals throw by default. yargs accepts them.
- No camelCase expansion: `--dry-run` is `values['dry-run']`, not `argv.dryRun`.
- `--no-color` style negation needs `allowNegative: true` (20.16.0 / 22.4.0). Repeated options need `multiple: true`.

## Keep yargs if

- The CLI has commands, generated help, validation or shell completion.
