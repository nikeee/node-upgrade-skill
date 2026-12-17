---
package: minimatch
builtin: path.matchesGlob()
min-node-version: 22.20.0
stability: stable
docs: https://nodejs.org/api/path.html#pathmatchesglobpath-pattern
---

# minimatch -> path.matchesGlob()

Stable since Node 22.20.0 (24.x: 24.8.0). Added in 20.17.0 / 22.5.0 as experimental.
Docs: [path.matchesGlob()](https://nodejs.org/api/path.html#pathmatchesglobpath-pattern)

```js
// before
import { minimatch } from 'minimatch';
minimatch(file, '**/*.js');

// after
import { matchesGlob } from 'node:path';
matchesGlob(file, '**/*.js');
```

## Gotchas

- No options: no `dot` (dotfiles do not match `*`), `nocase` or `matchBase`.
- Negated patterns are not supported: `minimatch(file, '!*.md')` becomes `!matchesGlob(file, '*.md')`.
- Case sensitivity follows the platform: `A.JS` matches `*.js` on macOS and Windows.
- One path and one pattern per call. `minimatch.filter()`, `makeRe()` and the `Minimatch` class do not exist.
- Same replacement for `micromatch.isMatch(file, pattern)`.

## Keep minimatch if

- Options, negation inside patterns or compiled regular expressions are used.
