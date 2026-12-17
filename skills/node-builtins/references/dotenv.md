---
package: dotenv
builtin: --env-file, process.loadEnvFile()
min-node-version: 22.21.0
stability: stable
docs: https://nodejs.org/api/cli.html#--env-filefile
---

# dotenv -> --env-file, process.loadEnvFile()

Stable since Node 22.21.0 (24.x: 24.10.0). Experimental before that: `--env-file` since 20.6.0, `process.loadEnvFile()` since 20.12.0 / 21.7.0, `--env-file-if-exists` since 22.9.0.
Docs: [--env-file](https://nodejs.org/api/cli.html#--env-filefile), [process.loadEnvFile()](https://nodejs.org/api/process.html#processloadenvfilepath)

```js
// before
import 'dotenv/config'; // or: require('dotenv').config()

// after, option 1 (preferred): no code, a flag in the start command
//   node --env-file-if-exists=.env src/index.js

// after, option 2: in code
import { existsSync } from 'node:fs';
if (existsSync('.env')) process.loadEnvFile();
```

## Gotchas

- Missing file: `--env-file` aborts and `process.loadEnvFile()` throws `ENOENT`, while `dotenv.config()` continues silently. Use `--env-file-if-exists` or guard the call.
- ESM load order: `import 'dotenv/config'` runs before the imports that follow it. A `process.loadEnvFile()` statement runs after all static imports, so modules that read `process.env` at import time see nothing. Use the flag, or put the call in a module that is imported first.
- The flag has to be in every start command (npm scripts, Dockerfile, process manager). A bare `node src/index.js` no longer loads `.env`.
- No variable expansion: `URL=${HOST}/x` stays literal.
- Existing environment variables win over the file (dotenv's default too). There is no `override: true`.
- `dotenv.parse(text)` becomes `util.parseEnv(text)`.

## Keep dotenv if

- Variable expansion (dotenv-expand) or `override` is used.
- The start command cannot be changed and option 2 does not fit the load order.
