---
package: ts-node
builtin: TypeScript type stripping
min-node-version: 24.12.0
stability: stable
docs: https://nodejs.org/api/typescript.html#type-stripping
---

# ts-node -> TypeScript type stripping

Stable since Node 24.12.0 (25.x: 25.2.0). On by default since 22.18.0 / 23.6.0 (release candidate there). Added in 22.6.0 behind `--experimental-strip-types`.
Docs: [type stripping](https://nodejs.org/api/typescript.html#type-stripping)

```json
// before
"start": "ts-node src/index.ts"

// after
"start": "node src/index.ts"
```

## Gotchas

- Types are removed, not checked. Keep `tsc --noEmit` in CI.
- Only erasable syntax works. `enum`, `namespace` with runtime code, parameter properties and `import x = require()` throw `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`. Set `"erasableSyntaxOnly": true` in tsconfig.json (TypeScript 5.8) to find them with `tsc`.
- `tsconfig.json` is ignored at runtime: no `paths` aliases (use `imports` in package.json), no decorators, no JSX (`.tsx` is not supported).
- Relative imports need the real extension (`import './lib.ts'`), and type-only imports need `import type`. Matching tsconfig options: `rewriteRelativeImportExtensions`, `verbatimModuleSyntax`.
- ESM or CommonJS follows Node's rules (`"type"` in package.json, `.mts`, `.cts`), not the `module` option.
- Files inside `node_modules` are not stripped. Published packages still need a build.

## Keep ts-node if

- The code uses enums, decorators (NestJS, TypeORM), path aliases or `.tsx`.
