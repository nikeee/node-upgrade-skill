---
package: chalk
builtin: util.styleText()
min-node-version: 22.13.0
stability: stable
docs: https://nodejs.org/api/util.html#utilstyletextformat-text-options
---

# chalk -> util.styleText()

Stable since Node 22.13.0 (23.x: 23.5.0). Added in 20.12.0 / 21.7.0 as experimental.
Docs: [util.styleText()](https://nodejs.org/api/util.html#utilstyletextformat-text-options)

```js
// before
import chalk from 'chalk';
console.log(chalk.green('ok'), chalk.bold.red('failed'));

// after
import { styleText } from 'node:util';
console.log(styleText('green', 'ok'), styleText(['bold', 'red'], 'failed'));
```

## Gotchas

- No chaining: pass an array of formats. Unknown format names throw.
- Color detection (since 20.18.0 / 22.8.0): plain text is returned when the stream is not a TTY, and `NO_COLOR`, `NODE_DISABLE_COLORS`, `FORCE_COLOR` are honored. The check uses `process.stdout`, exactly like the default `chalk` instance: keep the default for identical behavior, even in `console.error()` calls. `{ stream: process.stderr }` corresponds to `chalkStderr`, `{ validateStream: false }` always emits codes.
- Hex colors (`chalk.hex('#ff0000')` becomes `styleText('#ff0000', text)`) need Node 24.16.0 / 26.1.0. There is no `rgb()`, `ansi256()` or `chalk.level`.
- Codemod: `npx codemod @nodejs/chalk-to-util-styletext`.

## Keep chalk if

- RGB or 256 colors are used, or hex colors below Node 24.16.0.
- The color level must be controlled programmatically (`chalk.level`, `new Chalk()`).
