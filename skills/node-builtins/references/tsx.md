---
package: tsx
builtin: TypeScript type stripping
min-node-version: 24.12.0
stability: stable
docs: https://nodejs.org/api/typescript.html#type-stripping
---

# tsx -> TypeScript type stripping

Stable since Node 24.12.0 (25.x: 25.2.0). On by default since 22.18.0 / 23.6.0 (release candidate there). Added in 22.6.0 behind `--experimental-strip-types`.
Docs: [type stripping](https://nodejs.org/api/typescript.html#type-stripping)

```json
// before
"start": "tsx src/index.ts",
"dev": "tsx watch src/index.ts"

// after
"start": "node src/index.ts",
"dev": "node --watch src/index.ts"
```

## Gotchas

- tsx resolves `./lib.js` or `./lib` to `lib.ts` and honors tsconfig `paths`. Node does neither: write `import './lib.ts'` and use `imports` in package.json for aliases.
- tsx transforms `enum`, `namespace`, parameter properties and JSX through esbuild. Node throws `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX` for them, and `.tsx` files are not supported. Set `"erasableSyntaxOnly": true` in tsconfig.json (TypeScript 5.8) to find them with `tsc`.
- Type-only imports need `import type` (`verbatimModuleSyntax`).
- Neither tool type-checks. Keep `tsc --noEmit` in CI.
- Files inside `node_modules` are not stripped.

## Keep tsx if

- The code uses enums, JSX, path aliases or extensionless imports that cannot be rewritten.
