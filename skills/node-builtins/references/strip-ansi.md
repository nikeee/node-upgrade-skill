---
package: strip-ansi
builtin: util.stripVTControlCharacters()
min-node-version: 16.11.0
stability: stable
docs: https://nodejs.org/api/util.html#utilstripvtcontrolcharactersstr
---

# strip-ansi -> util.stripVTControlCharacters()

Stable since Node 16.11.0.
Docs: [util.stripVTControlCharacters()](https://nodejs.org/api/util.html#utilstripvtcontrolcharactersstr)

```js
// before
import stripAnsi from 'strip-ansi';
const plain = stripAnsi(colored);

// after
import { stripVTControlCharacters } from 'node:util';
const plain = stripVTControlCharacters(colored);
```

## Gotchas

- Works in CommonJS and ESM alike. strip-ansi 7 and later is ESM only.
- Both throw a `TypeError` for non-string input.

## Keep strip-ansi if

- Never.
